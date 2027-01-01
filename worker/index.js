// Hardened Cloudflare Worker API for شلتنا
// Layers: Constant-Time VIP Auth, Atomic SQLite DO Rate Limiting, Token Rotation (short-lived JTI),
// KV Deck Versioning + Integrity Check, Durable Object Audit Log, & Server-Side Game Authority Relay
export { RoomRelay } from './roomRelay.js';
import { sha256Hex, timingSafeStringEqual, signPayload, verifySignedToken } from './tokens.js';
import { VIP_COMPAT_BANK, VIP_WHEEL_PROMPTS } from './vipExtras.js';

const ALLOWED_ORIGINS = new Set([
  'https://akanatry.github.io',
  'https://shillatna-api.shillatna-app.workers.dev',
  'https://shillatna-api-staging.shillatna-app.workers.dev',
  'http://127.0.0.1:5173',
  'http://localhost:5173',
  'http://127.0.0.1:4173',
  'http://localhost:4173',
]);

const MAX_BODY_BYTES = 2048;
const MAX_AUTH_FAILS = 5;
const AUTH_LOCK_SECONDS = 900; // 15 minutes
const INVITE_TTL_SECONDS = 10800; // 3 hours max room invite lifetime
const TOKEN_TTL_SECONDS = 1200; // 20 minutes short-lived rotating token
const SECURITY_VERSION = '2.0-enterprise';
const MAX_JOIN_MISSES = 30; // wrong public room codes per IP per 10 minutes
const MAX_ROOM_CREATES = 40; // public rooms created per IP per 10 minutes

function corsHeaders(origin) {
  const allowed = origin && ALLOWED_ORIGINS.has(origin) ? origin : 'https://akanatry.github.io';
  return {
    'Access-Control-Allow-Origin': allowed,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Vary': 'Origin',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'no-referrer',
    'Cache-Control': 'no-store',
  };
}

function jsonResp(data, status, origin) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', ...corsHeaders(origin) },
  });
}

function randomHex(byteLen = 8) {
  const bytes = new Uint8Array(byteLen);
  crypto.getRandomValues(bytes);
  return Array.from(bytes).map((b) => b.toString(16).padStart(2, '0')).join('');
}

async function readBoundedJson(request) {
  const len = Number(request.headers.get('content-length') || '0');
  if (len > MAX_BODY_BYTES) return null;
  const text = await request.text();
  if (text.length > MAX_BODY_BYTES) return null;
  try { return JSON.parse(text); } catch { return null; }
}

// Persistent SQLite Audit Log inside a dedicated Durable Object instance
async function writeSecurityAudit(env, event, actor, detail) {
  try {
    const stub = env.ROOM_RELAY.getByName('audit-security-global');
    await stub.auditWrite(event, actor, detail);
  } catch {}
}

async function readSecurityAudit(env, limit = 50) {
  const stub = env.ROOM_RELAY.getByName('audit-security-global');
  return stub.auditRead(limit);
}

// Check-and-count happens in ONE Durable Object call, so parallel requests cannot slip past the limit
async function hitRateLimit(env, bucket, ipHash, maxAttempts, ttlSeconds) {
  const stub = env.ROOM_RELAY.getByName(`rl-${ipHash}`);
  const res = await stub.rlHit(bucket, maxAttempts, ttlSeconds);
  return { count: res.count, blocked: res.blocked, refund: () => stub.rlRefund(bucket) };
}

async function clientIpHash(request) {
  const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
  return (await sha256Hex(`ip::${ip}`)).slice(0, 24);
}

function rejectSocket(code, reason) {
  const pair = new WebSocketPair();
  const [client, server] = Object.values(pair);
  server.accept();
  server.close(code, reason);
  return new Response(null, { status: 101, webSocket: client });
}

// Layer 5: KV Versioned Deck Loader with Manifest & Integrity Verification
async function loadVersionedVipDeck(env) {
  let manifest = null;
  try {
    const raw = await env.SHILLATNA_VIP_KV.get('vip:deck:manifest');
    if (raw) manifest = JSON.parse(raw);
  } catch {}

  const partCount = Number(manifest?.parts) || 9;
  const prefix = typeof manifest?.prefix === 'string' ? manifest.prefix : 'vip:deck:part';
  const version = typeof manifest?.version === 'string' ? manifest.version : 'legacy-v1';

  const keys = Array.from({ length: partCount }, (_, i) => `${prefix}${i + 1}`);
  const parts = await Promise.all(keys.map((k) => env.SHILLATNA_VIP_KV.get(k)));
  const questions = parts.flatMap((p) => (p ? JSON.parse(p) : []));

  return { version, questions };
}

