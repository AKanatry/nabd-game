import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import tls from 'node:tls';

const repoRoot = process.cwd();
const args = new Set(process.argv.slice(2));
const runLive = args.has('--live');
const buildDirArg = [...args].find((a) => a.startsWith('--dir='))?.slice(6);
const STAGING_HOST = 'shillatna-api-staging.shillatna-app.workers.dev';
const STAGING_HTTP = `https://${STAGING_HOST}`;
const TEST_ORIGIN = 'http://localhost:5173';

// --- Minimal Zero-Dependency TLS WebSocket Client (supports custom Origin header!) ---
function openRawWs(urlPath, origin = TEST_ORIGIN) {
  return new Promise((resolve, reject) => {
    const key = crypto.randomBytes(16).toString('base64');
    const sock = tls.connect({ host: STAGING_HOST, port: 443, servername: STAGING_HOST });
    let upgraded = false;
    let buf = Buffer.alloc(0);
    const queue = [];
    const waiters = [];
    let closedCode = null;
    const closeWaiters = [];

    function pushMsg(text) {
      if (waiters.length) waiters.shift()(text);
      else queue.push(text);
    }

    function onCloseFrame(code) {
      if (closedCode !== null) return;
      closedCode = code;
      while (closeWaiters.length) closeWaiters.shift()(code);
    }

    function waitClose(timeoutMs = 5000) {
      if (closedCode !== null) return Promise.resolve(closedCode);
      return new Promise((res, rej) => {
        const timer = setTimeout(() => rej(new Error('WS close timeout')), timeoutMs);
        closeWaiters.push((code) => {
          clearTimeout(timer);
          res(code);
        });
      });
    }

    function sendText(str) {
      const payload = Buffer.from(str, 'utf8');
      const mask = crypto.randomBytes(4);
      let header;
      if (payload.length < 126) {
        header = Buffer.alloc(2);
        header[0] = 0x81;
        header[1] = 0x80 | payload.length;
      } else {
        header = Buffer.alloc(4);
        header[0] = 0x81;
        header[1] = 0x80 | 126;
        header.writeUInt16BE(payload.length, 2);
      }
      const masked = Buffer.alloc(payload.length);
      for (let i = 0; i < payload.length; i++) masked[i] = payload[i] ^ mask[i & 3];
      sock.write(Buffer.concat([header, mask, masked]));
    }

    function nextJson(predicate, timeoutMs = 6000) {
      return new Promise((res, rej) => {
        const timer = setTimeout(() => rej(new Error('WS wait timeout')), timeoutMs);
        const check = (raw) => {
          let obj;
          try { obj = JSON.parse(raw); } catch { return false; }
          if (!predicate || predicate(obj)) {
            clearTimeout(timer);
            res(obj);
            return true;
          }
          return false;
        };
        while (queue.length) {
          if (check(queue.shift())) return;
        }
        const waitLoop = () => {
          waiters.push((raw) => {
            if (!check(raw)) waitLoop();
          });
        };
        waitLoop();
      });
    }

    function parseFrames() {
      while (buf.length >= 2) {
        const opcode = buf[0] & 0x0f;
        let len = buf[1] & 0x7f;
        let off = 2;
        if (len === 126) {
          if (buf.length < 4) return;
          len = buf.readUInt16BE(2);
          off = 4;
        } else if (len === 127) {
          if (buf.length < 10) return;
          len = Number(buf.readBigUInt64BE(2));
          off = 10;
        }
        if (buf.length < off + len) return;
        const payload = buf.subarray(off, off + len);
        buf = buf.subarray(off + len);
        if (opcode === 0x01) pushMsg(payload.toString('utf8'));
        else if (opcode === 0x08) {
          const code = payload.length >= 2 ? payload.readUInt16BE(0) : 1000;
          onCloseFrame(code);
          sock.end();
        }
      }
    }

    sock.on('secureConnect', () => {
      const req = [
        `GET ${urlPath} HTTP/1.1`,
        `Host: ${STAGING_HOST}`,
        'Upgrade: websocket',
        'Connection: Upgrade',
        `Origin: ${origin}`,
        `Sec-WebSocket-Key: ${key}`,
        'Sec-WebSocket-Version: 13',
        '',
        '',
      ].join('\r\n');
      sock.write(req);
    });

    sock.on('data', (chunk) => {
      buf = Buffer.concat([buf, chunk]);
      if (!upgraded) {
        const idx = buf.indexOf('\r\n\r\n');
        if (idx === -1) return;
        const head = buf.subarray(0, idx).toString('utf8');
        buf = buf.subarray(idx + 4);
        if (!head.startsWith('HTTP/1.1 101')) {
          sock.destroy();
          reject(new Error(`WS Upgrade rejected: ${head.split('\r\n')[0]}`));
          return;
        }
        upgraded = true;
        resolve({ sendJson: (o) => sendText(JSON.stringify(o)), nextJson, waitClose, close: () => sock.end() });
        parseFrames();
      } else {
        parseFrames();
      }
    });

    sock.on('error', reject);
  });
}

