// Development helper, never bundled: plays a seat by itself so several tabs can test a room together.
// In the dev server console of each tab: (await import('/tests/browser-autoplay.js')).start()
import { gameStore as G } from '/src/engine/gameStore.js';

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
export const errors = [];
addEventListener('error', (e) => errors.push(e.message));
addEventListener('unhandledrejection', (e) => errors.push(String(e.reason?.stack || e.reason)));
window.confirm = () => true;

export function press(action, match = () => true) {
  const btn = [...document.querySelectorAll(`[data-action="${action}"]`)].find((b) => !b.disabled && match(b));
  btn?.click();
  return Boolean(btn);
}

export async function until(test, ms = 10000) {
  const limit = Date.now() + ms;
  while (!test()) {
    if (Date.now() > limit) throw new Error(`timeout: ${test}`);
    await wait(50);
  }
}

function step() {
  const s = G.state;
  if (s.screen !== 'play' || s.isSpectator || s.isDisplay) return;
  if (s.isSpy) {
    if (s.spyState?.phase === 'vote') press('spy-cast-vote', () => Math.random() < 0.5);
    else if (s.spyState?.phase === 'spy_guess') press('spy-guess-word');
    return;
  }
  if (s.isTaboo) {
    press('taboo-act', () => Math.random() < 0.3);
    return;
  }
  if (s.phase === 'reveal') {
    if (Math.random() < 0.3) press('vote-open');
    if (s.role === 'host') press('next-round');
    return;
  }
  if (s.gameMode === 'buzzer' && G.currentQuestion?.type === 'trivia') {
    if (!s.buzzerHolder) press('buzz-claim');
    else if (s.buzzerHolder === s.myId) press('buzz-answer');
    return;
  }
  if (s.answers[s.myId] !== undefined) return;
  const input = document.getElementById('open-answer-input');
  if (input) {
    input.value = '7';
    input.form.requestSubmit();
    return;
  }
  if (Math.random() < 0.2) press('use-lifeline');
  press('pick-answer', () => Math.random() < 0.5) || press('pick-answer');
}

let timer = 0;
export function start() {
  clearInterval(timer);
  timer = setInterval(step, 400);
}
export const stop = () => clearInterval(timer);

export const scores = () => `${G.state.screen} ${G.state.history.length} ${G.state.players.map((p) => `${p.name}:${p.score}`).join(' ')}`;
export { G as store, wait };
