import { CATEGORIES, DIFFICULTIES, TIMER_OPTIONS } from '../data/categories.js';
import { KIDS_CATEGORIES } from '../data/qKids.js';
import { ENG_CATEGORIES } from '../data/qEnglish.js';
import { sessionMemory } from '../engine/sessionMemory.js';
import { renderSpyGateModal } from './screenSpy.js';
import { renderTabooGateModal } from './screenTaboo.js';
import { renderDailyModal, renderMostLikelyGateModal } from './modalDaily.js';
import { renderKineticCarouselHtml } from './kineticCarousel.js';
import { icon } from './icons.js';
import { escapeHtml } from './effects.js';

export function renderGameModePicker(gameMode = 'classic', editable = true, activeBtnClass = 'btn-primary') {
  const modes = [
    { id: 'classic', label: 'فردي', ic: 'trophy' },
    { id: 'teams', label: 'فرق', ic: 'shield' },
    { id: 'survival', label: 'البقاء (3 قلوب)', ic: 'heart' },
    { id: 'buzzer', label: 'الجرس السريع', ic: 'bell' },
  ];
  return `
    <div class="row-between" style="flex-wrap:wrap;gap:8px">
      <span class="field-label">نظام اللعب</span>
      <div class="count-pills">
        ${modes.map((m) => `
          <button
            type="button"
            class="btn btn-sm ${gameMode === m.id ? activeBtnClass : 'btn-ghost'}"
            data-action="select-game-mode"
            data-mode="${m.id}"
            ${!editable ? 'disabled' : ''}
          >
            ${icon(m.ic, 14)}
            <span>${m.label}</span>
          </button>
        `).join('')}
      </div>
    </div>
  `;
}

export function renderDifficultyPicker(difficulty = 'all', editable = true, activeBtnClass = 'btn-primary') {
  return `
    <div class="row-between" style="flex-wrap:wrap;gap:8px">
      <span class="field-label">مستوى الأسئلة</span>
      <div class="count-pills">
        ${DIFFICULTIES.map((d) => `
          <button
            type="button"
            class="btn btn-sm ${difficulty === d.id ? activeBtnClass : 'btn-ghost'}"
            data-action="select-difficulty"
            data-difficulty="${d.id}"
            ${!editable ? 'disabled' : ''}
          >${d.title}</button>
        `).join('')}
      </div>
    </div>
  `;
}

export function renderTimerPicker(customTimerSec = 0, editable = true, activeBtnClass = 'btn-primary') {
  return `
    <div class="row-between" style="flex-wrap:wrap;gap:8px">
      <span class="field-label">وقت السؤال</span>
      <div class="count-pills">
        <button
          type="button"
          class="btn btn-sm ${customTimerSec === 0 ? activeBtnClass : 'btn-ghost'}"
          data-action="select-timer"
          data-seconds="0"
          ${!editable ? 'disabled' : ''}
        >تلقائي</button>
        ${TIMER_OPTIONS.map((sec) => `
          <button
            type="button"
            class="btn btn-sm ${customTimerSec === sec ? activeBtnClass : 'btn-ghost'} tabular"
            data-action="select-timer"
            data-seconds="${sec}"
            ${!editable ? 'disabled' : ''}
          >${sec}ث</button>
        `).join('')}
      </div>
    </div>
  `;
}

