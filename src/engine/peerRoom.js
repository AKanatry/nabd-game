import { Peer } from 'peerjs';

const PEER_PREFIX = 'shillatna-v2-';
const VIP_HOST_PREFIX = 'shillatna-vip-host-';

const ICE_CONFIG = {
  iceServers: [
    { urls: 'stun:stun.l.google.com:19302' },
    { urls: 'stun:stun1.l.google.com:19302' },
    { urls: 'stun:stun2.l.google.com:19302' },
  ],
};

function randomCode() {
  return String(Math.floor(1000 + Math.random() * 9000));
}

export class PeerRoom {
  constructor() {
    this.peer = null;
    this.role = null; // 'host' | 'guest'
    this.roomCode = '';
    this.myPeerId = '';
    this.guests = new Map(); // host only: peerId -> DataConnection
    this.hostConn = null; // guest only: DataConnection
    this.handlers = {
      onHostGuestJoin: () => {},
      onHostGuestLeave: () => {},
      onGuestConnected: () => {},
      onGuestDisconnected: () => {},
      onMessage: () => {},
      onError: () => {},
    };
    this._joinTimer = null;
  }

  setHandlers(handlers) {
    this.handlers = { ...this.handlers, ...handlers };
  }

  destroy() {
    clearTimeout(this._joinTimer);
    for (const conn of this.guests.values()) {
      try { conn.close(); } catch {}
    }
    this.guests.clear();
    if (this.hostConn) {
      try { this.hostConn.close(); } catch {}
      this.hostConn = null;
    }
    if (this.peer) {
      try { this.peer.destroy(); } catch {}
      this.peer = null;
    }
    this.role = null;
    this.roomCode = '';
    this.myPeerId = '';
  }

  createRoom(retries = 4) {
    this.destroy();
    this.role = 'host';

    return new Promise((resolve, reject) => {
      const attempt = (left) => {
        const code = randomCode();
        const peerId = `${PEER_PREFIX}${code}`;
        const peer = new Peer(peerId, { debug: 0, config: ICE_CONFIG });
        this.peer = peer;
        let settled = false;

        peer.on('open', (id) => {
          settled = true;
          this.roomCode = code;
          this.myPeerId = id;
          resolve({ code, peerId: id });
        });

        peer.on('connection', (conn) => {
          conn.on('open', () => {
            this.guests.set(conn.peer, conn);
            this.handlers.onHostGuestJoin(conn.peer);
          });
          conn.on('data', (payload) => {
            if (payload && typeof payload === 'object') {
              this.handlers.onMessage(payload, conn.peer);
            }
          });
          conn.on('close', () => {
            if (this.guests.has(conn.peer)) {
              this.guests.delete(conn.peer);
              this.handlers.onHostGuestLeave(conn.peer);
            }
          });
          conn.on('error', () => {
            if (this.guests.has(conn.peer)) {
              this.guests.delete(conn.peer);
              this.handlers.onHostGuestLeave(conn.peer);
            }
          });
        });

        peer.on('error', (err) => {
          if (!settled) {
            peer.destroy();
            if (err.type === 'unavailable-id' && left > 0) {
              attempt(left - 1);
              return;
            }
            settled = true;
            reject(this._formatError(err));
            return;
          }
          this.handlers.onError(this._formatError(err));
        });
      };

      attempt(retries);
    });
  }

  joinRoom(rawCode) {
    const code = String(rawCode || '').replace(/\D/g, '').slice(0, 4);
    if (code.length !== 4) {
      return Promise.reject(new Error('أدخل كود الغرفة المكون من 4 أرقام'));
    }

    this.destroy();
    this.role = 'guest';
    this.roomCode = code;

    return new Promise((resolve, reject) => {
      const peer = new Peer({ debug: 0, config: ICE_CONFIG });
      this.peer = peer;
      let settled = false;

      this._joinTimer = setTimeout(() => {
        if (!settled) {
          settled = true;
          this.destroy();
          reject(new Error('انتهى وقت الاتصال — تأكد أن الغرفة مفتوحة والكود صحيح'));
        }
      }, 12000);

      peer.on('open', (id) => {
        this.myPeerId = id;
        const conn = peer.connect(`${PEER_PREFIX}${code}`, { reliable: true });
        this.hostConn = conn;

        conn.on('open', () => {
          if (!settled) {
            settled = true;
            clearTimeout(this._joinTimer);
            resolve({ code, peerId: id });
          }
          this.handlers.onGuestConnected(id);
        });

        conn.on('data', (payload) => {
          if (payload && typeof payload === 'object') {
            this.handlers.onMessage(payload, 'host');
          }
        });

        conn.on('close', () => {
          if (this.hostConn === conn) {
            this.hostConn = null;
            this.handlers.onGuestDisconnected();
          }
        });

        conn.on('error', (err) => {
          this.handlers.onError(this._formatError(err));
        });
      });

      peer.on('error', (err) => {
        if (!settled) {
          settled = true;
          clearTimeout(this._joinTimer);
          this.destroy();
          reject(this._formatError(err));
          return;
        }
        this.handlers.onError(this._formatError(err));
      });
    });
  }

