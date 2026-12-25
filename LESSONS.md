# LESSONS.md

## 1. WebRTC Role State Must Be Committed Before `peerSync.joinRoom()`
- **Root Cause:** `peerSync.joinRoom(code)` resolves only after the PeerJS `DataConnection` fires `open`, which triggers `onConnected()` synchronously. Setting `role: 'guest'` after `await` caused the guest to act as host during handshake.
- **Fix:** Set `role` *before* connecting and enforce it inside `onGuestConnected`.

## 2. Never Full-Re-Render `appEl.innerHTML` When Another Player Submits an Answer
- **Root Cause:** Receiving `SUBMIT_ANSWER` (on Host) or `ANSWER_COUNT` (on Guest) previously triggered `gameStore.setState({ answers })` -> `render()` -> `appEl.innerHTML = ...`. While another player was typing an open answer (e.g. in VIP `سرك ب بير`) or mid-tap on a choice button, this destroyed `#open-answer-input`, wiped their typed text, closed mobile keyboards, swallowed clicks, and re-decoded large VIP artwork JPEGs on the main thread.
- **Fix:** Record remote answer progress silently (`{ silent: true }`) and surgically patch `#hud-answered-count` and `#waiting-roster` DOM nodes via `patchAnswerProgress()`, preserve `#open-answer-input` value/focus across rare re-renders, preload VIP images once, wrap Web Audio in `try/catch`, verify `sendToHost` succeeded before locking Guest locally, and add a Host "كشف الإجابات الآن" safety valve.


## 2026-12-24 — Room Disconnects & "الغرفة غير موجودة" (PeerJS -> Cloudflare Durable Objects)
- **Root Cause:** Relying on client-hosted P2P WebRTC (`PeerJS` via public `0.peerjs.com`) caused two major failure modes on mobile: (1) when the Host switched to WhatsApp to share the invite link, mobile OS paused the tab and dropped the signaling socket, immediately unregistering the Host ID so guests saw `peer-unavailable` ("الغرفة غير موجودة"); (2) STUN-only WebRTC fails behind carrier Symmetric NAT / CG-NAT on 4G/5G networks.
- **Fix:** Migrated room transport in `src/engine/peerRoom.js` to a Cloudflare Workers SQLite Durable Object (`worker/roomRelay.js` -> `RoomRelay`) using WebSocket Hibernation (`setWebSocketAutoResponse('PING','PONG')`). Room state now persists at Cloudflare's edge across Host app switches, queues guest messages while Host is momentarily away, auto-reconnects seamlessly on `visibilitychange`/`online`, and supports mid-match `REJOIN_SYNC`.

## Modal Fixed Positioning Bug (CSS Transform Containing Block)
- **Root Cause:** `.screen` had `animation: screenIn 240ms var(--ease-spring) both;` ending at `transform: translateY(0)`. Per CSS spec, `animation-fill-mode: both` keeps `transform: translateY(0)` permanently active, turning `.screen` into a containing block for `position: fixed` descendants (`.modal-backdrop`). When scrolled down on mobile, modals anchored to `.screen` instead of the viewport and clipped above `y = 0`.
- **Fix:** Removed `both` fill-mode and ended `@keyframes screenIn` with `transform: none`, so `position: fixed` modals always pin strictly to the browser viewport regardless of scroll position.


## 2026-12-25 — Background `loadMegaBank()` Callback Aborting GSAP Page-Load Choreography
- **Root Cause:** `loadMegaBank(() => render())` resolved ~40–100ms after initial boot (cached JSON), triggering a full `appEl.innerHTML` re-render that ran `activeCleanup()` and killed the GSAP 3-step intro timeline before Steps 2–3 started, while `hasAnimatedHomeOnce` was already `true`.
- **Fix:** Removed the unnecessary `render()` callback from `loadMegaBank()` (the mega-bank loads silently in memory), disabled `.screen`'s CSS fade on Home, synchronously hid staged elements via `gsap.set()` before first paint, and launched the 3-step timeline cleanly on `requestAnimationFrame`.

## 2026-12-26 — Deep Adversarial Security & Performance Hardening
- **Peer Identity Spoofing & Session Hijacking (`worker/roomRelay.js`):** Never infer host privileges (`actorId = 'host'`) from regex matching on a client-supplied `peerId` (`host-*`), and never kick/replace an existing WebSocket solely by matching a public `peerId`. Fix: enforce reserved host prefix rejection (`4003 INVALID_PEER_ID`) for guests, bind `isOrigHost` inside the server-trusted attachment, and require a server-issued 128-bit `sessionKey` persisted in SQLite (`peer_sessions`) for any reconnect to an existing `peerId`.
- **Hibernation-Safe Replay Guard (`worker/roomRelay.js`):** Store `lastSeq` in each WebSocket attachment and `seen_nonces` in SQLite so Replay Protection survives Durable Object WebSocket Hibernation.
- **CORS Preflight with `sendBeacon` (`src/engine/vipClient.js`):** `navigator.sendBeacon` with `application/json` forces `credentials: 'include'` and fails strict CORS preflight. Always use `fetch(..., { keepalive: true, credentials: 'omit' })`.
- **Service Worker Cache Privacy (`public/sw.js`):** Never cache URLs containing `?vipRoom=` or `?room=` query parameters in Cache Storage, and always provide an offline fallback response instead of returning `undefined`.
- **O(N²) Deck Sampling (`src/data/categories.js`):** Never call `Array.prototype.shift()` in a loop over 17k+ questions; use an index cursor and stop at `maxNeeded`.
