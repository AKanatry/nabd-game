import { soundFx } from '../engine/soundFx.js';
import { gameStore } from '../engine/gameStore.js';
import { createOnlineRoom } from '../engine/roomLifecycle.js';
import {
  spyCastVote, spyFinishVote, spyGuessWord, spySkipGuess, spyStartVote,
  startLocalSpyRound, startOnlineSpyRound, startSpyTimer,
} from '../engine/spyController.js';
import { gate, localChoice, setting } from './shared.js';

const patchRound = (patch) => {
  const { spyState } = gameStore.state;
  if (spyState) gameStore.setState({ spyState: { ...spyState, ...patch } });
};

const startOnline = () => {
  soundFx.joined();
  startOnlineSpyRound();
};

export const actions = {
  ...gate('spy', 'showSpyGate', 'spyGateMode'),
  'select-spy-cat': setting('spyCat', (btn) => btn.dataset.cat),
  'select-spy-duration': setting('spyDurationSec', (btn) => Number(btn.dataset.seconds) || 180),
  'select-spy-count': localChoice('spyPlayerCount', (btn) => Number(btn.dataset.count) || 4),
  'start-spy-local': ({ s }) => {
    soundFx.joined();
    gameStore.seatLocalPlayers(Math.min(8, Math.max(3, s.spyPlayerCount || 4)), { isSpy: true });
    startLocalSpyRound();
  },
  'create-spy-room': () => createOnlineRoom('isSpy'),
  'start-spy-online': startOnline,

  'spy-show-card': () => {
    soundFx.tap();
    patchRound({ cardVisible: true });
  },
  'spy-toggle-my-card': ({ s }) => {
    soundFx.tap();
    patchRound({ cardVisible: !s.spyState?.cardVisible });
  },
  'spy-next-card': ({ s }) => {
    const spy = s.spyState;
    if (!spy) return;
    soundFx.tap();
    if (spy.revealIdx + 1 < s.players.length) {
      patchRound({ revealIdx: spy.revealIdx + 1, cardVisible: false });
      return;
    }
    patchRound({ phase: 'discuss', cardVisible: false, startedAt: Date.now(), timeLeft: spy.durationSec || 180 });
    startSpyTimer();
  },
  'spy-start-vote': () => {
    soundFx.pop();
    spyStartVote();
  },
  'spy-cast-vote': ({ btn, s }) => spyCastVote(s.myId, btn.dataset.target),
  'spy-finish-vote': () => {
    soundFx.pop();
    spyFinishVote();
  },
  'spy-guess-word': ({ btn, s }) => spyGuessWord(s.myId, btn.dataset.word),
  'spy-skip-guess': spySkipGuess,
  'spy-rematch': ({ s }) => {
    if (s.playMode !== 'local') {
      startOnline();
      return;
    }
    soundFx.joined();
    startLocalSpyRound();
  },
};
