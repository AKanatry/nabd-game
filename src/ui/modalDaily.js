// Global Daily Challenge Modal & "مين فينا؟" (Most Likely To) Gate Modal
import { getTodayDailyResult, getTodayKey, loadDailyState } from '../engine/dailyChallenge.js';
import { MOST_LIKELY_CATS } from '../data/qMostLikely.js';
import { renderSegmentedControl } from './consoleUi.js';
import { icon } from './icons.js';
import { escapeHtml } from './effects.js';

export function renderDailyModal(state) {
  const dailyState = loadDailyState();
  const todayResult = getTodayDailyResult();
  const todayKey = getTodayKey();

  return `
    <div class="modal-backdrop" data-action="close-daily-modal-bg">
      <div class="modal-card mode-daily" role="dialog" aria-modal="true" aria-labelledby="daily-modal-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="daily-badge-box" style="width:40px;height:40px;border-radius:12px">${icon('calendar', 20, 2.2)}</span>
            <div>
              <span class="bc-tech-label" style="font-size:0.6rem">MODE // 01 • ${todayKey}</span>
              <h3 id="daily-modal-title" style="margin:0;font-family:var(--font-display);font-size:1.1rem;color:#34d399">
                تحدي اليوم العالمي
              </h3>
            </div>
          </div>
          <button type="button" class="icon-btn" data-action="close-daily-modal" aria-label="إغلاق">${icon('close', 18)}</button>
        </div>

        <div class="grid-2">
          <div class="bc-ticket-card stack-xs" style="align-items:center;text-align:center">
            <span class="bc-tech-label" style="font-size:0.58rem">STREAK</span>
            <strong class="tabular" style="font-size:1.28rem;color:var(--accent-gold-bright)">🔥 ${dailyState.currentStreak} يوم</strong>
            <span class="field-label" style="font-size:0.7rem">سلسلتك اليومية</span>
          </div>
          <div class="bc-ticket-card stack-xs" style="align-items:center;text-align:center">
            <span class="bc-tech-label" style="font-size:0.58rem">RECORD</span>
            <strong class="tabular" style="font-size:1.28rem;color:#34d399">🏆 ${dailyState.bestStreak} يوم</strong>
            <span class="field-label" style="font-size:0.7rem">أطول سلسلة</span>
          </div>
        </div>

        ${todayResult ? `
          <div class="bc-ticket-card stack-sm" style="text-align:center;border-color:var(--status-success-border)">
            <span class="pill is-live" style="margin:0 auto">${icon('check', 14)} <span>أنهيت تحدي اليوم!</span></span>
            <div style="font-size:1.35rem;letter-spacing:2px">${(todayResult.pattern || []).map((ok) => (ok ? '🟩' : '🟥')).join('')}</div>
            <strong class="tabular" style="font-size:1.05rem">${todayResult.correctCount} / ${todayResult.total} صح • ${todayResult.score} نقطة</strong>
            <span style="font-size:0.78rem;color:#a7f3d0">أداؤك أعلى من ${todayResult.percentile}% من لاعبي اليوم!</span>
            <div class="row-between" style="gap:8px;margin-top:4px">
              <button type="button" class="btn btn-gold btn-sm" style="flex:1" data-action="share-daily-result">
                ${icon('copy', 15)} <span>نسخ النتيجة</span>
              </button>
              <button type="button" class="btn btn-ghost btn-sm" data-action="start-daily-challenge">
                ${icon('replay', 15)} <span>إعادة</span>
              </button>
            </div>
          </div>
        ` : `
          <p class="hero-sub" style="margin:0;text-align:center">
            نفس الـ 10 أسئلة لكل اللاعبين اليوم! أجب بسرعة ودقة لترفع سلسلتك اليومية.
          </p>
          <button type="button" class="btn btn-kids bc-sticky-cta" data-action="start-daily-challenge">
            ${icon('flame', 18)}
            <span>ابدأ التحدي (10 أسئلة) ←</span>
          </button>
        `}
      </div>
    </div>
  `;
}

