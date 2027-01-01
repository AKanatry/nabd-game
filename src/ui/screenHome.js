import { loadPacks, MIN_PLAYABLE_QUESTIONS } from '../engine/userPacks.js';
import { gameStore } from '../engine/gameStore.js';
import { CATEGORIES, DIFFICULTIES, TIMER_OPTIONS } from '../data/categories.js';
import { KIDS_CATEGORIES } from '../data/qKids.js';
import { ENG_CATEGORIES } from '../data/qEnglish.js';
import { sessionMemory } from '../engine/sessionMemory.js';
import { renderSpyGateModal } from './screenSpy.js';
import { renderTabooGateModal } from './screenTaboo.js';
import { renderDailyModal, renderMostLikelyGateModal } from './modalDaily.js';
import { renderCardTableHtml } from './cardTable.js';
import { loadMatches, getLeaderboard } from '../engine/groupHistory.js';
import { renderSegmentedControl, renderStickyFooter } from './consoleUi.js';
import { icon } from './icons.js';
import { escapeHtml } from './effects.js';

export function renderGameModePicker(gameMode = 'classic', editable = true) {
  return renderSegmentedControl({
    id: 'game-mode',
    label: 'نظام اللعب',
    activeValue: gameMode,
    action: 'select-game-mode',
    dataAttr: 'mode',
    editable,
    options: [
      { value: 'classic', label: 'فردي', icon: 'trophy' },
      { value: 'teams', label: 'فرق', icon: 'shield' },
      { value: 'survival', label: 'البقاء', icon: 'heart' },
      { value: 'buzzer', label: 'الجرس', icon: 'bell' },
      { value: 'closest', label: 'الأقرب', icon: 'target' },
    ],
  });
}

export function renderDifficultyPicker(difficulty = 'all', editable = true, idPrefix = '') {
  return renderSegmentedControl({
    id: `${idPrefix}difficulty`,
    label: 'مستوى الأسئلة',
    activeValue: difficulty,
    action: 'select-difficulty',
    dataAttr: 'difficulty',
    editable,
    options: DIFFICULTIES.map((d) => ({ value: d.id, label: d.title })),
  });
}

export function renderTimerPicker(customTimerSec = 0, editable = true, idPrefix = '') {
  return renderSegmentedControl({
    id: `${idPrefix}timer`,
    label: 'وقت السؤال',
    activeValue: customTimerSec,
    action: 'select-timer',
    dataAttr: 'seconds',
    editable,
    options: [
      { value: 0, label: 'تلقائي' },
      ...TIMER_OPTIONS.map((sec) => ({ value: sec, label: `${sec}ث` })),
    ],
  });
}

export function renderRoundsPicker(roundCount = 10, editable = true, values = [8, 10, 15, 20], idPrefix = '') {
  return renderSegmentedControl({
    id: `${idPrefix}rounds`,
    label: 'عدد الأسئلة',
    activeValue: roundCount,
    action: 'select-rounds',
    dataAttr: 'rounds',
    editable,
    sandThumb: true,
    options: values.map((n) => ({ value: n, label: `${n}` })),
  });
}

