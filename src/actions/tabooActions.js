// Click actions for taboo screens, dispatched from main.js
import { soundFx } from '../engine/soundFx.js';
import { gameStore, makePlayer } from '../engine/gameStore.js';
import { syncLobbyToAllGuests } from '../engine/roomHandlers.js';
import { beginTabooTurn, nextTabooTurn, recordTabooAction, startTabooMatch } from '../engine/tabooController.js';

export const actions = new Set(['open-taboo-gate', 'close-taboo-gate', 'close-taboo-gate-bg', 'set-taboo-gate-mode', 'select-taboo-cat', 'select-taboo-duration', 'select-taboo-count', 'start-taboo-local', 'create-taboo-online', 'start-taboo-online', 'taboo-replay', 'taboo-begin-turn', 'taboo-act', 'taboo-next-turn']);

export async function handle({ action, btn, e, s }, ctx) {
  const { createOnlineRoom } = ctx;
  if (action === 'open-taboo-gate') {
    soundFx.tap();
    gameStore.setState({ showTabooGate: true, errorMsg: '' });
  } else if (action === 'close-taboo-gate' || (action === 'close-taboo-gate-bg' && e.target === btn)) {
    gameStore.setState({ showTabooGate: false });
  } else if (action === 'set-taboo-gate-mode') {
    soundFx.tap();
    gameStore.setState({ tabooGateMode: btn.dataset.mode });
  } else if (action === 'select-taboo-cat') {
    soundFx.tap();
    gameStore.setState({ tabooCat: btn.dataset.cat });
    if (s.screen === 'lobby' && s.role === 'host') syncLobbyToAllGuests();
  } else if (action === 'select-taboo-duration') {
    soundFx.tap();
    gameStore.setState({ tabooDurationSec: Number(btn.dataset.seconds) || 60 });
    if (s.screen === 'lobby' && s.role === 'host') syncLobbyToAllGuests();
  } else if (action === 'select-taboo-count') {
    soundFx.tap();
    const raw = Number(btn.dataset.count) || 4;
    const even = [2, 4, 6, 8].includes(raw) ? raw : 4;
    gameStore.setState({ tabooPlayerCount: even });
  } else if (action === 'start-taboo-local') {
    const rawCount = s.tabooPlayerCount || 4;
    const count = [2, 4, 6, 8].includes(rawCount) ? rawCount : 4;
    const players = Array.from({ length: count }, (_, i) =>
      makePlayer(`local-${i}`, s.localNames[i] || `لاعب ${i + 1}`, i, i === 0)
    );
    gameStore.setState({
      isTaboo: true,
      isMostLikely: false,
      isDaily: false,
      isSpy: false,
      isKids: false,
      isEnglish: false,
      isVip: false,
      showTabooGate: false,
      players,
      playMode: 'local',
      role: 'host',
      myId: players[0].id,
    });
    startTabooMatch();
  } else if (action === 'create-taboo-online') {
    await createOnlineRoom({ isTaboo: true });
  } else if (action === 'start-taboo-online' || action === 'taboo-replay') {
    startTabooMatch();
  } else if (action === 'taboo-begin-turn') {
    beginTabooTurn();
  } else if (action === 'taboo-act') {
    recordTabooAction(btn.dataset.kind);
  } else if (action === 'taboo-next-turn') {
    nextTabooTurn();
  }
}
