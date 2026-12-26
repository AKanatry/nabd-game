// GSAP-Powered 3D Orbital Kinetic Carousel ("عجلة التحديات")
// Supports pointer drag with momentum + spring snap, mouse wheel, arrows, pagination dots & keyboard arrows!
import gsap from 'gsap';
import { CAROUSEL_MODES } from './kineticArtwork.js';
import { loadDailyState, getTodayDailyResult } from '../engine/dailyChallenge.js';
import { soundFx } from '../engine/soundFx.js';
import { escapeHtml } from './effects.js';

let savedIndex = 0;
let activeCleanup = null;
let hasAnimatedHomeOnce = false;

export function hideAppSplashImmediate() {
  const splash = document.getElementById('app-splash');
  if (splash) {
    splash.classList.add('is-hidden');
    gsap.set(splash, { clearProps: 'all' });
  }
}

export function unmountKineticCarousel() {
  hideAppSplashImmediate();
  if (activeCleanup) {
    activeCleanup();
    activeCleanup = null;
  }
}

export function playLobbyEntrance() {
  hideAppSplashImmediate();
  if (document.documentElement.dataset.reducedMotion === 'true') return;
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

        <!-- Glowing Circular Vortex Ring visible during Stage 3 card spin & ejection -->
        <svg class="kc-vortex-ring" id="kc-vortex-ring" viewBox="0 0 240 170" aria-hidden="true">
          <ellipse cx="120" cy="85" rx="104" ry="66" fill="none" stroke="#f4b942" stroke-width="2.2" stroke-dasharray="18 10" opacity="0.85" />
          <ellipse cx="120" cy="85" rx="86" ry="54" fill="none" stroke="#f43f5e" stroke-width="1.6" stroke-dasharray="8 12" opacity="0.7" />
        </svg>

        <div class="kc-track" id="kc-track">
          ${CAROUSEL_MODES.map((m, idx) => {
            const sub = m.id === 'daily' && todayDone
              ? `مكتمل اليوم — سلسلتك ${dailyState.currentStreak} يوم`
              : m.subtitle;
            const iconMotionClass = (m.id === 'daily' || m.id === 'spy' || m.id === 'vip')
              ? 'is-icon-spin'
              : 'is-icon-slide';
            return `
              <article
                class="kc-card ${m.themeClass} ${iconMotionClass}"
                data-kc-index="${idx}"
                data-kc-action="${m.action}"
                role="group"
                aria-label="${escapeHtml(m.title)}"
              >
                <div class="kc-card-scene">
                  <div class="kc-card-inner">
                    <!-- Bottom / Back Plate: Contrasting Rich Colored Mechanical Sliding Drawer -->
                    <div class="kc-mech-drawer">
                      <div class="kc-drawer-rail" aria-hidden="true">
                        <span class="kc-drawer-grip"></span>
                        <span class="kc-drawer-meta">${escapeHtml(m.metaStrip)}</span>
                      </div>
                      <p class="kc-card-sub">${escapeHtml(sub)}</p>
                      <button
                        type="button"
                        class="kc-card-cta"
                        data-action="${m.action}"
                      >
                        <span>ابدأ التحدي</span>
                        <span aria-hidden="true">←</span>
                      </button>
                    </div>

                    <!-- Top / Front Plate: Clean Matte Dark Architectural Cover (Title + Icon) -->
                    <div class="kc-mech-cover">
                      <div class="kc-layer-back" aria-hidden="true">
                        <div class="kc-back-pattern">${m.patternSvg}</div>
                        <div class="kc-back-vignette"></div>
                      </div>

                      <div class="kc-layer-frame" aria-hidden="true">
                        <span class="kc-border-shimmer"></span>
                        ${m.id === 'vip' ? '<span class="kc-vip-foil"></span>' : ''}
                        <span class="kc-frame-corner tl"></span>
                        <span class="kc-frame-corner tr"></span>
                        <span class="kc-frame-corner bl"></span>
                        <span class="kc-frame-corner br"></span>
                        <div class="kc-frame-sheen"></div>
                      </div>

                      <div class="kc-layer-front">
                        <div class="kc-card-top">
                          <span class="kc-status-badge tabular">
                            <span class="kc-status-dot" aria-hidden="true"></span>
                            <span>${escapeHtml(m.statusBadge)}</span>
                          </span>
                          <span class="kc-accent-rail kc-float-breathe-line" style="--float-delay:${(idx * 0.42).toFixed(2)}s" aria-hidden="true"></span>
                          <span class="kc-card-tag">${escapeHtml(m.id === 'daily' && todayDone ? 'مكتمل ✓' : m.tag)}</span>
                        </div>

                        <div class="kc-art-frame">
                          <div class="kc-icon-parallax">
                            <div class="kc-icon-mech">
                              <div class="kc-float-breathe" style="--float-delay:${(idx * 0.37).toFixed(2)}s">
                                ${m.svg}
                              </div>
                            </div>
                          </div>
                        </div>

                        <div class="kc-card-body">
                          <h3 class="kc-card-title">${escapeHtml(m.title)}</h3>
                          <div class="kc-cover-latch" aria-hidden="true">
                            <span></span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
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
  if (!stage || !track) {
    hideAppSplashImmediate();
    return;
  }

  const cards = Array.from(track.querySelectorAll('.kc-card'));
  const dots = Array.from(document.querySelectorAll('#kc-dots .kc-dot'));
  const prevBtn = document.querySelector('[data-kc-dir="prev"]');
  const nextBtn = document.querySelector('[data-kc-dir="next"]');
  const vortexRing = document.getElementById('kc-vortex-ring');
  const count = cards.length;
  // Controlled via explicit in-app setting so mobile Battery Saver / OS reduced-motion never silently kills game animations!
  const reducedMotion = document.documentElement.dataset.reducedMotion === 'true';

  const ctrl = { pos: savedIndex };
  let activeTween = null;
  let isVortexIntro = false;
  let lastTickIdx = savedIndex;

  function modIndex(p) {
    return ((Math.round(p) % count) + count) % count;
  }

  function shortestDist(cardIdx, pos) {
    let d = cardIdx - pos;
    while (d > count / 2) d -= count;
    while (d < -count / 2) d += count;
    return d;
  }

  function computeCardTarget(idx, pos) {
    const w = stage.clientWidth || 360;
    const isNarrow = w < 520;
    const spacing = isNarrow ? Math.min(182, w * 0.54) : Math.min(264, w * 0.33);
    const arcDrop = isNarrow ? 20 : 36;
    const d = shortestDist(idx, pos);
    const absD = Math.abs(d);
    const snappedZero = absD < 0.002;
    return {
      d,
      absD,
      x: snappedZero ? 0 : -d * spacing,
      y: snappedZero ? 0 : absD * absD * arcDrop,
      rotation: snappedZero ? 0 : -d * (isNarrow ? 6.5 : 9),
      // Pure 2D GPU transforms on mobile (zero WebKit preserve-3d Z-fighting or flicker!)
      rotationY: snappedZero || isNarrow ? 0 : d * 12,
      // Keep centered card at native 1.0 scale (never > 1.0) so Arabic typography & SVGs stay razor-sharp!
      scale: snappedZero ? 1 : Math.max(0.74, 1.0 - absD * 0.13),
      opacity: absD > 2.25 ? 0 : Math.max(0.28, 1 - Math.max(0, absD - 0.9) * 0.38),
      hidden: absD > 2.25,
      zIndex: 30 - Math.round(absD * 6),
      isCenter: absD < 0.36,
    };
  }

  let layoutRaf = null;
  function scheduleLayout() {
    if (layoutRaf) return;
    layoutRaf = requestAnimationFrame(() => {
      layoutRaf = null;
      layout();
    });
  }

  function layout() {
    if (isVortexIntro) return;
    const centeredIdx = modIndex(ctrl.pos);
    if (centeredIdx !== lastTickIdx) {
      lastTickIdx = centeredIdx;
      soundFx.carouselTick();
    }
    savedIndex = centeredIdx;

    cards.forEach((card, idx) => {
      const t = computeCardTarget(idx, ctrl.pos);
      if (t.hidden) {
        card.style.visibility = 'hidden';
        card.style.pointerEvents = 'none';
        card.classList.remove('is-centered');
        card.classList.add('is-far');
        return;
      }
      card.style.visibility = 'visible';
      gsap.set(card, {
        x: t.x,
        y: t.y,
        rotation: t.rotation,
        rotationY: t.rotationY,
        scale: t.scale,
        opacity: t.opacity,
        zIndex: t.zIndex,
        force3D: 'auto',
      });
      card.classList.toggle('is-centered', t.isCenter);
      card.classList.toggle('is-far', t.absD > 1.35);
      card.style.pointerEvents = t.absD > 2.0 ? 'none' : 'auto';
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

  // Pointer Drag + Momentum Physics with Mobile Directional Scroll Lock (never hijacks vertical page scroll!)
  let dragging = false;
  let dragAxis = 'pending'; // 'pending' | 'x' | 'y'
  let capturedPointerId = null;
  let movedPx = 0;
  let startX = 0;
  let startY = 0;
  let startPos = 0;
  let lastX = 0;
  let lastTs = 0;
  let velocity = 0;

  const onPointerDown = (e) => {
    if (isVortexIntro) return;
    if (e.target.closest('button.kc-card-cta')) return;
    if (activeTween) activeTween.kill();
    resetAllTilts();
    dragging = true;
    dragAxis = e.pointerType === 'mouse' ? 'x' : 'pending';
    capturedPointerId = null;
    movedPx = 0;
    startX = e.clientX;
    startY = e.clientY;
    lastX = e.clientX;
    lastTs = performance.now();
    startPos = ctrl.pos;
    velocity = 0;
    if (dragAxis === 'x') {
      stage.classList.add('is-dragging');
      try {
        stage.setPointerCapture(e.pointerId);
        capturedPointerId = e.pointerId;
      } catch {}
    }
  };

  const onPointerMove = (e) => {
    if (!dragging) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;

    if (dragAxis === 'pending') {
      const absX = Math.abs(dx);
      const absY = Math.abs(dy);
      if (absX < 7 && absY < 7) return;
      if (absY > absX) {
        // User is scrolling vertically on mobile — yield immediately to native smooth scroll!
        dragging = false;
        dragAxis = 'y';
        return;
      }
      dragAxis = 'x';
      stage.classList.add('is-dragging');
      try {
        stage.setPointerCapture(e.pointerId);
        capturedPointerId = e.pointerId;
      } catch {}
    }

    movedPx = Math.max(movedPx, Math.abs(dx));
    const w = stage.clientWidth || 360;
    const spacing = w < 520 ? Math.min(188, w * 0.56) : Math.min(266, w * 0.34);

    const now = performance.now();
    const dt = Math.max(8, now - lastTs);
    velocity = (e.clientX - lastX) / dt; // px/ms
    lastX = e.clientX;
    lastTs = now;

    // RTL drag right -> negative d, drag left -> positive d
    ctrl.pos = startPos + dx / spacing;
    scheduleLayout();
  };

  const onPointerUp = (e) => {
    if (!dragging) return;
    dragging = false;
    stage.classList.remove('is-dragging');
    if (capturedPointerId !== null) {
      try { stage.releasePointerCapture(capturedPointerId); } catch {}
      capturedPointerId = null;
    }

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
    if (isVortexIntro) return;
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

  let triggerPendingVortex = null;
  const onPrev = () => {
    if (isVortexIntro && triggerPendingVortex) triggerPendingVortex();
    else spinStep(-1);
  };
  const onNext = () => {
    if (isVortexIntro && triggerPendingVortex) triggerPendingVortex();
    else spinStep(1);
  };
  const dotListeners = dots.map((dot, idx) => {
    const fn = () => {
      if (isVortexIntro && triggerPendingVortex) {
        triggerPendingVortex();
        return;
      }
      const d = shortestDist(idx, ctrl.pos);
      snapTo(ctrl.pos + d);
    };
    dot.addEventListener('click', fn);
    return { dot, fn };
  });

  const onResize = () => layout();

  // 3-Layer 3D Parallax Hover Tilt (max ±10deg, spring-damped return, opposite back-pattern & same-direction front-icon parallax)
  const tiltCleanups = [];
  const resetAllTilts = () => {
    tiltCleanups.forEach(({ reset }) => reset());
  };

  if (!reducedMotion) {
    cards.forEach((card) => {
      const inner = card.querySelector('.kc-card-inner');
      const backPattern = card.querySelector('.kc-back-pattern');
      const iconParallax = card.querySelector('.kc-icon-parallax');
      const etBack = card.querySelector('.kc-et-back');
      if (!inner) return;

      const setRotX = gsap.quickTo(inner, 'rotationX', { duration: 0.42, ease: 'power3.out' });
      const setRotY = gsap.quickTo(inner, 'rotationY', { duration: 0.42, ease: 'power3.out' });
      const setBackX = backPattern ? gsap.quickTo(backPattern, 'x', { duration: 0.46, ease: 'power3.out' }) : null;
      const setBackY = backPattern ? gsap.quickTo(backPattern, 'y', { duration: 0.46, ease: 'power3.out' }) : null;
      const setIconX = iconParallax ? gsap.quickTo(iconParallax, 'x', { duration: 0.36, ease: 'power3.out' }) : null;
      const setIconY = iconParallax ? gsap.quickTo(iconParallax, 'y', { duration: 0.36, ease: 'power3.out' }) : null;
      const setEtBackX = etBack ? gsap.quickTo(etBack, 'x', { duration: 0.42, ease: 'power3.out' }) : null;
      const setEtBackY = etBack ? gsap.quickTo(etBack, 'y', { duration: 0.42, ease: 'power3.out' }) : null;

      let active = false;

      const reset = (immediate = false) => {
        if (!active && !immediate) return;
        active = false;
        card.classList.remove('is-tilting');
        gsap.killTweensOf([inner, backPattern, iconParallax, etBack].filter(Boolean));
        if (immediate) {
          gsap.set(inner, { rotationX: 0, rotationY: 0 });
          if (backPattern) gsap.set(backPattern, { x: 0, y: 0 });
          if (iconParallax) gsap.set(iconParallax, { x: 0, y: 0 });
          if (etBack) gsap.set(etBack, { x: 0, y: 0 });
          return;
        }
        gsap.to(inner, { rotationX: 0, rotationY: 0, duration: 0.72, ease: 'elastic.out(1, 0.58)' });
        if (backPattern) gsap.to(backPattern, { x: 0, y: 0, duration: 0.72, ease: 'elastic.out(1, 0.58)' });
        if (iconParallax) gsap.to(iconParallax, { x: 0, y: 0, duration: 0.72, ease: 'elastic.out(1, 0.58)' });
        if (etBack) gsap.to(etBack, { x: 0, y: 0, duration: 0.72, ease: 'elastic.out(1, 0.58)' });
      };

      const onCardPointerMove = (e) => {
        if (e.pointerType === 'touch' || dragging || isVortexIntro) return;
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const px = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        const py = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
        const nx = px * 2 - 1; // -1 (left) -> +1 (right)
        const ny = py * 2 - 1; // -1 (top)  -> +1 (bottom)

        if (!active) {
          active = true;
          card.classList.add('is-tilting');
        }

        // Dynamic 3D tilt (refined ±7.5deg to keep mechanical drawer interaction crisp)
        setRotX(-ny * 7.5);
        setRotY(nx * 7.5);

        // Specular sheen tracking on hollow frame
        inner.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
        inner.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);

        // Opposite-direction parallax on Layer 1 background pattern
        if (setBackX && setBackY) {
          setBackX(-nx * 13);
          setBackY(-ny * 11);
        }
        // Same-direction parallax on Layer 3 floating icon
        if (setIconX && setIconY) {
          setIconX(nx * 10);
          setIconY(ny * 8);
        }
        // Counter-parallax on English Trivia "E / T" echo layer for typographic depth
        if (setEtBackX && setEtBackY) {
          setEtBackX(-nx * 9);
          setEtBackY(-ny * 7);
        }
      };

      const onCardPointerLeave = () => reset(false);

      card.addEventListener('pointermove', onCardPointerMove);
      card.addEventListener('pointerleave', onCardPointerLeave);
      card.addEventListener('pointercancel', onCardPointerLeave);
      tiltCleanups.push({
        reset,
        destroy: () => {
          card.removeEventListener('pointermove', onCardPointerMove);
          card.removeEventListener('pointerleave', onCardPointerLeave);
          card.removeEventListener('pointercancel', onCardPointerLeave);
          gsap.killTweensOf([inner, backPattern, iconParallax, etBack].filter(Boolean));
        },
      });
    });
  }

  stage.addEventListener('pointerdown', onPointerDown);
  stage.addEventListener('pointermove', onPointerMove);
  stage.addEventListener('pointerup', onPointerUp);
  stage.addEventListener('pointercancel', onPointerUp);
  stage.addEventListener('wheel', onWheel, { passive: false });
  stage.addEventListener('keydown', onKeyDown);
  prevBtn?.addEventListener('click', onPrev);
  nextBtn?.addEventListener('click', onNext);
  window.addEventListener('resize', onResize);

  // Epic 3-Stage App-Like Opening Choreography (initial cold load only, respects prefers-reduced-motion):
  // Stage 1: Full-screen "شلتنا" app brand splash
  // Stage 2: Console ticket ("إنشاء وانضمام") spins multiple full turns then locks in place
  // Stage 3: All 7 game cards spin rapidly in a circular vortex, then eject one-by-one into their orbital slots!
  let introTl = null;
  let vortexTl = null;
  let introRaf = null;
  let introDestroyed = false;
  let visibilityHandler = null;
  let vortexObserver = null;
  const ejectTweens = [];

  if (!hasAnimatedHomeOnce) {
    hasAnimatedHomeOnce = true;
    isVortexIntro = true;
    gsap.ticker.lagSmoothing(500, 33);

    const splash = document.getElementById('app-splash');
    const splashCrest = splash?.querySelector('.sh-splash-crest');
    const splashWord = splash?.querySelector('.sh-splash-word');
    const splashSub = splash?.querySelector('.sh-splash-sub');
    const splashBarFill = splash?.querySelector('.sh-splash-bar span');
    const topbar = document.querySelector('.bc-topbar');
    const hero = document.querySelector('.bc-hero');
    const consoleWrap = document.querySelector('.bc-console-wrap');
    const kcHeader = document.querySelector('.kc-header');
    const kcDots = document.querySelector('.kc-dots');
    const arcTrack = stage.querySelector('.kc-arc-track');

    const w = stage.clientWidth || 360;
    const isMobile = w < 640;
    const vortexRx = isMobile ? 62 : 114;
    const vortexRy = isMobile ? 34 : 64;
    const vortexCy = isMobile ? 42 : 62;
    const vortexState = { angle: 0, alpha: 0, scale: 0.34 };
    const ejected = new Set();

    // Precompute targets & animate ONLY visible orbital cards (5 cards) during vortex; keep hidden back cards off GPU!
    const cardPlans = cards.map((card, idx) => {
      const target = computeCardTarget(idx, ctrl.pos);
      return { card, idx, target };
    });
    const visiblePlans = cardPlans
      .filter((p) => !p.target.hidden)
      .sort((a, b) => Math.abs(a.target.d) - Math.abs(b.target.d));
    const hiddenPlans = cardPlans.filter((p) => p.target.hidden);

    // Pre-assign static zIndex & hide far cards ONCE (never thrash zIndex/visibility per frame!)
    hiddenPlans.forEach(({ card }) => {
      card.style.visibility = 'hidden';
      card.style.pointerEvents = 'none';
      card.classList.remove('is-centered');
      card.classList.add('is-far');
    });
    visiblePlans.forEach(({ card, target }, i) => {
      card.style.visibility = 'visible';
      card.style.zIndex = String(target.zIndex);
      card.style.pointerEvents = 'none';
      card.classList.remove('is-centered');
      card.classList.toggle('is-far', target.absD > 1.35);
      card._vortexSlot = i;
    });

    // Ultra-fast direct GPU transform updater (avoids gsap.set() overhead & layout thrashing on mobile!)
    const visCount = visiblePlans.length || 1;
    const updateVortexCards = () => {
      const a = vortexState.angle;
      const sc = vortexState.scale;
      const op = vortexState.alpha;
      for (let i = 0; i < visiblePlans.length; i++) {
        const { card, idx } = visiblePlans[i];
        if (ejected.has(idx)) continue;
        const theta = a + (i / visCount) * Math.PI * 2;
        const vx = Math.cos(theta) * vortexRx;
        const vy = vortexCy + Math.sin(theta) * vortexRy;
        const tangDeg = (theta * 180) / Math.PI + 90;
        card.style.transform = `translate3d(${vx.toFixed(1)}px, ${vy.toFixed(1)}px, 0) rotate(${tangDeg.toFixed(1)}deg) scale(${sc.toFixed(3)})`;
        card.style.opacity = op.toFixed(3);
      }
    };

    // Pause heavy internal SVG animations while cards fly in so mobile GPU dedicates 100% power to silky 60fps motion!
    stage.classList.add('is-intro-animating');

    // Set initial hidden states synchronously BEFORE first paint
    if (topbar) gsap.set(topbar, { opacity: 0, y: -14 });
    if (hero) gsap.set(hero, { opacity: 0, y: -14, scale: 0.94 });
    if (consoleWrap) {
      if (reducedMotion) {
        gsap.set(consoleWrap, { opacity: 0, y: -16, scale: 0.96 });
      } else if (isMobile) {
        // Starts small (0.24) so a full -540deg whirl spin stays 100% inside 375px with ZERO clipping!
        gsap.set(consoleWrap, { opacity: 0, scale: 0.24, rotation: -540, y: -28, transformOrigin: 'center center' });
      } else {
        gsap.set(consoleWrap, { opacity: 0, scale: 0.18, rotation: -720, y: -24, transformOrigin: 'center center' });
      }
    }
    if (kcHeader) gsap.set(kcHeader, { opacity: 0, y: 12 });
    if (kcDots) gsap.set(kcDots, { opacity: 0, y: 8 });
    if (arcTrack) gsap.set(arcTrack, { opacity: 0 });
    if (vortexRing) gsap.set(vortexRing, { opacity: 0, scale: 0.4, rotation: 0 });
    updateVortexCards();

    if (splash) {
      splash.classList.remove('is-hidden');
      if (splashCrest) gsap.set(splashCrest, { opacity: 0, scale: 0.42, rotation: reducedMotion ? 0 : -40 });
      if (splashWord) gsap.set(splashWord, { opacity: 0, scale: 0.7, y: 18 });
      if (splashSub) gsap.set(splashSub, { opacity: 0, y: 12 });
      if (splashBarFill) gsap.set(splashBarFill, { scaleX: 0 });
    }

    let vortexStarted = false;
    const playStage3Vortex = () => {
      if (introDestroyed || vortexStarted) return;
      vortexStarted = true;
      if (vortexObserver) {
        vortexObserver.disconnect();
        vortexObserver = null;
      }

      vortexTl = gsap.timeline();

      if (kcHeader) {
        vortexTl.to(kcHeader, { opacity: 1, y: 0, duration: 0.28, ease: 'power2.out', clearProps: 'transform,opacity' }, 0);
      }

      if (reducedMotion) {
        if (arcTrack) vortexTl.to(arcTrack, { opacity: 1, duration: 0.35, clearProps: 'opacity' }, 0.08);
        visiblePlans.forEach(({ card, idx, target }, orderIdx) => {
          vortexTl.call(() => {
            ejected.add(idx);
            const tw = gsap.fromTo(
              card,
              { x: target.x, y: target.y + 24, rotation: target.rotation, rotationY: target.rotationY, scale: target.scale * 0.9, opacity: 0 },
              { x: target.x, y: target.y, scale: target.scale, opacity: target.opacity, duration: 0.38, ease: 'power2.out', force3D: true }
            );
            ejectTweens.push(tw);
          }, null, 0.1 + orderIdx * 0.06);
        });
        if (kcDots) vortexTl.to(kcDots, { opacity: 1, y: 0, duration: 0.25, clearProps: 'transform,opacity' }, 0.55);
        vortexTl.call(() => {
          stage.classList.remove('is-intro-animating');
          isVortexIntro = false;
          layout();
        }, null, 0.9);
        return;
      }

      // Silky 60fps Circular Vortex -> Smooth Curved Slingshot Ejection into Orbital Seats
      const spinDur = isMobile ? 0.96 : 1.32;
      const ejectStart = isMobile ? 0.44 : 0.58;
      const ejectStep = isMobile ? 0.068 : 0.085;
      const ejectDur = isMobile ? 0.52 : 0.62;
      const finishAt = ejectStart + (visiblePlans.length - 1) * ejectStep + ejectDur + 0.06;

      if (vortexRing) {
        vortexTl.to(vortexRing, { opacity: 0.85, scale: 1, duration: 0.24, ease: 'power2.out' }, 0.02);
        vortexTl.to(vortexRing, { rotation: isMobile ? 320 : 480, duration: spinDur, ease: 'power1.inOut' }, 0.02);
      }

      vortexTl.to(
        vortexState,
        { alpha: 1, scale: isMobile ? 0.48 : 0.5, duration: 0.24, ease: 'power2.out', onUpdate: updateVortexCards },
        0.02
      );
      vortexTl.to(
        vortexState,
        { angle: isMobile ? Math.PI * 3.0 : Math.PI * 4.8, duration: spinDur, ease: 'power2.inOut', onUpdate: updateVortexCards },
        0.03
      );

      if (arcTrack) {
        vortexTl.to(arcTrack, { opacity: 1, duration: 0.36, ease: 'power2.out', clearProps: 'opacity' }, ejectStart - 0.04);
      }

      visiblePlans.forEach(({ card, idx }, orderIdx) => {
        const launchAt = ejectStart + orderIdx * ejectStep;
        vortexTl.call(
          () => {
            ejected.add(idx);
            const target = computeCardTarget(idx, ctrl.pos);
            // Compute exact current vortex position so GSAP takes over seamlessly from direct transform with zero jump!
            const theta = vortexState.angle + (orderIdx / visCount) * Math.PI * 2;
            const curX = Math.cos(theta) * vortexRx;
            const curY = vortexCy + Math.sin(theta) * vortexRy;
            let curRot = ((theta * 180) / Math.PI + 90) % 360;
            if (curRot > 180) curRot -= 360;
            if (curRot < -180) curRot += 360;

            const tw = gsap.fromTo(
              card,
              {
                x: curX,
                y: curY,
                rotation: curRot,
                rotationY: 0,
                scale: vortexState.scale,
                opacity: vortexState.alpha,
                force3D: true,
              },
              {
                x: target.x,
                y: target.y,
                rotation: target.rotation,
                rotationY: target.rotationY,
                scale: target.scale,
                opacity: target.opacity,
                duration: ejectDur,
                ease: 'power3.out',
                force3D: true,
              }
            );
            ejectTweens.push(tw);
          },
          null,
          launchAt
        );
      });

      if (vortexRing) {
        vortexTl.to(vortexRing, { opacity: 0, scale: 1.28, duration: 0.28, ease: 'power2.in' }, Math.max(0.6, finishAt - 0.44));
      }
      if (kcDots) {
        vortexTl.to(kcDots, { opacity: 1, y: 0, duration: 0.26, ease: 'power2.out', clearProps: 'transform,opacity' }, Math.max(0.65, finishAt - 0.32));
      }
      // Wake up internal SVG animations + slide centered card drawer smoothly ONLY AFTER cards have landed!
      vortexTl.call(
        () => {
          stage.classList.remove('is-intro-animating');
          isVortexIntro = false;
          layout();
        },
        null,
        finishAt
      );
    };

    const triggerOrObserveStage3 = () => {
      if (introDestroyed || vortexStarted) return;
      const rect = stage.getBoundingClientRect();
      // Require at least 45% of the carousel stage to be genuinely visible on screen so mobile users never miss Stage 3 below the fold!
      const visibleHeight = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);
      const visibleRatio = rect.height > 0 ? visibleHeight / rect.height : 1;
      if (visibleRatio >= 0.45 || !('IntersectionObserver' in window)) {
        playStage3Vortex();
        return;
      }
      // Show carousel header cleanly, then explode into the spinning Vortex the instant the user scrolls it into center view!
      if (kcHeader) gsap.to(kcHeader, { opacity: 1, y: 0, duration: 0.3, clearProps: 'transform,opacity' });
      vortexObserver = new IntersectionObserver(
        (entries) => {
          if (entries.some((en) => en.isIntersecting && en.intersectionRatio >= 0.42)) {
            playStage3Vortex();
          }
        },
        { threshold: [0.42, 0.55] }
      );
      vortexObserver.observe(stage);
      triggerPendingVortex = playStage3Vortex;
    };

    const startIntroTimeline = () => {
      if (introDestroyed || introTl) return;
      introRaf = requestAnimationFrame(() => {
        if (introDestroyed || introTl) return;
        introTl = gsap.timeline();

        const splashOutAt = reducedMotion ? 0.72 : (isMobile ? 1.05 : 1.05);
        const ticketAt = reducedMotion ? 0.92 : (isMobile ? 1.28 : 1.32);
        const ticketDur = reducedMotion ? 0.42 : (isMobile ? 0.86 : 0.94);
        const stage3At = reducedMotion ? 1.25 : (isMobile ? 1.98 : 2.06);

        // --- STAGE 1: Full-Screen App Brand Splash ("شلتنا") ---
        if (splash) {
          if (splashCrest) {
            introTl.to(splashCrest, { opacity: 1, scale: 1, rotation: 0, duration: 0.42, ease: 'back.out(1.75)' }, 0.04);
          }
          if (splashWord) {
            introTl.to(splashWord, { opacity: 1, scale: 1, y: 0, duration: 0.48, ease: 'back.out(1.45)' }, 0.1);
          }
          if (splashSub) {
            introTl.to(splashSub, { opacity: 1, y: 0, duration: 0.34, ease: 'power2.out' }, 0.26);
          }
          if (splashBarFill) {
            introTl.to(splashBarFill, { scaleX: 1, duration: 0.76, ease: 'power2.inOut' }, 0.16);
          }
          introTl.to(
            splash,
            {
              opacity: 0,
              scale: reducedMotion ? 1 : 1.12,
              duration: 0.32,
              ease: 'power3.in',
              onComplete: () => hideAppSplashImmediate(),
            },
            splashOutAt
          );
        }

        // Reveal Topbar & Hero cleanly right as splash lifts
        if (topbar) {
          introTl.to(topbar, { opacity: 1, y: 0, duration: 0.32, ease: 'power3.out', clearProps: 'transform,opacity' }, splashOutAt + 0.12);
        }
        if (hero) {
          introTl.to(hero, { opacity: 1, y: 0, scale: 1, duration: 0.38, ease: 'power3.out', clearProps: 'transform,opacity' }, splashOutAt + 0.16);
        }

        // --- STAGE 2: Console Ticket Spins Smoothly Then Locks Into Place ---
        if (consoleWrap) {
          if (isMobile && !reducedMotion) {
            // Fast compact whirl while small (zero 375px edge clip), then crisp lock-in scale pop!
            introTl.to(consoleWrap, { opacity: 1, duration: 0.22, ease: 'power1.out' }, ticketAt);
            introTl.to(consoleWrap, { rotation: 0, duration: 0.62, ease: 'power3.out' }, ticketAt);
            introTl.to(
              consoleWrap,
              { scale: 1, y: 0, duration: 0.82, ease: 'back.out(1.22)', clearProps: 'transform,opacity' },
              ticketAt + 0.08
            );
          } else {
            introTl.to(
              consoleWrap,
              {
                opacity: 1,
                scale: 1,
                rotation: 0,
                y: 0,
                duration: ticketDur,
                ease: 'power3.out',
                clearProps: 'transform,opacity',
              },
              ticketAt
            );
          }
        }

        // --- STAGE 3: Launch Vortex immediately if visible, or the instant mobile user scrolls to Carousel ---
        introTl.call(triggerOrObserveStage3, null, stage3At);
      });
    };

    // Wait briefly for Arabic web fonts (max 260ms) AND active tab visibility so normal browsers never miss or flash the intro!
    const waitFonts = document.fonts?.ready
      ? Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 260))])
      : Promise.resolve();

    waitFonts.then(() => {
      if (introDestroyed) return;
      if (document.visibilityState === 'hidden') {
        visibilityHandler = () => {
          if (document.visibilityState === 'visible') {
            document.removeEventListener('visibilitychange', visibilityHandler);
            visibilityHandler = null;
            startIntroTimeline();
          }
        };
        document.addEventListener('visibilitychange', visibilityHandler);
      } else {
        startIntroTimeline();
      }
    });
  } else {
    hideAppSplashImmediate();
    layout();
  }

  activeCleanup = () => {
    stage.classList.remove('is-intro-animating');
    introDestroyed = true;
    isVortexIntro = false;
    if (visibilityHandler) {
      document.removeEventListener('visibilitychange', visibilityHandler);
      visibilityHandler = null;
    }
    if (vortexObserver) {
      vortexObserver.disconnect();
      vortexObserver = null;
    }
    if (introRaf) cancelAnimationFrame(introRaf);
    if (layoutRaf) cancelAnimationFrame(layoutRaf);
    if (introTl) introTl.kill();
    if (vortexTl) vortexTl.kill();
    ejectTweens.forEach((tw) => tw.kill());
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
    tiltCleanups.forEach(({ destroy }) => destroy());
  };
}
