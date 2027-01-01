// Click actions for spy screens, dispatched from main.js
import { soundFx } from '../engine/soundFx.js';
import { gameStore, makePlayer } from '../engine/gameStore.js';
import { syncLobbyToAllGuests } from '../engine/roomHandlers.js';
import { spyCastVote, spyFinishVote, spyGuessWord, spySkipGuess, spyStartVote, startLocalSpyRound, startOnlineSpyRound, startSpyTimer } from '../engine/spyController.js';

export const actions = new Set(['open-spy-gate', 'close-spy-gate', 'close-spy-gate-bg', 'set-spy-gate-mode', 'select-spy-cat', 'select-spy-duration', 'select-spy-count', 'start-spy-local', 'create-spy-room', 'start-spy-online', 'spy-show-card', 'spy-next-card', 'spy-toggle-my-card', 'spy-start-vote', 'spy-cast-vote', 'spy-finish-vote', 'spy-guess-word', 'spy-skip-guess', 'spy-rematch']);

export async function handle({ action, btn, e, s }, ctx) {
  const { RESET_MODE_FLAGS, createOnlineRoom } = ctx;
  if (action === 'open-spy-gate') {
    soundFx.tap();
    gameStore.setState({ showSpyGate: true, errorMsg: '' });
  } else if (action === 'close-spy-gate' || (action === 'close-spy-gate-bg' && e.target === btn)) {
    gameStore.setState({ showSpyGate: false });
  } else if (action === 'set-spy-gate-mode') {
    soundFx.tap();
    gameStore.setState({ spyGateMode: btn.dataset.mode });
  } else if (action === 'select-spy-cat') {
    soundFx.tap();
    gameStore.setState({ spyCat: btn.dataset.cat });
    if (s.screen === 'lobby' && s.role === 'host') syncLobbyToAllGuests();
  } else if (action === 'select-spy-duration') {
    soundFx.tap();
    gameStore.setState({ spyDurationSec: Number(btn.dataset.seconds) || 180 });
    if (s.screen === 'lobby' && s.role === 'host') syncLobbyToAllGuests();
  } else if (action === 'select-spy-count') {
    soundFx.tap();
    gameStore.setState({ spyPlayerCount: Number(btn.dataset.count) || 4 });
  } else if (action === 'start-spy-local') {
    soundFx.joined();
    const count = Math.min(8, Math.max(3, s.spyPlayerCount || 4));
    const players = Array.from({ length: count }, (_, i) =>
      makePlayer(`local-${i}`, s.localNames[i] || `لاعب ${i + 1}`, i, i === 0)
    );
    gameStore.setState({
      ...RESET_MODE_FLAGS,
      isSpy: true,
      gameMode: 'classic',
      showSpyGate: false,
      players,
      playMode: 'local',
      role: 'host',
      myId: players[0].id,
    });
    startLocalSpyRound();
  } else if (action === 'create-spy-room') {
    await createOnlineRoom({ isSpy: true });
  } else if (action === 'start-spy-online') {
    soundFx.joined();
    startOnlineSpyRound();
  } else if (action === 'spy-show-card') {
    soundFx.tap();
    if (s.spyState) gameStore.setState({ spyState: { ...s.spyState, cardVisible: true } });
  } else if (action === 'spy-next-card') {
    soundFx.tap();
    const spy = s.spyState;
    if (!spy) return;
    if (spy.revealIdx + 1 < s.players.length) {
      gameStore.setState({ spyState: { ...spy, revealIdx: spy.revealIdx + 1, cardVisible: false } });
    } else {
      gameStore.setState({
        spyState: {
          ...spy,
          phase: 'discuss',
          cardVisible: false,
          startedAt: Date.now(),
          timeLeft: spy.durationSec || 180,
        },
      });
      startSpyTimer();
    }
  } else if (action === 'spy-toggle-my-card') {
    soundFx.tap();
    if (s.spyState) gameStore.setState({ spyState: { ...s.spyState, cardVisible: !s.spyState.cardVisible } });
  } else if (action === 'spy-start-vote') {
    soundFx.pop();
    spyStartVote();
  } else if (action === 'spy-cast-vote') {
    spyCastVote(s.myId, btn.dataset.target);
  } else if (action === 'spy-finish-vote') {
    soundFx.pop();
    spyFinishVote();
  } else if (action === 'spy-guess-word') {
    spyGuessWord(s.myId, btn.dataset.word);
  } else if (action === 'spy-skip-guess') {
    spySkipGuess();
  } else if (action === 'spy-rematch') {
    soundFx.joined();
    if (s.playMode === 'local') startLocalSpyRound();
    else startOnlineSpyRound();
  }
}
