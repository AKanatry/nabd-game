// Entry sheets of the special modes: «مين فينا؟», kids and English
import { soundFx } from '../engine/soundFx.js';
import { gameStore } from '../engine/gameStore.js';
import { startTimer } from '../engine/roundFlow.js';
import { createOnlineRoom } from '../engine/roomLifecycle.js';
import { loadEnglishBank } from '../data/qEnglish.js';
import { exclusive, gate, localChoice, setting } from './shared.js';

const clamp = (n, min, max, fallback) => Math.min(max, Math.max(min, Number(n) || fallback));

function startLocalMatch(count, mode) {
  soundFx.joined();
  gameStore.seatLocalPlayers(count, mode);
  gameStore.startMatch();
  startTimer();
}

export const actions = {
  ...gate('ml', 'showMostLikelyGate', 'mlGateMode'),
  'select-ml-cat': setting('mostLikelyCat', (btn) => btn.dataset.cat),
  'start-ml-local': ({ s }) => startLocalMatch(clamp(s.localPlayerCount, 2, 8, 3), { isMostLikely: true }),
  'create-ml-online': () => createOnlineRoom('isMostLikely'),

  // Adult difficulty and timer choices must not follow the children into their section
  ...gate('kids', 'showKidsGate', 'kidsGateMode', () => ({ difficulty: 'all', customTimerSec: 0 })),
  'select-kids-cat': setting('kidsCat', (btn) => btn.dataset.cat),
  'select-kids-count': localChoice('kidsPlayerCount', (btn) => clamp(btn.dataset.count, 1, 4, 1)),
  'start-kids-local': ({ s }) => startLocalMatch(clamp(s.kidsPlayerCount, 1, 4, 1), { isKids: true, label: 'بطل' }),
  'create-kids-room': () => createOnlineRoom('isKids'),

  ...gate('eng', 'showEnglishGate', 'engGateMode', () => {
    loadEnglishBank(); // starts downloading while the options are being chosen
    return {};
  }),
  'select-eng-cat': setting('engCat', (btn) => btn.dataset.cat),
  'start-eng-local': exclusive(async () => {
    await loadEnglishBank();
    const s = gameStore.state;
    if (s.screen !== 'home' || !s.showEnglishGate) return;
    startLocalMatch(clamp(s.localPlayerCount, 1, 4, 1), { isEnglish: true, label: 'Player' });
  }),
  'create-eng-room': () => {
    loadEnglishBank();
    return createOnlineRoom('isEnglish');
  },
};
