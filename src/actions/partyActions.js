// Click actions for party screens, dispatched from main.js
import { soundFx } from '../engine/soundFx.js';
import { gameStore, makePlayer } from '../engine/gameStore.js';
import { syncLobbyToAllGuests } from '../engine/roomHandlers.js';
import { loadEnglishBank } from '../data/qEnglish.js';

export const actions = new Set(['open-ml-gate', 'close-ml-gate', 'close-ml-gate-bg', 'set-ml-gate-mode', 'select-ml-cat', 'start-ml-local', 'create-ml-online', 'open-kids-gate', 'close-kids-gate', 'close-kids-gate-bg', 'set-kids-gate-mode', 'select-kids-cat', 'select-kids-count', 'start-kids-local', 'create-kids-room', 'open-eng-gate', 'close-eng-gate', 'close-eng-gate-bg', 'set-eng-gate-mode', 'select-eng-cat', 'start-eng-local', 'create-eng-room']);

export async function handle({ action, btn, e, s }, ctx) {
  const { RESET_MODE_FLAGS, createOnlineRoom, lock, startTimer } = ctx;
  if (action === 'open-ml-gate') {
    soundFx.tap();
    gameStore.setState({ showMostLikelyGate: true, errorMsg: '' });
  } else if (action === 'close-ml-gate' || (action === 'close-ml-gate-bg' && e.target === btn)) {
    gameStore.setState({ showMostLikelyGate: false });
  } else if (action === 'set-ml-gate-mode') {
    soundFx.tap();
    gameStore.setState({ mlGateMode: btn.dataset.mode });
  } else if (action === 'select-ml-cat') {
    soundFx.tap();
    gameStore.setState({ mostLikelyCat: btn.dataset.cat });
    if (s.screen === 'lobby' && s.role === 'host') syncLobbyToAllGuests();
  } else if (action === 'start-ml-local') {
    soundFx.joined();
    const count = Math.max(2, s.localPlayerCount || 3);
    const players = Array.from({ length: count }, (_, i) =>
      makePlayer(`local-${i}`, s.localNames[i] || `لاعب ${i + 1}`, i, i === 0)
    );
    gameStore.setState({
      isMostLikely: true,
      isDaily: false,
      isTaboo: false,
      isSpy: false,
      isKids: false,
      isEnglish: false,
      isVip: false,
      gameMode: 'classic',
      showMostLikelyGate: false,
      players,
      playMode: 'local',
      role: 'host',
      myId: players[0].id,
    });
    gameStore.startMatch();
    startTimer();
  } else if (action === 'create-ml-online') {
    await createOnlineRoom({ isMostLikely: true });
  } else if (action === 'open-kids-gate') {
    soundFx.tap();
    // Keep Kids defaults gentle so adult difficulty/timer from Home never ambush Kids mode
    gameStore.setState({ showKidsGate: true, difficulty: 'all', customTimerSec: 0, errorMsg: '' });
  } else if (action === 'close-kids-gate' || (action === 'close-kids-gate-bg' && e.target === btn)) {
    gameStore.setState({ showKidsGate: false });
  } else if (action === 'set-kids-gate-mode') {
    soundFx.tap();
    gameStore.setState({ kidsGateMode: btn.dataset.mode });
  } else if (action === 'select-kids-cat') {
    soundFx.tap();
    gameStore.setState({ kidsCat: btn.dataset.cat });
    if (s.screen === 'lobby' && s.role === 'host') syncLobbyToAllGuests();
  } else if (action === 'select-kids-count') {
    soundFx.tap();
    gameStore.setState({ kidsPlayerCount: Math.min(4, Math.max(1, Number(btn.dataset.count) || 1)) });
  } else if (action === 'start-kids-local') {
    soundFx.joined();
    const count = Math.min(4, Math.max(1, s.kidsPlayerCount || 1));
    const players = Array.from({ length: count }, (_, i) =>
      makePlayer(`local-${i}`, s.localNames[i] || `بطل ${i + 1}`, i, i === 0)
    );
    gameStore.setState({
      ...RESET_MODE_FLAGS,
      isKids: true,
      gameMode: 'classic',
      showKidsGate: false,
      players,
      playMode: 'local',
      role: 'host',
      myId: players[0].id,
    });
    gameStore.startMatch();
    startTimer();
  } else if (action === 'create-kids-room') {
    await createOnlineRoom({ isKids: true });
  } else if (action === 'open-eng-gate') {
    soundFx.tap();
    loadEnglishBank(); // Start lazy-loading 15,276 English MCQs immediately while user picks options!
    gameStore.setState({ showEnglishGate: true, errorMsg: '' });
  } else if (action === 'close-eng-gate' || (action === 'close-eng-gate-bg' && e.target === btn)) {
    gameStore.setState({ showEnglishGate: false });
  } else if (action === 'set-eng-gate-mode') {
    soundFx.tap();
    gameStore.setState({ engGateMode: btn.dataset.mode });
  } else if (action === 'select-eng-cat') {
    soundFx.tap();
    gameStore.setState({ engCat: btn.dataset.cat });
    if (s.screen === 'lobby' && s.role === 'host') syncLobbyToAllGuests();
  } else if (action === 'start-eng-local') {
    if (lock.busy) return;
    lock.busy = true;
    soundFx.joined();
    try {
      await loadEnglishBank();
      const cur = gameStore.state;
      if (cur.screen !== 'home' || !cur.showEnglishGate) return;
      const count = Math.min(4, Math.max(1, cur.localPlayerCount || 1));
      const players = Array.from({ length: count }, (_, i) =>
        makePlayer(`local-${i}`, cur.localNames[i] || `Player ${i + 1}`, i, i === 0)
      );
      gameStore.setState({
        ...RESET_MODE_FLAGS,
        isEnglish: true,
        gameMode: 'classic',
        showEnglishGate: false,
        players,
        playMode: 'local',
        role: 'host',
        myId: players[0].id,
      });
      gameStore.startMatch();
      startTimer();
    } finally {
      lock.busy = false;
    }
  } else if (action === 'create-eng-room') {
    loadEnglishBank();
    await createOnlineRoom({ isEnglish: true });
  }
}
