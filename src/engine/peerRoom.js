// Cloudflare Edge Durable Object WebSocket Room Transport
// Replaces fragile P2P WebRTC (0.peerjs.com) so rooms NEVER fail behind mobile 4G/5G NAT
// and NEVER show "الغرفة غير موجودة" when the Host switches to WhatsApp to share the invite!

import { WS_BASE } from '../config/env.js';

const PING_INTERVAL_MS = 20000;
const CONNECT_TIMEOUT_MS = 10000;
const MAX_RECONNECT_ATTEMPTS = 8;

function randomCode() {
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    return String(100000 + (crypto.getRandomValues(new Uint32Array(1))[0] % 900000));
  }
  return String(Math.floor(100000 + Math.random() * 900000));
}

function makePeerId(prefix) {
  const rand =
    typeof crypto !== 'undefined' && crypto.getRandomValues
      ? Array.from(crypto.getRandomValues(new Uint8Array(6)))
          .map((b) => b.toString(16).padStart(2, '0'))
          .join('')
      : Math.random().toString(36).slice(2, 12);
  return `${prefix}-${rand}`;
}

function makeNonce() {
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    return Array.from(crypto.getRandomValues(new Uint8Array(8)))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`;
}

export class PeerRoom {
  constructor() {
    this.ws = null;
    this.role = null; // 'host' | 'guest'
    this.roomKey = '';
    this.roomCode = '';
    this.isVip = false;
    this.vipHostToken = '';
    this.myPeerId = '';
    this._sessionKey = '';
    this._seq = 0;
    this.guests = new Set();
    this.handlers = {
      onHostGuestJoin: () => {},
      onHostGuestLeave: () => {},
      onGuestConnected: () => {},
      onGuestDisconnected: () => {},
      onReconnecting: () => {},
      onReconnected: () => {},
      onMessage: () => {},
      onError: () => {},
      onRoleChange: () => {},
      onRoomLock: () => {},
      onTransferFailed: () => {},
    };
    this._pingTimer = null;
    this._reconnectTimer = null;
    this._reconnectAttempts = 0;
    this._intentionalClose = false;
    this._outbox = [];
    this._ready = false; // true once the server admitted this socket
    this.hasServerMatch = false;
    this.hostStateStored = false;
    this._boundWakeup = () => this._handleWakeup();

    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', this._boundWakeup);
    }
    if (typeof window !== 'undefined') {
      window.addEventListener('online', this._boundWakeup);
    }
  }

  setHandlers(handlers) {
    this.handlers = { ...this.handlers, ...handlers };
  }

  _clearTimers() {
    clearInterval(this._pingTimer);
    clearTimeout(this._reconnectTimer);
    this._pingTimer = null;
    this._reconnectTimer = null;
  }

  _startHeartbeat() {
    clearInterval(this._pingTimer);
    this._pingTimer = setInterval(() => {
      if (this.ws && this.ws.readyState === WebSocket.OPEN) {
        try {
          this.ws.send('PING');
        } catch {}
      }
    }, PING_INTERVAL_MS);
  }

  _stampEnvelope(payloadObj) {
    if (
      payloadObj._sys === 'CLOSE_ROOM' ||
      payloadObj._sys === 'LEAVE' ||
      payloadObj._sys === 'LEAVE_KEEP_ROOM'
    ) {
      return JSON.stringify(payloadObj);
    }
    this._seq += 1;
    return JSON.stringify({ ...payloadObj, _seq: this._seq, _nonce: makeNonce() });
  }

  _flushOutbox() {
    if (!this._ready || !this.ws || this.ws.readyState !== WebSocket.OPEN || !this._outbox.length) return;
    const batch = this._outbox.splice(0, this._outbox.length);
    for (let i = 0; i < batch.length; i++) {
      try {
        this.ws.send(this._stampEnvelope(batch[i]));
      } catch {
        // Re-queue failed message AND all remaining unsent messages in order
        this._outbox.unshift(...batch.slice(i));
        break;
      }
    }
  }

  _handleWakeup() {
    if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return;
    if (this._intentionalClose || !this.roomKey || !this.role) return;
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      try {
        this.ws.send('PING');
      } catch {}
      return;
    }
    if (!this.ws || this.ws.readyState === WebSocket.CLOSED) {
      clearTimeout(this._reconnectTimer);
      this._reconnectTimer = null;
      this._attemptReconnect();
    }
  }

  _buildUrl(isCreate) {
    const params = new URLSearchParams({
      roomKey: this.roomKey,
      role: this.role,
      peerId: this.myPeerId,
      create: isCreate ? '1' : '0',
      isVip: this.isVip ? '1' : '0',
      auth: 'msg', // credentials travel in the first message, never in the URL
    });
    return `${WS_BASE}?${params.toString()}`;
  }

  _openSocket(isCreate) {
    return new Promise((resolve, reject) => {
      let settled = false;
      let timer = null;
      const ws = new WebSocket(this._buildUrl(isCreate));
      this.ws = ws;
      this._ready = false;

      timer = setTimeout(() => {
        if (!settled) {
          settled = true;
          try {
            ws.close(1000, 'TIMEOUT');
          } catch {}
          reject(new Error('انتهى وقت الاتصال بالخادم — تحقق من الإنترنت وحاول مجدداً'));
        }
      }, CONNECT_TIMEOUT_MS);

      ws.addEventListener('open', () => {
        this._seq = 0;
        ws.send(JSON.stringify({
          _sys: 'AUTH',
          sessionKey: isCreate ? '' : this._sessionKey,
          hostToken: this.isVip && this.role === 'host' ? this.vipHostToken : '',
        }));
        this._startHeartbeat();
      });

      ws.addEventListener('message', (ev) => {
        if (typeof ev.data !== 'string' || ev.data === 'PONG') return;
        let msg;
        try {
          msg = JSON.parse(ev.data);
        } catch {
          return;
        }
        if (!msg || typeof msg !== 'object') return;

        // System control messages from Durable Object
        if (msg._sys === 'HOST_READY') {
          const promoted = this.role !== 'host';
          this.role = 'host';
          this._ready = true;
          this.hasServerMatch = Boolean(msg.hasMatch);
          // Only a server that says so keeps host state private; an older one would relay it to every guest
          this.supportsHostBackup = Boolean(msg.hostBackup);
          if (msg.sessionKey) this._sessionKey = String(msg.sessionKey);
          if (!settled) {
            settled = true;
            clearTimeout(timer);
            resolve({ peerId: this.myPeerId });
          }
          if (Array.isArray(msg.guestIds)) {
            this.guests = new Set(msg.guestIds);
          }
          if (promoted) this.handlers.onRoleChange('host');
          this.handlers.onRoomLock(Boolean(msg.locked));
          this._flushOutbox();
          return;
        }

        if (msg._sys === 'GUEST_READY') {
          if (this.role === 'host') {
            this.role = 'guest';
            this.handlers.onRoleChange('guest');
          }
          this._ready = true;
          // Only a server that says so keeps host state private; an older one would relay it to every guest
          this.supportsHostBackup = Boolean(msg.hostBackup);
          if (msg.sessionKey) this._sessionKey = String(msg.sessionKey);
          const actorId = msg.peerId || this.myPeerId;
          if (!settled) {
            settled = true;
            clearTimeout(timer);
            resolve({ peerId: actorId });
          }
          this._flushOutbox();
          this.handlers.onGuestConnected(actorId);
          return;
        }

        if (msg._sys === 'ROOM_LOCK') {
          this.handlers.onRoomLock(Boolean(msg.locked));
          return;
        }

        if (msg._sys === 'TRANSFER_FAILED') {
          this.handlers.onTransferFailed();
          return;
        }

        if (msg._sys === 'GUEST_JOIN' && msg.peerId) {
          this.guests.add(msg.peerId);
          this.handlers.onHostGuestJoin(msg.peerId);
          return;
        }

        if (msg._sys === 'GUEST_LEAVE' && msg.peerId) {
          const intentional = msg.intentional !== false;
          if (intentional) this.guests.delete(msg.peerId);
          this.handlers.onHostGuestLeave(msg.peerId, intentional);
          return;
        }

        // Application messages
        if (msg.type) {
          this.handlers.onMessage({ type: msg.type, data: msg.data }, msg.from || 'host');
        }
      });

      ws.addEventListener('close', (ev) => {
        clearTimeout(timer);
        if (this.ws === ws) {
          this._ready = false;
          clearInterval(this._pingTimer);
          this._pingTimer = null;
        }

        if (!settled) {
          settled = true;
          if (ev.code === 4009) {
            const err = new Error('CODE_IN_USE');
            err.code = 4009;
            reject(err);
            return;
          }
          if (ev.code === 4010) {
            reject(new Error('الغرفة ممتلئة حالياً بالحد الأقصى للأجهزة'));
            return;
          }
          if (ev.code === 4011) {
            reject(new Error('الغرفة مقفلة من قِبل القائد'));
            return;
          }
          if (ev.code === 4008) {
            reject(new Error('محاولات كثيرة جداً — انتظر بضع دقائق وحاول مجدداً'));
            return;
          }
          if (ev.code === 4004) {
            reject(
              new Error(
                this.isVip
                  ? 'رابط الدعوة منتهي أو صاحب غرفة VIP أغلق الغرفة'
                  : 'الغرفة غير موجودة أو أُغلقت — تأكد من الكود'
              )
            );
            return;
          }
          reject(new Error('تعذر الاتصال بغرفة اللعب — تحقق من الإنترنت وحاول مجدداً'));
          return;
        }

        // Already connected earlier — decide whether to auto-reconnect or close cleanly
        if (this._intentionalClose || this.ws !== ws) return;

        // Room explicitly closed by host (4000), kicked (4003), expired/missing (4004), replaced (4002)
        if (ev.code === 4000 || ev.code === 4003 || ev.code === 4004 || ev.code === 4002) {
          this._intentionalClose = true;
          this._clearTimers();
          if (this.role === 'guest' && ev.code !== 4003) {
            this.handlers.onGuestDisconnected('أُغلقت الغرفة من قِبل قائد الغرفة');
          } else if (this.role === 'host') {
            this.handlers.onError(
              new Error(ev.code === 4002 ? 'تم فتح الغرفة من جلسة أخرى' : 'انتهت جلسة الغرفة على الخادم')
            );
          }
          return;
        }

        // Unexpected network blip / app switch -> Seamless Auto-Reconnect!
        this._scheduleReconnect();
      });

      ws.addEventListener('error', () => {
        // Error is always followed by close event; handled cleanly there
      });
    });
  }

  _scheduleReconnect() {
    if (this._intentionalClose || !this.roomKey || !this.role) return;
    if (this._reconnectTimer) return;
    if (this._reconnectAttempts >= MAX_RECONNECT_ATTEMPTS) {
      this._intentionalClose = true;
      this._clearTimers();
      if (this.role === 'guest') {
        this.handlers.onGuestDisconnected('انقطع الاتصال بالغرفة — تحقق من الإنترنت');
      } else {
        this.handlers.onError(new Error('انقطع الاتصال بخادم الغرفة — تحقق من الإنترنت'));
      }
      return;
    }

    const delay = Math.min(5000, 600 * Math.pow(1.6, this._reconnectAttempts));
    this._reconnectAttempts += 1;
    if (this._reconnectAttempts === 1) {
      this.handlers.onReconnecting();
    }
    this._reconnectTimer = setTimeout(() => {
      this._reconnectTimer = null;
      this._attemptReconnect();
    }, delay);
  }

  async _attemptReconnect() {
    if (this._intentionalClose || !this.roomKey || !this.role) return;
    try {
      await this._openSocket(false);
      this._reconnectAttempts = 0;
      this.handlers.onReconnected();
    } catch (err) {
      if (err?.message?.includes('غير موجودة') || err?.message?.includes('أغلق')) {
        this._intentionalClose = true;
        this._clearTimers();
        if (this.role === 'guest') {
          this.handlers.onGuestDisconnected(err.message);
        } else {
          this.handlers.onError(err);
        }
        return;
      }
      this._scheduleReconnect();
    }
  }

  // Everything needed to take the same seat again after a page refresh
  getSession() {
    if (!this.role || !this.roomKey || !this._sessionKey) return null;
    return {
      role: this.role,
      roomKey: this.roomKey,
      roomCode: this.roomCode,
      isVip: this.isVip,
      vipHostToken: this.vipHostToken,
      myPeerId: this.myPeerId,
      sessionKey: this._sessionKey,
    };
  }

  async resume(session) {
    this.destroy(false);
    this._intentionalClose = false;
    this.role = session.role;
    this.roomKey = session.roomKey;
    this.roomCode = session.roomCode;
    this.isVip = Boolean(session.isVip);
    this.vipHostToken = session.vipHostToken || '';
    this.myPeerId = session.myPeerId;
    this._sessionKey = session.sessionKey;
    try {
      await this._openSocket(false);
    } catch (err) {
      this.destroy(false);
      throw err;
    }
  }

  setRoomLock(locked) {
    this._sendRaw({ _sys: 'LOCK_ROOM', locked: Boolean(locked) });
  }

  endMatch() {
    this.hasServerMatch = false;
    this.hostStateStored = false;
    this._sendRaw({ _sys: 'END_MATCH' });
  }

  destroy(closeRoomIfHost = true, migrateIfHost = false) {
    this._intentionalClose = true;
    this._clearTimers();
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      try {
        if (this.role === 'host' && migrateIfHost && !this.isVip) {
          this.ws.send(JSON.stringify({ _sys: 'LEAVE_KEEP_ROOM' }));
        } else if (this.role === 'host' && closeRoomIfHost) {
          this.ws.send(JSON.stringify({ _sys: 'CLOSE_ROOM' }));
        } else if (this.role === 'guest') {
          this.ws.send(JSON.stringify({ _sys: 'LEAVE' }));
        }
      } catch {}
    }
    if (this.ws) {
      try {
        this.ws.close(1000, 'CLIENT_LEAVE');
      } catch {}
      this.ws = null;
    }
    this.guests.clear();
    this._outbox = [];
    this._reconnectAttempts = 0;
    this.role = null;
    this.roomKey = '';
    this.roomCode = '';
    this.isVip = false;
    this.vipHostToken = '';
    this.myPeerId = '';
    this._sessionKey = '';
    this._seq = 0;
    this._ready = false;
    this.hasServerMatch = false;
    this.hostStateStored = false;
  }

  async createRoom(retries = 5) {
    this.destroy(false);
    this._intentionalClose = false;
    this.role = 'host';
    this.isVip = false;
    this.myPeerId = makePeerId('host');

    for (let attempt = 0; attempt <= retries; attempt++) {
      const code = randomCode();
      this.roomCode = code;
      this.roomKey = `pub-${code}`;
      try {
        await this._openSocket(true);
        return { code, peerId: this.myPeerId };
      } catch (err) {
        if (err?.code === 4009 && attempt < retries) continue;
        this.destroy(false);
        throw err;
      }
    }
    this.destroy(false);
    throw new Error('تعذر إنشاء غرفة جديدة — حاول مجدداً');
  }

  async joinRoom(rawCode) {
    // Normalize Arabic-Indic (٠-٩) & Persian (۰-۹) digits before stripping non-digits!
    const ascii = String(rawCode || '')
      .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
      .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0));
    const code = ascii.replace(/\D/g, '').slice(0, 6);
    if (code.length !== 6 && code.length !== 4) {
      throw new Error('أدخل كود الغرفة المكون من 6 أرقام');
    }

    this.destroy(false);
    this._intentionalClose = false;
    this.role = 'guest';
    this.isVip = false;
    this.roomCode = code;
    this.roomKey = `pub-${code}`;
    this.myPeerId = makePeerId('g');

    try {
      await this._openSocket(false);
      return { code, peerId: this.myPeerId };
    } catch (err) {
      this.destroy(false);
      throw err;
    }
  }

  async createVipRoomWithKey(inviteKey, hostToken = '') {
    const cleanKey = String(inviteKey || '').trim().replace(/[^a-zA-Z0-9-]/g, '');
    if (!cleanKey) {
      throw new Error('مفتاح غرفة كبار الشخصيات غير صالح');
    }

    this.destroy(false);
    this._intentionalClose = false;
    this.role = 'host';
    this.isVip = true;
    this.vipHostToken = String(hostToken || '');
    this.roomCode = 'VIP';
    this.roomKey = `vip-${cleanKey}`;
    this.myPeerId = makePeerId('vhost');

    try {
      await this._openSocket(true);
      return { inviteKey: cleanKey, peerId: this.myPeerId };
    } catch (err) {
      this.destroy(false);
      throw err;
    }
  }

  async joinVipRoomByInvite(inviteKey) {
    const clean = String(inviteKey || '').trim().replace(/[^a-zA-Z0-9-]/g, '');
    if (!clean) {
      throw new Error('رابط الدعوة غير صالح');
    }

    this.destroy(false);
    this._intentionalClose = false;
    this.role = 'guest';
    this.isVip = true;
    this.roomCode = 'VIP';
    this.roomKey = `vip-${clean}`;
    this.myPeerId = makePeerId('vg');

    try {
      await this._openSocket(false);
      return { inviteKey: clean, peerId: this.myPeerId };
    } catch (err) {
      this.destroy(false);
      throw err;
    }
  }

  _sendRaw(payloadObj) {
    if (this._ready && this.ws && this.ws.readyState === WebSocket.OPEN) {
      try {
        this.ws.send(this._stampEnvelope(payloadObj));
        return true;
      } catch {}
    }
    // Queue object briefly while auto-reconnecting; _seq & _nonce are stamped freshly upon flush!
    if (!this._intentionalClose && this.roomKey && this._outbox.length < 30) {
      this._outbox.push(payloadObj);
      return true;
    }
    return false;
  }

  sendToServer(type, data = {}) {
    return this._sendRaw({ type, data });
  }

  sendToHost(type, data = {}) {
    return this._sendRaw({ type, data });
  }

  sendToGuest(peerId, type, data = {}) {
    return this._sendRaw({ to: peerId, type, data });
  }

  broadcast(type, data = {}, excludePeerId = null) {
    const envelope = excludePeerId
      ? { exclude: excludePeerId, type, data }
      : { type, data };
    return this._sendRaw(envelope);
  }

  kickGuest(peerId, reason = 'الغرفة ممتلئة حالياً') {
    this.guests.delete(peerId);
    this._sendRaw({ _sys: 'KICK', to: peerId, reason });
    // The server reports only the departures the leader did not cause
    this.handlers.onHostGuestLeave?.(peerId, true);
  }
}

export const peerRoom = new PeerRoom();
