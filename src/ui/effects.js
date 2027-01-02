import { REACTIONS, icon } from './icons.js';

let particles = [];
let rafId = null;

export function showToast(message, variant = 'default') {
  const root = document.getElementById('toast-root');
  if (!root) return;
  // One at a time: a stack would cover the clock of the running round
  root.replaceChildren();
  const el = document.createElement('div');
  el.className = `toast ${variant === 'gold' ? 'is-gold' : ''} ${variant === 'error' ? 'is-error' : ''}`;
  el.textContent = message;
  root.appendChild(el);
  // Long messages get more reading time
  setTimeout(() => {
    el.classList.add('is-leaving');
    setTimeout(() => el.remove(), 220);
  }, Math.min(6000, 2200 + String(message).length * 35));
}

export function spawnReaction(reactionId, senderName = '') {
  const layer = document.getElementById('reactions-layer');
  const rx = REACTIONS.find((r) => r.id === reactionId);
  if (!layer || !rx) return;

  const el = document.createElement('div');
  el.className = 'floating-reaction';
  el.style.left = `${16 + Math.random() * 68}%`;
  el.style.borderColor = rx.color;
  el.innerHTML = `
    <span style="color:${rx.color};display:grid;place-items:center">${icon(rx.icon, 17, 2.3)}</span>
    <span>${escapeHtml(senderName ? `${senderName}: ${rx.label}` : rx.label)}</span>
  `;
  layer.appendChild(el);
  setTimeout(() => el.remove(), 1850);
}

export function burstCelebration(count = 44) {
  if (document.documentElement.dataset.reducedMotion === 'true') return;
  const canvas = document.getElementById('fx-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const colors = ['#F43F5E', '#FBBF24', '#10B981', '#F4F4F7', '#A855F7'];
  const cx = window.innerWidth / 2;
  const cy = window.innerHeight * 0.34;

  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
    const speed = 2.8 + Math.random() * 5.6;
    particles.push({
      x: cx,
      y: cy,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 2.6,
      size: 4 + Math.random() * 5,
      color: colors[i % colors.length],
      life: 1,
      decay: 0.015 + Math.random() * 0.012,
      rot: Math.random() * Math.PI,
      vrot: (Math.random() - 0.5) * 0.2,
    });
  }

  if (!rafId) {
    const tick = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      particles = particles.filter((p) => p.life > 0.02);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.14;
        p.rot += p.vrot;
        p.life -= p.decay;

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        ctx.restore();
      }

      if (particles.length > 0) rafId = requestAnimationFrame(tick);
      else {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        rafId = null;
      }
    };
    rafId = requestAnimationFrame(tick);
  }
}

export function spinWheel(fromAngle, toAngle) {
  if (document.documentElement.dataset.reducedMotion === 'true') return;
  // The drawn angle is already the final one, so the wheel can only come to rest on the announced segment
  document.querySelector('.wheel-spinner')?.animate(
    [{ transform: `rotate(${fromAngle}deg)` }, { transform: `rotate(${toAngle}deg)` }],
    { duration: 3350, easing: 'cubic-bezier(0.14, 0.82, 0.2, 1)' },
  );
}

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function safeColor(c, fallback = '#F43F5E') {
  return /^#[0-9a-fA-F]{6}$/.test(String(c || '')) ? c : fallback;
}
