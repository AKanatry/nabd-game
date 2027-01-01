// "سهرة على الطاولة": the seven modes held as a hand of cards.
// Tap selects, a second tap flips to the rules, dragging up (or "العب") throws the card and starts the mode.
import gsap from 'gsap';
import { CAROUSEL_MODES } from './kineticArtwork.js';
import { loadDailyState, getTodayDailyResult } from '../engine/dailyChallenge.js';
import { soundFx } from '../engine/soundFx.js';
import { escapeHtml } from './effects.js';

const TOSS_DISTANCE = 70;
const TAP_SLOP = 8;
const SWIPE_DISTANCE = 40;

let selected = 0;
let flipped = false;
let activeCleanup = null;

const reducedMotion = () => document.documentElement.dataset.reducedMotion === 'true';

const SPY_ART = `
  <span class="ct-eye"><span class="ct-pupil"></span></span>`;

function cardArt(mode) {
  if (mode.id === 'spy') return SPY_ART;
  if (mode.id === 'taboo') return `${mode.svg}<span class="ct-stamp">ممنوع</span>`;
  return mode.svg;
}

export function renderCardTableHtml() {
  const daily = loadDailyState();
  const todayDone = Boolean(getTodayDailyResult());

  return `
    <section class="ct-section" aria-label="أوراق التحديات">
      <div class="ct-head">
        <h2 class="ct-title">اختاروا ورقة</h2>
        <p class="ct-hint">اضغط الورقة لتقرأ القواعد، واسحبها لأعلى لتبدأ</p>
      </div>

      <div class="ct-hand" id="ct-hand">
        ${CAROUSEL_MODES.map((m, i) => `
          <div class="ct-card ${m.themeClass} ct-${m.id}" data-ct-index="${i}" role="button" tabindex="0" aria-label="${escapeHtml(m.title)}">
            <div class="ct-flip">
              <div class="ct-face ct-front">
                <span class="ct-num tabular">${m.indexLabel}</span>
                <div class="ct-art">${cardArt(m)}</div>
                <h3 class="ct-name">${escapeHtml(m.title)}</h3>
                ${m.id === 'vip' ? '<span class="ct-shine" aria-hidden="true"></span>' : ''}
              </div>
              <div class="ct-face ct-back">
                <h3 class="ct-name">${escapeHtml(m.title)}</h3>
                <p class="ct-rules">${escapeHtml(m.id === 'daily' && todayDone ? `مكتمل اليوم — سلسلتك ${daily.currentStreak} يوم` : m.subtitle)}</p>
                <span class="ct-meta">${escapeHtml(m.metaStrip)}</span>
                <button type="button" class="ct-play" data-action="${m.action}">العب ←</button>
              </div>
            </div>
          </div>
        `).join('')}
      </div>

      <div class="ct-actions">
        <button type="button" class="ct-btn" data-ct="prev" aria-label="الورقة السابقة">→</button>
        <button type="button" class="ct-btn ct-random" data-ct="random">اختاروا لنا</button>
        <button type="button" class="ct-btn" data-ct="next" aria-label="الورقة التالية">←</button>
      </div>
    </section>
  `;
}

