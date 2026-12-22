import { REACTIONS, icon } from './icons.js';

let particles = [];
let rafId = null;

export function showToast(message, variant = 'default') {
  const root = document.getElementById('toast-root');
  if (!root) return;
  const el = document.createElement('div');
  el.className = `toast ${variant === 'gold' ? 'is-gold' : ''} ${variant === 'error' ? 'is-error' : ''}`;
  el.innerHTML = `<span>${escapeHtml(message)}</span>`;
  root.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(8px)';
    el.style.transition = 'opacity 200ms, transform 200ms';
    setTimeout(() => el.remove(), 220);
  }, 2600);
}

export function spawnReaction(reactionId, senderName = '') {
  const layer = document.getElementById('reactions-layer');
  const rx = REACTIONS.find((r) => r.id === reactionId);
  if (!layer || !rx) return;

  const el = document.createElement('div');
  el.className = 'floating-reaction';
  const leftPct = 18 + Math.random() * 64;
  el.style.left = `${leftPct}%`;
  el.style.borderColor = rx.color;
  el.innerHTML = `
    <span style="color:${rx.color};display:grid;place-items:center">${icon(rx.icon, 18, 2.3)}</span>
    <span>${escapeHtml(senderName ? `${senderName}: ${rx.label}` : rx.label)}</span>
  `;
  layer.appendChild(el);
  setTimeout(() => el.remove(), 1900);
}

export function burstCelebration(count = 42) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const canvas = document.getElementById('fx-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const colors = ['#E85D75', '#E6B87A', '#FAF3F0', '#C693E8', '#52C997'];
  const cx = window.innerWidth / 2;
  const cy = window.innerHeight * 0.36;

  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
    const speed = 2.6 + Math.random() * 5.2;
    particles.push({
      x: cx,
      y: cy,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 2.4,
      size: 5 + Math.random() * 5,
      color: colors[i % colors.length],
      life: 1,
      decay: 0.015 + Math.random() * 0.012,
      rot: Math.random() * Math.PI,
      vrot: (Math.random() - 0.5) * 0.18,
      heart: i % 3 === 0,
    });
  }

  if (!rafId) {
    const tick = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      particles = particles.filter((p) => p.life > 0.02);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.13;
        p.rot += p.vrot;
        p.life -= p.decay;

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;

        if (p.heart) {
          const s = p.size * 0.6;
          ctx.beginPath();
          ctx.moveTo(0, s);
          ctx.bezierCurveTo(-s * 1.4, -s * 0.2, -s * 0.8, -s * 1.5, 0, -s * 0.4);
          ctx.bezierCurveTo(s * 0.8, -s * 1.5, s * 1.4, -s * 0.2, 0, s);
          ctx.fill();
        } else {
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        }
        ctx.restore();
      }

      if (particles.length > 0) {
        rafId = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        rafId = null;
      }
    };
    rafId = requestAnimationFrame(tick);
  }
}

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
