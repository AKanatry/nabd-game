// GSAP-Powered 3D Orbital Kinetic Carousel ("عجلة التحديات")
// Supports pointer drag with momentum + spring snap, mouse wheel, arrows, pagination dots & keyboard arrows!
import gsap from 'gsap';
import { CAROUSEL_MODES } from './kineticArtwork.js';
import { loadDailyState, getTodayDailyResult } from '../engine/dailyChallenge.js';
import { escapeHtml } from './effects.js';

let savedIndex = 0;
let activeCleanup = null;
let hasAnimatedHomeOnce = false;

export function playLobbyEntrance() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const topbar = document.querySelector('.bc-topbar');
  const panel = document.querySelector('.screen > .panel');
  const reactionBar = document.querySelector('.screen > .reaction-bar');
  const tl = gsap.timeline();
  if (topbar) {
    tl.fromTo(
      topbar,
      { opacity: 0, y: -16, scale: 0.96 },
      { opacity: 1, y: 0, scale: 1, duration: 0.35, ease: 'power3.out', clearProps: 'transform,opacity' },
      0
    );
  }
  if (panel) {
    tl.fromTo(
      panel,
      { opacity: 0, y: -32 },
      { opacity: 1, y: 0, duration: 0.68, ease: 'elastic.out(1, 0.65)', clearProps: 'transform,opacity' },
      0.14
    );
  }
  if (reactionBar) {
    tl.fromTo(
      reactionBar,
      { opacity: 0, y: 24, scale: 0.94 },
      { opacity: 1, y: 0, scale: 1, duration: 0.52, ease: 'elastic.out(1, 0.62)', clearProps: 'transform,opacity' },
      0.28
    );
  }
}

export function resetHomeEntranceFlag() {
  hasAnimatedHomeOnce = false;
}

