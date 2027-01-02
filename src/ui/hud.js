// Small in-place updates of the running round, so typing and animations are never interrupted by a full render
import { timeShare, timerTone } from './screenPlay.js';

export function paintTimer(s) {
  const urgent = s.timeLeft <= 4;
  const valueEl = document.getElementById('hud-timer-value');
  if (valueEl) valueEl.textContent = `${s.timeLeft}ث`;
  document.getElementById('hud-timer')?.classList.toggle('is-urgent', urgent);
  const ringEl = document.getElementById('hud-ring');
  if (ringEl) {
    ringEl.setAttribute('class', `rm-ring ${timerTone(s.timeLeft)}`);
    ringEl.lastElementChild.style.strokeDashoffset = String(100 - timeShare(s));
  }
  const barEl = document.getElementById('hud-timebar');
  if (barEl) {
    barEl.classList.toggle('is-urgent', urgent);
    barEl.firstElementChild.style.width = `${timeShare(s)}%`;
  }
}

export function paintAnswerProgress(s) {
  const countEl = document.getElementById('hud-answered-count');
  if (countEl) {
    const active = s.players.filter((p) => !p.eliminated).length || s.players.length;
    countEl.textContent = `${Object.keys(s.answers).length}/${active}`;
  }
  const grid = document.getElementById('waiting-roster');
  if (!grid) return;
  for (const p of s.players) {
    const card = grid.querySelector(`[data-wait-id="${CSS.escape(p.id)}"]`);
    if (!card) continue;
    const done = s.answers[p.id] !== undefined;
    card.classList.toggle('is-answered', done);
    const status = card.querySelector('.wait-status');
    if (!status) continue;
    status.textContent = done ? 'جاوب!' : 'يفكر...';
    status.style.color = done ? 'var(--tint-green)' : 'var(--text-muted)';
  }
}
