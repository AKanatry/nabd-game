import { DurableObject } from 'cloudflare:workers';

const ROOM_TTL_MS = 3 * 60 * 60 * 1000; // 3 hours max room lifetime
const MAX_PENDING = 60;

export class RoomRelay extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    // Zero-cost edge keepalive: responds to 'PING' with 'PONG' without waking the DO
    this.ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('PING', 'PONG'));

    ctx.blockConcurrencyWhile(async () => {
      this.ctx.storage.sql.exec(`
        CREATE TABLE IF NOT EXISTS room_meta (
          id INTEGER PRIMARY KEY CHECK (id = 1),
          active INTEGER NOT NULL DEFAULT 0,
          host_id TEXT NOT NULL DEFAULT '',
          is_vip INTEGER NOT NULL DEFAULT 0,
          created_at INTEGER NOT NULL DEFAULT 0
        );
        CREATE TABLE IF NOT EXISTS pending_msgs (
          seq INTEGER PRIMARY KEY AUTOINCREMENT,
          from_id TEXT NOT NULL,
          payload TEXT NOT NULL,
          created_at INTEGER NOT NULL
        );
      `);
    });
  }

  _getMeta() {
    const rows = this.ctx.storage.sql
      .exec('SELECT active, host_id, is_vip, created_at FROM room_meta WHERE id = 1')
      .toArray();
    return rows[0] || null;
  }

  _isExpired(meta) {
    if (!meta || meta.active !== 1) return true;
    return Date.now() - Number(meta.created_at || 0) > ROOM_TTL_MS;
  }

  _safeSend(ws, obj) {
    try {
      ws.send(JSON.stringify(obj));
      return true;
    } catch {
      return false;
    }
  }

  _closeSocketsByTag(tag, code = 1000, reason = 'replaced') {
    for (const ws of this.ctx.getWebSockets(tag)) {
      try {
        ws.close(code, reason);
      } catch {}
    }
  }

  _getActiveHostSocket() {
    const hosts = this.ctx.getWebSockets('host');
    return hosts.length > 0 ? hosts[hosts.length - 1] : null;
  }

  _queueForHost(fromId, payloadStr) {
    const countRow = this.ctx.storage.sql.exec('SELECT COUNT(*) AS c FROM pending_msgs').one();
    if (Number(countRow?.c || 0) >= MAX_PENDING) {
      this.ctx.storage.sql.exec(
        'DELETE FROM pending_msgs WHERE seq IN (SELECT seq FROM pending_msgs ORDER BY seq ASC LIMIT 10)'
      );
    }
    this.ctx.storage.sql.exec(
      'INSERT INTO pending_msgs (from_id, payload, created_at) VALUES (?, ?, ?)',
      fromId,
      payloadStr,
      Date.now()
    );
  }

  _flushPendingToHost(hostWs) {
    const rows = this.ctx.storage.sql
      .exec('SELECT seq, payload FROM pending_msgs ORDER BY seq ASC')
      .toArray();
    if (!rows.length) return;
    for (const row of rows) {
      try {
        hostWs.send(row.payload);
      } catch {
        return; // Keep remaining if send fails
      }
    }
    this.ctx.storage.sql.exec('DELETE FROM pending_msgs');
  }

  _closeRoom(reason = 'ROOM_CLOSED') {
    this.ctx.storage.sql.exec(
      'INSERT OR REPLACE INTO room_meta (id, active, host_id, is_vip, created_at) VALUES (1, 0, "", 0, 0)'
    );
    this.ctx.storage.sql.exec('DELETE FROM pending_msgs');
    for (const ws of this.ctx.getWebSockets()) {
      try {
        ws.close(4000, reason);
      } catch {}
    }
  }

  async fetch(request) {
    const upgradeHeader = request.headers.get('Upgrade') || '';
    if (upgradeHeader.toLowerCase() !== 'websocket') {
      const meta = this._getMeta();
      const active = Boolean(meta && !this._isExpired(meta));
      return Response.json({ active });
    }

    const url = new URL(request.url);
    const role = url.searchParams.get('role') === 'host' ? 'host' : 'guest';
    const peerId = String(url.searchParams.get('peerId') || '')
      .replace(/[^a-zA-Z0-9_-]/g, '')
      .slice(0, 48);
    const isCreate = url.searchParams.get('create') === '1';
    const isVip = url.searchParams.get('isVip') === '1' ? 1 : 0;

    if (!peerId) {
      return new Response('Missing peerId', { status: 400 });
    }

    const pair = new WebSocketPair();
    const [client, server] = Object.values(pair);
    const meta = this._getMeta();
    const currentlyActive = Boolean(meta && !this._isExpired(meta));

    if (role === 'host') {
      if (isCreate) {
        const liveHosts = this.ctx.getWebSockets('host');
        if (currentlyActive && meta.host_id && meta.host_id !== peerId && liveHosts.length > 0) {
          // 4-digit room code is actively used by another host — tell caller to pick a fresh code
          server.accept();
          server.close(4009, 'CODE_IN_USE');
          return new Response(null, { status: 101, webSocket: client });
        }

        // Clean any stale previous session and activate fresh room
        this._closeSocketsByTag('host', 4002, 'REPLACED');
        this._closeSocketsByTag('guest', 4000, 'ROOM_RESET');
        this.ctx.storage.sql.exec('DELETE FROM pending_msgs');
        this.ctx.storage.sql.exec(
          'INSERT OR REPLACE INTO room_meta (id, active, host_id, is_vip, created_at) VALUES (1, 1, ?, ?, ?)',
          peerId,
          isVip,
          Date.now()
        );
        await this.ctx.storage.setAlarm(Date.now() + ROOM_TTL_MS);
      } else {
        // Host reconnecting after app-switch / WhatsApp / brief mobile network drop
        if (!currentlyActive || meta.host_id !== peerId) {
          server.accept();
          server.close(4004, 'ROOM_NOT_FOUND');
          return new Response(null, { status: 101, webSocket: client });
        }
        this._closeSocketsByTag('host', 4002, 'RECONNECTED');
      }

      this.ctx.acceptWebSocket(server, ['host', peerId]);
      server.serializeAttachment({ role: 'host', peerId });

      // Tell host which guests are currently connected and flush any messages queued while host was away
      const guestIds = this.ctx
        .getWebSockets('guest')
        .map((g) => g.deserializeAttachment()?.peerId)
        .filter(Boolean);
      this._safeSend(server, { _sys: 'HOST_READY', peerId, guestIds });
      this._flushPendingToHost(server);

      return new Response(null, { status: 101, webSocket: client });
    }

    // --- GUEST CONNECTING ---
    if (!currentlyActive) {
      server.accept();
      server.close(4004, 'ROOM_NOT_FOUND');
      return new Response(null, { status: 101, webSocket: client });
    }

    // Replace any stale socket from the exact same guest peerId (seamless reconnect!)
    this._closeSocketsByTag(peerId, 4002, 'RECONNECTED');

    this.ctx.acceptWebSocket(server, ['guest', peerId]);
    server.serializeAttachment({ role: 'guest', peerId });
    this._safeSend(server, { _sys: 'GUEST_READY', peerId });

    const hostWs = this._getActiveHostSocket();
    const joinNotice = JSON.stringify({ _sys: 'GUEST_JOIN', peerId });
    if (hostWs) {
      try {
        hostWs.send(joinNotice);
      } catch {
        this._queueForHost(peerId, joinNotice);
      }
    } else {
      // Host momentarily in WhatsApp — queue join notice so Host receives it immediately on return!
      this._queueForHost(peerId, joinNotice);
    }

    return new Response(null, { status: 101, webSocket: client });
  }

  async webSocketMessage(ws, message) {
    if (typeof message !== 'string') return;
    if (message === 'PING') return;
    if (message.length > 65536) return;

    let msg;
    try {
      msg = JSON.parse(message);
    } catch {
      return;
    }
    if (!msg || typeof msg !== 'object') return;

    const att = ws.deserializeAttachment() || {};

    if (att.role === 'host') {
      if (msg._sys === 'CLOSE_ROOM') {
        this._closeRoom('ROOM_CLOSED');
        return;
      }

      if (msg._sys === 'KICK' && msg.to) {
        const targets = this.ctx.getWebSockets(String(msg.to));
        for (const t of targets) {
          this._safeSend(t, { type: 'KICKED', data: { reason: msg.reason || 'تعذر الدخول للغرفة' } });
          try {
            t.close(4003, 'KICKED');
          } catch {}
        }
        return;
      }

      const envelope = JSON.stringify({ type: msg.type, data: msg.data || {}, from: 'host' });
      if (msg.to) {
        for (const target of this.ctx.getWebSockets(String(msg.to))) {
          try {
            target.send(envelope);
          } catch {}
        }
      } else {
        const exclude = msg.exclude ? String(msg.exclude) : '';
        for (const g of this.ctx.getWebSockets('guest')) {
          const gAtt = g.deserializeAttachment() || {};
          if (exclude && gAtt.peerId === exclude) continue;
          try {
            g.send(envelope);
          } catch {}
        }
      }
      return;
    }

    // --- GUEST MESSAGE -> RELAY TO HOST ---
    if (att.role === 'guest') {
      if (msg._sys === 'LEAVE') {
        const hostWs = this._getActiveHostSocket();
        const leaveNotice = JSON.stringify({ _sys: 'GUEST_LEAVE', peerId: att.peerId });
        if (hostWs) {
          try { hostWs.send(leaveNotice); } catch {}
        }
        try { ws.close(4001, 'GUEST_LEFT'); } catch {}
        return;
      }

      const envelope = JSON.stringify({ type: msg.type, data: msg.data || {}, from: att.peerId });
      const hostWs = this._getActiveHostSocket();
      if (hostWs) {
        try {
          hostWs.send(envelope);
        } catch {
          this._queueForHost(att.peerId, envelope);
        }
      } else {
        this._queueForHost(att.peerId, envelope);
      }
    }
  }

  async webSocketClose(ws, code) {
    const att = ws.deserializeAttachment() || {};
    // Do NOT notify host if this socket was replaced by a reconnect (4002) or kicked (4003) or already left (4001)
    if (att.role === 'guest' && code !== 4002 && code !== 4003 && code !== 4001 && code !== 4000) {
      const remaining = this.ctx.getWebSockets(att.peerId).filter((s) => s !== ws);
      if (remaining.length === 0) {
        const hostWs = this._getActiveHostSocket();
        if (hostWs) {
          this._safeSend(hostWs, { _sys: 'GUEST_LEAVE', peerId: att.peerId });
        }
      }
    }
  }

  async webSocketError(ws) {
    try {
      ws.close(1011, 'WS_ERROR');
    } catch {}
  }

  async alarm() {
    const meta = this._getMeta();
    if (this._isExpired(meta)) {
      this._closeRoom('ROOM_EXPIRED');
    } else {
      await this.ctx.storage.setAlarm(Date.now() + 60 * 60 * 1000);
    }
  }
}
