// Hardened Cloudflare Worker API for شلتنا (VIP Server-Side Auth, Rate Limiting, Signed Invites, Private VIP Deck & Durable Object Room Relay)
export { RoomRelay } from './roomRelay.js';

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
const INVITE_TTL_SECONDS = 10800; // 3 hours

const encoder = new TextEncoder();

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

async function sha256Bytes(str) {
  return crypto.subtle.digest('SHA-256', encoder.encode(str));
}

async function sha256Hex(str) {
  const buf = await sha256Bytes(str);
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

async function timingSafeStringEqual(a, b) {
  const [ha, hb] = await Promise.all([sha256Bytes(a), sha256Bytes(b)]);
  return crypto.subtle.timingSafeEqual(ha, hb);
}

function randomHex(byteLen = 8) {
  const bytes = new Uint8Array(byteLen);
  crypto.getRandomValues(bytes);
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

async function signPayload(payloadObj, secret) {
  const payloadB64 = btoa(unescape(encodeURIComponent(JSON.stringify(payloadObj))));
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sigBuf = await crypto.subtle.sign('HMAC', key, encoder.encode(payloadB64));
  const sigHex = Array.from(new Uint8Array(sigBuf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
  return `${payloadB64}.${sigHex}`;
}

async function verifySignedToken(token, secret) {
  if (!token || typeof token !== 'string' || !token.includes('.')) return null;
  const [payloadB64, sigHex] = token.split('.');
  if (!payloadB64 || !sigHex) return null;
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const expectedBuf = await crypto.subtle.sign('HMAC', key, encoder.encode(payloadB64));
  const expectedHex = Array.from(new Uint8Array(expectedBuf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
  const ok = await timingSafeStringEqual(sigHex, expectedHex);
  if (!ok) return null;
  try {
    const data = JSON.parse(decodeURIComponent(escape(atob(payloadB64))));
    if (!data || typeof data.exp !== 'number' || Date.now() > data.exp) return null;
    return data;
  } catch {
    return null;
  }
}

async function readBoundedJson(request) {
  const len = Number(request.headers.get('content-length') || '0');
  if (len > MAX_BODY_BYTES) return null;
  const text = await request.text();
  if (text.length > MAX_BODY_BYTES) return null;
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

// Atomic, strongly consistent SQLite Durable Object rate-limiter (zero KV eventual-consistency race!)
async function checkRateLimit(env, bucket, ipHash, maxAttempts) {
  const stub = env.ROOM_RELAY.getByName(`rl-${ipHash}`);
  const res = await stub.rlCheck(bucket, maxAttempts);
  return { stub, bucket, count: res.count, blocked: res.blocked };
}

async function bumpRateLimit(rl, ttlSeconds) {
  await rl.stub.rlBump(rl.bucket, ttlSeconds);
}

async function clearRateLimit(rl) {
  await rl.stub.rlClear(rl.bucket);
}

export default {
  async fetch(request, env, ctx) {
    const origin = request.headers.get('Origin') || '';
    const url = new URL(request.url);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }

    if (url.pathname === '/api/health') {
      return jsonResp({
        ok: true,
        service: env.ENV_NAME === 'staging' ? 'shillatna-api-staging' : 'shillatna-api',
        env: env.ENV_NAME || 'production',
        relay: 'durable-objects',
      }, 200, origin);
    }

    const invPrefix = env.ENV_NAME === 'staging' ? 'stg:invite:' : 'invite:';

    // Real-time WebSocket Room Relay via Cloudflare Durable Objects (Zero NAT/WebRTC failures!)
    if (url.pathname === '/ws/room') {
      // Strictly enforce allowlisted browser Origin on WebSocket upgrades
      if (!origin || !ALLOWED_ORIGINS.has(origin)) {
        return jsonResp({ error: 'Origin not allowed' }, 403, origin);
      }
      const roomKey = String(url.searchParams.get('roomKey') || '').trim();
      const role = url.searchParams.get('role') === 'host' ? 'host' : 'guest';
      const isPub = /^pub-\d{4}$/.test(roomKey);
      const isVipRoom = /^vip-[a-zA-Z0-9-]{6,48}$/.test(roomKey);
      if (!isPub && !isVipRoom) {
        return jsonResp({ error: 'معرّف الغرفة غير صالح' }, 400, origin);
      }

      // Extra server-side guard: VIP rooms must match an active KV invite key,
      // AND connecting as VIP Host requires a valid HMAC-signed hostToken!
      if (isVipRoom) {
        const inviteKey = roomKey.slice(4);
        const invRaw = await env.SHILLATNA_VIP_KV.get(`${invPrefix}${inviteKey}`);
        let vipAuthorized = Boolean(invRaw);

        if (vipAuthorized && role === 'host') {
          const hostToken = String(url.searchParams.get('hostToken') || '');
          const verified = await verifySignedToken(hostToken, env.HMAC_SECRET);
          vipAuthorized = Boolean(verified && verified.role === 'host' && verified.inviteKey === inviteKey);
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

      const stub = env.ROOM_RELAY.getByName(roomKey);
      return stub.fetch(request);
    }

    if (request.method !== 'POST') {
      return jsonResp({ error: 'Method not allowed' }, 405, origin);
    }

    try {
      const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
      const ipHash = (await sha256Hex(`ip::${ip}`)).slice(0, 24);
      const body = await readBoundedJson(request);
      if (!body || typeof body !== 'object') {
        return jsonResp({ error: 'طلب غير صالح' }, 400, origin);
      }

      // 1) POST /api/vip/auth — Constant-time passcode check + Atomic DO Rate Limit + Private VIP Deck
      if (url.pathname === '/api/vip/auth') {
        const rl = await checkRateLimit(env, 'vip_auth', ipHash, MAX_AUTH_FAILS);
        if (rl.blocked) {
          console.log(JSON.stringify({ event: 'vip_rate_limited', ipHash }));
          return jsonResp(
            { error: 'تم حظر المحاولات مؤقتاً لمدة 15 دقيقة بسبب تكرار كلمات المرور الخاطئة' },
            429,
            origin
          );
        }

        const rawPass = String(body.passcode || '').trim().toUpperCase().replace(/\s+/g, '');
        if (!rawPass || rawPass.length > 40) {
          return jsonResp({ error: 'أدخل كلمة المرور الخاصة بك' }, 400, origin);
        }

        const slots = JSON.parse(env.VIP_SLOTS_SECRET || '[]');
        let matchedSlot = null;
        // Always scan all slots using constant-time equality to avoid timing leaks
        for (const s of slots) {
          const isMatch = await timingSafeStringEqual(rawPass, s.code);
          if (isMatch) matchedSlot = s;
        }

        if (!matchedSlot) {
          await bumpRateLimit(rl, AUTH_LOCK_SECONDS);
          const left = Math.max(0, MAX_AUTH_FAILS - (rl.count + 1));
          console.log(JSON.stringify({ event: 'vip_auth_failed', ipHash, left }));
          return jsonResp(
            {
              error: left > 0
                ? `كلمة المرور غير صحيحة (متبقي ${left} محاولات قبل الحظر المؤقت)`
                : 'تم حظر المحاولات مؤقتاً لمدة 15 دقيقة',
            },
            401,
            origin
          );
        }

        // Clear rate-limit on valid login
        if (rl.count > 0) ctx.waitUntil(clearRateLimit(rl));

        // Generate 64-bit cryptographically random invite key (impossible to brute-force!)
        const inviteKey = `${matchedSlot.id}-${randomHex(8)}`;
        const slotPublic = {
          id: matchedSlot.id,
          label: matchedSlot.label,
          isOwner: Boolean(matchedSlot.isOwner),
          color: matchedSlot.color,
        };

        const hostToken = await signPayload(
          { role: 'host', slotId: slotPublic.id, inviteKey, exp: Date.now() + INVITE_TTL_SECONDS * 1000 },
          env.HMAC_SECRET
        );

        await env.SHILLATNA_VIP_KV.put(
          `${invPrefix}${inviteKey}`,
          JSON.stringify({ slot: slotPublic, createdAt: Date.now() }),
          { expirationTtl: INVITE_TTL_SECONDS }
        );

        const keys = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `vip:deck:part${n}`);
        const parts = await Promise.all(keys.map((k) => env.SHILLATNA_VIP_KV.get(k)));
        const questions = parts.flatMap((p) => (p ? JSON.parse(p) : []));

        console.log(JSON.stringify({ event: 'vip_auth_success', slotId: slotPublic.id }));
        return jsonResp({ ok: true, slot: slotPublic, inviteKey, hostToken, questions }, 200, origin);
      }

      // 2) POST /api/vip/guest-verify — Verify host's temporary 64-bit invite link for non-VIP guest
      if (url.pathname === '/api/vip/guest-verify') {
        const rl = await checkRateLimit(env, 'vip_guest', ipHash, 15);
        if (rl.blocked) {
          return jsonResp({ error: 'محاولات كثيرة جداً — انتظر بضع دقائق وحاول مجدداً' }, 429, origin);
        }

        const inviteKey = String(body.inviteKey || '').trim().replace(/[^a-zA-Z0-9-]/g, '');
        if (!inviteKey || inviteKey.length > 48) {
          await bumpRateLimit(rl, 600);
          return jsonResp({ error: 'رابط الدعوة غير صالح' }, 400, origin);
        }

        const invRaw = await env.SHILLATNA_VIP_KV.get(`${invPrefix}${inviteKey}`);
        if (!invRaw) {
          await bumpRateLimit(rl, 600);
          return jsonResp({ error: 'رابط الدعوة منتهي أو أغلقت الغرفة' }, 403, origin);
        }

        const invData = JSON.parse(invRaw);
        const guestToken = await signPayload(
          { role: 'guest', inviteKey, exp: Date.now() + INVITE_TTL_SECONDS * 1000 },
          env.HMAC_SECRET
        );

        return jsonResp({
          ok: true,
          inviteKey,
          hostLabel: invData.slot?.label || 'كبار الشخصيات',
          guestToken,
        }, 200, origin);
      }

      // 3) POST /api/vip/revoke — Revoke invite link immediately when VIP Host closes the room
      if (url.pathname === '/api/vip/revoke') {
        const token = String(body.hostToken || '');
        const verified = await verifySignedToken(token, env.HMAC_SECRET);
        if (!verified || verified.role !== 'host' || !verified.inviteKey) {
          return jsonResp({ error: 'غير مصرح' }, 401, origin);
        }
        await env.SHILLATNA_VIP_KV.delete(`${invPrefix}${verified.inviteKey}`);
        return jsonResp({ ok: true }, 200, origin);
      }

      return jsonResp({ error: 'Not found' }, 404, origin);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unknown error';
      console.error(JSON.stringify({ event: 'unhandled_error', path: url.pathname, error: msg }));
      return jsonResp({ error: 'حدث خطأ مؤقت في الخادم — حاول مجدداً' }, 500, origin);
    }
  },
};
