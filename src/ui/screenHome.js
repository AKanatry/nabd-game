import { PACKS } from '../data/questions.js';
import { icon } from './icons.js';
import { escapeHtml } from './effects.js';

export function renderHome(state, initialJoinCode = '') {
  const isOnline = state.playMode === 'online';

  return `
    <section class="screen" aria-label="الصفحة الرئيسية">
      <div class="hero-header">
        <span class="pill is-rose">
          ${icon('sparkles', 14)}
          <span>لعبة ثنائية سريعة</span>
        </span>
        <h1 class="hero-title">تحدي <span>نبض</span> بينكم</h1>
        <p class="hero-sub">أسئلة سريعة، كشف فوري، واكتشفوا قد إيش قلوبكم على نفس الخط.</p>
      </div>

      <div class="panel stack-md">
        <div class="segmented" role="tablist" aria-label="طريقة اللعب">
          <button
            type="button"
            role="tab"
            aria-selected="${isOnline}"
            class="segmented-btn ${isOnline ? 'is-active' : ''}"
            data-action="set-play-mode"
            data-mode="online"
          >
            ${icon('users', 17)}
            <span>أونلاين (جهازين)</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected="${!isOnline}"
            class="segmented-btn ${!isOnline ? 'is-active' : ''}"
            data-action="set-play-mode"
            data-mode="local"
          >
            ${icon('smartphone', 17)}
            <span>على نفس الجهاز</span>
          </button>
        </div>

        ${state.errorMsg ? `
          <div class="pill" style="background:var(--status-error-soft);border-color:rgba(240,101,101,0.45);color:#ff9e9e;padding:10px 14px;border-radius:14px;justify-content:center;">
            <span>${escapeHtml(state.errorMsg)}</span>
          </div>
        ` : ''}

        ${isOnline ? renderOnlineForm(state, initialJoinCode) : renderLocalForm(state)}
      </div>
    </section>
  `;
}

function renderOnlineForm(state, initialJoinCode) {
  const codeVal = state.roomCode || initialJoinCode || '';
  return `
    <div class="stack-md">
      <div class="field">
        <label class="field-label" for="p1-name-input">اسمك باللعبة</label>
        <input
          id="p1-name-input"
          class="input"
          type="text"
          maxlength="18"
          placeholder="مثلاً: أحمد أو سارة"
          value="${escapeHtml(state.p1Name)}"
          data-input="p1Name"
        />
      </div>

      <button
        type="button"
        class="btn btn-primary"
        data-action="create-room"
        ${state.connecting ? 'disabled' : ''}
      >
        ${icon('heart', 19)}
        <span>${state.connecting ? 'جاري تجهيز الغرفة...' : 'أنشئ غرفة أونلاين الآن'}</span>
      </button>

      <div style="display:flex;align-items:center;gap:10px;color:var(--text-muted);font-size:0.84rem;">
        <span style="flex:1;height:1px;background:var(--border-subtle)"></span>
        <span>أو انضم بكود الشريك</span>
        <span style="flex:1;height:1px;background:var(--border-subtle)"></span>
      </div>

      <div class="stack-sm">
        <div class="field">
          <label class="field-label" for="join-code-input">كود الغرفة (4 أرقام)</label>
          <input
            id="join-code-input"
            class="input code-input tabular"
            type="text"
            inputmode="numeric"
            maxlength="4"
            placeholder="0000"
            value="${escapeHtml(codeVal)}"
            data-input="joinCode"
          />
        </div>
        <button
          type="button"
          class="btn btn-secondary"
          data-action="join-room"
          ${state.connecting ? 'disabled' : ''}
        >
          ${icon('wifi', 18)}
          <span>${state.connecting ? 'جاري الاتصال...' : 'انضم للغرفة'}</span>
        </button>
      </div>
    </div>
  `;
}

function renderLocalForm(state) {
  return `
    <div class="stack-md">
      <div class="grid-2">
        <div class="field">
          <label class="field-label" for="local-p1">اللاعب الأول</label>
          <input
            id="local-p1"
            class="input"
            type="text"
            maxlength="16"
            value="${escapeHtml(state.p1Name)}"
            data-input="p1Name"
          />
        </div>
        <div class="field">
          <label class="field-label" for="local-p2">اللاعب الثاني</label>
          <input
            id="local-p2"
            class="input"
            type="text"
            maxlength="16"
            value="${escapeHtml(state.p2Name)}"
            data-input="p2Name"
          />
        </div>
      </div>

      <div class="field">
        <span class="field-label">جو الأسئلة</span>
        <div class="pack-grid">
          ${PACKS.map((p) => `
            <button
              type="button"
              class="pack-chip ${state.packId === p.id ? 'is-selected' : ''}"
              data-action="select-pack"
              data-pack="${p.id}"
            >
              <span style="color:var(--accent-rose);flex-shrink:0">${icon(p.icon, 19)}</span>
              <span>
                <span class="pack-chip-title">${p.title}</span>
                <span class="pack-chip-meta">${p.desc}</span>
              </span>
            </button>
          `).join('')}
        </div>
      </div>

      <div class="row-between">
        <span class="field-label">عدد الأسئلة</span>
        <div style="display:flex;gap:6px">
          ${[6, 10, 14].map((n) => `
            <button
              type="button"
              class="btn btn-sm ${state.roundCount === n ? 'btn-primary' : 'btn-ghost'} tabular"
              data-action="select-rounds"
              data-rounds="${n}"
            >${n}</button>
          `).join('')}
        </div>
      </div>

      <button type="button" class="btn btn-primary" data-action="start-local">
        ${icon('sparkles', 19)}
        <span>ابدأ الجولة فوراً</span>
      </button>
    </div>
  `;
}
