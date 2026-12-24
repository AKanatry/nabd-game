# LESSONS.md

## 1. WebRTC Role State Must Be Committed Before `peerSync.joinRoom()`
- **Root Cause:** `peerSync.joinRoom(code)` resolves only after the PeerJS `DataConnection` fires `open`, which triggers `onConnected()` synchronously. Setting `role: 'guest'` after `await` caused the guest to act as host during handshake.
- **Fix:** Set `role` *before* connecting and enforce it inside `onGuestConnected`.

## 2. Never Full-Re-Render `appEl.innerHTML` When Another Player Submits an Answer
- **Root Cause:** Receiving `SUBMIT_ANSWER` (on Host) or `ANSWER_COUNT` (on Guest) previously triggered `gameStore.setState({ answers })` -> `render()` -> `appEl.innerHTML = ...`. While another player was typing an open answer (e.g. in VIP `سرك ب بير`) or mid-tap on a choice button, this destroyed `#open-answer-input`, wiped their typed text, closed mobile keyboards, swallowed clicks, and re-decoded large VIP artwork JPEGs on the main thread.
- **Fix:** Record remote answer progress silently (`{ silent: true }`) and surgically patch `#hud-answered-count` and `#waiting-roster` DOM nodes via `patchAnswerProgress()`, preserve `#open-answer-input` value/focus across rare re-renders, preload VIP images once, wrap Web Audio in `try/catch`, verify `sendToHost` succeeded before locking Guest locally, and add a Host "كشف الإجابات الآن" safety valve.
