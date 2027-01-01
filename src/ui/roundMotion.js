// Round motion that CSS alone cannot do: counting scores up, and holding the
// win/lose sound until the answer has actually been shown.
export const REVEAL_SUSPENSE_MS = 900;
const COUNT_DELAY_MS = 1700;
const COUNT_STEPS = 24;
const COUNT_STEP_MS = 33;

const counted = new WeakSet();

export function motionAllowed() {
  return document.documentElement.dataset.reducedMotion !== 'true'
    && !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
}

export function afterSuspense(q, fn) {
  if (q?.type === 'trivia' && motionAllowed()) setTimeout(fn, REVEAL_SUSPENSE_MS);
  else fn();
}

// Timers rather than animation frames, so a backgrounded phone still ends on the right number
export function mountRoundMotion(root) {
  if (!motionAllowed()) return;
  root.querySelectorAll('[data-count-from]').forEach((el) => {
    if (counted.has(el)) return;
    counted.add(el);
    const from = Number(el.dataset.countFrom);
    const to = Number(el.dataset.countTo);
    if (!Number.isFinite(from) || !Number.isFinite(to) || from === to) return;
    el.textContent = String(from);
    let step = 0;
    setTimeout(function tick() {
      step += 1;
      el.textContent = String(Math.round(from + ((to - from) * step) / COUNT_STEPS));
      if (step < COUNT_STEPS) setTimeout(tick, COUNT_STEP_MS);
    }, COUNT_DELAY_MS);
  });
}

const HOLD_MS = 600;
const SWIPE_PX = 80;

// Press-and-hold: a secret card must not open from a stray tap
function initHoldToReveal() {
  let timer = null;
  let holding = null;
  const cancel = () => {
    clearTimeout(timer);
    holding?.classList.remove('rm-holding');
    holding = null;
  };
  document.addEventListener('pointerdown', (e) => {
    const btn = e.target.closest?.('[data-hold]');
    if (!btn) return;
    cancel();
    holding = btn;
    btn.classList.add('rm-holding');
    timer = setTimeout(() => {
      cancel();
      btn.dataset.held = '1';
      btn.click();
    }, HOLD_MS);
  });
  ['pointerup', 'pointercancel'].forEach((type) => document.addEventListener(type, cancel));
  document.addEventListener('contextmenu', (e) => { if (e.target.closest?.('[data-hold]')) e.preventDefault(); });
  window.addEventListener('click', (e) => {
    const btn = e.target.closest?.('[data-hold]');
    if (!btn) return;
    // Keyboard activation (detail 0 with no hold) still works for people who cannot press and hold
    if (btn.dataset.held === '1' || e.detail === 0) { delete btn.dataset.held; return; }
    e.preventDefault();
    e.stopImmediatePropagation();
  }, true);
}

function overlay(className, text, ms) {
  const el = document.createElement('div');
  el.className = className;
  el.setAttribute('aria-hidden', 'true');
  el.textContent = text;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), ms);
  return el;
}

// Taboo: swipe the card (right = guessed, left = skip), toss it away, stamp a foul
function initTabooMotion() {
  window.addEventListener('click', (e) => {
    const btn = e.target.closest?.('[data-action="taboo-act"]');
    if (!btn || !motionAllowed()) return;
    if (btn.dataset.kind === 'fault') { overlay('rm-foul', 'ممنوع!', 900); return; }
    const card = document.querySelector('.taboo-card');
    if (!card) return;
    const box = card.getBoundingClientRect();
    const ghost = card.cloneNode(true);
    ghost.className = `taboo-card rm-ghost ${btn.dataset.kind === 'correct' ? 'is-right' : 'is-left'}`;
    Object.assign(ghost.style, { left: `${box.left}px`, top: `${box.top}px`, width: `${box.width}px`, transform: '' });
    document.body.appendChild(ghost);
    setTimeout(() => ghost.remove(), 450);
  }, true);

  let drag = null;
  const drop = () => {
    if (drag) drag.card.style.transform = '';
    drag = null;
  };
  document.addEventListener('pointerdown', (e) => {
    const card = e.target.closest?.('.taboo-card:not(.rm-ghost)');
    if (card && document.querySelector('[data-action="taboo-act"][data-kind="correct"]')) drag = { card, x: e.clientX, dx: 0 };
  });
  document.addEventListener('pointermove', (e) => {
    if (!drag) return;
    drag.dx = e.clientX - drag.x;
    drag.card.style.transform = `translateX(${drag.dx}px) rotate(${drag.dx * 0.03}deg)`;
  });
  document.addEventListener('pointerup', () => {
    if (!drag) return;
    const { dx } = drag;
    drop();
    if (Math.abs(dx) > SWIPE_PX) document.querySelector(`[data-action="taboo-act"][data-kind="${dx > 0 ? 'correct' : 'skip'}"]`)?.click();
  });
  document.addEventListener('pointercancel', drop);
}

// Short and click-through: the round clock is already running underneath
function countdown() {
  ['3', '2', '1'].forEach((n, i) => setTimeout(() => overlay('rm-countdown', n, 480), i * 500));
}

export function onScreenChange(state, previous, celebrate) {
  if (!motionAllowed() || state.screen === previous) return;
  const freshMatch = state.screen === 'play' && (previous === 'lobby' || previous === 'home')
    && state.currentIndex === 0 && state.phase !== 'reveal' && !state.isSpy && !state.isTaboo;
  if (freshMatch) countdown();
  // Confetti lands as the winner's column finishes rising
  if (state.screen === 'summary' && previous === 'play') setTimeout(() => celebrate(60), 1300);
}

export function initGameMotion() {
  initHoldToReveal();
  initTabooMotion();
}
