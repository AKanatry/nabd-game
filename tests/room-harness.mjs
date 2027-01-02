// A tiny in-memory stand-in for the Durable Object runtime
import { DatabaseSync } from 'node:sqlite';
import { RoomRelay } from '../worker/roomRelay.js';

export function createRoom({ isVip = 0, bare = false } = {}) {
  const db = new DatabaseSync(':memory:');
  const sockets = [];
  const ctx = {
    alarmAt: null,
    tables: () => db.prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%'").all().map((r) => r.name),
    storage: {
      setAlarm: async (at) => { ctx.alarmAt = at; },
      deleteAlarm: async () => { ctx.alarmAt = null; },
      deleteAll: async () => {
        for (const name of ctx.tables()) db.exec(`DROP TABLE ${name}`);
      },
      sql: {
        exec(query, ...args) {
          if (!args.length && query.split(';').filter((x) => x.trim()).length > 1) { db.exec(query); return { toArray: () => [] }; }
          const rows = db.prepare(query).all(...args);
          return { toArray: () => rows, one: () => rows[0] };
        },
      },
    },
    setWebSocketAutoResponse() {},
    getWebSocketAutoResponseTimestamp: () => null,
    blockConcurrencyWhile: (fn) => fn(),
    getWebSockets: (tag) => sockets.filter((s) => !s.closed && (!tag || s.tags.includes(tag))),
    acceptWebSocket(ws, tags) { ws.tags = tags; sockets.push(ws); },
  };
  const room = new RoomRelay(ctx, {});
  if (!bare) room._ensureSchema();
  if (!bare) ctx.storage.sql.exec(
    'INSERT OR REPLACE INTO room_meta (id, active, host_id, is_vip, created_at, last_host_seen) VALUES (1, 1, ?, ?, ?, ?)',
    'host-a', isVip, Date.now(), Date.now()
  );

  let nonce = 0;
  function connect(role, peerId) {
    let attachment = { role, peerId, isOrigHost: role === 'host', lastSeq: 0 };
    let seq = 0;
    const ws = {
      tags: [role, peerId],
      out: [],
      closed: false,
      send(text) { if (this.closed) throw new Error('closed'); this.out.push(JSON.parse(text)); },
      close() { this.closed = true; },
      serializeAttachment(v) { attachment = v; },
      deserializeAttachment() { return attachment; },
      say(type, data = {}, extra = {}) {
        nonce += 1;
        seq += 1;
        return room.webSocketMessage(this, JSON.stringify({ type, data, ...extra, _seq: seq, _nonce: `nonce_${nonce}_abcdefghij` }));
      },
      raw(text) { return room.webSocketMessage(this, text); },
      async drop() { this.closed = true; await room.webSocketClose(this, 1006); },
      last(kind) { return this.out.filter((m) => (m.type || m._sys) === kind).at(-1); },
    };
    sockets.push(ws);
    return ws;
  }
  return { room, ctx, connect };
}

export const question = (id) => ({ id, type: 'trivia', cat: 'history', text: `سؤال ${id}`, answer: 'أ', options: ['أ', 'ب', 'ج', 'د'] });
export const roster = (...ids) => ids.map((id) => ({ id, name: id, isHost: id === 'host' }));