export function renderHome(state, initialJoinCode = '') {
  const isOnline = state.playMode === 'online';
  const seenCount = sessionMemory.getSeenCount();

  return `
    <section class="screen" aria-label="الصفحة الرئيسية">
      <div class="bc-hero bc-stagger">
        <svg class="bc-hero-waves" viewBox="0 0 680 120" aria-hidden="true">
          <path d="M 10 66 C 120 18, 220 106, 340 58 C 460 10, 560 98, 670 50" fill="none" stroke="rgba(244,185,66,0.22)" stroke-width="1.4" />
          <path d="M 30 82 C 150 32, 240 112, 350 70 C 470 24, 550 104, 650 64" fill="none" stroke="rgba(244,63,94,0.2)" stroke-width="1.2" stroke-dasharray="6 8" />
          <path d="M 70 104 Q 340 16 610 104" fill="none" stroke="rgba(242,237,228,0.16)" stroke-width="1.1" stroke-dasharray="4 7" />
        </svg>
        <div class="bc-echo-wrap">
          <span class="bc-echo-layer bc-echo-2" aria-hidden="true">تحدي شلتنا</span>
          <span class="bc-echo-layer bc-echo-1" aria-hidden="true">تحدي شلتنا</span>
          <h1 class="bc-hero-main">تحدي <span>شلتنا</span></h1>
        </div>
        <p class="bc-hero-sub">منصة التحدي الجماعي أونلاين وعلى نفس الجهاز — جولات جديدة بلا تكرار.</p>
      </div>

      <div class="bc-console-wrap bc-stagger">
        <div class="bc-ticket">
          <div class="bc-ticket-bar">
            <div class="bc-ticket-tag">
              <span>إنشاء وانضمام</span>
              <small>LIVE // CONSOLE</small>
            </div>
            <div class="bc-mode-switch" role="tablist" aria-label="وضع اللعب">
              <button
                type="button"
                role="tab"
                aria-selected="${isOnline}"
                class="bc-mode-opt ${isOnline ? 'is-active' : ''}"
                data-action="set-play-mode"
                data-mode="online"
              >أونلاين</button>
              <button
                type="button"
                role="tab"
                aria-selected="${!isOnline}"
                class="bc-mode-opt ${!isOnline ? 'is-active' : ''}"
                data-action="set-play-mode"
                data-mode="local"
              >نفس الجهاز</button>
            </div>
          </div>

          ${state.errorMsg ? `
            <div style="padding:10px 18px 0">
              <div class="pill" style="width:100%;background:var(--status-error-soft);border-color:rgba(239,68,68,0.5);color:#fca5a5;padding:9px 14px;border-radius:10px;justify-content:center;">
                <span>${escapeHtml(state.errorMsg)}</span>
              </div>
            </div>
          ` : ''}

          ${isOnline ? renderOnlineHome(state, initialJoinCode) : `<div style="padding:18px 20px">${renderLocalHome(state, seenCount)}</div>`}
        </div>
      </div>

      <div class="bc-stagger">
        ${renderKineticCarouselHtml()}
      </div>

      ${state.showDailyModal ? renderDailyModal(state) : ''}
      ${state.showMostLikelyGate ? renderMostLikelyGateModal(state) : ''}
      ${state.showTabooGate ? renderTabooGateModal(state) : ''}
      ${state.showSpyGate ? renderSpyGateModal(state) : ''}
      ${state.showKidsGate ? renderKidsGateModal(state) : ''}
      ${state.showEnglishGate ? renderEnglishGateModal(state) : ''}
      ${state.pendingVipInvite ? renderVipGuestInviteModal(state) : ''}
      ${state.showVipGate ? renderVipGateModal(state) : ''}
    </section>
  `;
}