// =========================================================================
// PART 1: STATIC SECURITY CHECKS (Enforced before EVERY staging/prod deploy)
// =========================================================================
console.log('==> [1/2] Running Static Security Checks...');

// 1. Strict CSP in index.html
const indexHtml = fs.readFileSync(path.join(repoRoot, 'index.html'), 'utf8');
assert.match(indexHtml, /script-src 'self'/, 'CSP must enforce script-src self');
assert.match(indexHtml, /object-src 'none'/, 'CSP must enforce object-src none');
assert.match(indexHtml, /form-action 'self'/, 'CSP must enforce form-action self');
assert.match(indexHtml, /referrer.*no-referrer/, 'Meta referrer policy must be no-referrer');

// 2. Verify replay guard + server authority + token rotation + audit log in Worker source
const relaySrc = fs.readFileSync(path.join(repoRoot, 'worker', 'roomRelay.js'), 'utf8');
assert.match(relaySrc, /_validateReplayGuard/, 'RoomRelay must include Nonce+Seq Replay Guard');
assert.match(relaySrc, /SERVER_ONLY_TYPES/, 'RoomRelay must block client-forged server authority events');
assert.match(relaySrc, /CREATE TABLE IF NOT EXISTS audit_log/, 'RoomRelay must persist SQLite audit_log');

const workerSrc = fs.readFileSync(path.join(repoRoot, 'worker', 'index.js'), 'utf8');
assert.match(workerSrc, /\/api\/vip\/rotate/, 'Worker must expose /api/vip/rotate token rotation');
assert.match(workerSrc, /vip:deck:manifest/, 'Worker must support KV deck versioning manifest');
assert.match(workerSrc, /\/api\/admin\/audit/, 'Worker must expose owner-only audit log endpoint');

// 3. Verify client stamps _seq & _nonce
const peerSrc = fs.readFileSync(path.join(repoRoot, 'src', 'engine', 'peerRoom.js'), 'utf8');
assert.match(peerSrc, /_seq.*_nonce/, 'PeerRoom must stamp _seq and _nonce on every packet');

// 4. Verify built bundle has ZERO VIP secrets or private questions
const dirsToCheck = buildDirArg ? [path.join(repoRoot, buildDirArg)] : [path.join(repoRoot, 'dist-staging'), path.join(repoRoot, 'dist')];
for (const dir of dirsToCheck) {
  const assetsDir = path.join(dir, 'assets');
  if (!fs.existsSync(assetsDir)) continue;
  for (const file of fs.readdirSync(assetsDir)) {
    if (!file.endsWith('.js')) continue;
    const content = fs.readFileSync(path.join(assetsDir, file), 'utf8');
    assert.ok(!/SH-VIP-[A-Z0-9]{4}/.test(content), `VIP passcode leaked in ${file}`);
    assert.ok(!/STG-VIP-TEST/.test(content), `Staging VIP passcode leaked in ${file}`);
    assert.ok(!/البظر|غدد بارثولين|النهدين/.test(content), `VIP question leaked in ${file}`);
  }
}
console.log('   ✔ Static CSP, Worker Guards, Nonce/Seq, & Zero-VIP-Leak checks PASSED.');

if (!runLive) {
  console.log('✅ Static security suite completed (pass --live to run live Staging pentests).');
  process.exit(0);
}

// =========================================================================
// PART 2: LIVE STAGING PENETRATION & INTEGRATION TESTS (shillatna-api-staging)
// =========================================================================
console.log('==> [2/2] Running Live Penetration Tests against shillatna-api-staging...');

// 2.1 Health + KV Versioning
const healthRes = await fetch(`${STAGING_HTTP}/api/health`);
assert.equal(healthRes.status, 200);
const health = await healthRes.json();
assert.equal(health.env, 'staging');
assert.equal(health.security, '2.0-enterprise');
assert.ok(health.deckVersion && health.deckVersion !== 'legacy-v1', `Expected versioned KV manifest, got ${health.deckVersion}`);
console.log(`   ✔ Health & KV Versioning verified (security=${health.security}, deckVersion=${health.deckVersion})`);

