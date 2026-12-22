import { getCoupleTitle } from '../data/questions.js';
import { REACTIONS, icon } from './icons.js';
import { escapeHtml } from './effects.js';

export function renderSummary(state, store) {
  const percent = store.getCompatibilityPercent();
  const verdict = getCoupleTitle(percent);
  const canRestart = state.playMode === 'local' || state.role === 'host';

  return `
    <section class="screen" aria-label="نتيجة التوافق">
      <div class="panel stack-md">
        <div class="score-ring-wrap">
          <span class="pill is-gold">
            ${icon('trophy', 15)}
            <span>${verdict.badge}</span>
          </span>
          <div class="score-percent tabular">${percent}%</div>
          <h1 class="hero-title" style="font-size:1.8rem"><span>${verdict.title}</span></h1>
          <p class="hero-sub">${escapeHtml(state.p1Name)} و ${escapeHtml(state.p2Name)}</p>
        </div>

        <div class="grid-2">
          <div class="player-slot">
            <span class="field-label">مجموع النقاط</span>
            <strong class="tabular" style="font-size:1.45rem;color:var(--accent-gold)">${state.score}</strong>
          </div>
          <div class="player-slot">
            <span class="field-label">أطول سلسلة تطابق</span>
            <strong class="tabular" style="font-size:1.45rem;color:var(--accent-rose)">${state.bestStreak}</strong>
          </div>
        </div>

        <div class="reaction-bar" aria-label="احتفال بالتفاعلات">
          ${REACTIONS.map((r) => `
            <button
              type="button"
              class="reaction-btn"
              data-action="send-reaction"
              data-reaction="${r.id}"
              aria-label="${r.label}"
              title="${r.label}"
              style="color:${r.color}"
            >${icon(r.icon, 20, 2.2)}</button>
          `).join('')}
        </div>

        <div class="stack-sm">
          ${canRestart ? `
            <button type="button" class="btn btn-primary" data-action="rematch">
              ${icon('replay', 18)}
              <span>جولة جديدة فوراً</span>
            </button>
          ` : `
            <div class="pill is-gold" style="justify-content:center;padding:13px;border-radius:14px">
              <span>بانتظار ${escapeHtml(state.p1Name)} يبدأ جولة جديدة...</span>
            </div>
          `}
          <button type="button" class="btn btn-ghost" data-action="back-home">
            <span>العودة للرئيسية</span>
          </button>
        </div>
      </div>

      ${state.history.length ? `
        <div class="panel stack-sm">
          <div class="row-between">
            <strong style="font-family:var(--font-display)">ملخص إجاباتكم</strong>
            <span class="pill tabular">${state.matches} / ${state.history.length} تطابق</span>
          </div>
          <div class="stack-sm">
            ${state.history.map((item) => `
              <div class="recap-item">
                <div class="row-between">
                  <span class="recap-q">${escapeHtml(item.question)}</span>
                  <span class="pill ${item.matched ? 'is-gold' : ''}" style="flex-shrink:0;font-size:0.72rem">
                    ${item.matched ? 'تطابق' : 'مختلف'}
                  </span>
                </div>
                <div class="recap-answers">
                  <span><strong>${escapeHtml(state.p1Name)}:</strong> ${escapeHtml(item.p1Label)}</span>
                  <span>•</span>
                  <span><strong>${escapeHtml(state.p2Name)}:</strong> ${escapeHtml(item.p2Label)}</span>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}
    </section>
  `;
}
