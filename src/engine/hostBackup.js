// Spy and Taboo run on the host's device. The host keeps a copy of the secret state on the server
// so that whoever inherits leadership can continue the same round.
import { gameStore } from './gameStore.js';
import { peerRoom } from './peerRoom.js';

const VOLATILE = new Set(['timeLeft', 'startedAt', 'turnStartedAt', 'cardVisible', 'myIsSpy', 'myWord']);
let lastSignature = '';

function backup(s) {
  if (s.playMode !== 'online' || s.role !== 'host' || s.screen !== 'play' || !peerRoom.serverAuthority || !peerRoom.supportsHostBackup) {
    if (s.screen !== 'play') lastSignature = '';
    return;
  }
  const kind = s.isSpy && s.spyState ? 'spy' : s.isTaboo && s.tabooState ? 'taboo' : '';
  if (!kind) return;
  const state = kind === 'spy' ? s.spyState : s.tabooState;
  const signature = JSON.stringify(state, (key, value) => (VOLATILE.has(key) ? undefined : value));
  if (signature === lastSignature) return;
  const startedAt = kind === 'spy' ? state.startedAt : state.turnStartedAt;
  const sent = peerRoom.sendToServer('HOST_STATE', {
    kind,
    state,
    elapsedMs: startedAt ? Math.max(0, Date.now() - startedAt) : 0,
  });
  if (sent) {
    lastSignature = signature;
    peerRoom.hostStateStored = true;
  }
}

export function startHostBackup() {
  gameStore.subscribe(backup);
}