// 2.2 Strict Origin Enforcement on WebSocket AND POST API endpoints (CSRF Guard)
const evilOriginRes = await fetch(`${STAGING_HTTP}/ws/room?roomKey=pub-9876&role=host&peerId=evil&create=1`, {
  headers: { Origin: 'https://evil-attacker.example' },
});
assert.equal(evilOriginRes.status, 403, 'Evil Origin on WS must be blocked with 403');
const evilPostRes = await fetch(`${STAGING_HTTP}/api/vip/auth`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', Origin: 'https://evil-attacker.example' },
  body: JSON.stringify({ passcode: 'STG-VIP-TEST' }),
});
assert.equal(evilPostRes.status, 403, 'Evil Origin on POST API must be blocked with 403');
console.log('   ✔ Strict Origin Allowlist blocked evil origin on WS & POST API (403).');

// 2.3 Oversized Body Protection
const bigRes = await fetch(`${STAGING_HTTP}/api/vip/auth`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', Origin: TEST_ORIGIN },
  body: JSON.stringify({ passcode: 'A'.repeat(2500) }),
});
assert.equal(bigRes.status, 400, 'Oversized payload (>2KB) must be rejected');
console.log('   ✔ Oversized HTTP body (>2KB) rejected (400).');

// 2.4 VIP Auth + Token Rotation + Stale Token Rejection + SQLite Audit Log
const authRes = await fetch(`${STAGING_HTTP}/api/vip/auth`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', Origin: TEST_ORIGIN },
  body: JSON.stringify({ passcode: 'STG-VIP-TEST' }),
});
assert.equal(authRes.status, 200, 'Staging test VIP auth should succeed');
const auth = await authRes.json();
assert.ok(auth.hostToken && auth.deckVersion === health.deckVersion, 'Auth must return rotating token & deckVersion');
assert.ok(auth.expiresAt - Date.now() <= 21 * 60 * 1000, 'Short-lived token TTL must be <= 20 minutes');

// Rotate Token (gen 1 -> gen 2)
const rotRes = await fetch(`${STAGING_HTTP}/api/vip/rotate`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', Origin: TEST_ORIGIN },
  body: JSON.stringify({ token: auth.hostToken }),
});
assert.equal(rotRes.status, 200, 'Valid token rotation must succeed');
const rot = await rotRes.json();
assert.equal(rot.gen, 2);
assert.notEqual(rot.token, auth.hostToken);

// Replay OLD rotated token -> MUST BE REJECTED (401)!
const staleRes = await fetch(`${STAGING_HTTP}/api/vip/rotate`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', Origin: TEST_ORIGIN },
  body: JSON.stringify({ token: auth.hostToken }),
});
assert.equal(staleRes.status, 401, 'Stale rotated token MUST be rejected with 401');
console.log('   ✔ Short-Lived Token Rotation & Stale Token Invalidation verified (gen=2, old=401).');

// Verify SQLite Durable Object Audit Log captured all 3 events
const auditStale = await fetch(`${STAGING_HTTP}/api/admin/audit`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', Origin: TEST_ORIGIN },
  body: JSON.stringify({ hostToken: auth.hostToken }),
});
assert.equal(auditStale.status, 401, 'Stale token must be rejected on /api/admin/audit');

const auditRes = await fetch(`${STAGING_HTTP}/api/admin/audit`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', Origin: TEST_ORIGIN },
  body: JSON.stringify({ hostToken: rot.token, limit: 20 }),
});
assert.equal(auditRes.status, 200, 'Owner valid rotated token must read SQLite audit log');
const auditData = await auditRes.json();
const events = new Set((auditData.entries || []).map((e) => e.event));
assert.ok(events.has('vip_auth_success'), 'Audit log must contain vip_auth_success');
assert.ok(events.has('vip_token_rotated'), 'Audit log must contain vip_token_rotated');
assert.ok(events.has('vip_stale_token_rejected'), 'Audit log must contain vip_stale_token_rejected');
console.log(`   ✔ Durable Object SQLite Audit Log verified (${auditData.entries.length} entries recorded).`);

// Cleanup staging invite
await fetch(`${STAGING_HTTP}/api/vip/revoke`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', Origin: TEST_ORIGIN },
  body: JSON.stringify({ hostToken: rot.token }),
});

// 2.5 Live WebSocket Replay Protection + Server-Side Game Authority Anti-Tamper Test
const roomCode = String(Math.floor(7000 + Math.random() * 2900));
const hostWs = await openRawWs(`/ws/room?roomKey=pub-${roomCode}&role=host&peerId=host-sec&create=1`);
const hostReady = await hostWs.nextJson((m) => m._sys === 'HOST_READY');
assert.equal(hostReady.serverAuthority, true, 'DO must advertise serverAuthority=true');

const guestWs = await openRawWs(`/ws/room?roomKey=pub-${roomCode}&role=guest&peerId=g-sec&create=0`);
const guestReady = await guestWs.nextJson((m) => m._sys === 'GUEST_READY');
assert.equal(guestReady.serverAuthority, true);
assert.ok(guestReady.sessionKey && guestReady.sessionKey.length >= 24, 'DO must issue cryptographic sessionKey');

