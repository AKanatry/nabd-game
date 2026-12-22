import { Peer } from 'peerjs';

const PEER_PREFIX = 'nabd-couple-v1-';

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

export class PeerSync {
  constructor() {
    this.peer = null;
    this.conn = null;
    this.role = null; // 'host' | 'guest'
    this.roomCode = '';
    this.handlers = {
      onConnected: () => {},
      onMessage: () => {},
      onDisconnected: () => {},
      onError: () => {},
    };
    this._joinTimer = null;
  }

  setHandlers(handlers) {
    this.handlers = { ...this.handlers, ...handlers };
  }

  destroy() {
    clearTimeout(this._joinTimer);
    if (this.conn) {
      try { this.conn.close(); } catch {}
      this.conn = null;
    }
    if (this.peer) {
      try { this.peer.destroy(); } catch {}
      this.peer = null;
    }
    this.role = null;
    this.roomCode = '';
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

        peer.on('open', () => {
          settled = true;
          this.roomCode = code;
          resolve(code);
        });

        peer.on('connection', (conn) => {
          if (this.conn && this.conn.open) {
            conn.close();
            return;
          }
          this._wireConnection(conn);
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

      peer.on('open', () => {
        const conn = peer.connect(`${PEER_PREFIX}${code}`, { reliable: true });
        this._wireConnection(conn, () => {
          if (!settled) {
            settled = true;
            clearTimeout(this._joinTimer);
            resolve(code);
          }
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

  _wireConnection(conn, onOpenCb) {
    this.conn = conn;

    conn.on('open', () => {
      if (onOpenCb) onOpenCb();
      this.handlers.onConnected();
    });

    conn.on('data', (payload) => {
      if (payload && typeof payload === 'object') {
        this.handlers.onMessage(payload);
      }
    });

    conn.on('close', () => {
      if (this.conn === conn) {
        this.conn = null;
        this.handlers.onDisconnected();
      }
    });

    conn.on('error', (err) => {
      this.handlers.onError(this._formatError(err));
    });
  }

  send(type, data = {}) {
    if (this.conn && this.conn.open) {
      this.conn.send({ type, data });
      return true;
    }
    return false;
  }

  isConnected() {
    return Boolean(this.conn && this.conn.open);
  }

  _formatError(err) {
    const t = err?.type || '';
    if (t === 'peer-unavailable') {
      return new Error('الغرفة غير موجودة أو أُغلقت — تأكد من الكود');
    }
    if (t === 'network' || t === 'server-error' || t === 'socket-error') {
      return new Error('تعذر الاتصال بخادم الغرف — تحقق من الإنترنت وحاول مجدداً');
    }
    return new Error(err?.message || 'حصل خطأ بالاتصال');
  }
}

export const peerSync = new PeerSync();
