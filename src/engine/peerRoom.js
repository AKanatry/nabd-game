import { Peer } from 'peerjs';

const PEER_PREFIX = 'shillatna-v2-';
const VIP_VAULT_PEER_ID = 'shillatna-vip-vault-room-v1';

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

  // Single Shared VIP Room: automatically joins the live VIP vault if active,
  // or opens and hosts it if you are the first VIP member entering!
  enterSingleVipVault() {
    this.destroy();
    return this._tryJoinFixedVip().catch((err) => {
      if (err && err.isVipEmpty) {
        return this._hostFixedVip();
      }
      throw err;
    });
  }

  _tryJoinFixedVip() {
    this.role = 'guest';
    this.roomCode = 'VIP';
    return new Promise((resolve, reject) => {
      const peer = new Peer({ debug: 0, config: ICE_CONFIG });
      this.peer = peer;
      let settled = false;

      this._joinTimer = setTimeout(() => {
        if (!settled) {
          settled = true;
          this.destroy();
          const e = new Error('VIP_EMPTY');
          e.isVipEmpty = true;
          reject(e);
        }
      }, 4500);

      peer.on('open', (id) => {
        this.myPeerId = id;
        const conn = peer.connect(VIP_VAULT_PEER_ID, { reliable: true });
        this.hostConn = conn;

        conn.on('open', () => {
          if (!settled) {
            settled = true;
            clearTimeout(this._joinTimer);
            resolve({ role: 'guest', peerId: id });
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

        conn.on('error', () => {
          if (!settled) {
            settled = true;
            clearTimeout(this._joinTimer);
            this.destroy();
            const e = new Error('VIP_EMPTY');
            e.isVipEmpty = true;
            reject(e);
          }
        });
      });

      peer.on('error', (err) => {
        if (!settled) {
          settled = true;
          clearTimeout(this._joinTimer);
          this.destroy();
          if (err?.type === 'peer-unavailable') {
            const e = new Error('VIP_EMPTY');
            e.isVipEmpty = true;
            reject(e);
            return;
          }
          reject(this._formatError(err));
        }
      });
    });
  }

  _hostFixedVip() {
    this.destroy();
    this.role = 'host';
    this.roomCode = 'VIP';
    return new Promise((resolve, reject) => {
      const peer = new Peer(VIP_VAULT_PEER_ID, { debug: 0, config: ICE_CONFIG });
      this.peer = peer;
      let settled = false;

      peer.on('open', (id) => {
        settled = true;
        this.myPeerId = id;
        resolve({ role: 'host', peerId: id });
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
          settled = true;
          peer.destroy();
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
