import { CATEGORIES, getPoolStats } from '../data/categories.js';
import { sessionMemory } from '../engine/sessionMemory.js';
import { icon } from './icons.js';
import { escapeHtml } from './effects.js';

export function renderHome(state, initialJoinCode = '') {
  const isOnline = state.playMode === 'online';
  const stats = getPoolStats(state.selectedCats);
  const seenCount = sessionMemory.getSeenCount();

  return `
    <section class="screen" aria-label="الصفحة الرئيسية">
      <div class="hero-header">
        <span class="pill is-crimson tabular">
          ${icon('sparkles', 14)}
          <span>${stats.unseen} سؤال جديد جاهز — بدون تكرار</span>
        </span>
        <h1 class="hero-title">تحدي <span>شلتنا</span></h1>
        <p class="hero-sub">أسئلة رياضية، تاريخية، دينية، سياسية، مسلسلات، ومواقف الشلة — كل جلسة بأسئلة جديدة كلياً.</p>
      </div>

      <div class="panel stack-md">
        <div class="segmented" role="tablist" aria-label="وضع اللعب">
          <button
            type="button"
            role="tab"
            aria-selected="${isOnline}"
            class="segmented-btn ${isOnline ? 'is-active' : ''}"
            data-action="set-play-mode"
            data-mode="online"
          >
            ${icon('users', 17)}
            <span>أونلاين (عدة أجهزة)</span>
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
          <div class="pill" style="background:var(--status-error-soft);border-color:rgba(239,68,68,0.45);color:#fca5a5;padding:10px 14px;border-radius:12px;justify-content:center;">
            <span>${escapeHtml(state.errorMsg)}</span>
          </div>
        ` : ''}

        ${isOnline ? renderOnlineHome(state, initialJoinCode) : renderLocalHome(state, stats, seenCount)}
      </div>

      <button type="button" class="vip-entry-card" data-action="open-vip-gate">
        <div style="display:flex;align-items:center;gap:12px">
          <span class="vip-crown-box">${icon('crown', 24, 2.2)}</span>
          <div>
            <div style="display:flex;align-items:center;gap:6px;margin-bottom:2px">
              <strong style="font-family:var(--font-display);font-size:1.05rem;color:var(--accent-gold-bright)">غرفة VIP الخاصة</strong>
              <span class="pill is-crimson" style="padding:2px 8px;font-size:0.7rem">+18</span>
            </div>
            <div style="font-size:0.82rem;color:var(--text-secondary)">
              كل كلمة سر تفتح غرفتك الخاصة — وتقدر تدعو أي شخص حتى لو ما عنده VIP
            </div>
          </div>
        </div>
        <span style="color:var(--accent-gold-bright);flex-shrink:0">${icon('lock', 20)}</span>
      </button>

      ${state.pendingVipInvite ? renderVipGuestInviteModal(state) : ''}
      ${state.showVipGate ? renderVipGateModal(state) : ''}
    </section>
  `;
}

function renderVipGuestInviteModal(state) {
  return `
    <div class="modal-backdrop" data-action="close-vip-invite-bg">
      <div class="modal-card" style="border-color:var(--accent-gold-border)" role="dialog" aria-modal="true" aria-labelledby="vip-invite-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:9px">
            <span class="vip-crown-box" style="width:38px;height:38px;border-radius:11px">${icon('crown', 19)}</span>
            <div>
              <h3 id="vip-invite-title" style="margin:0;font-family:var(--font-display);font-size:1.12rem;color:var(--accent-gold-bright)">
                دعوة خاصة إلى غرفة VIP
              </h3>
              <span style="font-size:0.76rem;color:var(--status-success)">تمت دعوتك من عضو VIP — لا تحتاج كلمة مرور</span>
            </div>
          </div>
          <button type="button" class="icon-btn" data-action="close-vip-invite" aria-label="إغلاق">
            ${icon('close', 18)}
          </button>
        </div>

        ${state.vipGateError ? `
          <div class="pill" style="background:var(--status-error-soft);border-color:rgba(239,68,68,0.5);color:#fca5a5;padding:10px 12px;border-radius:11px;justify-content:center;text-align:center">
            <span>${escapeHtml(state.vipGateError)}</span>
          </div>
        ` : ''}

        <form class="stack-sm" data-form="vip-guest-join">
          <div class="field">
            <label class="field-label" for="vip-guest-name-input">اكتب اسمك للانضمام فوراً</label>
            <input
              id="vip-guest-name-input"
              class="input"
              type="text"
              maxlength="18"
              placeholder="اسمك باللعبة"
              value="${escapeHtml(state.myName)}"
              required
            />
          </div>

          <button type="submit" class="btn btn-gold" ${state.connecting ? 'disabled' : ''}>
            ${icon('wifi', 18)}
            <span>${state.connecting ? 'جاري الدخول لغرفة VIP...' : 'دخول غرفة VIP بالدعوة الآن'}</span>
          </button>
        </form>
      </div>
    </div>
  `;
}

function renderVipGateModal(state) {
  const isOnline = state.vipGateMode === 'online';
  return `
    <div class="modal-backdrop" data-action="close-vip-gate-bg">
      <div class="modal-card" style="border-color:var(--accent-gold-border)" role="dialog" aria-modal="true" aria-labelledby="vip-gate-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:9px">
            <span class="vip-crown-box" style="width:38px;height:38px;border-radius:11px">${icon('crown', 19)}</span>
            <div>
              <h3 id="vip-gate-title" style="margin:0;font-family:var(--font-display);font-size:1.12rem;color:var(--accent-gold-bright)">
                فتح غرفة VIP الخاصة بك
              </h3>
              <span style="font-size:0.76rem;color:var(--text-muted)">كل كلمة مرور تفتح غرفة VIP مستقلة ويمكنك دعوة ضيوفك</span>
            </div>
          </div>
          <button type="button" class="icon-btn" data-action="close-vip-gate" aria-label="إغلاق">
            ${icon('close', 18)}
          </button>
        </div>

        <div class="segmented" role="tablist">
          <button
            type="button"
            class="segmented-btn ${isOnline ? 'is-active' : ''}"
            data-action="set-vip-gate-mode"
            data-mode="online"
          >
            ${icon('wifi', 15)}
            <span>افتح غرفتك أونلاين</span>
          </button>
          <button
            type="button"
            class="segmented-btn ${!isOnline ? 'is-active' : ''}"
            data-action="set-vip-gate-mode"
            data-mode="local"
          >
            ${icon('smartphone', 15)}
            <span>VIP على نفس الجهاز</span>
          </button>
        </div>

        ${state.vipGateError ? `
          <div class="pill" style="background:var(--status-error-soft);border-color:rgba(239,68,68,0.5);color:#fca5a5;padding:10px 12px;border-radius:11px;justify-content:center;text-align:center">
            <span>${escapeHtml(state.vipGateError)}</span>
          </div>
        ` : ''}

        <form class="stack-sm" data-form="vip-enter">
          <div class="field">
            <label class="field-label" for="vip-name-input">اسمك داخل الغرفة</label>
            <input
              id="vip-name-input"
              class="input"
              type="text"
              maxlength="18"
              placeholder="اكتب اسمك أو لقبك"
              value="${escapeHtml(state.myName)}"
              required
            />
          </div>

          <div class="field">
            <label class="field-label" for="vip-pass-input">كلمة مرور VIP الخاصة بك</label>
            <input
              id="vip-pass-input"
              class="input code-input"
              style="letter-spacing:0.14em;font-size:1.05rem"
              type="password"
              autocomplete="off"
              placeholder="SH-VIP-••••"
              required
            />
          </div>

          <button type="submit" class="btn btn-gold" ${state.connecting ? 'disabled' : ''}>
            ${icon('lock', 17)}
            <span>${state.connecting ? 'جاري التحقق وفتح غرفتك...' : (isOnline ? 'افتح غرفة VIP الخاصة بك' : 'فتح جلسة VIP على الجهاز')}</span>
          </button>
        </form>
      </div>
    </div>
  `;
}

function renderOnlineHome(state, initialJoinCode) {
  const codeVal = state.roomCode || initialJoinCode || '';
  return `
    <div class="stack-md">
      <div class="field">
        <label class="field-label" for="my-name-input">اسمك في الشلة</label>
        <input
          id="my-name-input"
          class="input"
          type="text"
          maxlength="18"
          placeholder="مثلاً: أبو فهد أو سارة"
          value="${escapeHtml(state.myName)}"
          data-input="myName"
        />
      </div>

      <div class="row-between">
        <span class="field-label">عدد الأجهزة الأقصى بالغرفة</span>
        <div class="count-pills">
          ${[2, 4, 6, 8, 10].map((n) => `
            <button
              type="button"
              class="btn btn-sm ${state.maxPlayers === n ? 'btn-primary' : 'btn-ghost'} tabular"
              data-action="select-max-players"
              data-count="${n}"
            >${n}</button>
          `).join('')}
        </div>
      </div>

      <button
        type="button"
        class="btn btn-primary"
        data-action="create-room"
        ${state.connecting ? 'disabled' : ''}
      >
        ${icon('flame', 19)}
        <span>${state.connecting ? 'جاري فتح الغرفة...' : 'أنشئ غرفة شلتنا أونلاين'}</span>
      </button>

      <div style="display:flex;align-items:center;gap:10px;color:var(--text-muted);font-size:0.84rem;">
        <span style="flex:1;height:1px;background:var(--border-subtle)"></span>
        <span>أو انضم لغرفة الشلة بالكود</span>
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
          <span>${state.connecting ? 'جاري الاتصال...' : 'انضم للغرفة الآن'}</span>
        </button>
      </div>
    </div>
  `;
}

function renderLocalHome(state, stats, seenCount) {
  const count = state.localPlayerCount;
  return `
    <div class="stack-md">
      <div class="row-between">
        <span class="field-label">عدد الأشخاص على الجهاز</span>
        <div class="count-pills">
          ${[2, 3, 4, 5, 6, 8].map((n) => `
            <button
              type="button"
              class="btn btn-sm ${count === n ? 'btn-primary' : 'btn-ghost'} tabular"
              data-action="select-local-count"
              data-count="${n}"
            >${n}</button>
          `).join('')}
        </div>
      </div>

      <div class="grid-2">
        ${Array.from({ length: count }, (_, idx) => `
          <div class="field">
            <label class="field-label" for="local-p-${idx}">لاعب ${idx + 1}</label>
            <input
              id="local-p-${idx}"
              class="input"
              type="text"
              maxlength="16"
              value="${escapeHtml(state.localNames[idx] || `لاعب ${idx + 1}`)}"
              data-input="localName"
              data-index="${idx}"
            />
          </div>
        `).join('')}
      </div>

      ${renderCategoryPicker(state.selectedCats, true)}

      <div class="row-between">
        <span class="field-label">عدد الأسئلة بالجلسة</span>
        <div class="count-pills">
          ${[8, 10, 15, 20].map((n) => `
            <button
              type="button"
              class="btn btn-sm ${state.roundCount === n ? 'btn-primary' : 'btn-ghost'} tabular"
              data-action="select-rounds"
              data-rounds="${n}"
            >${n}</button>
          `).join('')}
        </div>
      </div>

      <div class="row-between" style="font-size:0.8rem;color:var(--text-muted)">
        <span class="tabular">المتاح بدون تكرار: <strong style="color:var(--accent-gold-bright)">${stats.unseen}</strong> من ${stats.total}</span>
        ${seenCount > 0 ? `
          <button type="button" class="btn btn-ghost btn-sm" data-action="reset-memory">
            ${icon('refresh', 13)}
            <span>تصفير سجل الأسئلة (${seenCount})</span>
          </button>
        ` : ''}
      </div>

      <button type="button" class="btn btn-primary" data-action="start-local">
        ${icon('zap', 19)}
        <span>ابدأ التحدي الآن (${count} لاعبين)</span>
      </button>
    </div>
  `;
}

export function renderCategoryPicker(selectedCats, editable = true) {
  const isAll = selectedCats.includes('all');
  return `
    <div class="field">
      <div class="row-between">
        <span class="field-label">التصنيفات (اختر قائمة أو أكثر) ${!editable ? '— يتحكم بها المضيف' : ''}</span>
        <span class="pill tabular" style="font-size:0.72rem">${isAll ? 'كل المجالات' : `${selectedCats.length} مختارة`}</span>
      </div>
      <div class="cat-grid">
        ${CATEGORIES.map((c) => {
          const active = selectedCats.includes(c.id);
          return `
            <button
              type="button"
              class="cat-chip ${active ? 'is-selected' : ''}"
              data-action="toggle-cat"
              data-cat="${c.id}"
              ${!editable ? 'disabled' : ''}
            >
              <span style="color:${active ? 'var(--accent-crimson-hover)' : 'var(--text-muted)'};flex-shrink:0">
                ${icon(c.icon, 17)}
              </span>
              <span class="cat-title">${c.title}</span>
            </button>
          `;
        }).join('')}
      </div>
    </div>
  `;
}