function renderEnglishGateModal(state) {
  const isLocal = state.engGateMode !== 'online';
  const count = Math.min(6, Math.max(1, state.localPlayerCount || 1));
  return `
    <div class="modal-backdrop" data-action="close-eng-gate-bg">
      <div class="modal-card" style="border-color:rgba(129, 140, 248, 0.45)" role="dialog" aria-modal="true" aria-labelledby="eng-gate-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="eng-badge-box" style="width:40px;height:40px;border-radius:12px">${icon('globe', 20, 2.2)}</span>
            <div>
              <h3 id="eng-gate-title" style="margin:0;font-family:var(--font-display);font-size:1.14rem;color:#a5b4fc">
                English Trivia — قسم الأسئلة الأجنبية
              </h3>
              <span style="font-size:0.76rem;color:var(--text-muted)">أسئلة عالمية باللغة الإنجليزية — 10 مجالات بدون تكرار</span>
            </div>
          </div>
          <button type="button" class="icon-btn" data-action="close-eng-gate" aria-label="إغلاق">
            ${icon('close', 18)}
          </button>
        </div>

        <div class="segmented" role="tablist">
          <button
            type="button"
            class="segmented-btn ${isLocal ? 'is-active' : ''}"
            data-action="set-eng-gate-mode"
            data-mode="local"
          >
            ${icon('smartphone', 15)}
            <span>على نفس الجهاز</span>
          </button>
          <button
            type="button"
            class="segmented-btn ${!isLocal ? 'is-active' : ''}"
            data-action="set-eng-gate-mode"
            data-mode="online"
          >
            ${icon('wifi', 15)}
            <span>غرفة أونلاين</span>
          </button>
        </div>

        <div class="field">
          <span class="field-label">Choose Category — اختر التصنيف</span>
          <div class="grid-2">
            ${ENG_CATEGORIES.map((c) => {
              const active = state.engCat === c.id;
              return `
                <button
                  type="button"
                  class="cat-chip ${active ? 'is-selected is-eng-chip' : ''}"
                  data-action="select-eng-cat"
                  data-cat="${c.id}"
                >
                  <span style="color:${active ? '#a5b4fc' : 'var(--text-muted)'};flex-shrink:0">${icon(c.icon, 16)}</span>
                  <span class="cat-title">${c.title}</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>

        ${renderDifficultyPicker(state.difficulty, true, 'btn-eng')}
        ${renderTimerPicker(state.customTimerSec, true, 'btn-eng')}

        <div class="row-between">
          <span class="field-label">عدد الأسئلة</span>
          <div class="count-pills">
            ${[8, 10, 15, 20].map((n) => `
              <button
                type="button"
                class="btn btn-sm ${state.roundCount === n ? 'btn-eng' : 'btn-ghost'} tabular"
                data-action="select-rounds"
                data-rounds="${n}"
              >${n}</button>
            `).join('')}
          </div>
        </div>

        ${isLocal ? `
          <div class="row-between">
            <span class="field-label">عدد اللاعبين</span>
            <div class="count-pills">
              ${[1, 2, 3, 4].map((n) => `
                <button
                  type="button"
                  class="btn btn-sm ${count === n ? 'btn-eng' : 'btn-ghost'} tabular"
                  data-action="select-local-count"
                  data-count="${n}"
                >${n === 1 ? 'Solo' : n}</button>
              `).join('')}
            </div>
          </div>

          <div class="grid-2">
            ${Array.from({ length: count }, (_, idx) => `
              <div class="field">
                <label class="field-label" for="eng-p-${idx}">Player ${idx + 1}</label>
                <input
                  id="eng-p-${idx}"
                  class="input"
                  type="text"
                  maxlength="16"
                  value="${escapeHtml(state.localNames[idx] || `Player ${idx + 1}`)}"
                  data-input="localName"
                  data-index="${idx}"
                />
              </div>
            `).join('')}
          </div>

          <button type="button" class="btn btn-eng" data-action="start-eng-local">
            ${icon('zap', 19)}
            <span>Start English Trivia — ابدأ التحدي</span>
          </button>
        ` : `
          <div class="field">
            <label class="field-label" for="eng-host-name">اسمك داخل الغرفة</label>
            <input
              id="eng-host-name"
              class="input"
              type="text"
              maxlength="18"
              placeholder="Your Name"
              value="${escapeHtml(state.myName)}"
              data-input="myName"
            />
          </div>
          <button type="button" class="btn btn-eng" data-action="create-eng-room" ${state.connecting ? 'disabled' : ''}>
            ${icon('wifi', 18)}
            <span>${state.connecting ? 'جاري فتح الغرفة...' : 'Create English Room — افتح غرفة أونلاين'}</span>
          </button>
        `}
      </div>
    </div>
  `;
}

function renderKidsGateModal(state) {
  const isLocal = state.kidsGateMode !== 'online';
  const count = Math.min(4, Math.max(1, state.localPlayerCount || 1));
  return `
    <div class="modal-backdrop" data-action="close-kids-gate-bg">
      <div class="modal-card" style="border-color:rgba(45, 212, 191, 0.45)" role="dialog" aria-modal="true" aria-labelledby="kids-gate-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="kids-badge-box" style="width:40px;height:40px;border-radius:12px">${icon('smile', 20, 2.2)}</span>
            <div>
              <h3 id="kids-gate-title" style="margin:0;font-family:var(--font-display);font-size:1.14rem;color:#5eead4">
                قسم الأطفال — تعلم والعب!
              </h3>
              <span style="font-size:0.76rem;color:var(--text-muted)">ألغاز ممتعة، حيوانات، فضاء، حساب، وقصص الأنبياء</span>
            </div>
          </div>
          <button type="button" class="icon-btn" data-action="close-kids-gate" aria-label="إغلاق">
            ${icon('close', 18)}
          </button>
        </div>

        <div class="segmented" role="tablist">
          <button
            type="button"
            class="segmented-btn ${isLocal ? 'is-active' : ''}"
            data-action="set-kids-gate-mode"
            data-mode="local"
          >
            ${icon('smartphone', 15)}
            <span>على نفس الجهاز</span>
          </button>
          <button
            type="button"
            class="segmented-btn ${!isLocal ? 'is-active' : ''}"
            data-action="set-kids-gate-mode"
            data-mode="online"
          >
            ${icon('wifi', 15)}
            <span>غرفة أونلاين</span>
          </button>
        </div>

        <div class="field">
          <span class="field-label">اختر مجال الأسئلة للأطفال</span>
          <div class="grid-2">
            ${KIDS_CATEGORIES.map((c) => {
              const active = state.kidsCat === c.id;
              return `
                <button
                  type="button"
                  class="cat-chip ${active ? 'is-selected is-kids-chip' : ''}"
                  data-action="select-kids-cat"
                  data-cat="${c.id}"
                >
                  <span style="color:${active ? '#5eead4' : 'var(--text-muted)'};flex-shrink:0">${icon(c.icon, 17)}</span>
                  <span class="cat-title">${c.title}</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>

        ${renderDifficultyPicker(state.difficulty, true, 'btn-kids')}
        ${renderTimerPicker(state.customTimerSec, true, 'btn-kids')}

        <div class="row-between">
          <span class="field-label">عدد الأسئلة</span>
          <div class="count-pills">
            ${[8, 10, 15].map((n) => `
              <button
                type="button"
                class="btn btn-sm ${state.roundCount === n ? 'btn-kids' : 'btn-ghost'} tabular"
                data-action="select-rounds"
                data-rounds="${n}"
              >${n}</button>
            `).join('')}
          </div>
        </div>

        ${isLocal ? `
          <div class="row-between">
            <span class="field-label">عدد الأطفال اللاعبين</span>
            <div class="count-pills">
              ${[1, 2, 3, 4].map((n) => `
                <button
                  type="button"
                  class="btn btn-sm ${count === n ? 'btn-kids' : 'btn-ghost'} tabular"
                  data-action="select-local-count"
                  data-count="${n}"
                >${n === 1 ? 'لاعب 1' : n}</button>
              `).join('')}
            </div>
          </div>

          <div class="grid-2">
            ${Array.from({ length: count }, (_, idx) => `
              <div class="field">
                <label class="field-label" for="kids-p-${idx}">بطل ${idx + 1}</label>
                <input
                  id="kids-p-${idx}"
                  class="input"
                  type="text"
                  maxlength="16"
                  value="${escapeHtml(state.localNames[idx] || `بطل ${idx + 1}`)}"
                  data-input="localName"
                  data-index="${idx}"
                />
              </div>
            `).join('')}
          </div>

          <button type="button" class="btn btn-kids" data-action="start-kids-local">
            ${icon('sparkles', 19)}
            <span>ابدأ مغامرة الأطفال الآن</span>
          </button>
        ` : `
          <div class="field">
            <label class="field-label" for="kids-host-name">اسمك داخل غرفة الأطفال</label>
            <input
              id="kids-host-name"
              class="input"
              type="text"
              maxlength="18"
              placeholder="اكتب اسم البطل"
              value="${escapeHtml(state.myName)}"
              data-input="myName"
            />
          </div>
          <button type="button" class="btn btn-kids" data-action="create-kids-room" ${state.connecting ? 'disabled' : ''}>
            ${icon('wifi', 18)}
            <span>${state.connecting ? 'جاري فتح غرفة الأطفال...' : 'أنشئ غرفة الأطفال أونلاين'}</span>
          </button>
        `}
      </div>
    </div>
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
                دعوة خاصة إلى غرفة كبار الشخصيات
              </h3>
              <span style="font-size:0.76rem;color:var(--status-success)">تمت دعوتك — لا تحتاج كلمة مرور</span>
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
                غرفة كبار الشخصيات
              </h3>
              <span style="font-size:0.76rem;color:var(--text-muted)">أدخل كلمة المرور الخاصة بك لفتح غرفتك</span>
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

        ${!isOnline ? `
          <div class="segmented" role="tablist">
            <button type="button" class="segmented-btn ${state.vipMode !== 'compat' ? 'is-active' : ''}" data-action="select-vip-mode" data-mode="classic">
              ${icon('flame', 15)} <span>أسئلة VIP</span>
            </button>
            <button type="button" class="segmented-btn ${state.vipMode === 'compat' ? 'is-active' : ''}" data-action="select-vip-mode" data-mode="compat">
              ${icon('heart', 15)} <span>مقياس التوافق %</span>
            </button>
          </div>
        ` : ''}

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
  const codeVal = String(state.roomCode || initialJoinCode || '').replace(/\D/g, '').slice(0, 4);
  const digits = [0, 1, 2, 3].map((i) => codeVal[i] || '');
  const playerPills = [
    { val: 1, label: '1' },
    { val: 2, label: '2' },
    { val: 3, label: '3' },
    { val: 4, label: '4' },
    { val: 8, label: '5+' },
  ];
  const activeTier = state.maxPlayers >= 5 ? 8 : (state.maxPlayers || 4);

  return `
    <div class="bc-console-grid">
      <div class="bc-pane bc-pane-create">
        <div class="bc-pane-head">
          <h2 class="bc-pane-title">إنشاء غرفة</h2>
          <span class="bc-pane-code">HOST // 01</span>
        </div>

        <div class="field">
          <label class="field-label" for="my-name-input">اسمك في اللعبة (مثلاً: أبو فهد أو سارة)</label>
          <input
            id="my-name-input"
            class="bc-input"
            type="text"
            maxlength="18"
            placeholder="مثلاً: أبو فهد أو سارة"
            value="${escapeHtml(state.myName)}"
            data-input="myName"
          />
        </div>

        <div class="bc-pills-row">
          <span class="field-label">عدد اللاعبين</span>
          <div class="bc-count-group" role="group" aria-label="عدد اللاعبين">
            ${playerPills.map((p) => `
              <button
                type="button"
                class="bc-count-pill tabular ${activeTier === p.val ? 'is-active' : ''}"
                data-action="select-max-players"
                data-count="${p.val}"
              >${p.label}</button>
            `).join('')}
          </div>
        </div>

        <button
          type="button"
          class="bc-cta-primary"
          data-action="create-room"
          ${state.connecting ? 'disabled' : ''}
        >
          <span>${state.connecting ? 'جاري فتح الغرفة...' : 'أنشئ غرفة شلتنا والعبوا! →'}</span>
        </button>
      </div>

      <div class="bc-pane bc-pane-join">
        <div class="bc-pane-head">
          <h2 class="bc-pane-title">انضم بكود</h2>
          <span class="bc-pane-code">JOIN // 02</span>
        </div>

        <div class="field">
          <span class="field-label" id="otp-label">أدخل كود الغرفة المكون من 4 أرقام</span>
          <div class="bc-otp-row" role="group" aria-labelledby="otp-label">
            ${digits.map((d, i) => `
              <input
                type="text"
                inputmode="numeric"
                autocomplete="one-time-code"
                maxlength="1"
                class="bc-otp-box tabular ${d ? 'is-filled' : ''}"
                placeholder="0"
                value="${escapeHtml(d)}"
                data-otp-idx="${i}"
                aria-label="الرقم ${i + 1} من كود الغرفة"
              />
            `).join('')}
          </div>
        </div>

        <button
          type="button"
          class="bc-cta-secondary"
          data-action="join-room"
          ${state.connecting ? 'disabled' : ''}
        >
          <span>${state.connecting ? 'جاري الاتصال...' : 'انضم للغرفة الآن ↳'}</span>
        </button>
      </div>
    </div>
  `;
}

function renderLocalHome(state, seenCount) {
  const count = Math.max(2, state.localPlayerCount || 2);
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
            <div class="row-between">
              <label class="field-label" for="local-p-${idx}">لاعب ${idx + 1}</label>
              ${state.gameMode === 'teams' ? `
                <span class="team-badge ${idx % 2 === 1 ? 'is-gold-team' : 'is-red-team'}" style="font-size:0.68rem;padding:1px 7px">
                  ${idx % 2 === 1 ? 'ذهبي' : 'قرمزي'}
                </span>
              ` : ''}
            </div>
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
      ${renderGameModePicker(state.gameMode, true, 'btn-primary')}
      ${renderDifficultyPicker(state.difficulty, true, 'btn-primary')}
      ${renderTimerPicker(state.customTimerSec, true, 'btn-primary')}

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

      ${seenCount > 0 ? `
        <div style="display:flex;justify-content:flex-end">
          <button type="button" class="btn btn-ghost btn-sm" data-action="reset-memory">
            ${icon('refresh', 13)}
            <span>تصفير سجل الأسئلة</span>
          </button>
        </div>
      ` : ''}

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
