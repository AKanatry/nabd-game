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
let mountedHand = null;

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
    <section class="ct-section" data-keep="cards-${todayDone ? daily.currentStreak : 'open'}" aria-label="أوراق التحديات">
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
  const hand = document.getElementById('ct-hand');
  if (hand && hand === mountedHand) return;
  unmountCardTable();
  if (!hand) return;
  mountedHand = hand;
  const cards = Array.from(hand.querySelectorAll('.ct-card'));
  const count = cards.length;
  const section = hand.closest('.ct-section');
  const cleanups = [];
  const timers = [];
  const motion = { pos: selected };
  let cardWidth = 0;
  let spread = 0;
  let drag = null;
  let tossing = false;
  let shuffling = false;
  let heading = selected; // where the current glide will stop

  const listen = (target, type, fn, options) => {
    target.addEventListener(type, fn, options);
    cleanups.push(() => target.removeEventListener(type, fn, options));
  };

  const wrapIndex = (n) => ((n % count) + count) % count;

  // Shortest way round the hand, so the first and last cards are neighbours
  const offsetOf = (i) => {
    let d = wrapIndex(i - motion.pos);
    if (d > count / 2) d -= count;
    return d;
  };

  const poseOf = (i) => {
    const d = offsetOf(i);
    const away = Math.abs(d);
    const front = Math.max(0, 1 - away);
    return {
      d,
      x: -d * spread, // RTL: the next card sits to the left
      y: away * away * 3 - 26 * front,
      rotate: -d * 6,
      scale: 1 + 0.08 * front,
    };
  };

  const transformOf = ({ x, y, rotate, scale }) => `translate3d(${x}px, ${y}px, 0) rotate(${rotate}deg) scale(${scale})`;

  function measure() {
    cardWidth = cards[0].offsetWidth || 160;
    spread = Math.min(cardWidth * 0.62, Math.max(30, (hand.clientWidth - cardWidth) / 6.4));
  }

  // One frame of the hand at the current (fractional) position
  function layout() {
    const front = wrapIndex(Math.round(motion.pos));
    cards.forEach((card, i) => {
      const pose = poseOf(i);
      const away = Math.abs(pose.d);
      card.style.transform = transformOf(pose);
      card.style.zIndex = String(100 - Math.round(away * 10));
      // The card passing from one end of the hand to the other fades instead of jumping
      card.style.opacity = String(Math.min(1, Math.max(0, (count / 2 - away) * 2)));
      card.style.setProperty('--dim', String(Math.min(0.34, away * 0.34)));
      card.classList.toggle('is-selected', i === front);
      card.classList.toggle('is-flipped', i === front && flipped);
    });
  }

  function glideTo(target, { duration = 0.55, ease = 'power3.out', onDone } = {}) {
    gsap.killTweensOf(motion);
    selected = wrapIndex(target);
    heading = target;
    if (reducedMotion()) {
      motion.pos = target;
      layout();
      onDone?.();
      return;
    }
    let lastFront = Math.round(motion.pos);
    gsap.to(motion, {
      pos: target,
      duration,
      ease,
      onUpdate() {
        const front = Math.round(motion.pos);
        if (front !== lastFront) { lastFront = front; soundFx.carouselTick(); }
        layout();
      },
      onComplete: onDone,
    });
  }

  function step(delta) {
    if (shuffling) return;
    flipped = false;
    // Quick repeated presses add up instead of restarting from wherever the cards are
    glideTo((gsap.getTweensOf(motion).length ? heading : Math.round(motion.pos)) + delta);
    layout();
  }

  function goTo(i) {
    step(Math.round(offsetOf(i)));
  }

  function flip() {
    flipped = !flipped;
    soundFx.tap();
    layout();
  }

  function toss(card) {
    const launch = () => card.querySelector('.ct-play')?.click();
    tossing = true;
    soundFx.stamp();
    if (reducedMotion()) { tossing = false; launch(); return; }
    card.classList.add('is-tossed');
    // The card grows to the middle and becomes the mode's screen
    card.style.zIndex = '200';
    card.style.transform = transformOf({ x: 0, y: -120, rotate: 0, scale: 1.9 });
    card.style.opacity = '0';
    timers.push(setTimeout(() => {
      tossing = false;
      card.classList.remove('is-tossed');
      layout();
      launch();
      document.querySelector('.modal-card')?.animate?.(
        [{ transform: 'scale(.6)', opacity: 0 }, { transform: 'none', opacity: 1 }],
        { duration: 320, easing: 'cubic-bezier(.3,1.3,.5,1)' },
      );
    }, 340));
  }

  function shuffle() {
    if (shuffling || tossing) return;
    shuffling = true;
    flipped = false;
    const from = Math.round(motion.pos);
    const steps = count + Math.floor(Math.random() * count);
    glideTo(from + steps, {
      duration: 1.9,
      ease: 'power3.inOut',
      onDone() {
        shuffling = false;
        flipped = true;
        soundFx.lockIn();
        layout();
      },
    });
  }

  function settle(card) {
    card.classList.remove('is-dragging');
    card.classList.add('is-returning');
    timers.push(setTimeout(() => card.classList.remove('is-returning'), 380));
    layout();
  }

  cards.forEach((card, i) => {
    listen(card, 'pointerdown', (e) => {
      if (e.target.closest('.ct-play') || e.button > 0 || tossing || shuffling) return;
      gsap.killTweensOf(motion);
      drag = {
        card, i, x: e.clientX, y: e.clientY, dx: 0, dy: 0, axis: '',
        pos: motion.pos, samples: [{ x: e.clientX, t: performance.now() }],
      };
      try { card.setPointerCapture(e.pointerId); } catch {}
    });
    listen(card, 'pointermove', (e) => {
      if (!drag || drag.card !== card) return;
      drag.dx = e.clientX - drag.x;
      drag.dy = e.clientY - drag.y;
      if (!drag.axis) {
        if (Math.max(Math.abs(drag.dx), Math.abs(drag.dy)) <= TAP_SLOP) return;
        const front = i === wrapIndex(Math.round(motion.pos));
        drag.axis = front && drag.dy < 0 && -drag.dy > Math.abs(drag.dx) ? 'lift' : 'swipe';
        if (drag.axis === 'swipe') flipped = false;
      }
      if (drag.axis === 'lift') {
        const pose = poseOf(i);
        card.classList.add('is-dragging');
        card.style.transform = transformOf({
          x: pose.x + drag.dx * 0.6, y: pose.y + Math.min(0, drag.dy), rotate: pose.rotate + drag.dx * 0.06, scale: pose.scale,
        });
      } else {
        const now = performance.now();
        drag.samples.push({ x: e.clientX, t: now });
        while (drag.samples.length > 2 && now - drag.samples[0].t > 100) drag.samples.shift();
        motion.pos = drag.pos + drag.dx / Math.max(spread, 60);
        layout();
      }
    });
    listen(card, 'pointerup', () => {
      if (!drag || drag.card !== card) return;
      const { dx, dy, axis, samples, pos } = drag;
      drag = null;
      if (!axis) {
        if (i === wrapIndex(Math.round(motion.pos))) { glideTo(Math.round(motion.pos)); flip(); } else goTo(i);
      } else if (axis === 'lift') {
        if (dy < -TOSS_DISTANCE) toss(card); else settle(card);
      } else {
        // A quick flick carries on for a few cards, a slow drag settles on the nearest one
        const first = samples[0];
        const last = samples[samples.length - 1];
        const speed = performance.now() - last.t > 80 ? 0 : (last.x - first.x) / Math.max(1, last.t - first.t);
        const throwBy = Math.max(-3, Math.min(3, (speed * 100) / Math.max(spread, 60)));
        let target = Math.round(motion.pos + throwBy);
        const start = Math.round(pos);
        if (target === start && Math.abs(dx) > SWIPE_DISTANCE) target = start + (dx > 0 ? 1 : -1);
        glideTo(target);
      }
    });
    listen(card, 'pointercancel', () => {
      if (!drag) return;
      drag = null;
      settle(card);
      glideTo(Math.round(motion.pos));
    });
    listen(card, 'keydown', (e) => {
      if (e.target !== card) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (i === selected) flip(); else goTo(i);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        step(e.key === 'ArrowLeft' ? 1 : -1);
        cards[selected].focus({ preventScroll: true });
      }
    });
  });

  listen(section, 'click', (e) => {
    const kind = e.target.closest('[data-ct]')?.dataset.ct;
    if (kind === 'prev') step(-1);
    else if (kind === 'next') step(1);
    else if (kind === 'random') shuffle();
  });

  const eye = hand.querySelector('.ct-eye');
  const pupil = hand.querySelector('.ct-pupil');
  if (eye && !reducedMotion()) {
    listen(document, 'pointermove', (e) => {
      const r = eye.getBoundingClientRect();
      const a = Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2);
      pupil.style.transform = `translate(${Math.cos(a) * 18}px, ${Math.sin(a) * 8}px)`;
    }, { passive: true });
  }

  listen(window, 'resize', () => { measure(); layout(); });
  measure();
  layout();

  activeCleanup = () => {
    gsap.killTweensOf(motion);
    timers.forEach(clearTimeout);
    cleanups.forEach((fn) => fn());
  };
}

export function unmountCardTable() {
  activeCleanup?.();
  activeCleanup = null;
  mountedHand = null;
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