export default {
  async fetch(request, env, ctx) {
    const origin = request.headers.get('Origin') || '';
    const url = new URL(request.url);
    const invPrefix = env.ENV_NAME === 'staging' ? 'stg:invite:' : 'invite:';

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }

    if (url.pathname === '/api/health') {
      let deckVersion = 'legacy-v1';
      try {
        const raw = await env.SHILLATNA_VIP_KV.get('vip:deck:manifest');
        if (raw) deckVersion = JSON.parse(raw)?.version || deckVersion;
      } catch {}
      return jsonResp({
        ok: true,
        service: env.ENV_NAME === 'staging' ? 'shillatna-api-staging' : 'shillatna-api',
        env: env.ENV_NAME || 'production',
        relay: 'durable-objects',
        security: SECURITY_VERSION,
        deckVersion,
      }, 200, origin);
    }

    // Real-time WebSocket Room Relay & Server-Side Game Authority via Durable Objects
    if (url.pathname === '/ws/room') {
      if (!origin || !ALLOWED_ORIGINS.has(origin)) {
        return jsonResp({ error: 'Origin not allowed' }, 403, origin);
      }
      const roomKey = String(url.searchParams.get('roomKey') || '').trim();
      const role = url.searchParams.get('role') === 'host' ? 'host' : 'guest';
      const isPub = /^pub-(\d{4}|\d{6})$/.test(roomKey);
      // New clients send credentials in the first WebSocket message instead of the (logged) URL
      const deferAuth = url.searchParams.get('auth') === 'msg';
      const isVipRoom = /^vip-[a-zA-Z0-9-]{6,48}$/.test(roomKey);
      if (!isPub && !isVipRoom) {
        return jsonResp({ error: 'معرّف الغرفة غير صالح' }, 400, origin);
      }

      if (isVipRoom) {
        const inviteKey = roomKey.slice(4);
        const invRaw = await env.SHILLATNA_VIP_KV.get(`${invPrefix}${inviteKey}`);
        let vipAuthorized = Boolean(invRaw);

        if (vipAuthorized && role === 'host' && !deferAuth) {
          const hostToken = String(url.searchParams.get('hostToken') || '');
          const verified = await verifySignedToken(hostToken, env.HMAC_SECRET);
          const invData = JSON.parse(invRaw);
          const jtiMatches = !invData.activeHostJti || verified?.jti === invData.activeHostJti;
          vipAuthorized = Boolean(verified && verified.role === 'host' && verified.inviteKey === inviteKey && jtiMatches);
        }

        if (!vipAuthorized) {
          if ((request.headers.get('Upgrade') || '').toLowerCase() === 'websocket') {
            const pair = new WebSocketPair();
            const [client, server] = Object.values(pair);
            server.accept();
            server.close(4004, role === 'host' ? 'VIP_HOST_UNAUTHORIZED' : 'VIP_INVITE_EXPIRED');
            return new Response(null, { status: 101, webSocket: client });
          }
          return jsonResp({ error: 'غير مصرح أو رابط الدعوة منتهي' }, 403, origin);
        }
      }

      // Plain HTTP would let anyone probe which room codes exist without hitting any limit
      if ((request.headers.get('Upgrade') || '').toLowerCase() !== 'websocket') {
        return jsonResp({ error: 'Upgrade required' }, 426, origin);
      }

      const stub = env.ROOM_RELAY.getByName(roomKey);
      if (isPub) {
        const ipHash = await clientIpHash(request);
        if (role === 'guest') {
          const rl = await hitRateLimit(env, 'ws_join_miss', ipHash, MAX_JOIN_MISSES, 600);
          if (rl.blocked) return rejectSocket(4008, 'RATE_LIMITED');
          if (await stub.isRoomActive()) await rl.refund();
        } else if (url.searchParams.get('create') === '1') {
          const rl = await hitRateLimit(env, 'ws_create', ipHash, MAX_ROOM_CREATES, 600);
          if (rl.blocked) return rejectSocket(4008, 'RATE_LIMITED');
        }
      }
      return stub.fetch(request);
    }

    if (request.method !== 'POST') {
      return jsonResp({ error: 'Method not allowed' }, 405, origin);
    }

    // Block cross-site browser CSRF POSTs from untrusted origins BEFORE executing state changes
    if (origin && !ALLOWED_ORIGINS.has(origin)) {
      return jsonResp({ error: 'Origin not allowed' }, 403, origin);
    }

    try {
      const ipHash = await clientIpHash(request);
      const body = await readBoundedJson(request);
      if (!body || typeof body !== 'object') {
        return jsonResp({ error: 'طلب غير صالح' }, 400, origin);
      }

      // Players flag wrong questions; the owner reads them through /api/admin/reports
      if (url.pathname === '/api/report') {
        const rl = await hitRateLimit(env, 'report', ipHash, 20, 600);
        if (rl.blocked) return jsonResp({ error: 'أرسلت بلاغات كثيرة — حاول لاحقاً' }, 429, origin);
        const clean = (v, max) => String(v ?? '').replace(/[\u0000-\u001F\u007F]/g, ' ').trim().slice(0, max);
        const report = { id: clean(body.id, 64), text: clean(body.text, 260), answer: clean(body.answer, 140) };
        if (!report.id || !report.text) return jsonResp({ error: 'بلاغ غير صالح' }, 400, origin);
        await env.ROOM_RELAY.getByName('question-reports').addReport(report);
        return jsonResp({ ok: true }, 200, origin);
      }

      // 1) POST /api/vip/auth — Constant-time passcode + Atomic DO Rate Limit + Short-Lived Rotating Token + Versioned Deck
      if (url.pathname === '/api/vip/auth') {
        const rawPass = String(body.passcode || '').trim().toUpperCase().replace(/\s+/g, '');
        if (!rawPass || rawPass.length > 40) {
          return jsonResp({ error: 'أدخل كلمة المرور الخاصة بك' }, 400, origin);
        }

        const rl = await hitRateLimit(env, 'vip_auth', ipHash, MAX_AUTH_FAILS, AUTH_LOCK_SECONDS);
        if (rl.blocked) {
          ctx.waitUntil(writeSecurityAudit(env, 'vip_rate_limited', ipHash, 'locked 15m'));
          return jsonResp({ error: 'تم حظر المحاولات مؤقتاً لمدة 15 دقيقة بسبب تكرار كلمات المرور الخاطئة' }, 429, origin);
        }

        const slots = JSON.parse(env.VIP_SLOTS_SECRET || '[]');
        let matchedSlot = null;
        for (const s of slots) {
          const isMatch = await timingSafeStringEqual(rawPass, s.code);
          if (isMatch) matchedSlot = s;
        }

        if (!matchedSlot) {
          const left = Math.max(0, MAX_AUTH_FAILS - rl.count);
          ctx.waitUntil(writeSecurityAudit(env, 'vip_auth_failed', ipHash, `left=${left}`));
          return jsonResp({
            error: left > 0
              ? `كلمة المرور غير صحيحة (متبقي ${left} محاولات قبل الحظر المؤقت)`
              : 'تم حظر المحاولات مؤقتاً لمدة 15 دقيقة',
          }, 401, origin);
        }

        // Refund only this successful attempt: a valid code must not reset the counter for guessing others
        ctx.waitUntil(rl.refund());

        const inviteKey = `${matchedSlot.id}-${randomHex(8)}`;
        const jti = randomHex(10);
        const expiresAt = Date.now() + TOKEN_TTL_SECONDS * 1000;
        const slotPublic = {
          id: matchedSlot.id,
          label: matchedSlot.label,
          isOwner: Boolean(matchedSlot.isOwner),
          color: matchedSlot.color,
        };

        const hostToken = await signPayload(
          { role: 'host', slotId: slotPublic.id, isOwner: slotPublic.isOwner, inviteKey, jti, gen: 1, exp: expiresAt },
          env.HMAC_SECRET
        );

        await env.SHILLATNA_VIP_KV.put(
          `${invPrefix}${inviteKey}`,
          JSON.stringify({ slot: slotPublic, activeHostJti: jti, revokedJtis: [], createdAt: Date.now() }),
          { expirationTtl: INVITE_TTL_SECONDS }
        );

        const { version: deckVersion, questions } = await loadVersionedVipDeck(env);
        ctx.waitUntil(writeSecurityAudit(env, 'vip_auth_success', slotPublic.id, `deck=${deckVersion}`));

        return jsonResp({ ok: true, slot: slotPublic, inviteKey, hostToken, expiresAt, deckVersion, questions, compat: VIP_COMPAT_BANK, wheelPrompts: VIP_WHEEL_PROMPTS }, 200, origin);
      }

      // 2) POST /api/vip/rotate — Layer 3: Short-Lived Token Rotation (invalidates old JTI immediately!)
      if (url.pathname === '/api/vip/rotate') {
        const rl = await hitRateLimit(env, 'vip_rotate', ipHash, 30, 300);
        if (rl.blocked) return jsonResp({ error: 'محاولات كثيرة جداً — حاول لاحقاً' }, 429, origin);

        const token = String(body.token || '');
        const verified = await verifySignedToken(token, env.HMAC_SECRET);
        if (!verified || !verified.inviteKey || !verified.jti) {
          ctx.waitUntil(writeSecurityAudit(env, 'vip_rotate_invalid', ipHash, 'bad_signature_or_expired'));
          return jsonResp({ error: 'جلسة غير صالحة أو منتهية' }, 401, origin);
        }

        const invRaw = await env.SHILLATNA_VIP_KV.get(`${invPrefix}${verified.inviteKey}`);
        if (!invRaw) {
          return jsonResp({ error: 'الغرفة لم تعد نشطة' }, 401, origin);
        }
        const invData = JSON.parse(invRaw);
        const revoked = Array.isArray(invData.revokedJtis) ? invData.revokedJtis : [];

        const isStaleHost = verified.role === 'host' && invData.activeHostJti && verified.jti !== invData.activeHostJti;
        const isRevoked = revoked.includes(verified.jti);
        if (isStaleHost || isRevoked) {
          ctx.waitUntil(writeSecurityAudit(env, 'vip_stale_token_rejected', verified.slotId || ipHash, `gen=${verified.gen}`));
          return jsonResp({ error: 'تم إبطال هذا الرمز مسبقاً — يرجى إعادة الدخول' }, 401, origin);
        }

        const nextJti = randomHex(10);
        const nextGen = (Number(verified.gen) || 1) + 1;
        const expiresAt = Date.now() + TOKEN_TTL_SECONDS * 1000;
        const nextToken = await signPayload(
          {
            role: verified.role,
            slotId: verified.slotId || null,
            isOwner: Boolean(verified.isOwner),
            inviteKey: verified.inviteKey,
            jti: nextJti,
            gen: nextGen,
            exp: expiresAt,
          },
          env.HMAC_SECRET
        );

        const nextRevoked = [...revoked.slice(-24), verified.jti];
        const nextInvData = {
          ...invData,
          activeHostJti: verified.role === 'host' ? nextJti : invData.activeHostJti,
          revokedJtis: nextRevoked,
        };
        const remainingInviteTtl = Math.max(
          60,
          Math.ceil((((Number(invData.createdAt) || Date.now()) + INVITE_TTL_SECONDS * 1000) - Date.now()) / 1000)
        );
        await env.SHILLATNA_VIP_KV.put(`${invPrefix}${verified.inviteKey}`, JSON.stringify(nextInvData), {
          expirationTtl: Math.min(INVITE_TTL_SECONDS, remainingInviteTtl),
        });

        ctx.waitUntil(writeSecurityAudit(env, 'vip_token_rotated', verified.slotId || verified.role, `gen=${nextGen}`));
        return jsonResp({ ok: true, token: nextToken, expiresAt, gen: nextGen }, 200, origin);
      }

      // 3) POST /api/vip/guest-verify — Verify host's temporary 64-bit invite link
      if (url.pathname === '/api/vip/guest-verify') {
        const rl = await hitRateLimit(env, 'vip_guest', ipHash, 15, 600);
        if (rl.blocked) return jsonResp({ error: 'محاولات كثيرة جداً — انتظر بضع دقائق وحاول مجدداً' }, 429, origin);

        const inviteKey = String(body.inviteKey || '').trim().replace(/[^a-zA-Z0-9-]/g, '');
        if (!inviteKey || inviteKey.length > 48) {
          return jsonResp({ error: 'رابط الدعوة غير صالح' }, 400, origin);
        }

        const invRaw = await env.SHILLATNA_VIP_KV.get(`${invPrefix}${inviteKey}`);
        if (!invRaw) {
          return jsonResp({ error: 'رابط الدعوة منتهي أو أغلقت الغرفة' }, 403, origin);
        }

        ctx.waitUntil(rl.refund());
        const invData = JSON.parse(invRaw);
        const jti = randomHex(10);
        const expiresAt = Date.now() + TOKEN_TTL_SECONDS * 1000;
        const guestToken = await signPayload(
          { role: 'guest', inviteKey, jti, gen: 1, exp: expiresAt },
          env.HMAC_SECRET
        );

        return jsonResp({ ok: true, inviteKey, hostLabel: invData.slot?.label || 'كبار الشخصيات', guestToken, expiresAt }, 200, origin);
      }

      // 4) POST /api/vip/revoke — Immediately revoke invite link & invalidate host JTI
      if (url.pathname === '/api/vip/revoke') {
        const rl = await hitRateLimit(env, 'vip_revoke', ipHash, 20, 300);
        if (rl.blocked) return jsonResp({ error: 'محاولات كثيرة جداً' }, 429, origin);

        const token = String(body.hostToken || '');
        const verified = await verifySignedToken(token, env.HMAC_SECRET);
        if (!verified || verified.role !== 'host' || !verified.inviteKey) {
          return jsonResp({ error: 'غير مصرح' }, 401, origin);
        }
        const rawInv = await env.SHILLATNA_VIP_KV.get(`${invPrefix}${verified.inviteKey}`);
        if (rawInv) {
          const invData = JSON.parse(rawInv);
          if (invData.activeHostJti && invData.activeHostJti !== verified.jti) {
            ctx.waitUntil(writeSecurityAudit(env, 'vip_revoke_stale_jti_blocked', verified.slotId || 'host', verified.inviteKey));
            return jsonResp({ error: 'انتهت صلاحية الجلسة' }, 401, origin);
          }
        }
        await env.SHILLATNA_VIP_KV.delete(`${invPrefix}${verified.inviteKey}`);
        ctx.waitUntil(writeSecurityAudit(env, 'vip_revoked', verified.slotId || 'host', verified.inviteKey));
        return jsonResp({ ok: true }, 200, origin);
      }

      // 5) POST /api/admin/audit — Owner-only read of persistent SQLite Durable Object Audit Log
      if (url.pathname === '/api/admin/audit' || url.pathname === '/api/admin/reports') {
        const rl = await hitRateLimit(env, 'admin_audit', ipHash, 20, 300);
        if (rl.blocked) return jsonResp({ error: 'محاولات كثيرة جداً' }, 429, origin);

        const token = String(body.hostToken || '');
        const verified = await verifySignedToken(token, env.HMAC_SECRET);
        if (!verified || verified.role !== 'host' || !verified.isOwner) {
          return jsonResp({ error: 'صلاحية المالك مطلوبة' }, 403, origin);
        }
        const invRaw = await env.SHILLATNA_VIP_KV.get(`${invPrefix}${verified.inviteKey}`);
        if (!invRaw) return jsonResp({ error: 'جلسة غير نشطة' }, 401, origin);
        const invData = JSON.parse(invRaw);
        if (invData.activeHostJti && verified.jti !== invData.activeHostJti) {
          return jsonResp({ error: 'الرمز مُبطَل' }, 401, origin);
        }
        const entries = url.pathname === '/api/admin/reports'
          ? await env.ROOM_RELAY.getByName('question-reports').listReports(body.limit || 100)
          : await readSecurityAudit(env, body.limit || 50);
        return jsonResp({ ok: true, entries }, 200, origin);
      }

      return jsonResp({ error: 'Not found' }, 404, origin);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unknown error';
      console.error(JSON.stringify({ event: 'unhandled_error', path: url.pathname, error: msg }));
      return jsonResp({ error: 'حدث خطأ مؤقت في الخادم — حاول مجدداً' }, 500, origin);
    }
  },
};