export function renderHome(state, initialJoinCode = '') {
  const isOnline = state.playMode === 'online';
  const seenCount = sessionMemory.getSeenCount();

  return `
    <section class="screen" aria-label="الصفحة الرئيسية">
      <div class="bc-hero bc-stagger">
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
        ${renderCardTableHtml()}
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
  const count = Math.min(4, Math.max(1, state.localPlayerCount || 1));
  return `
    <div class="modal-backdrop" data-action="close-eng-gate-bg">
      <div class="modal-card mode-eng" role="dialog" aria-modal="true" aria-labelledby="eng-gate-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="eng-badge-box" style="width:40px;height:40px;border-radius:12px">${icon('globe', 20, 2.2)}</span>
            <div>
              <span class="bc-tech-label" style="font-size:0.6rem">MODE // 06 • GLOBAL</span>
              <h3 id="eng-gate-title" style="margin:0;font-family:var(--font-display);font-size:1.1rem;color:#93c5fd">
                English Trivia — تحدي الإنجليزي
              </h3>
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
          <div class="bc-cat-head">
            <span class="field-label">اختر التصنيف — Choose Category</span>
            <span class="bc-tech-label" style="font-size:0.6rem">10 DECKS</span>
          </div>
          <div class="bc-cat-grid is-compact-3">
            ${ENG_CATEGORIES.map((c) => {
              const active = state.engCat === c.id;
              return `
                <button
                  type="button"
                  class="cat-chip ${active ? 'is-selected is-eng-chip' : ''}"
                  data-action="select-eng-cat"
                  data-cat="${c.id}"
                >
                  <span class="bc-cat-check" aria-hidden="true"></span>
                  <span style="color:${active ? '#93c5fd' : 'var(--text-muted)'};flex-shrink:0">${icon(c.icon, 14)}</span>
                  <span class="cat-title">${c.title}</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>

        ${renderDifficultyPicker(state.difficulty, true, 'eng-')}

        <div class="bc-settings-pair">
          ${renderTimerPicker(state.customTimerSec, true, 'eng-')}
          ${renderRoundsPicker(state.roundCount, true, [8, 10, 15, 20], 'eng-')}
        </div>

        ${isLocal ? `
          ${renderSegmentedControl({
            id: 'eng-local-count',
            label: 'عدد اللاعبين',
            activeValue: count,
            action: 'select-local-count',
            dataAttr: 'count',
            sandThumb: true,
            options: [1, 2, 3, 4].map((n) => ({ value: n, label: n === 1 ? 'Solo' : `${n}` })),
          })}

          <div class="grid-2">
            ${Array.from({ length: count }, (_, idx) => `
              <div class="field">
                <label class="field-label" for="eng-p-${idx}">لاعب ${idx + 1}</label>
                <input
                  id="eng-p-${idx}"
                  class="input"
                  style="min-height:40px;padding:7px 10px"
                  type="text"
                  maxlength="16"
                  value="${escapeHtml(state.localNames[idx] || `لاعب ${idx + 1}`)}"
                  data-input="localName"
                  data-index="${idx}"
                />
              </div>
            `).join('')}
          </div>

          <button type="button" class="btn btn-eng bc-sticky-cta" data-action="start-eng-local">
            ${icon('zap', 18)}
            <span>ابدأ التحدي ←</span>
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
          <button type="button" class="btn btn-eng bc-sticky-cta" data-action="create-eng-room" ${state.connecting ? 'disabled' : ''}>
            ${icon('wifi', 18)}
            <span>${state.connecting ? 'جاري فتح الغرفة...' : 'افتح غرفة الإنجليزي ←'}</span>
          </button>
        `}
      </div>
    </div>
  `;
}

function renderKidsGateModal(state) {
  const isLocal = state.kidsGateMode !== 'online';
  const count = Math.min(4, Math.max(1, state.kidsPlayerCount || 1));
  return `
    <div class="modal-backdrop" data-action="close-kids-gate-bg">
      <div class="modal-card mode-kids" role="dialog" aria-modal="true" aria-labelledby="kids-gate-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="kids-badge-box" style="width:40px;height:40px;border-radius:12px">${icon('smile', 20, 2.2)}</span>
            <div>
              <span class="bc-tech-label" style="font-size:0.6rem">MODE // 05 • KIDS</span>
              <h3 id="kids-gate-title" style="margin:0;font-family:var(--font-display);font-size:1.1rem;color:#fde047">
                قسم الأطفال — تعلم والعب!
              </h3>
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
          <div class="bc-cat-grid is-compact-3">
            ${KIDS_CATEGORIES.map((c) => {
              const active = state.kidsCat === c.id;
              return `
                <button
                  type="button"
                  class="cat-chip ${active ? 'is-selected is-kids-chip' : ''}"
                  data-action="select-kids-cat"
                  data-cat="${c.id}"
                >
                  <span class="bc-cat-check" aria-hidden="true"></span>
                  <span style="color:${active ? '#facc15' : 'var(--text-muted)'};flex-shrink:0">${icon(c.icon, 15)}</span>
                  <span class="cat-title">${c.title}</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>

        ${renderDifficultyPicker(state.difficulty, true, 'kids-')}

        <div class="bc-settings-pair">
          ${renderTimerPicker(state.customTimerSec, true, 'kids-')}
          ${renderRoundsPicker(state.roundCount, true, [8, 10, 15], 'kids-')}
        </div>

        ${isLocal ? `
          ${renderSegmentedControl({
            id: 'kids-local-count',
            label: 'عدد الأطفال اللاعبين',
            activeValue: count,
            action: 'select-kids-count',
            dataAttr: 'count',
            sandThumb: true,
            options: [1, 2, 3, 4].map((n) => ({ value: n, label: n === 1 ? 'لاعب 1' : `${n}` })),
          })}

          <div class="grid-2">
            ${Array.from({ length: count }, (_, idx) => `
              <div class="field">
                <label class="field-label" for="kids-p-${idx}">بطل ${idx + 1}</label>
                <input
                  id="kids-p-${idx}"
                  class="input"
                  style="min-height:40px;padding:7px 10px"
                  type="text"
                  maxlength="16"
                  value="${escapeHtml(state.localNames[idx] || `بطل ${idx + 1}`)}"
                  data-input="localName"
                  data-index="${idx}"
                />
              </div>
            `).join('')}
          </div>

          <button type="button" class="btn btn-kids bc-sticky-cta" data-action="start-kids-local">
            ${icon('sparkles', 18)}
            <span>ابدأ المغامرة ←</span>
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
          <button type="button" class="btn btn-kids bc-sticky-cta" data-action="create-kids-room" ${state.connecting ? 'disabled' : ''}>
            ${icon('wifi', 18)}
            <span>${state.connecting ? 'جاري فتح غرفة الأطفال...' : 'افتح غرفة الأطفال ←'}</span>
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
  const codeVal = String(state.roomCode || initialJoinCode || '').replace(/\D/g, '').slice(0, 6);
  const digits = [0, 1, 2, 3, 4, 5].map((i) => codeVal[i] || '');
  const playerPills = [
    { val: 1, label: '1' },
    { val: 2, label: '2' },
    { val: 3, label: '3' },
    { val: 4, label: '4' },
    { val: 8, label: '5+' },
  ];
  const activeTier = state.maxPlayers >= 5 ? 8 : (state.maxPlayers || 4);

  const night = loadMatches().length + 1;
  const champion = getLeaderboard().find((p) => p.wins > 0)?.name;
  const tearing = state.connecting && state.role === 'host';

  return `
    <div class="ct-name-row">
        <div class="field">
          <label class="field-label" for="my-name-input">اسمك على التذكرة</label>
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
    </div>
    <div class="bc-console-grid">
      <div class="bc-pane bc-pane-create ${tearing ? 'is-tearing' : ''}">
        <div class="bc-pane-head">
          <h2 class="bc-pane-title">إنشاء غرفة</h2>
        </div>

        <div class="ct-stub">
          <span>تذكرة سهرة · الليلة <b class="tabular">${night}</b></span>
          ${champion ? `<span>حامل اللقب: <b>${escapeHtml(champion)}</b></span>` : '<span>اللقب ما زال شاغراً</span>'}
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
          <span>${tearing ? 'جاري فتح الغرفة...' : 'مزّق التذكرة وأنشئ الغرفة ←'}</span>
        </button>
      </div>

      <div class="bc-pane bc-pane-join">
        <div class="bc-pane-head">
          <h2 class="bc-pane-title">انضم بكود</h2>
          <button type="button" class="bc-tv-link" data-action="join-display">شاشة تلفزيون</button>
        </div>

        <div class="field">
          <span class="field-label" id="otp-label">أدخل كود الغرفة المكون من 6 أرقام</span>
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
          <span>${state.connecting ? 'جاري الاتصال...' : 'انضم للغرفة الآن ←'}</span>
        </button>
      </div>
    </div>
  `;
}

function renderLocalHome(state, seenCount) {
  const count = Math.max(2, state.localPlayerCount || 2);
  return `
    <div class="stack-md mode-main">
      <div class="row-between">
        <span class="field-label">عدد الأشخاص على الجهاز</span>
        ${seenCount > 0 ? `
          <button type="button" class="bc-subtle-util-btn" data-action="reset-memory">
            ${icon('refresh', 12)}
            <span>تصفير السجل</span>
          </button>
        ` : ''}
      </div>
      ${renderSegmentedControl({
        id: 'local-player-count',
        activeValue: count,
        action: 'select-local-count',
        dataAttr: 'count',
        sandThumb: true,
        options: [2, 3, 4, 5, 6, 8].map((n) => ({ value: n, label: `${n}` })),
      })}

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
              style="min-height:40px;padding:7px 10px"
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
      ${renderGameModePicker(state.gameMode, true)}
      ${renderDifficultyPicker(state.difficulty, true)}

      <div class="bc-settings-pair">
        ${renderTimerPicker(state.customTimerSec, true)}
        ${renderRoundsPicker(state.roundCount, true, [8, 10, 15, 20])}
      </div>

      ${renderStickyFooter({
        screenLevel: true,
        ctaHtml: `
          <button type="button" class="btn btn-primary bc-sticky-cta" data-action="start-local">
            ${icon('zap', 18)}
            <span>ابدأ التحدي (${count} لاعبين) ←</span>
          </button>
        `,
      })}
    </div>
  `;
}

function renderPackChips(editable) {
  const packs = loadPacks().filter((p) => p.questions.length >= MIN_PLAYABLE_QUESTIONS);
  if (!editable || !packs.length) return '';
  const active = gameStore.state.activePackId;
  return `
    <div class="bc-cat-grid" style="margin-top:8px" aria-label="حزم أسئلتي">
      ${packs.map((p) => `
        <button type="button" class="cat-chip ${active === p.id ? 'is-selected' : ''}" data-action="select-pack" data-id="${escapeHtml(p.id)}">
          <span class="bc-cat-check" aria-hidden="true"></span>
          <span class="cat-title">حزمة: ${escapeHtml(p.name)}</span>
        </button>
      `).join('')}
    </div>
  `;
}

export function renderCategoryPicker(selectedCats, editable = true) {
  const isAll = selectedCats.includes('all');
  return `
    <div class="field">
      <div class="bc-cat-head">
        <span class="field-label">التصنيفات ${!editable ? '— يتحكم بها القائد' : ''}</span>
        <div class="bc-cat-tools">
          <span class="pill tabular" style="padding:3px 9px;font-size:0.7rem">${isAll ? 'كل المجالات' : `${selectedCats.length} مختارة`}</span>
          ${editable ? `
            <button
              type="button"
              class="bc-mini-toggle"
              data-action="toggle-cat"
              data-cat="${isAll ? 'sports' : 'all'}"
            >${isAll ? 'تخصيص' : 'الكل'}</button>
          ` : ''}
        </div>
      </div>
      <div class="bc-cat-grid">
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
              <span class="bc-cat-check" aria-hidden="true"></span>
              <span style="color:${active ? 'var(--mode-accent-hi, var(--accent-crimson-hover))' : 'var(--text-muted)'};flex-shrink:0">
                ${icon(c.icon, 15)}
              </span>
              <span class="cat-title">${c.title}</span>
            </button>
          `;
        }).join('')}
      </div>
      ${renderPackChips(editable)}
    </div>
  `;
}
