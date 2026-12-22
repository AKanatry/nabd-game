# LESSONS.md

## 1. WebRTC Role State Must Be Committed Before `peerSync.joinRoom()`
- **Root Cause:** `peerSync.joinRoom(code)` resolves only after the PeerJS `DataConnection` fires `open`, which triggers `onConnected()` synchronously. Because `gameStore.setState({ role: 'guest' })` previously ran *after* `await peerSync.joinRoom()`, `onConnected()` saw the default `role: 'host'` and sent `HELLO_HOST` from the guest, overwriting the host's own player name.
- **Fix:** Set `role: 'guest'` (and `role: 'host'` in `createOnlineRoom`) *before* opening the PeerJS connection, and guard `HELLO_GUEST` / `HELLO_HOST` handlers by `s.role`.

## 2. SVG Heartbeat Line Dasharray Clipping
- **Root Cause:** Setting `stroke-dasharray: 280` on a 280-wide viewBox polyline with vertical peaks clipped the rightmost ~30% because total path arc length exceeded 280 units.
- **Fix:** Remove `stroke-dasharray` so the heartbeat SVG spans 100% cleanly across the card.
