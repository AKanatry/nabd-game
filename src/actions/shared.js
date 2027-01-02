// Building blocks for the click-action tables. An action receives { btn, e, s }.
import { soundFx } from '../engine/soundFx.js';
import { gameStore } from '../engine/gameStore.js';
import { syncLobbyIfLeading } from '../engine/lobbySync.js';

// Only one slow action (bank download, match start) at a time
const lock = { busy: false };

export const exclusive = (fn) => async (ctx) => {
  if (lock.busy) return;
  lock.busy = true;
  try {
    await fn(ctx);
  } finally {
    lock.busy = false;
  }
};

// A choice that the whole room sees when the leader changes it in the lobby
export const setting = (key, read) => ({ btn }) => {
  soundFx.tap();
  gameStore.setState({ [key]: read(btn) });
  syncLobbyIfLeading();
};

// A choice that matters only on this device
export const localChoice = (key, read) => ({ btn }) => {
  soundFx.tap();
  gameStore.setState({ [key]: read(btn) });
};

// Same action from the close button and from a click on the backdrop itself
export const closers = (name, close) => ({
  [`close-${name}`]: close,
  [`close-${name}-bg`]: (ctx) => { if (ctx.e.target === ctx.btn) close(ctx); },
});

// The entry sheet of a special mode: open, close, same-device/online tabs
export const gate = (name, flag, modeKey, onOpen = () => ({})) => ({
  [`open-${name}-gate`]: () => {
    soundFx.tap();
    gameStore.setState({ [flag]: true, errorMsg: '', ...onOpen() });
  },
  ...closers(`${name}-gate`, () => gameStore.setState({ [flag]: false })),
  [`set-${name}-gate-mode`]: localChoice(modeKey, (btn) => btn.dataset.mode),
});
