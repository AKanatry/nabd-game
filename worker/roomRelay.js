import { parseNumberAnswer } from '../src/shared/scoring.js';
import { DurableObject } from 'cloudflare:workers';
import {
  initServerMatch,
  evaluateServerRound,
  stripAnswersForClient,
  getServerQuestionTime,
  sanitizeServerQuestion,
  claimServerBuzzer,
  submitServerBuzzerAnswer,
  releaseExpiredServerBuzzer,
} from './gameAuthority.js';
import { verifySignedToken } from './tokens.js';

const ROOM_TTL_MS = 3 * 60 * 60 * 1000;
const HOST_RECLAIM_GRACE_MS = 15 * 60 * 1000;
const MAX_PENDING = 60;
const MAX_GUEST_SOCKETS = 20;
const RL_WINDOW_MS = 5000;
const RL_MAX_MSGS_GUEST = 25;
const RL_MIN_MSGS_HOST = 120;
const RL_MSGS_PER_GUEST = 25; // host fan-out (private per-player packets) grows with the room
const MAX_PENDING_AUTH = 30;
const ANSWER_GRACE_MS = 2500;
const HOST_MIGRATE_GRACE_MS = 30000;
const HOST_PING_STALE_MS = 90000; // hidden tabs may only ping once a minute
const HOST_CHECK_EVERY_MS = 20000;
const MAX_AUDIT_ROWS = 500;
const MAX_SEEN_NONCES = 1200;

function randomSessionHex(byteLen = 16) {
  const bytes = new Uint8Array(byteLen);
  crypto.getRandomValues(bytes);
  return Array.from(bytes).map((b) => b.toString(16).padStart(2, '0')).join('');
}

function constantTimeEq(a, b) {
  const sa = String(a || '');
  const sb = String(b || '');
  if (!sa || sa.length !== sb.length) return false;
  let diff = 0;
  for (let i = 0; i < sa.length; i++) {
    diff |= sa.charCodeAt(i) ^ sb.charCodeAt(i);
  }
  return diff === 0;
}

// Messages that ONLY the Server (Durable Object) may emit when Server-Side Game Authority is active
const SERVER_ONLY_TYPES = new Set([
  'REVEAL_SYNC',
  'LIFELINE_RESULT',
  'OPEN_VOTE_SYNC',
  'EXTEND_TIME',
  'BUZZ_LOCKED',
  'BUZZ_REOPEN',
  'HOST_MIGRATED',
]);

