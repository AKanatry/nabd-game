// Global Daily Challenge Modal & "مين فينا؟" (Most Likely To) Gate Modal
import { getTodayDailyResult, getTodayKey, loadDailyState } from '../engine/dailyChallenge.js';
import { MOST_LIKELY_CATS } from '../data/qMostLikely.js';
import { icon } from './icons.js';
import { escapeHtml } from './effects.js';

export function renderDailyModal(state) {
  const dailyState = loadDailyState();
  const todayResult = getTodayDailyResult();
  const todayKey = getTodayKey();

  return `
    <div class="modal-backdrop" data-action="close-daily-modal-bg">
      <div class="modal-card" style="border-color:rgba(16,185,129,0.45)" role="dialog" aria-modal="true" aria-labelledby="daily-modal-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="daily-badge-box" style="width:40px;height:40px;border-radius:12px">${icon('calendar', 20, 2.2)}</span>
            <div>
              <h3 id="daily-modal-title" style="margin:0;font-family:var(--font-display);font-size:1.14rem;color:#34d399">
                تحدي اليوم العالمي
              </h3>
              <span class="tabular" style="font-size:0.75rem;color:var(--text-muted)">${todayKey} • 10 أسئلة موحّدة لكل اللاعبين</span>
            </div>
          </div>
          <button type="button" class="icon-btn" data-action="close-daily-modal" aria-label="إغلاق">${icon('close', 18)}</button>
        </div>

        <div class="grid-2">
          <div class="reveal-player-card" style="align-items:center;text-align:center">
            <span class="field-label" style="font-size:0.72rem">سلسلتك اليومية</span>
            <strong class="tabular" style="font-size:1.3rem;color:var(--accent-gold-bright)">🔥 ${dailyState.currentStreak} يوم</strong>
          </div>
          <div class="reveal-player-card" style="align-items:center;text-align:center">
            <span class="field-label" style="font-size:0.72rem">أطول سلسلة</span>
            <strong class="tabular" style="font-size:1.3rem;color:#34d399">🏆 ${dailyState.bestStreak} يوم</strong>
          </div>
        </div>

        ${todayResult ? `
          <div class="panel stack-sm" style="text-align:center;border-color:var(--status-success-border);background:var(--status-success-soft)">
            <span class="pill is-live" style="margin:0 auto">${icon('check', 14)} <span>أنهيت تحدي اليوم!</span></span>
            <div style="font-size:1.4rem;letter-spacing:2px">${(todayResult.pattern || []).map((ok) => (ok ? '🟩' : '🟥')).join('')}</div>
            <strong class="tabular" style="font-size:1.05rem">${todayResult.correctCount} / ${todayResult.total} صح • ${todayResult.score} نقطة</strong>
            <span style="font-size:0.8rem;color:#a7f3d0">أداؤك أعلى من ${todayResult.percentile}% من لاعبي اليوم!</span>
            <div class="row-between" style="gap:8px;margin-top:4px">
              <button type="button" class="btn btn-gold btn-sm" style="flex:1" data-action="share-daily-result">
                ${icon('copy', 15)} <span>نسخ النتيجة للمشاركة</span>
              </button>
              <button type="button" class="btn btn-ghost btn-sm" data-action="start-daily-challenge">
                ${icon('replay', 15)} <span>إعادة للتدريب</span>
              </button>
            </div>
          </div>
        ` : `
          <p class="hero-sub" style="margin:0;text-align:center">
            نفس الـ 10 أسئلة لكل اللاعبين اليوم! أجب بسرعة ودقة لترفع سلسلتك اليومية وتقارن نتيجتك ببقية الشلل.
          </p>
          <button type="button" class="btn btn-kids" data-action="start-daily-challenge">
            ${icon('flame', 19)}
            <span>ابدأ تحدي اليوم الآن (10 أسئلة)</span>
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
      <div class="modal-card" style="border-color:rgba(168,85,247,0.45)" role="dialog" aria-modal="true" aria-labelledby="ml-gate-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="ml-badge-box" style="width:40px;height:40px;border-radius:12px">${icon('users', 20, 2.2)}</span>
            <div>
              <h3 id="ml-gate-title" style="margin:0;font-family:var(--font-display);font-size:1.14rem;color:#d8b4fe">
                مين فينا؟ — التصويت الجماعي
              </h3>
              <span style="font-size:0.76rem;color:var(--text-muted)">100 سؤال شلة ناري — صوّتوا على الشخص الأنسب لكل موقف!</span>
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
          <div class="grid-2">
            ${MOST_LIKELY_CATS.map((c) => {
              const active = state.mostLikelyCat === c.id;
              return `
                <button type="button" class="cat-chip ${active ? 'is-selected' : ''}" data-action="select-ml-cat" data-cat="${c.id}">
                  <span style="color:${active ? '#d8b4fe' : 'var(--text-muted)'}">${icon(c.icon, 16)}</span>
                  <span class="cat-title">${c.title}</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>

        <div class="row-between">
          <span class="field-label">عدد الأسئلة</span>
          <div class="count-pills">
            ${[8, 10, 15, 20].map((n) => `
              <button type="button" class="btn btn-sm ${state.roundCount === n ? 'btn-primary' : 'btn-ghost'} tabular" data-action="select-rounds" data-rounds="${n}">${n}</button>
            `).join('')}
          </div>
        </div>

        ${isLocal ? `
          <div class="row-between">
            <span class="field-label">عدد الشلة</span>
            <div class="count-pills">
              ${[2, 3, 4, 5, 6, 8].map((n) => `
                <button type="button" class="btn btn-sm ${count === n ? 'btn-primary' : 'btn-ghost'} tabular" data-action="select-local-count" data-count="${n}">${n}</button>
              `).join('')}
            </div>
          </div>
          <div class="grid-2">
            ${Array.from({ length: count }, (_, idx) => `
              <div class="field">
                <label class="field-label" for="ml-p-${idx}">لاعب ${idx + 1}</label>
                <input id="ml-p-${idx}" class="input" type="text" maxlength="16" value="${escapeHtml(state.localNames[idx] || `لاعب ${idx + 1}`)}" data-input="localName" data-index="${idx}" />
              </div>
            `).join('')}
          </div>
          <button type="button" class="btn btn-primary" data-action="start-ml-local">
            ${icon('users', 18)} <span>ابدأ «مين فينا؟» الآن</span>
          </button>
        ` : `
          <div class="field">
            <label class="field-label" for="ml-host-name">اسمك داخل الغرفة</label>
            <input id="ml-host-name" class="input" type="text" maxlength="18" placeholder="مثلاً: أحمد" value="${escapeHtml(state.myName)}" data-input="myName" />
          </div>
          <button type="button" class="btn btn-primary" data-action="create-ml-online" ${state.connecting ? 'disabled' : ''}>
            ${icon('wifi', 18)} <span>${state.connecting ? 'جاري فتح الغرفة...' : 'إنشاء غرفة «مين فينا؟» أونلاين'}</span>
          </button>
        `}
      </div>
    </div>
  `;
}