export function renderMostLikelyGateModal(state) {
  const isLocal = state.mlGateMode !== 'online';
  const count = Math.min(8, Math.max(2, state.localPlayerCount || 3));
  return `
    <div class="modal-backdrop" data-action="close-ml-gate-bg">
      <div class="modal-card mode-ml" role="dialog" aria-modal="true" aria-labelledby="ml-gate-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="ml-badge-box" style="width:40px;height:40px;border-radius:12px">${icon('users', 20, 2.2)}</span>
            <div>
              <span class="bc-tech-label" style="font-size:0.6rem">MODE // 02 • VOTE</span>
              <h3 id="ml-gate-title" style="margin:0;font-family:var(--font-display);font-size:1.1rem;color:#d8b4fe">
                مين فينا؟ — التصويت الجماعي
              </h3>
            </div>
          </div>
          <button type="button" class="icon-btn" data-action="close-ml-gate" aria-label="إغلاق">${icon('close', 18)}</button>
        </div>

        <div class="segmented" role="tablist">
          <button type="button" class="segmented-btn ${isLocal ? 'is-active' : ''}" data-action="set-ml-gate-mode" data-mode="local">
            ${icon('smartphone', 15)} <span>على نفس الجهاز</span>
          </button>
          <button type="button" class="segmented-btn ${!isLocal ? 'is-active' : ''}" data-action="set-ml-gate-mode" data-mode="online">
            ${icon('wifi', 15)} <span>غرفة أونلاين</span>
          </button>
        </div>

        <div class="field">
          <span class="field-label">اختر جو الأسئلة</span>
          <div class="bc-cat-grid is-compact-3">
            ${MOST_LIKELY_CATS.map((c) => {
              const active = state.mostLikelyCat === c.id;
              return `
                <button type="button" class="cat-chip ${active ? 'is-selected' : ''}" data-action="select-ml-cat" data-cat="${c.id}">
                  <span class="bc-cat-check" aria-hidden="true"></span>
                  <span style="color:${active ? '#d8b4fe' : 'var(--text-muted)'}">${icon(c.icon, 15)}</span>
                  <span class="cat-title">${c.title}</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>

        ${isLocal ? `
          <div class="bc-settings-pair">
            ${renderSegmentedControl({
              id: 'ml-rounds',
              label: 'عدد الأسئلة',
              activeValue: state.roundCount,
              action: 'select-rounds',
              dataAttr: 'rounds',
              options: [8, 10, 15, 20].map((n) => ({ value: n, label: `${n}` })),
            })}
            ${renderSegmentedControl({
              id: 'ml-local-count',
              label: 'عدد الشلة',
              activeValue: count,
              action: 'select-local-count',
              dataAttr: 'count',
              sandThumb: true,
              options: [2, 3, 4, 5, 6, 8].map((n) => ({ value: n, label: `${n}` })),
            })}
          </div>
          <div class="grid-2">
            ${Array.from({ length: count }, (_, idx) => `
              <div class="field">
                <label class="field-label" for="ml-p-${idx}">لاعب ${idx + 1}</label>
                <input id="ml-p-${idx}" class="input" style="min-height:40px;padding:7px 10px" type="text" maxlength="16" value="${escapeHtml(state.localNames[idx] || `لاعب ${idx + 1}`)}" data-input="localName" data-index="${idx}" />
              </div>
            `).join('')}
          </div>
          <button type="button" class="btn btn-primary bc-sticky-cta" data-action="start-ml-local">
            ${icon('users', 18)} <span>ابدأ التحدي ←</span>
          </button>
        ` : `
          ${renderSegmentedControl({
            id: 'ml-rounds',
            label: 'عدد الأسئلة',
            activeValue: state.roundCount,
            action: 'select-rounds',
            dataAttr: 'rounds',
            sandThumb: true,
            options: [8, 10, 15, 20].map((n) => ({ value: n, label: `${n}` })),
          })}
          <div class="field">
            <label class="field-label" for="ml-host-name">اسمك داخل الغرفة</label>
            <input id="ml-host-name" class="input" type="text" maxlength="18" placeholder="مثلاً: أحمد" value="${escapeHtml(state.myName)}" data-input="myName" />
          </div>
          <button type="button" class="btn btn-primary bc-sticky-cta" data-action="create-ml-online" ${state.connecting ? 'disabled' : ''}>
            ${icon('wifi', 18)} <span>${state.connecting ? 'جاري فتح الغرفة...' : 'افتح غرفة «مين فينا؟» ←'}</span>
          </button>
        `}
      </div>
    </div>
  `;
}
