import { gameStore } from '../engine/gameStore.js';
import { createOnlineRoom } from '../engine/roomLifecycle.js';
import { beginTabooTurn, nextTabooTurn, recordTabooAction, startTabooMatch } from '../engine/tabooController.js';
import { gate, localChoice, setting } from './shared.js';

// Two equal teams
const evenCount = (n) => ([2, 4, 6, 8].includes(Number(n)) ? Number(n) : 4);

export const actions = {
  ...gate('taboo', 'showTabooGate', 'tabooGateMode'),
  'select-taboo-cat': setting('tabooCat', (btn) => btn.dataset.cat),
  'select-taboo-duration': setting('tabooDurationSec', (btn) => Number(btn.dataset.seconds) || 60),
  'select-taboo-count': localChoice('tabooPlayerCount', (btn) => evenCount(btn.dataset.count)),
  'start-taboo-local': ({ s }) => {
    gameStore.seatLocalPlayers(evenCount(s.tabooPlayerCount), { isTaboo: true });
    startTabooMatch();
  },
  'create-taboo-online': () => createOnlineRoom('isTaboo'),
  'start-taboo-online': () => startTabooMatch(),
  'taboo-replay': () => startTabooMatch(),
  'taboo-begin-turn': () => beginTabooTurn(),
  'taboo-act': ({ btn }) => recordTabooAction(btn.dataset.kind),
  'taboo-next-turn': () => nextTabooTurn(),
};