export function mountCardTable() {
  unmountCardTable();
  const hand = document.getElementById('ct-hand');
  if (!hand) return;
  const cards = Array.from(hand.querySelectorAll('.ct-card'));
  const count = cards.length;
  const section = hand.closest('.ct-section');
  const cleanups = [];
  let shuffleId = null;
  let drag = null;

  const listen = (target, type, fn) => {
    target.addEventListener(type, fn);
    cleanups.push(() => target.removeEventListener(type, fn));
  };

  // Shortest way round the hand, so the first and last cards are neighbours
  const offsetOf = (i) => {
    let d = i - selected;
    if (d > count / 2) d -= count;
    if (d < -count / 2) d += count;
    return d;
  };

  function layout() {
    const cardWidth = cards[0].offsetWidth || 160;
    const spread = Math.min(cardWidth * 0.62, Math.max(30, (hand.clientWidth - cardWidth) / 6.4));
    cards.forEach((card, i) => {
      const d = offsetOf(i);
      const lift = d === 0 ? -26 : Math.abs(d) * Math.abs(d) * 3;
      // RTL: the next card sits to the left
      card.style.transform = `translate(${-d * spread}px, ${lift}px) rotate(${-d * 6}deg) scale(${d === 0 ? 1.08 : 1})`;
      card.style.zIndex = String(10 - Math.abs(d));
      card.classList.toggle('is-selected', d === 0);
      card.classList.toggle('is-flipped', d === 0 && flipped);
    });
  }

  function select(i, { sound = true } = {}) {
    const next = (i + count) % count;
    if (next === selected) return;
    selected = next;
    flipped = false;
    if (sound) soundFx.carouselTick();
    layout();
  }

  function flip() {
    flipped = !flipped;
    soundFx.tap();
    layout();
  }

  function toss(card) {
    const launch = () => card.querySelector('.ct-play')?.click();
    soundFx.stamp();
    if (reducedMotion()) { launch(); return; }
    card.classList.add('is-tossed');
    const id = setTimeout(() => {
      card.classList.remove('is-tossed');
      layout();
      launch();
    }, 320);
    cleanups.push(() => clearTimeout(id));
  }

  function shuffle() {
    if (shuffleId) return;
    flipped = false;
    let steps = count + Math.floor(Math.random() * count);
    const land = () => { flipped = true; soundFx.lockIn(); layout(); };
    if (reducedMotion()) { selected = Math.floor(Math.random() * count); land(); return; }
    shuffleId = setInterval(() => {
      select(selected + 1);
      steps -= 1;
      if (steps <= 0) {
        clearInterval(shuffleId);
        shuffleId = null;
        land();
      }
    }, 90);
  }

  cards.forEach((card, i) => {
    listen(card, 'pointerdown', (e) => {
      if (e.target.closest('.ct-play') || e.button > 0) return;
      drag = { card, i, x: e.clientX, y: e.clientY, dx: 0, dy: 0, base: card.style.transform };
      try { card.setPointerCapture(e.pointerId); } catch {}
    });
    listen(card, 'pointermove', (e) => {
      if (!drag || drag.card !== card) return;
      drag.dx = e.clientX - drag.x;
      drag.dy = e.clientY - drag.y;
      if (drag.dy < -TAP_SLOP && i === selected) {
        card.classList.add('is-dragging');
        card.style.transform = `translateY(${drag.dy}px) ${drag.base}`;
      }
    });
    listen(card, 'pointerup', () => {
      if (!drag || drag.card !== card) return;
      const { dx, dy } = drag;
      drag = null;
      card.classList.remove('is-dragging');
      if (dy < -TOSS_DISTANCE && i === selected) toss(card);
      else if (Math.abs(dx) > SWIPE_DISTANCE && Math.abs(dx) > Math.abs(dy)) select(selected + (dx > 0 ? 1 : -1));
      else if (Math.abs(dx) <= TAP_SLOP && Math.abs(dy) <= TAP_SLOP) {
        if (i === selected) flip(); else select(i);
      } else layout();
    });
    listen(card, 'pointercancel', () => {
      drag = null;
      card.classList.remove('is-dragging');
      layout();
    });
    listen(card, 'keydown', (e) => {
      if (e.target !== card) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (i === selected) flip(); else select(i);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        select(selected + (e.key === 'ArrowLeft' ? 1 : -1));
        cards[selected].focus();
      }
    });
  });

  listen(section, 'click', (e) => {
    const kind = e.target.closest('[data-ct]')?.dataset.ct;
    if (kind === 'prev') select(selected - 1);
    else if (kind === 'next') select(selected + 1);
    else if (kind === 'random') shuffle();
  });

  const eye = hand.querySelector('.ct-eye');
  const pupil = hand.querySelector('.ct-pupil');
  if (eye && !reducedMotion()) {
    listen(document, 'pointermove', (e) => {
      const r = eye.getBoundingClientRect();
      const a = Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2);
      pupil.style.transform = `translate(${Math.cos(a) * 18}px, ${Math.sin(a) * 8}px)`;
    });
  }

  listen(window, 'resize', layout);
  layout();

  activeCleanup = () => {
    if (shuffleId) clearInterval(shuffleId);
    cleanups.forEach((fn) => fn());
  };
}

export function unmountCardTable() {
  activeCleanup?.();
  activeCleanup = null;
}

// The brand splash from index.html; timers rather than animation frames so it can never stick
export function dismissAppSplash() {
  const splash = document.getElementById('app-splash');
  if (!splash || splash.dataset.leaving) return;
  splash.dataset.leaving = '1';
  setTimeout(() => splash.classList.add('is-leaving'), reducedMotion() ? 0 : 700);
  setTimeout(() => splash.classList.add('is-hidden'), reducedMotion() ? 50 : 1100);
}

export function playLobbyEntrance() {
  if (reducedMotion()) return;
  const parts = [
    ['.bc-topbar', { opacity: 0, y: -16 }, 0],
    ['.screen > .panel', { opacity: 0, y: -32 }, 0.14],
    ['.screen > .reaction-bar', { opacity: 0, y: 24 }, 0.28],
  ];
  parts.forEach(([selector, from, delay]) => {
    const el = document.querySelector(selector);
    if (el) gsap.fromTo(el, from, { opacity: 1, y: 0, duration: 0.5, delay, ease: 'power3.out', clearProps: 'transform,opacity' });
  });
}