export class RoomRelay extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('PING', 'PONG'));
    this._msgRate = new Map();
    this._replayFails = new Map();
    this._seqBySocket = new WeakMap();
    this._seenNonces = new Set();
    this._match = null;
    this._hostState = null;

    ctx.blockConcurrencyWhile(async () => {
      this.ctx.storage.sql.exec(`
        CREATE TABLE IF NOT EXISTS room_meta (
          id INTEGER PRIMARY KEY CHECK (id = 1),
          active INTEGER NOT NULL DEFAULT 0,
          host_id TEXT NOT NULL DEFAULT '',
          is_vip INTEGER NOT NULL DEFAULT 0,
          created_at INTEGER NOT NULL DEFAULT 0,
          last_host_seen INTEGER NOT NULL DEFAULT 0
        );
        CREATE TABLE IF NOT EXISTS pending_msgs (
          seq INTEGER PRIMARY KEY AUTOINCREMENT,
          from_id TEXT NOT NULL,
          payload TEXT NOT NULL,
          created_at INTEGER NOT NULL
        );
        CREATE TABLE IF NOT EXISTS rate_limits (
          bucket TEXT PRIMARY KEY,
          count INTEGER NOT NULL DEFAULT 0,
          expires_at INTEGER NOT NULL DEFAULT 0
        );
        CREATE TABLE IF NOT EXISTS audit_log (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          ts INTEGER NOT NULL,
          event TEXT NOT NULL,
          actor TEXT NOT NULL DEFAULT '',
          detail TEXT NOT NULL DEFAULT ''
        );
        CREATE TABLE IF NOT EXISTS host_backup (
          id INTEGER PRIMARY KEY CHECK (id = 1),
          payload TEXT NOT NULL DEFAULT ''
        );
        CREATE TABLE IF NOT EXISTS match_snapshot (
          id INTEGER PRIMARY KEY CHECK (id = 1),
          payload TEXT NOT NULL DEFAULT ''
        );
        CREATE TABLE IF NOT EXISTS peer_sessions (
          peer_id TEXT PRIMARY KEY,
          session_key TEXT NOT NULL,
          is_orig_host INTEGER NOT NULL DEFAULT 0,
          created_at INTEGER NOT NULL
        );
        CREATE TABLE IF NOT EXISTS seen_nonces (
          nonce TEXT PRIMARY KEY,
          ts INTEGER NOT NULL
        );
      `);
      for (const col of ['last_host_seen', 'host_lost_at', 'locked']) {
        try { this.ctx.storage.sql.exec(`ALTER TABLE room_meta ADD COLUMN ${col} INTEGER NOT NULL DEFAULT 0`); } catch {}
      }

      // Restore active match state across DO hibernation
      const snap = this.ctx.storage.sql.exec('SELECT payload FROM match_snapshot WHERE id = 1').toArray()[0];
      if (snap?.payload) {
        try { this._match = JSON.parse(snap.payload); } catch { this._match = null; }
      }
      const backup = this.ctx.storage.sql.exec('SELECT payload FROM host_backup WHERE id = 1').toArray()[0];
      if (backup?.payload) {
        try { this._hostState = JSON.parse(backup.payload); } catch { this._hostState = null; }
      }
    });
  }

  _persistMatch() {
    try {
      const payload = this._match ? JSON.stringify(this._match) : '';
      this.ctx.storage.sql.exec('INSERT OR REPLACE INTO match_snapshot (id, payload) VALUES (1, ?)', payload);
    } catch {}
  }

  // --- Durable Object Persistent SQLite Audit Log (RPC + internal) ---
  async auditWrite(event, actor = '', detail = '') {
    try {
      this.ctx.storage.sql.exec(
        'INSERT INTO audit_log (ts, event, actor, detail) VALUES (?, ?, ?, ?)',
        Date.now(),
        String(event).slice(0, 64),
        String(actor).slice(0, 48),
        String(detail).slice(0, 240)
      );
      const countRow = this.ctx.storage.sql.exec('SELECT COUNT(*) AS c FROM audit_log').one();
      if (Number(countRow?.c || 0) > MAX_AUDIT_ROWS) {
        this.ctx.storage.sql.exec(
          'DELETE FROM audit_log WHERE id IN (SELECT id FROM audit_log ORDER BY id ASC LIMIT 100)'
        );
      }
    } catch {}
  }

  async auditRead(limit = 50) {
    const safeLimit = Math.max(1, Math.min(200, Math.round(Number(limit) || 50)));
    return this.ctx.storage.sql
      .exec('SELECT id, ts, event, actor, detail FROM audit_log ORDER BY id DESC LIMIT ?', safeLimit)
      .toArray();
  }

  // --- Strongly consistent atomic SQLite rate-limiter RPC ---
  async rlCheck(bucket, maxAttempts) {
    const now = Date.now();
    const rows = this.ctx.storage.sql.exec('SELECT count, expires_at FROM rate_limits WHERE bucket = ?', String(bucket)).toArray();
    const row = rows[0];
    if (!row || Number(row.expires_at) <= now) return { count: 0, blocked: false };
    const count = Number(row.count || 0);
    return { count, blocked: count >= maxAttempts };
  }

  async rlBump(bucket, ttlSeconds) {
    const now = Date.now();
    const rows = this.ctx.storage.sql.exec('SELECT count, expires_at FROM rate_limits WHERE bucket = ?', String(bucket)).toArray();
    const row = rows[0];
    const nextCount = row && Number(row.expires_at) > now ? Number(row.count) + 1 : 1;
    this.ctx.storage.sql.exec('INSERT OR REPLACE INTO rate_limits (bucket, count, expires_at) VALUES (?, ?, ?)', String(bucket), nextCount, now + ttlSeconds * 1000);
    return nextCount;
  }

  // Atomic check-and-count: no await between the read and the write
  async rlHit(bucket, maxAttempts, ttlSeconds) {
    const now = Date.now();
    const row = this.ctx.storage.sql.exec('SELECT count, expires_at FROM rate_limits WHERE bucket = ?', String(bucket)).toArray()[0];
    const count = row && Number(row.expires_at) > now ? Number(row.count) : 0;
    if (count >= maxAttempts) return { count, blocked: true };
    this.ctx.storage.sql.exec('INSERT OR REPLACE INTO rate_limits (bucket, count, expires_at) VALUES (?, ?, ?)', String(bucket), count + 1, now + ttlSeconds * 1000);
    return { count: count + 1, blocked: false };
  }

  async rlRefund(bucket) {
    this.ctx.storage.sql.exec('UPDATE rate_limits SET count = MAX(count - 1, 0) WHERE bucket = ?', String(bucket));
  }

  _setHostState(value) {
    this._hostState = value;
    this.ctx.storage.sql.exec('INSERT OR REPLACE INTO host_backup (id, payload) VALUES (1, ?)', value ? JSON.stringify(value) : '');
  }

  async addReport({ id, text, answer }) {
    this.ctx.storage.sql.exec('CREATE TABLE IF NOT EXISTS question_reports (id TEXT PRIMARY KEY, text TEXT NOT NULL, answer TEXT NOT NULL, count INTEGER NOT NULL, last_at INTEGER NOT NULL)');
    this.ctx.storage.sql.exec(
      'INSERT INTO question_reports (id, text, answer, count, last_at) VALUES (?, ?, ?, 1, ?) ON CONFLICT(id) DO UPDATE SET count = count + 1, last_at = excluded.last_at',
      id, text, answer, Date.now()
    );
    // Keep the table bounded: drop the oldest beyond 2000 distinct questions
    this.ctx.storage.sql.exec('DELETE FROM question_reports WHERE id NOT IN (SELECT id FROM question_reports ORDER BY last_at DESC LIMIT 2000)');
  }

  async listReports(limit = 100) {
    this.ctx.storage.sql.exec('CREATE TABLE IF NOT EXISTS question_reports (id TEXT PRIMARY KEY, text TEXT NOT NULL, answer TEXT NOT NULL, count INTEGER NOT NULL, last_at INTEGER NOT NULL)');
    return this.ctx.storage.sql.exec('SELECT id, text, answer, count, last_at FROM question_reports ORDER BY count DESC, last_at DESC LIMIT ?', Math.max(1, Math.min(500, Number(limit) || 100))).toArray();
  }

  async isRoomActive() {
    return !this._isExpired(this._getMeta());
  }

  async rlClear(bucket) {
    this.ctx.storage.sql.exec('DELETE FROM rate_limits WHERE bucket = ?', String(bucket));
  }

  _getMeta() {
    const rows = this.ctx.storage.sql.exec('SELECT active, host_id, is_vip, created_at, last_host_seen, host_lost_at, locked FROM room_meta WHERE id = 1').toArray();
    return rows[0] || null;
  }

  _isExpired(meta) {
    return !meta || meta.active !== 1 || Date.now() - Number(meta.created_at || 0) > ROOM_TTL_MS;
  }

  _safeSend(ws, obj) {
    try { ws.send(JSON.stringify(obj)); return true; } catch { return false; }
  }

  _broadcastAll(obj, excludePeerId = '') {
    const raw = JSON.stringify(obj);
    for (const ws of this.ctx.getWebSockets()) {
      const att = ws.deserializeAttachment() || {};
      if (att.role === 'pending' || (excludePeerId && att.peerId === excludePeerId)) continue;
      try { ws.send(raw); } catch {}
    }
  }

  _closeSocketsByTag(tag, code = 1000, reason = 'replaced', keep = null) {
    for (const ws of this.ctx.getWebSockets(tag)) {
      if (ws === keep || (ws.deserializeAttachment() || {}).role === 'pending') continue;
      try { ws.close(code, reason); } catch {}
    }
  }

  _closeSocketsByRole(role, code = 1000, reason = 'replaced') {
    for (const ws of this.ctx.getWebSockets()) {
      const att = ws.deserializeAttachment() || {};
      if (att.role === role) {
        try { ws.close(code, reason); } catch {}
      }
    }
  }

  _getActiveHostSocket() {
    const hosts = this.ctx.getWebSockets().filter((ws) => (ws.deserializeAttachment() || {}).role === 'host');
    return hosts.length > 0 ? hosts[hosts.length - 1] : null;
  }

  _getGuestSockets() {
    return this.ctx.getWebSockets().filter((ws) => (ws.deserializeAttachment() || {}).role === 'guest');
  }

  _getSocketsByActorId(targetId) {
    const clean = String(targetId || '');
    if (!clean) return [];
    return this.ctx.getWebSockets().filter((ws) => {
      const att = ws.deserializeAttachment() || {};
      if (att.role === 'pending') return false;
      const actorId = att.isOrigHost ? 'host' : att.peerId;
      return att.peerId === clean || actorId === clean;
    });
  }

  _migrateHost(preferredPeerId = '', removedPlayerId = '') {
    const guests = this._getGuestSockets().filter((g) => !(g.deserializeAttachment() || {}).display);
    if (!guests.length) return false;
    // Prefer active match players over Spectators when auto-migrating leadership
    const activePlayerIds = this._match?.active ? new Set(this._match.players.map((p) => p.id)) : null;
    const eligible = activePlayerIds
      ? guests.filter((g) => {
          const gAtt = g.deserializeAttachment() || {};
          const mapped = gAtt.isOrigHost ? 'host' : gAtt.peerId;
          return activePlayerIds.has(mapped);
        })
      : guests;
    const pool = eligible.length ? eligible : guests;
    const chosen = preferredPeerId
      ? guests.find((g) => {
          const gAtt = g.deserializeAttachment() || {};
          const mapped = gAtt.isOrigHost ? 'host' : gAtt.peerId;
          return gAtt.peerId === preferredPeerId || mapped === preferredPeerId;
        }) || pool[0]
      : pool[0];
    if (!chosen) return false;

    const chosenAtt = chosen.deserializeAttachment() || {};
    const newHostPeerId = chosenAtt.peerId;
    if (!newHostPeerId) return false;
    const newHostActorId = chosenAtt.isOrigHost ? 'host' : newHostPeerId;

    // Demote any existing host sockets if this was a voluntary transfer (preserving isOrigHost & lastSeq!)
    const oldHost = this._getActiveHostSocket();
    if (oldHost && oldHost !== chosen) {
      const oldAtt = oldHost.deserializeAttachment() || {};
      oldHost.serializeAttachment({ ...oldAtt, role: 'guest', peerId: oldAtt.peerId || 'host' });
    }

    chosen.serializeAttachment({ ...chosenAtt, role: 'host', peerId: newHostPeerId });
    this.ctx.storage.sql.exec(
      'UPDATE room_meta SET host_id = ?, last_host_seen = ?, host_lost_at = 0 WHERE id = 1',
      newHostPeerId,
      Date.now()
    );

    if (this._match?.active) {
      this._match.players = this._match.players
        .filter((p) => !removedPlayerId || p.id !== removedPlayerId)
        .map((p) => ({
          ...p,
          isHost: p.id === newHostActorId,
        }));
      this._persistMatch();
    }

    this.auditWrite('host_migrated', newHostActorId, preferredPeerId ? 'manual' : 'auto');
    this._broadcastAll({
      type: 'HOST_MIGRATED',
      from: 'server',
      data: { newHostId: newHostActorId, ...(removedPlayerId ? { removedPlayerId } : {}) },
    });
    if (this._hostState) {
      const { kind, state, elapsedMs, at } = this._hostState;
      this._safeSend(chosen, {
        type: 'HOST_STATE_RESTORE',
        from: 'server',
        data: { kind, state, elapsedMs: elapsedMs + (Date.now() - at), removedPlayerId },
      });
    }
    return true;
  }

  _queueForHost(fromId, payloadStr) {
    const countRow = this.ctx.storage.sql.exec('SELECT COUNT(*) AS c FROM pending_msgs').one();
    if (Number(countRow?.c || 0) >= MAX_PENDING) {
      this.ctx.storage.sql.exec('DELETE FROM pending_msgs WHERE seq IN (SELECT seq FROM pending_msgs ORDER BY seq ASC LIMIT 10)');
    }
    this.ctx.storage.sql.exec('INSERT INTO pending_msgs (from_id, payload, created_at) VALUES (?, ?, ?)', fromId, payloadStr, Date.now());
  }

  _flushPendingToHost(hostWs) {
    const rows = this.ctx.storage.sql.exec('SELECT seq, payload FROM pending_msgs ORDER BY seq ASC').toArray();
    if (!rows.length) return;
    for (const row of rows) { try { hostWs.send(row.payload); } catch { return; } }
    this.ctx.storage.sql.exec('DELETE FROM pending_msgs');
  }

  _closeRoom(reason = 'ROOM_CLOSED') {
    this._match = null;
    this._persistMatch();
    this._setHostState(null);
    this._seenNonces.clear();
    this.ctx.storage.sql.exec('INSERT OR REPLACE INTO room_meta (id, active, host_id, is_vip, created_at, last_host_seen) VALUES (1, 0, "", 0, 0, 0)');
    this.ctx.storage.sql.exec('DELETE FROM pending_msgs');
    this.ctx.storage.sql.exec('DELETE FROM peer_sessions');
    this.ctx.storage.sql.exec('DELETE FROM seen_nonces');
    this.auditWrite('room_closed', 'host', reason);
    for (const ws of this.ctx.getWebSockets()) { try { ws.close(4000, reason); } catch {} }
  }

  _getPeerSession(peerId) {
    const rows = this.ctx.storage.sql
      .exec('SELECT peer_id, session_key, is_orig_host FROM peer_sessions WHERE peer_id = ?', peerId)
      .toArray();
    return rows[0] || null;
  }

  _hasSeenNonce(nonce) {
    if (this._seenNonces.has(nonce)) return true;
    const rows = this.ctx.storage.sql.exec('SELECT 1 FROM seen_nonces WHERE nonce = ? LIMIT 1', nonce).toArray();
    return rows.length > 0;
  }

  _recordNonce(nonce) {
    this._seenNonces.add(nonce);
    if (this._seenNonces.size > MAX_SEEN_NONCES) {
      const first = this._seenNonces.values().next().value;
      this._seenNonces.delete(first);
    }
    try {
      this.ctx.storage.sql.exec('INSERT OR IGNORE INTO seen_nonces (nonce, ts) VALUES (?, ?)', nonce, Date.now());
      const countRow = this.ctx.storage.sql.exec('SELECT COUNT(*) AS c FROM seen_nonces').one();
      if (Number(countRow?.c || 0) > MAX_SEEN_NONCES) {
        this.ctx.storage.sql.exec('DELETE FROM seen_nonces WHERE nonce IN (SELECT nonce FROM seen_nonces ORDER BY ts ASC LIMIT 200)');
      }
    } catch {}
  }

  // --- Layer 2: Hibernation-Safe Nonce + Monotonic Sequence Replay Guard ---
  _validateReplayGuard(ws, att, msg) {
    const seq = Number(msg._seq);
    const nonce = typeof msg._nonce === 'string' ? msg._nonce : '';
    const validNonce = /^[a-zA-Z0-9_-]{8,36}$/.test(nonce);
    const lastSeq = Math.max(Number(att.lastSeq) || 0, this._seqBySocket.get(ws) ?? 0);
    const dupNonce = validNonce ? this._hasSeenNonce(nonce) : false;

    if (!Number.isInteger(seq) || seq <= lastSeq || !validNonce || dupNonce) {
      const fails = (this._replayFails.get(att.peerId) || 0) + 1;
      this._replayFails.set(att.peerId, fails);
      this.auditWrite(
        'replay_rejected',
        att.peerId || 'unknown',
        `seq=${seq} last=${lastSeq} dupNonce=${dupNonce}`
      );
      this._safeSend(ws, { _sys: 'SECURITY_REJECT', reason: 'REPLAY_OR_INVALID_SEQ' });
      if (fails >= 5) {
        try { ws.close(4008, 'REPLAY_DETECTED'); } catch {}
      }
      return false;
    }

    this._seqBySocket.set(ws, seq);
    ws.serializeAttachment({ ...att, lastSeq: seq });
    this._recordNonce(nonce);
    return true;
  }

  // --- Layer 1: Authoritative Server-Side Round Reveal ---
  _triggerServerReveal() {
    const m = this._match;
    if (!m || !m.active || m.phase !== 'question') return;
    const roundIndex = m.currentIndex;
    const result = evaluateServerRound(m);
    if (!result) return;
    m.history = [...(m.history || []), result].slice(-40);
    this._persistMatch();
    this.auditWrite('round_revealed', 'server', `round=${roundIndex} type=${result.type}`);
    this._broadcastAll({
      type: 'REVEAL_SYNC',
      from: 'server',
      data: {
        roundIndex,
        players: m.players,
        answers: m.answers,
        result,
        serverVerified: true,
      },
    });
  }

  _allActiveAnswered(m) {
    const active = m.players.filter((p) => !p.eliminated);
    return active.length > 0 && active.every((p) => m.answers[p.id] !== undefined);
  }

  async fetch(request) {
    if ((request.headers.get('Upgrade') || '').toLowerCase() !== 'websocket') {
      const meta = this._getMeta();
      return Response.json({ active: Boolean(meta && !this._isExpired(meta)) });
    }
    const url = new URL(request.url);
    const params = {
      wantRole: url.searchParams.get('role') === 'host' ? 'host' : 'guest',
      peerId: String(url.searchParams.get('peerId') || '').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 48),
      isCreate: url.searchParams.get('create') === '1',
      isVip: url.searchParams.get('isVip') === '1' ? 1 : 0,
      roomKey: String(url.searchParams.get('roomKey') || ''),
    };
    if (!params.peerId) return new Response('Missing peerId', { status: 400 });

    const pair = new WebSocketPair();
    const [client, server] = Object.values(pair);

    if (url.searchParams.get('auth') === 'msg') {
      // Hold the socket as 'pending' (receives nothing) until its AUTH message arrives
      const waiting = this.ctx.getWebSockets().filter((w) => (w.deserializeAttachment() || {}).role === 'pending');
      // Evict the longest-waiting socket rather than refusing: real clients send AUTH at once
      if (waiting.length >= MAX_PENDING_AUTH) {
        const oldest = waiting.reduce((a, b) => ((a.deserializeAttachment()?.since || 0) <= (b.deserializeAttachment()?.since || 0) ? a : b));
        try { oldest.close(4010, 'ROOM_BUSY'); } catch {}
      }
      this.ctx.acceptWebSocket(server, [params.peerId]);
      server.serializeAttachment({ ...params, role: 'pending', lastSeq: 0, since: Date.now() });
    } else {
      // Legacy clients: credentials still arrive in the URL
      await this._admit(server, params, {
        sessionKey: url.searchParams.get('sessionKey'),
        hostToken: url.searchParams.get('hostToken'),
      }, { legacy: true });
    }
    return new Response(null, { status: 101, webSocket: client });
  }

  async _isValidVipHost(roomKey, hostToken) {
    const inviteKey = roomKey.slice(4);
    const prefix = this.env.ENV_NAME === 'staging' ? 'stg:invite:' : 'invite:';
    const invRaw = await this.env.SHILLATNA_VIP_KV.get(`${prefix}${inviteKey}`);
    if (!invRaw) return false;
    const verified = await verifySignedToken(String(hostToken || ''), this.env.HMAC_SECRET);
    const invData = JSON.parse(invRaw);
    return Boolean(
      verified && verified.role === 'host' && verified.inviteKey === inviteKey &&
      (!invData.activeHostJti || verified.jti === invData.activeHostJti)
    );
  }

  async _admit(server, params, creds, { legacy = false } = {}) {
    const { peerId, isCreate, isVip, roomKey } = params;
    let role = params.wantRole;
    const providedSessionKey = String(creds.sessionKey || '').trim().slice(0, 64);
    const reject = (code, reason) => {
      if (legacy) server.accept();
      server.close(code, reason);
    };
    const accept = (attachment) => {
      if (legacy) this.ctx.acceptWebSocket(server, [peerId]);
      server.serializeAttachment(attachment);
    };

    // In deferred mode the Worker has not checked the VIP host token yet
    if (!legacy && role === 'host' && roomKey.startsWith('vip-') && !(await this._isValidVipHost(roomKey, creds.hostToken))) {
      return reject(4004, 'VIP_HOST_UNAUTHORIZED');
    }

    const meta = this._getMeta();
    const now = Date.now();
    const currentlyActive = Boolean(meta && !this._isExpired(meta));
    const knownSess = this._getPeerSession(peerId);
    const ownsSession = Boolean(knownSess && constantTimeEq(providedSessionKey, knownSess.session_key));

    // Leadership may have moved while this device was away: follow the server's record
    if (!isCreate && currentlyActive && ownsSession) {
      role = meta.host_id === peerId ? 'host' : 'guest';
    }
    const hasMatch = () => Boolean(this._match && (this._match.active || this._match.finished));

    if (role === 'host') {
      let issuedSessionKey = '';
      let isOrigHost = true;
      if (isCreate) {
        const liveHost = this._getActiveHostSocket();
        const hostRecentlySeen = now - Number(meta?.last_host_seen || meta?.created_at || 0) < HOST_RECLAIM_GRACE_MS;
        if (currentlyActive && meta.host_id && meta.host_id !== peerId && (liveHost || hostRecentlySeen)) {
          this.auditWrite('room_hijack_blocked', peerId, `existingHost=${meta.host_id}`);
          return reject(4009, 'CODE_IN_USE');
        }
        this._match = null;
        this._persistMatch();
        this._setHostState(null);
        this._seenNonces.clear();
        this._closeSocketsByRole('host', 4002, 'REPLACED');
        this._closeSocketsByRole('guest', 4000, 'ROOM_RESET');
        this.ctx.storage.sql.exec('DELETE FROM pending_msgs');
        this.ctx.storage.sql.exec('DELETE FROM peer_sessions');
        this.ctx.storage.sql.exec('DELETE FROM seen_nonces');
        issuedSessionKey = randomSessionHex(16);
        this.ctx.storage.sql.exec(
          'INSERT OR REPLACE INTO peer_sessions (peer_id, session_key, is_orig_host, created_at) VALUES (?, ?, 1, ?)',
          peerId,
          issuedSessionKey,
          now
        );
        this.ctx.storage.sql.exec('INSERT OR REPLACE INTO room_meta (id, active, host_id, is_vip, created_at, last_host_seen) VALUES (1, 1, ?, ?, ?, ?)', peerId, isVip, now, now);
        await this.ctx.storage.setAlarm(now + ROOM_TTL_MS);
        this._alarmAt = now + ROOM_TTL_MS;
        this.auditWrite('room_created', peerId, isVip ? 'vip' : 'public');
      } else {
        if (!currentlyActive || meta.host_id !== peerId) return reject(4004, 'ROOM_NOT_FOUND');
        if (knownSess && !ownsSession) {
          this.auditWrite('peer_hijack_blocked', peerId, 'host_reconnect_bad_key');
          return reject(4003, 'PEER_IMPERSONATION_BLOCKED');
        }
        issuedSessionKey = knownSess?.session_key || randomSessionHex(16);
        isOrigHost = knownSess ? knownSess.is_orig_host === 1 : true;
        this._closeSocketsByRole('host', 4002, 'RECONNECTED');
        this.ctx.storage.sql.exec('UPDATE room_meta SET last_host_seen = ?, host_lost_at = 0 WHERE id = 1', now);
      }
      accept({ role: 'host', peerId, isOrigHost, lastSeq: 0 });
      const guestIds = this._getGuestSockets()
        .map((g) => {
          const gAtt = g.deserializeAttachment() || {};
          return gAtt.isOrigHost ? 'host' : gAtt.peerId;
        })
        .filter(Boolean);
      this._safeSend(server, {
        _sys: 'HOST_READY', peerId, sessionKey: issuedSessionKey, guestIds, serverAuthority: true, hostBackup: true,
        hasMatch: hasMatch(), locked: Boolean(meta && !isCreate && meta.locked),
      });
      this._sendSnapshot(server, isOrigHost ? 'host' : peerId);
      this._flushPendingToHost(server);
      return;
    }

    if (!currentlyActive) return reject(4004, 'ROOM_NOT_FOUND');

    // Cryptographic Per-Peer Session Binding: allow demoted original host to reconnect with valid sessionKey,
    // while strictly blocking unauthenticated guests from claiming reserved host prefixes!
    const isDemotedOrigHost = Boolean(ownsSession && knownSess.is_orig_host === 1);
    if (!isDemotedOrigHost && (peerId === 'host' || /^(host-|vhost-)/i.test(peerId))) {
      this.auditWrite('peer_impersonation_blocked', peerId, 'guest_claimed_host_prefix');
      return reject(4003, 'INVALID_PEER_ID');
    }

    let issuedSessionKey = '';
    if (knownSess) {
      if (!ownsSession) {
        this.auditWrite('peer_hijack_blocked', peerId, 'guest_bad_session_key');
        return reject(4003, 'PEER_IMPERSONATION_BLOCKED');
      }
      issuedSessionKey = knownSess.session_key;
    } else {
      if (meta.locked) return reject(4011, 'ROOM_LOCKED');
      if (this._getGuestSockets().length >= MAX_GUEST_SOCKETS) return reject(4010, 'ROOM_FULL');
      issuedSessionKey = randomSessionHex(16);
      this.ctx.storage.sql.exec(
        'INSERT INTO peer_sessions (peer_id, session_key, is_orig_host, created_at) VALUES (?, ?, 0, ?)',
        peerId,
        issuedSessionKey,
        now
      );
    }

    this._closeSocketsByTag(peerId, 4002, 'RECONNECTED', server);
    accept({ role: 'guest', peerId, isOrigHost: isDemotedOrigHost, lastSeq: 0 });
    const joinActorId = isDemotedOrigHost ? 'host' : peerId;
    this._safeSend(server, { _sys: 'GUEST_READY', peerId: joinActorId, sessionKey: issuedSessionKey, serverAuthority: true, hostBackup: true });
    this._sendSnapshot(server, joinActorId);
    const hostWs = this._getActiveHostSocket();
    const joinNotice = JSON.stringify({ _sys: 'GUEST_JOIN', peerId: joinActorId });
    if (hostWs) { try { hostWs.send(joinNotice); } catch { this._queueForHost(joinActorId, joinNotice); } }
    else this._queueForHost(joinActorId, joinNotice);
  }

  // Full match state for a (re)connecting device, so nobody is stuck on a missed broadcast
  _sendSnapshot(ws, actorId) {
    const m = this._match;
    if (!m || (!m.active && !m.finished)) return;
    const reveal = m.phase === 'reveal';
    const clock = m.buzzerHolder && m.buzzerPausedAt ? m.buzzerPausedAt : Date.now();
    const elapsed = Math.floor((clock - (m.roundStartedAt || clock)) / 1000);
    const answers = reveal
      ? m.answers
      : Object.fromEntries(Object.entries(m.answers).map(([id, a]) => [id, id === actorId ? a : { value: '__locked__', timeMs: 0 }]));
    this._safeSend(ws, {
      type: 'MATCH_SNAPSHOT',
      from: 'server',
      data: {
        matchId: m.matchId || '',
        finished: Boolean(m.finished),
        isSpectator: !m.players.some((p) => p.id === actorId),
        gameMode: m.gameMode,
        customTimerSec: m.customTimerSec,
        isVip: m.isVip, isCompat: m.isCompat, isKids: m.isKids, isEnglish: m.isEnglish, isMostLikely: m.isMostLikely,
        deck: stripAnswersForClient(m.deck),
        players: m.players,
        currentIndex: m.currentIndex,
        phase: m.phase,
        roundDurationSec: m.roundDurationSec,
        remainingSec: Math.max(0, m.roundDurationSec - elapsed),
        answers,
        openVotes: m.openVotes,
        personalDoubles: m.personalDoubles,
        fiftyEliminated: m.fifty?.[actorId] || [],
        customUsed: m.customCountByPlayer?.[actorId] || 0,
        buzzerHolder: m.buzzerHolder,
        buzzerLockedOut: m.buzzerLockedOut,
        buzzerPenalties: m.buzzerPenalties,
        buzzerRemainingMs: m.buzzerHolder ? Math.max(0, m.buzzerDeadline - Date.now()) : 0,
        lastRoundResult: reveal ? m.lastRoundResult : null,
        history: m.history || [],
      },
    });
  }

  _roundDeadline(m) {
    return (m.roundStartedAt || Date.now()) + (m.roundDurationSec || 15) * 1000 + ANSWER_GRACE_MS;
  }

  // One Durable Object alarm drives room expiry, round/buzzer deadlines and absent-host handover
  async _scheduleAlarm() {
    const meta = this._getMeta();
    if (!meta || meta.active !== 1) return;
    const now = Date.now();
    const times = [Number(meta.created_at) + ROOM_TTL_MS + 1];
    const m = this._match;
    if (m?.active && m.phase === 'question') {
      times.push(m.buzzerHolder && m.buzzerDeadline ? m.buzzerDeadline + 900 : this._roundDeadline(m));
    }
    if ((m?.active || m?.finished || this._hostState) && this.ctx.getWebSockets().length) {
      if (Number(meta.host_lost_at) > 0) {
        times.push(Number(meta.host_lost_at) + HOST_MIGRATE_GRACE_MS);
      } else if (!meta.is_vip) {
        if (!this._hostCheckAt || this._hostCheckAt <= now) this._hostCheckAt = now + HOST_CHECK_EVERY_MS;
        times.push(this._hostCheckAt);
      }
    }
    const next = Math.max(now + 250, Math.min(...times));
    if (next === this._alarmAt) return;
    this._alarmAt = next;
    await this.ctx.storage.setAlarm(next);
  }

  async webSocketMessage(ws, message) {
    if (typeof message !== 'string' || message === 'PING' || message.length > 65536) return;
    const att = ws.deserializeAttachment() || {};

    if (att.role === 'pending') {
      let auth = null;
      try { auth = JSON.parse(message); } catch {}
      if (auth?._sys !== 'AUTH') { try { ws.close(4003, 'AUTH_REQUIRED'); } catch {} return; }
      if (att.authStarted) return;
      ws.serializeAttachment({ ...att, authStarted: true });
      await this._admit(ws, att, auth);
      await this._scheduleAlarm();
      return;
    }
    await this._handleMessage(ws, message, att);
    await this._scheduleAlarm();
  }

  async _handleMessage(ws, message, att) {

    // Enforce burst rate limits on BOTH Guests (25/5s) and Hosts (60/5s) to block DoS floods!
    {
      const now = Date.now();
      const maxAllowed = att.role === 'host'
        ? Math.max(RL_MIN_MSGS_HOST, 60 + this._getGuestSockets().length * RL_MSGS_PER_GUEST)
        : RL_MAX_MSGS_GUEST;
      const key = att.peerId || 'unknown';
      const entry = this._msgRate.get(key) || { start: now, count: 0 };
      if (now - entry.start > RL_WINDOW_MS) { entry.start = now; entry.count = 1; } else { entry.count += 1; }
      this._msgRate.set(key, entry);
      if (entry.count > maxAllowed) {
        this.auditWrite('rate_limited', key, `role=${att.role} count=${entry.count}`);
        try { ws.close(4008, 'RATE_LIMITED'); } catch {}
        return;
      }
    }

    let msg;
    try { msg = JSON.parse(message); } catch { return; }
    if (!msg || typeof msg !== 'object') return;

    // Handle system lifecycle packets before replay validation
    if (att.role === 'host' && msg._sys === 'CLOSE_ROOM') {
      this._closeRoom('ROOM_CLOSED');
      return;
    }
    if (att.role === 'host' && msg._sys === 'LEAVE_KEEP_ROOM') {
      const leavingId = att.isOrigHost ? 'host' : att.peerId;
      const migrated = this._migrateHost('', leavingId);
      if (!migrated) {
        this._closeRoom('ROOM_CLOSED');
        return;
      }
      if (this._match?.active) {
        const wasBuzzerHolder = this._match.buzzerHolder === leavingId;
        this._match.players = this._match.players.filter((p) => p.id !== leavingId);
        if (wasBuzzerHolder) {
          const pauseShift = this._match.buzzerPausedAt ? Math.max(0, Date.now() - this._match.buzzerPausedAt) : 0;
          this._match.roundStartedAt = (this._match.roundStartedAt || Date.now()) + pauseShift;
          this._match.buzzerHolder = null;
          this._match.buzzerPausedAt = 0;
          this._match.buzzerDeadline = 0;
        }
        this._persistMatch();
        if (this._match.phase === 'question') {
          if (wasBuzzerHolder && this._match.gameMode === 'buzzer') {
            const activeIds = this._match.players.filter((p) => !p.eliminated).map((p) => p.id);
            const allLocked = activeIds.length === 0 || activeIds.every((id) => (this._match.buzzerLockedOut || []).includes(id));
            if (allLocked) this._triggerServerReveal();
            else {
              this._broadcastAll({
                type: 'BUZZ_REOPEN',
                from: 'server',
                data: {
                  roundIndex: this._match.currentIndex,
                  failedId: leavingId,
                  lockedOut: this._match.buzzerLockedOut || [],
                  penalties: this._match.buzzerPenalties || {},
                },
              });
            }
          } else if (this._allActiveAnswered(this._match)) {
            this._triggerServerReveal();
          }
        }
      }
      try { ws.close(4001, 'HOST_LEFT_MIGRATED'); } catch {}
      return;
    }
    if (att.role === 'guest' && msg._sys === 'LEAVE') {
      const leavingActorId = att.isOrigHost ? 'host' : att.peerId;
      if (this._match?.active) {
        const wasBuzzerHolder = this._match.buzzerHolder === leavingActorId;
        this._match.players = this._match.players.filter((p) => p.id !== leavingActorId && p.id !== att.peerId);
        if (wasBuzzerHolder) {
          const pauseShift = this._match.buzzerPausedAt ? Math.max(0, Date.now() - this._match.buzzerPausedAt) : 0;
          this._match.roundStartedAt = (this._match.roundStartedAt || Date.now()) + pauseShift;
          this._match.buzzerHolder = null;
          this._match.buzzerPausedAt = 0;
          this._match.buzzerDeadline = 0;
        }
        this._persistMatch();
        if (this._match.phase === 'question') {
          if (wasBuzzerHolder && this._match.gameMode === 'buzzer') {
            const activeIds = this._match.players.filter((p) => !p.eliminated).map((p) => p.id);
            const allLocked = activeIds.length === 0 || activeIds.every((id) => (this._match.buzzerLockedOut || []).includes(id));
            if (allLocked) this._triggerServerReveal();
            else {
              this._broadcastAll({
                type: 'BUZZ_REOPEN',
                from: 'server',
                data: {
                  roundIndex: this._match.currentIndex,
                  failedId: leavingActorId,
                  lockedOut: this._match.buzzerLockedOut || [],
                  penalties: this._match.buzzerPenalties || {},
                },
              });
            }
          } else if (this._allActiveAnswered(this._match)) {
            this._triggerServerReveal();
          }
        }
      }
      const hostWs = this._getActiveHostSocket();
      if (hostWs) { try { hostWs.send(JSON.stringify({ _sys: 'GUEST_LEAVE', peerId: leavingActorId, intentional: true })); } catch {} }
      try { ws.close(4001, 'GUEST_LEFT'); } catch {}
      return;
    }

    // Layer 2: Enforce Nonce + Monotonic Sequence on ALL application & control packets
    if (!this._validateReplayGuard(ws, att, msg)) return;

    if (att.role === 'host' && msg._sys === 'LOCK_ROOM') {
      const locked = msg.locked ? 1 : 0;
      this.ctx.storage.sql.exec('UPDATE room_meta SET locked = ? WHERE id = 1', locked);
      this._safeSend(ws, { _sys: 'ROOM_LOCK', locked: Boolean(locked) });
      return;
    }
    if (att.role === 'host' && msg._sys === 'END_MATCH') {
      this._match = null;
      this._persistMatch();
      this._setHostState(null);
      return;
    }
    if (msg.type === 'DISPLAY_MODE') {
      // A TV screen must never inherit leadership
      if (att.role === 'guest') ws.serializeAttachment({ ...att, display: true });
      return;
    }
    if (msg.type === 'HOST_STATE') {
      // Secret game state: stored for a future host, never relayed to anyone else
      const data = msg.data;
      if (att.role === 'host' && (data?.kind === 'spy' || data?.kind === 'taboo') && data.state) {
        this._setHostState({ kind: data.kind, state: data.state, elapsedMs: Number(data.elapsedMs) || 0, at: Date.now() });
      }
      return;
    }

    if (att.role === 'host' && msg._sys === 'KICK' && msg.to) {
      const targetId = String(msg.to);
      const selfActorId = att.isOrigHost ? 'host' : att.peerId;
      if (targetId === att.peerId || targetId === selfActorId) return;
      this.auditWrite('guest_kicked', att.peerId, `target=${targetId}`);
      const targets = this._getSocketsByActorId(targetId).filter((t) => t !== ws);
      const removedIds = new Set([targetId]);
      for (const t of targets) {
        const tAtt = t.deserializeAttachment() || {};
        if (tAtt.peerId) {
          removedIds.add(tAtt.peerId);
          try { this.ctx.storage.sql.exec('DELETE FROM peer_sessions WHERE peer_id = ?', tAtt.peerId); } catch {}
        }
        if (tAtt.isOrigHost) removedIds.add('host');
        this._safeSend(t, { type: 'KICKED', data: { reason: msg.reason || 'تعذر الدخول للغرفة' } });
        try { t.close(4003, 'KICKED'); } catch {}
      }
      try {
        this.ctx.storage.sql.exec('DELETE FROM peer_sessions WHERE peer_id = ?', targetId);
        if (targetId === 'host' && !att.isOrigHost) {
          this.ctx.storage.sql.exec('DELETE FROM peer_sessions WHERE is_orig_host = 1');
        }
      } catch {}
      if (this._match?.active) {
        const wasBuzzerHolder = removedIds.has(this._match.buzzerHolder);
        this._match.players = this._match.players.filter((p) => !removedIds.has(p.id));
        if (wasBuzzerHolder) {
          const pauseShift = this._match.buzzerPausedAt ? Math.max(0, Date.now() - this._match.buzzerPausedAt) : 0;
          this._match.roundStartedAt = (this._match.roundStartedAt || Date.now()) + pauseShift;
          this._match.buzzerHolder = null;
          this._match.buzzerPausedAt = 0;
          this._match.buzzerDeadline = 0;
        }
        this._persistMatch();
        if (this._match.phase === 'question') {
          if (wasBuzzerHolder && this._match.gameMode === 'buzzer') {
            const activeIds = this._match.players.filter((p) => !p.eliminated).map((p) => p.id);
            const allLocked = activeIds.length === 0 || activeIds.every((id) => (this._match.buzzerLockedOut || []).includes(id));
            if (allLocked) this._triggerServerReveal();
            else {
              this._broadcastAll({
                type: 'BUZZ_REOPEN',
                from: 'server',
                data: {
                  roundIndex: this._match.currentIndex,
                  failedId: targetId,
                  lockedOut: this._match.buzzerLockedOut || [],
                  penalties: this._match.buzzerPenalties || {},
                },
              });
            }
          } else if (this._allActiveAnswered(this._match)) {
            this._triggerServerReveal();
          }
        }
      }
      return;
    }

    const type = String(msg.type || '');
    const data = msg.data && typeof msg.data === 'object' ? msg.data : {};
    // Derive actorId strictly from server-verified socket attachment (immune to client peerId spoofing!)
    const actorId = att.isOrigHost ? 'host' : att.peerId;

    if (type === 'TRANSFER_HOST' && att.role === 'host' && data.targetId) {
      this._migrateHost(String(data.targetId));
      return;
    }

    // Layer 1: Block ANY client (including malicious Host!) from forging server-authoritative events
    if (SERVER_ONLY_TYPES.has(type)) {
      this.auditWrite('forged_authority_blocked', actorId, `type=${type}`);
      this._safeSend(ws, { _sys: 'SECURITY_REJECT', reason: 'SERVER_AUTHORITY_ONLY', type });
      return;
    }

    // --- Layer 1B: Atomic Server-Authoritative Buzzer Mode ---
    if (type === 'BUZZ_CLAIM' && this._match?.active && this._match.phase === 'question' && this._match.gameMode === 'buzzer') {
      const m = this._match;
      if (typeof data.roundIndex === 'number' && data.roundIndex !== m.currentIndex) return;
      const claim = claimServerBuzzer(m, actorId);
      if (!claim) return;
      this._persistMatch();
      this._broadcastAll({
        type: 'BUZZ_LOCKED',
        from: 'server',
        data: { roundIndex: m.currentIndex, ...claim },
      });
      return;
    }

    if (type === 'BUZZ_ANSWER' && this._match?.active && this._match.phase === 'question' && this._match.gameMode === 'buzzer') {
      const m = this._match;
      if (typeof data.roundIndex === 'number' && data.roundIndex !== m.currentIndex) return;
      const outcome = submitServerBuzzerAnswer(m, actorId, data.value);
      if (!outcome) return;
      this._persistMatch();
      if (outcome.resolved) {
        this._triggerServerReveal();
      } else {
        this._broadcastAll({
          type: 'BUZZ_REOPEN',
          from: 'server',
          data: {
            roundIndex: m.currentIndex,
            failedId: outcome.failedId,
            lockedOut: outcome.lockedOut,
            penalties: m.buzzerPenalties,
          },
        });
      }
      return;
    }

    if (type === 'BUZZ_TIMEOUT' && this._match?.active && this._match.phase === 'question' && this._match.gameMode === 'buzzer') {
      const m = this._match;
      if (typeof data.roundIndex === 'number' && data.roundIndex !== m.currentIndex) return;
      const released = releaseExpiredServerBuzzer(m);
      if (!released) return;
      this._persistMatch();
      if (released.resolved) {
        this._triggerServerReveal();
      } else {
        this._broadcastAll({
          type: 'BUZZ_REOPEN',
          from: 'server',
          data: {
            roundIndex: m.currentIndex,
            failedId: released.failedId,
            lockedOut: released.lockedOut,
            penalties: m.buzzerPenalties || {},
          },
        });
      }
      return;
    }

    // --- Layer 1: Authoritative Match Lifecycle inside Durable Object ---
    if (type === 'START_MATCH' && att.role === 'host') {
      this._setHostState(null);
      this._match = initServerMatch(data);
      this._match.matchId = randomSessionHex(8);
      this._persistMatch();
      this.auditWrite('match_started', 'host', `players=${this._match.players.length} rounds=${this._match.deck.length}`);
      const safeDeck = stripAnswersForClient(this._match.deck);
      this._broadcastAll({
        type: 'START_MATCH',
        from: 'server',
        data: {
          deck: safeDeck,
          matchId: this._match.matchId,
          players: this._match.players,
          gameMode: this._match.gameMode,
          customTimerSec: this._match.customTimerSec,
          serverAuthority: true,
        },
      });
      return;
    }

    if (type === 'SUBMIT_ANSWER' && this._match?.active && this._match.phase === 'question') {
      const m = this._match;
      if (typeof data.roundIndex === 'number' && data.roundIndex !== m.currentIndex) return;
      const player = m.players.find((p) => p.id === actorId);
      if (!player || player.eliminated || m.answers[actorId] !== undefined) return;
      // The server owns the clock: answers after the deadline are refused
      if (Date.now() > this._roundDeadline(m)) { this._triggerServerReveal(); return; }

      const q = m.deck[m.currentIndex];
      if (!q) return;
      if (m.gameMode === 'buzzer' && q.type === 'trivia') return;
      let cleanVal = '';
      if (q.type === 'number') {
        cleanVal = String(parseNumberAnswer(data.value) ?? '');
      } else if (q.type === 'open') {
        cleanVal = String(data.value ?? '').replace(/[\u0000-\u001F\u007F]/g, '').trim().slice(0, 90);
      } else {
        const rawVal = String(data.value ?? '');
        const validIds = new Set(q.type === 'who' ? m.players.map((p) => p.id) : (q.options || []));
        cleanVal = rawVal === '' ? '' : (validIds.has(rawVal) ? rawVal : '');
      }

      const elapsedMs = Math.max(250, Date.now() - (m.roundStartedAt || Date.now()));
      m.answers[actorId] = { value: cleanVal, timeMs: elapsedMs };
      this._persistMatch();

      this._broadcastAll({
        type: 'ANSWER_COUNT',
        from: 'server',
        data: { roundIndex: m.currentIndex, answeredIds: Object.keys(m.answers) },
      });

      if (this._allActiveAnswered(m)) {
        this._triggerServerReveal();
      }
      return;
    }

    if (type === 'FORCE_REVEAL' && att.role === 'host' && this._match?.active && this._match.phase === 'question') {
      if (typeof data.roundIndex === 'number' && data.roundIndex !== this._match.currentIndex) return;
      this._triggerServerReveal();
      return;
    }

    if (type === 'USE_LIFELINE' && this._match?.active && this._match.phase === 'question') {
      const m = this._match;
      if (typeof data.roundIndex === 'number' && data.roundIndex !== m.currentIndex) return;
      const kind = String(data.kind || '');
      const player = m.players.find((p) => p.id === actorId);
      if (!player || player.eliminated || !player.lifelines?.[kind]) return;

      const q = m.deck[m.currentIndex];
      if (kind === 'fifty') {
        if (!q || q.type !== 'trivia' || !Array.isArray(q.options) || q.options.length < 4) return;
        const wrong = q.options.filter((o) => o !== q.answer);
        const eliminated = [...wrong].sort(() => Math.random() - 0.5).slice(0, 2);
        player.lifelines.fifty = false;
        m.fifty = { ...(m.fifty || {}), [actorId]: eliminated };
        this._persistMatch();
        this._safeSend(ws, {
          type: 'LIFELINE_RESULT',
          from: 'server',
          data: { kind: 'fifty', playerId: actorId, roundIndex: m.currentIndex, eliminated },
        });
        return;
      }

      if (kind === 'time') {
        player.lifelines.time = false;
        m.roundDurationSec = (m.roundDurationSec || 15) + 10;
        this._persistMatch();
        this._broadcastAll({
          type: 'EXTEND_TIME',
          from: 'server',
          data: { roundIndex: m.currentIndex, addedSec: 10, byName: player.name, playerId: actorId },
        });
        return;
      }

      if (kind === 'double') {
        if (m.personalDoubles[actorId]) return;
        player.lifelines.double = false;
        m.personalDoubles[actorId] = true;
        this._persistMatch();
        this._broadcastAll({
          type: 'LIFELINE_RESULT',
          from: 'server',
          data: { kind: 'double', playerId: actorId, roundIndex: m.currentIndex, byName: player.name },
        });
        return;
      }
      return;
    }

    if (type === 'OPEN_VOTE' && this._match?.active && this._match.phase === 'reveal') {
      const m = this._match;
      const curQ = m.deck[m.currentIndex];
      const voter = m.players.find((p) => p.id === actorId && !p.eliminated);
      if (!curQ || curQ.type !== 'open' || !voter) return;
      const targetId = String(data.targetId || '');
      if (m.openVotes[actorId] || targetId === actorId) return;
      const target = m.players.find((p) => p.id === targetId);
      if (!target) return;
      m.openVotes[actorId] = targetId;
      target.score += 60;
      target.spotlightCount += 1;
      this._persistMatch();
      this._broadcastAll({
        type: 'OPEN_VOTE_SYNC',
        from: 'server',
        data: { openVotes: m.openVotes, players: m.players },
      });
      return;
    }

    if (type === 'CUSTOM_Q' && this._match?.active) {
      const m = this._match;
      if (m.isKids || m.isEnglish || m.isCompat || m.deck.length >= 40) return;
      const sender = m.players.find((p) => p.id === actorId);
      m.customCountByPlayer = m.customCountByPlayer || {};
      const used = m.customCountByPlayer[actorId] || 0;
      if (!sender || used >= 3) return;
      const text = String(data.text || '').replace(/[\u0000-\u001F\u007F]/g, '').trim().slice(0, 140);
      if (!text) return;
      m.customCountByPlayer[actorId] = used + 1;
      const q = sanitizeServerQuestion({ id: `custom-${Date.now()}`, cat: 'party', type: 'open', text, placeholder: 'اكتب ردك الصريح...', author: sender.name }, m.deck.length);
      const insertAt = Math.min(m.currentIndex + 1, m.deck.length);
      m.deck.splice(insertAt, 0, q);
      this._persistMatch();
      this._broadcastAll({ type: 'CUSTOM_Q', from: 'server', data: { text, author: sender.name } });
      return;
    }

    if (type === 'NEXT_ROUND' && att.role === 'host' && this._match?.active && this._match.phase === 'reveal') {
      const m = this._match;
      const isSurvival = m.gameMode === 'survival' && !m.isVip;
      if (isSurvival && m.players.length >= 2 && m.players.filter((p) => !p.eliminated).length <= 1) {
        m.active = false;
        m.finished = true;
        this._persistMatch();
        this._broadcastAll({ type: 'NEXT_ROUND', from: 'server', data: { finished: true, players: m.players } });
        return;
      }

      let safeTieQ = null;
      const nextIdx = m.currentIndex + 1;
      if (nextIdx >= m.deck.length && data.tieBreakerQuestion) {
        const fullTb = sanitizeServerQuestion({ ...data.tieBreakerQuestion, isTieBreaker: true, wildcard: 'lightning' }, m.deck.length);
        m.deck.push(fullTb);
        safeTieQ = stripAnswersForClient([fullTb])[0];
      }

      if (nextIdx >= m.deck.length) {
        m.active = false;
        m.finished = true;
        this._persistMatch();
        this._broadcastAll({ type: 'NEXT_ROUND', from: 'server', data: { finished: true, players: m.players } });
        return;
      }

      m.currentIndex = nextIdx;
      m.phase = 'question';
      m.roundStartedAt = Date.now();
      m.roundDurationSec = getServerQuestionTime(m, m.deck[nextIdx]);
      m.answers = {};
      m.openVotes = {};
      m.personalDoubles = {};
      m.buzzerHolder = null;
      m.buzzerLockedOut = [];
      m.buzzerPausedAt = 0;
      m.buzzerDeadline = 0;
      m.buzzerWinner = null;
      m.buzzerPenalties = {};
      m.lastRoundResult = null;
      m.fifty = {};
      this._persistMatch();

      this._broadcastAll({
        type: 'NEXT_ROUND',
        from: 'server',
        data: {
          finished: false,
          currentIndex: nextIdx,
          roundDurationSec: m.roundDurationSec,
          tieBreakerQuestion: safeTieQ,
        },
      });
      return;
    }

    // --- Standard Relayed Messages (Lobby sync, Spy/Taboo/Wheel, Reactions, Join Hello) ---
    if (att.role === 'host') {
      const envelope = JSON.stringify({ type, data, from: 'host' });
      if (msg.to) {
        for (const target of this._getSocketsByActorId(msg.to)) { try { target.send(envelope); } catch {} }
      } else {
        const exclude = msg.exclude ? String(msg.exclude) : '';
        for (const g of this._getGuestSockets()) {
          const gAtt = g.deserializeAttachment() || {};
          const gActorId = gAtt.isOrigHost ? 'host' : gAtt.peerId;
          if (exclude && (gAtt.peerId === exclude || gActorId === exclude)) continue;
          try { g.send(envelope); } catch {}
        }
      }
      return;
    }

    if (att.role === 'guest') {
      const envelope = JSON.stringify({ type, data, from: actorId });
      const hostWs = this._getActiveHostSocket();
      if (hostWs) { try { hostWs.send(envelope); } catch { this._queueForHost(actorId, envelope); } }
      else this._queueForHost(actorId, envelope);
    }
  }

  async webSocketClose(ws, code) {
    const att = ws.deserializeAttachment() || {};
    if (att.role === 'host' && ![4000, 4001, 4002].includes(code)) {
      try {
        const stillHosted = this.ctx.getWebSockets().some((w) => w !== ws && (w.deserializeAttachment() || {}).role === 'host');
        if (!stillHosted) {
          const now = Date.now();
          this.ctx.storage.sql.exec('UPDATE room_meta SET last_host_seen = ?, host_lost_at = ? WHERE id = 1', now, now);
          await this._scheduleAlarm();
        }
      } catch {}
    }
    if (att.role === 'guest' && code !== 4002 && code !== 4003 && code !== 4001 && code !== 4000) {
      this._msgRate.delete(att.peerId);
      const remaining = this.ctx.getWebSockets(att.peerId).filter((s) => s !== ws && (s.deserializeAttachment() || {}).role !== 'pending');
      if (remaining.length === 0) {
        // Always mark unexpected socket drop as non-intentional so Spy/Taboo/Classic players can auto-reconnect cleanly!
        const closingActorId = att.isOrigHost ? 'host' : att.peerId;
        const hostWs = this._getActiveHostSocket();
        if (hostWs) this._safeSend(hostWs, { _sys: 'GUEST_LEAVE', peerId: closingActorId, intentional: false });
      }
    }
  }

  async webSocketError(ws) { try { ws.close(1011, 'WS_ERROR'); } catch {} }

  async alarm() {
    const meta = this._getMeta();
    this._alarmAt = 0;
    if (this._isExpired(meta)) { this._closeRoom('ROOM_EXPIRED'); return; }
    const now = Date.now();
    const m = this._match;

    if (m?.active && m.phase === 'question') {
      if (m.buzzerHolder) {
        const released = releaseExpiredServerBuzzer(m, now);
        if (released) {
          this._persistMatch();
          if (released.resolved) this._triggerServerReveal();
          else {
            this._broadcastAll({
              type: 'BUZZ_REOPEN',
              from: 'server',
              data: { roundIndex: m.currentIndex, failedId: released.failedId, lockedOut: released.lockedOut, penalties: m.buzzerPenalties || {} },
            });
          }
        }
      } else if (now >= this._roundDeadline(m)) {
        this._triggerServerReveal();
      }
    }

    // Hand leadership over if the host vanished during a running match (never in VIP rooms)
    if ((m?.active || m?.finished || this._hostState) && !meta.is_vip) {
      const host = this._getActiveHostSocket();
      if (host && !(Number(meta.host_lost_at) > 0)) {
        // A phone that went to sleep keeps its socket open but stops pinging
        const lastPing = this.ctx.getWebSocketAutoResponseTimestamp?.(host);
        if (lastPing && now - lastPing.getTime() > HOST_PING_STALE_MS) {
          this.ctx.storage.sql.exec('UPDATE room_meta SET host_lost_at = ? WHERE id = 1', now);
          try { host.close(4012, 'HOST_STALE'); } catch {}
        }
      } else if (Number(meta.host_lost_at) > 0 && now - Number(meta.host_lost_at) >= HOST_MIGRATE_GRACE_MS) {
        if (this._migrateHost()) {
          const next = this._getActiveHostSocket();
          if (next) this._flushPendingToHost(next);
        } else {
          this.ctx.storage.sql.exec('UPDATE room_meta SET host_lost_at = 0 WHERE id = 1');
        }
      }
    }
    await this._scheduleAlarm();
  }
}