  // Each VIP passcode holder opens their own dedicated private VIP room
  // with a fresh 4-digit invite token so they can invite non-VIP guests directly.
  createVipRoom(slotId, retries = 4) {
    this.destroy();
    this.role = 'host';

    return new Promise((resolve, reject) => {
      const attempt = (left) => {
        const pin = randomCode();
        const inviteKey = `${slotId}-${pin}`;
        const peerId = `${VIP_HOST_PREFIX}${inviteKey}`;
        const peer = new Peer(peerId, { debug: 0, config: ICE_CONFIG });
        this.peer = peer;
        let settled = false;

        peer.on('open', (id) => {
          settled = true;
          this.roomCode = pin;
          this.myPeerId = id;
          resolve({ inviteKey, pin, peerId: id });
        });

        peer.on('connection', (conn) => {
          conn.on('open', () => {
            this.guests.set(conn.peer, conn);
            this.handlers.onHostGuestJoin(conn.peer);
          });
          conn.on('data', (payload) => {
            if (payload && typeof payload === 'object') {
              this.handlers.onMessage(payload, conn.peer);
            }
          });
          conn.on('close', () => {
            if (this.guests.has(conn.peer)) {
              this.guests.delete(conn.peer);
              this.handlers.onHostGuestLeave(conn.peer);
            }
          });
          conn.on('error', () => {
            if (this.guests.has(conn.peer)) {
              this.guests.delete(conn.peer);
              this.handlers.onHostGuestLeave(conn.peer);
            }
          });
        });

        peer.on('error', (err) => {
          if (!settled) {
            peer.destroy();
            if (err.type === 'unavailable-id' && left > 0) {
              attempt(left - 1);
              return;
            }
            settled = true;
            reject(this._formatError(err));
            return;
          }
          this.handlers.onError(this._formatError(err));
        });
      };

      attempt(retries);
    });
  }

  // Non-VIP invited guest joins a VIP host's room directly via invite link (?vipRoom=vip-1-1234)
  joinVipRoomByInvite(inviteKey) {
    const clean = String(inviteKey || '').trim().replace(/[^a-zA-Z0-9-]/g, '');
    if (!clean) {
      return Promise.reject(new Error('رابط الدعوة غير صالح'));
    }

    this.destroy();
    this.role = 'guest';
    this.roomCode = clean.split('-').pop() || 'VIP';

    return new Promise((resolve, reject) => {
      const peer = new Peer({ debug: 0, config: ICE_CONFIG });
      this.peer = peer;
      let settled = false;

      this._joinTimer = setTimeout(() => {
        if (!settled) {
          settled = true;
          this.destroy();
          reject(new Error('انتهى وقت الاتصال — تأكد أن صاحب غرفة VIP ما زال فاتح الغرفة'));
        }
      }, 12000);

      peer.on('open', (id) => {
        this.myPeerId = id;
        const conn = peer.connect(`${VIP_HOST_PREFIX}${clean}`, { reliable: true });
        this.hostConn = conn;

        conn.on('open', () => {
          if (!settled) {
            settled = true;
            clearTimeout(this._joinTimer);
            resolve({ inviteKey: clean, peerId: id });
          }
          this.handlers.onGuestConnected(id);
        });

        conn.on('data', (payload) => {
          if (payload && typeof payload === 'object') {
            this.handlers.onMessage(payload, 'host');
          }
        });

        conn.on('close', () => {
          if (this.hostConn === conn) {
            this.hostConn = null;
            this.handlers.onGuestDisconnected();
          }
        });

        conn.on('error', (err) => {
          this.handlers.onError(this._formatError(err));
        });
      });

      peer.on('error', (err) => {
        if (!settled) {
          settled = true;
          clearTimeout(this._joinTimer);
          this.destroy();
          reject(this._formatError(err));
          return;
        }
        this.handlers.onError(this._formatError(err));
      });
    });
  }

  sendToHost(type, data = {}) {
    if (this.hostConn && this.hostConn.open) {
      this.hostConn.send({ type, data });
      return true;
    }
    return false;
  }

  sendToGuest(peerId, type, data = {}) {
    const conn = this.guests.get(peerId);
    if (conn && conn.open) {
      conn.send({ type, data });
      return true;
    }
    return false;
  }

  broadcast(type, data = {}, excludePeerId = null) {
    for (const [peerId, conn] of this.guests.entries()) {
      if (peerId === excludePeerId) continue;
      if (conn && conn.open) {
        conn.send({ type, data });
      }
    }
  }

  kickGuest(peerId, reason = 'الغرفة ممتلئة حالياً') {
    const conn = this.guests.get(peerId);
    if (conn) {
      try {
        conn.send({ type: 'KICKED', data: { reason } });
        setTimeout(() => conn.close(), 150);
      } catch {}
      this.guests.delete(peerId);
    }
  }

  _formatError(err) {
    const t = err?.type || '';
    if (t === 'peer-unavailable') return new Error('الغرفة غير موجودة أو أُغلقت — تأكد من الكود');
    if (t === 'network' || t === 'server-error' || t === 'socket-error') {
      return new Error('تعذر الاتصال بخادم الغرف — تحقق من الإنترنت');
    }
    return new Error(err?.message || 'حصل خطأ بالاتصال');
  }
}

export const peerRoom = new PeerRoom();