export function renderKineticCarouselHtml() {
  const dailyState = loadDailyState();
  const todayDone = Boolean(getTodayDailyResult());

  return `
    <section class="kc-section" aria-label="عجلة التحديات">
      <div class="kc-header">
        <div class="kc-title-group">
          <span class="kc-kicker">BROADCAST DECK // 07 MODES</span>
          <h2 class="kc-heading">عجلة التحديات</h2>
        </div>
        <div class="kc-controls">
          <button type="button" class="kc-arrow-btn" data-kc-dir="prev" aria-label="التحدي السابق">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="square"><polyline points="9 18 15 12 9 6" /></svg>
          </button>
          <button type="button" class="kc-arrow-btn" data-kc-dir="next" aria-label="التحدي التالي">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="square"><polyline points="15 18 9 12 15 6" /></svg>
          </button>
        </div>
      </div>

      <div class="kc-stage" id="kc-stage" tabindex="0" role="region" aria-roledescription="carousel" aria-label="اختر تحدي اللعب">
        <svg class="kc-arc-track" viewBox="0 0 960 260" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <marker id="kcArrowR" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" opacity="0.55" />
            </marker>
            <marker id="kcArrowL" viewBox="0 0 10 10" refX="3" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M 10 1 L 1 5 L 10 9 z" fill="currentColor" opacity="0.55" />
            </marker>
          </defs>
          <!-- Outer sweeping orbital guide with directional spin arrows -->
          <path d="M 48 214 Q 480 20 912 214" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="8 8" opacity="0.32" marker-start="url(#kcArrowL)" marker-end="url(#kcArrowR)" />
          <!-- Inner concentric orbital track -->
          <path d="M 110 242 Q 480 64 850 242" fill="none" stroke="currentColor" stroke-width="1.1" stroke-dasharray="4 10" opacity="0.2" />
          <!-- Subtle center calibration tick -->
          <line x1="480" y1="6" x2="480" y2="26" stroke="#f4b942" stroke-width="2" opacity="0.6" />
          <polygon points="480,32 474,23 486,23" fill="#f4b942" opacity="0.65" />
        </svg>

        <div class="kc-track" id="kc-track">
          ${CAROUSEL_MODES.map((m, idx) => {
            const sub = m.id === 'daily' && todayDone
              ? `مكتمل اليوم — سلسلتك ${dailyState.currentStreak} يوم`
              : m.subtitle;
            return `
              <article
                class="kc-card ${m.themeClass}"
                data-kc-index="${idx}"
                data-kc-action="${m.action}"
                role="group"
                aria-label="${escapeHtml(m.title)}"
              >
                <div class="kc-card-inner">
                  <div class="kc-card-top">
                    <span class="kc-card-num tabular">${m.indexLabel}</span>
                    <span class="kc-card-tag">${escapeHtml(m.id === 'daily' && todayDone ? 'مكتمل ✓' : m.tag)}</span>
                  </div>
                  <div class="kc-art-frame">${m.svg}</div>
                  <div class="kc-card-body">
                    <h3 class="kc-card-title">${escapeHtml(m.title)}</h3>
                    <p class="kc-card-sub">${escapeHtml(sub)}</p>
                  </div>
                  <button
                    type="button"
                    class="kc-card-cta"
                    data-action="${m.action}"
                  >
                    <span>${escapeHtml(m.cta)}</span>
                    <span aria-hidden="true">←</span>
                  </button>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      </div>

      <div class="kc-dots" id="kc-dots" role="tablist" aria-label="اختيار سريع للتحدي">
        ${CAROUSEL_MODES.map((m, idx) => `
          <button
            type="button"
            class="kc-dot ${idx === savedIndex ? 'is-active' : ''}"
            data-kc-dot="${idx}"
            aria-label="${escapeHtml(m.title)}"
          ></button>
        `).join('')}
      </div>
    </section>
  `;
}

export function mountKineticCarousel({ onLaunchAction } = {}) {
  if (activeCleanup) {
    activeCleanup();
    activeCleanup = null;
  }

  const stage = document.getElementById('kc-stage');
  const track = document.getElementById('kc-track');
  if (!stage || !track) return;

  const cards = Array.from(track.querySelectorAll('.kc-card'));
  const dots = Array.from(document.querySelectorAll('#kc-dots .kc-dot'));
  const prevBtn = document.querySelector('[data-kc-dir="prev"]');
  const nextBtn = document.querySelector('[data-kc-dir="next"]');
  const count = cards.length;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const ctrl = { pos: savedIndex };
  let activeTween = null;

  function modIndex(p) {
    return ((Math.round(p) % count) + count) % count;
  }

  function shortestDist(cardIdx, pos) {
    let d = cardIdx - pos;
    while (d > count / 2) d -= count;
    while (d < -count / 2) d += count;
    return d;
  }

  function layout() {
    const w = stage.clientWidth || 360;
    const spacing = w < 520 ? Math.min(218, w * 0.62) : Math.min(258, w * 0.32);
    const arcDrop = w < 520 ? 28 : 38;
    const centeredIdx = modIndex(ctrl.pos);
    savedIndex = centeredIdx;

    cards.forEach((card, idx) => {
      const d = shortestDist(idx, ctrl.pos);
      const absD = Math.abs(d);
      // Clear curved orbital arc: side cards drop downward and tilt ±9.5deg..±19deg along the tangent
      const x = -d * spacing;
      const y = absD * absD * arcDrop;
      const rotZ = -d * 9.5;
      const rotY = d * 15;
      const scale = Math.max(0.74, 1.04 - absD * 0.11);
      const opacity = absD > 2.35 ? 0 : Math.max(0.24, 1 - Math.max(0, absD - 0.9) * 0.38);
      const zIndex = 30 - Math.round(absD * 6);
      const isCenter = absD < 0.36;

      gsap.set(card, {
        x,
        y,
        rotation: rotZ,
        rotationY: rotY,
        scale,
        opacity,
        zIndex,
        force3D: true,
      });
      card.classList.toggle('is-centered', isCenter);
      card.style.pointerEvents = absD > 2.1 ? 'none' : 'auto';
    });

    dots.forEach((dot, idx) => {
      dot.classList.toggle('is-active', idx === centeredIdx);
    });
  }

  function snapTo(targetPos) {
    if (activeTween) activeTween.kill();
    const snapped = Math.round(targetPos);
    if (reducedMotion) {
      ctrl.pos = snapped;
      layout();
      return;
    }
    activeTween = gsap.to(ctrl, {
      pos: snapped,
      duration: 0.62,
      ease: 'back.out(1.25)',
      onUpdate: layout,
      onComplete: () => {
        ctrl.pos = modIndex(ctrl.pos);
        layout();
      },
    });
  }

  function spinStep(delta) {
    snapTo(Math.round(ctrl.pos) + delta);
  }

  // Pointer Drag + Momentum Physics
  let dragging = false;
  let movedPx = 0;
  let startX = 0;
  let startPos = 0;
  let lastX = 0;
  let lastTs = 0;
  let velocity = 0;

  const onPointerDown = (e) => {
    if (e.target.closest('button.kc-card-cta')) return;
    if (activeTween) activeTween.kill();
    dragging = true;
    movedPx = 0;
    startX = e.clientX;
    lastX = e.clientX;
    lastTs = performance.now();
    startPos = ctrl.pos;
    velocity = 0;
    stage.classList.add('is-dragging');
    try { stage.setPointerCapture(e.pointerId); } catch {}
  };

  const onPointerMove = (e) => {
    if (!dragging) return;
    const dx = e.clientX - startX;
    movedPx = Math.max(movedPx, Math.abs(dx));
    const w = stage.clientWidth || 360;
    const spacing = w < 520 ? Math.min(224, w * 0.64) : Math.min(266, w * 0.34);

    const now = performance.now();
    const dt = Math.max(8, now - lastTs);
    velocity = (e.clientX - lastX) / dt; // px/ms
    lastX = e.clientX;
    lastTs = now;

    // RTL drag right -> negative d, drag left -> positive d
    ctrl.pos = startPos + dx / spacing;
    layout();
  };

  const onPointerUp = (e) => {
    if (!dragging) return;
    dragging = false;
    stage.classList.remove('is-dragging');
    try { stage.releasePointerCapture(e.pointerId); } catch {}

    if (movedPx < 8) {
      // Treat as tap on a card
      const card = e.target.closest('.kc-card');
      if (card) {
        const idx = Number(card.dataset.kcIndex);
        const d = shortestDist(idx, ctrl.pos);
        if (Math.abs(d) > 0.35) {
          snapTo(ctrl.pos + d);
        } else if (typeof onLaunchAction === 'function') {
          onLaunchAction(card.dataset.kcAction);
        }
      }
      return;
    }

    const momentumCards = Math.max(-2, Math.min(2, velocity * 1.45));
    snapTo(ctrl.pos + momentumCards);
  };

  // Horizontal Wheel / Trackpad Support
  let wheelSnapId = null;
  const onWheel = (e) => {
    const absX = Math.abs(e.deltaX);
    const absY = Math.abs(e.deltaY);
    if (absX < 4 && !e.shiftKey) return;
    e.preventDefault();
    if (activeTween) activeTween.kill();
    const delta = absX >= absY ? e.deltaX : e.deltaY;
    ctrl.pos -= delta / 260;
    layout();
    clearTimeout(wheelSnapId);
    wheelSnapId = setTimeout(() => snapTo(ctrl.pos), 120);
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); spinStep(1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); spinStep(-1); }
    else if (e.key === 'Enter' || e.key === ' ') {
      const center = cards[modIndex(ctrl.pos)];
      if (center && typeof onLaunchAction === 'function') {
        e.preventDefault();
        onLaunchAction(center.dataset.kcAction);
      }
    }
  };

  const onPrev = () => spinStep(-1);
  const onNext = () => spinStep(1);
  const dotListeners = dots.map((dot, idx) => {
    const fn = () => {
      const d = shortestDist(idx, ctrl.pos);
      snapTo(ctrl.pos + d);
    };
    dot.addEventListener('click', fn);
    return { dot, fn };
  });

  const onResize = () => layout();

  stage.addEventListener('pointerdown', onPointerDown);
  stage.addEventListener('pointermove', onPointerMove);
  stage.addEventListener('pointerup', onPointerUp);
  stage.addEventListener('pointercancel', onPointerUp);
  stage.addEventListener('wheel', onWheel, { passive: false });
  stage.addEventListener('keydown', onKeyDown);
  prevBtn?.addEventListener('click', onPrev);
  nextBtn?.addEventListener('click', onNext);
  window.addEventListener('resize', onResize);

  layout();

  // Choreographed 3-step spring entrance on initial Home page load (respects prefers-reduced-motion)
  let introTl = null;
  let introRaf = null;
  if (!hasAnimatedHomeOnce && !reducedMotion) {
    hasAnimatedHomeOnce = true;
    const topbar = document.querySelector('.bc-topbar');
    const hero = document.querySelector('.bc-hero');
    const consoleWrap = document.querySelector('.bc-console-wrap');
    const kcHeader = document.querySelector('.kc-header');
    const kcDots = document.querySelector('.kc-dots');

    const step1Targets = [topbar, hero].filter(Boolean);
    const deckChrome = [kcHeader, kcDots].filter(Boolean);
    const dealOrder = cards
      .map((card, idx) => ({
        inner: card.querySelector('.kc-card-inner'),
        d: shortestDist(idx, ctrl.pos),
      }))
      .filter((item) => item.inner)
      .sort((a, b) => Math.abs(a.d) - Math.abs(b.d));

    // Synchronously set starting states BEFORE first browser paint so nothing flashes early!
    if (step1Targets.length) gsap.set(step1Targets, { opacity: 0, y: -20, scale: 0.95 });
    if (consoleWrap) gsap.set(consoleWrap, { opacity: 0, y: -48, scale: 0.96 });
    if (deckChrome.length) gsap.set(deckChrome, { opacity: 0, y: 18 });
    dealOrder.forEach(({ inner, d }) => {
      const extraTilt = d === 0 ? 0 : (d > 0 ? -12 : 12);
      gsap.set(inner, { y: 80, opacity: 0, rotation: extraTilt, scale: 0.85 });
    });

    introRaf = requestAnimationFrame(() => {
      introTl = gsap.timeline();

      // Step 1 (0.05s): Topbar & "تحدي شلتنا" Hero appear FIRST cleanly
      if (step1Targets.length) {
        introTl.to(
          step1Targets,
          { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: 'power3.out', clearProps: 'transform,opacity' },
          0.05
        );
      }

      // Step 2 (0.60s): Cream Ticket Console ("إنشاء وانضمام") drops down with tactile spring bounce
      if (consoleWrap) {
        introTl.to(
          consoleWrap,
          { opacity: 1, y: 0, scale: 1, duration: 0.78, ease: 'elastic.out(1, 0.65)', clearProps: 'transform,opacity' },
          0.6
        );
      }

      // Step 3 (1.10s): Orbital Carousel header + cards deal/throw one by one into curved arc
      if (deckChrome.length) {
        introTl.to(
          deckChrome,
          { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out', clearProps: 'transform,opacity' },
          1.05
        );
      }

      dealOrder.forEach(({ inner }, orderIdx) => {
        introTl.to(
          inner,
          {
            y: 0,
            opacity: 1,
            rotation: 0,
            scale: 1,
            duration: 0.78,
            ease: 'elastic.out(1, 0.58)',
            clearProps: 'transform,opacity',
          },
          1.15 + orderIdx * 0.085
        );
      });
    });
  }

  activeCleanup = () => {
    if (introRaf) cancelAnimationFrame(introRaf);
    if (introTl) introTl.kill();
    if (activeTween) activeTween.kill();
    clearTimeout(wheelSnapId);
    stage.removeEventListener('pointerdown', onPointerDown);
    stage.removeEventListener('pointermove', onPointerMove);
    stage.removeEventListener('pointerup', onPointerUp);
    stage.removeEventListener('pointercancel', onPointerUp);
    stage.removeEventListener('wheel', onWheel);
    stage.removeEventListener('keydown', onKeyDown);
    prevBtn?.removeEventListener('click', onPrev);
    nextBtn?.removeEventListener('click', onNext);
    window.removeEventListener('resize', onResize);
    dotListeners.forEach(({ dot, fn }) => dot.removeEventListener('click', fn));
  };
}