// 2.6 Anti-Impersonation: Guest attempting to claim reserved host-* peerId prefix MUST be blocked (4003)!
const spoofHostWs = await openRawWs(`/ws/room?roomKey=pub-${roomCode}&role=guest&peerId=host-pwned&create=0`);
const spoofHostCode = await spoofHostWs.waitClose();
assert.equal(spoofHostCode, 4003, 'Guest spoofing host-* peerId must be closed with 4003');
console.log('   ✔ Host-prefix peerId spoofing by Guest blocked (4003).');

// 2.7 Anti-Session-Hijacking: Attacker stealing victim's public peerId (g-sec) without sessionKey MUST be blocked (4003)!
const hijackWs = await openRawWs(`/ws/room?roomKey=pub-${roomCode}&role=guest&peerId=g-sec&create=0`);
const hijackCode = await hijackWs.waitClose();
assert.equal(hijackCode, 4003, 'Peer hijack without valid sessionKey must be closed with 4003');
console.log('   ✔ Peer session hijacking using stolen public peerId blocked (4003).');

// Start authoritative trivia match
const startPacket = {
  type: 'START_MATCH',
  _seq: 1,
  _nonce: 'nonce_start_0001',
  data: {
    gameMode: 'classic',
    players: [
      { id: 'host', name: 'القائد', color: '#F43F5E', isHost: true },
      { id: 'g-sec', name: 'الضيف', color: '#F59E0B', isHost: false },
    ],
    deck: [
      { id: 'sec-q1', cat: 'general', type: 'trivia', text: 'عاصمة الأردن؟', answer: 'عمّان', options: ['عمّان', 'دمشق', 'بغداد', 'القاهرة'] },
    ],
  },
};
hostWs.sendJson(startPacket);

const guestStart = await guestWs.nextJson((m) => m.type === 'START_MATCH');
assert.equal(guestStart.from, 'server');
assert.equal(guestStart.data.deck[0].answer, undefined, 'Server MUST strip answer before broadcasting START_MATCH!');
console.log('   ✔ Server-Side Game Authority stripped answers from START_MATCH.');

// Test Replay Attack: resend EXACT same _seq + _nonce
hostWs.sendJson(startPacket);
const replayReject = await hostWs.nextJson((m) => m._sys === 'SECURITY_REJECT');
assert.equal(replayReject.reason, 'REPLAY_OR_INVALID_SEQ', 'Duplicate seq+nonce must be rejected');
console.log('   ✔ Nonce + Sequence Replay Attack rejected by Durable Object.');

// Test Host Score Forgery Attack: malicious Host tries to broadcast fake REVEAL_SYNC with 999999 pts!
hostWs.sendJson({
  type: 'REVEAL_SYNC',
  _seq: 2,
  _nonce: 'nonce_forge_0002',
  data: { roundIndex: 0, players: [{ id: 'host', score: 999999 }] },
});
const forgeReject = await hostWs.nextJson((m) => m._sys === 'SECURITY_REJECT');
assert.equal(forgeReject.reason, 'SERVER_AUTHORITY_ONLY', 'Malicious Host forged REVEAL_SYNC must be blocked!');
console.log('   ✔ Malicious Host score forgery (REVEAL_SYNC) blocked by Server Authority.');

// Test Genuine Server-Computed Scoring (Host right, Guest wrong)
hostWs.sendJson({ type: 'SUBMIT_ANSWER', _seq: 3, _nonce: 'nonce_ans_h0003', data: { roundIndex: 0, value: 'عمّان' } });
guestWs.sendJson({ type: 'SUBMIT_ANSWER', _seq: 1, _nonce: 'nonce_ans_g0001', data: { roundIndex: 0, value: 'بغداد' } });

const serverReveal = await guestWs.nextJson((m) => m.type === 'REVEAL_SYNC');
assert.equal(serverReveal.from, 'server');
assert.equal(serverReveal.data.serverVerified, true);
assert.equal(serverReveal.data.result.perPlayer.host.won, true);
assert.ok(serverReveal.data.result.perPlayer.host.earned >= 100);
assert.equal(serverReveal.data.result.perPlayer['g-sec'].won, false);
assert.equal(serverReveal.data.result.perPlayer['g-sec'].earned, 0);
console.log('   ✔ Server-Side Authoritative Reveal computed & verified scores cleanly.');

hostWs.sendJson({ _sys: 'CLOSE_ROOM' });
hostWs.close();
guestWs.close();

console.log('\n🛡️ ALL 6 ENTERPRISE SECURITY LAYERS VERIFIED LIVE (100% PASS)!');
