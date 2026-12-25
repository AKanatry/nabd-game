// "الكلمة الممنوعة / بدون كلام" (Taboo) UI Screens — Gate Modal, Lobby & Live Play
import { TABOO_CATEGORIES } from '../data/qTaboo.js';
import { icon } from './icons.js';
import { escapeHtml, safeColor } from './effects.js';

export function renderTabooGateModal(state) {
  const isLocal = state.tabooGateMode !== 'online';
  const rawCount = state.tabooPlayerCount || 4;
  const count = [2, 4, 6, 8].includes(rawCount) ? rawCount : 4;
  return `
    <div class="modal-backdrop" data-action="close-taboo-gate-bg">
      <div class="modal-card" style="border-color:rgba(245,158,11,0.45)" role="dialog" aria-modal="true" aria-labelledby="taboo-gate-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="taboo-badge-box" style="width:40px;height:40px;border-radius:12px">${icon('ban', 20, 2.2)}</span>
            <div>
              <h3 id="taboo-gate-title" style="margin:0;font-family:var(--font-display);font-size:1.14rem;color:var(--accent-gold-bright)">
                الكلمة الممنوعة (بدون كلام)
              </h3>
              <span style="font-size:0.76rem;color:var(--text-muted)">اشرح الكلمة لفريقك بدون نطق الكلمات الممنوعة الأربعة!</span>
            </div>
          </div>
          <button type="button" class="icon-btn" data-action="close-taboo-gate" aria-label="إغلاق">
            ${icon('close', 18)}
          </button>
        </div>

        <div class="segmented" role="tablist">
          <button type="button" class="segmented-btn ${isLocal ? 'is-active' : ''}" data-action="set-taboo-gate-mode" data-mode="local">
            ${icon('smartphone', 15)}
            <span>على نفس الجهاز</span>
          </button>
          <button type="button" class="segmented-btn ${!isLocal ? 'is-active' : ''}" data-action="set-taboo-gate-mode" data-mode="online">
            ${icon('wifi', 15)}
            <span>غرفة أونلاين</span>
          </button>
        </div>

        <div class="field">
          <span class="field-label">اختر تصنيف البطاقات (100 بطاقة عربية)</span>
          <div class="grid-2">
            ${TABOO_CATEGORIES.map((c) => {
              const active = state.tabooCat === c.id;
              return `
                <button type="button" class="cat-chip ${active ? 'is-selected' : ''}" data-action="select-taboo-cat" data-cat="${c.id}">
                  <span style="color:${active ? 'var(--accent-gold-bright)' : 'var(--text-muted)'}">${icon(c.icon, 16)}</span>
                  <span class="cat-title">${c.title}</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>

        <div class="row-between">
          <span class="field-label">وقت كل دور</span>
          <div class="count-pills">
            ${[45, 60, 90].map((sec) => `
              <button type="button" class="btn btn-sm ${state.tabooDurationSec === sec ? 'btn-gold' : 'btn-ghost'} tabular" data-action="select-taboo-duration" data-seconds="${sec}">${sec}ث</button>
            `).join('')}
          </div>
        </div>

        ${isLocal ? `
          <div class="row-between">
            <span class="field-label">عدد اللاعبين (فريقين)</span>
            <div class="count-pills">
              ${[2, 4, 6, 8].map((n) => `
                <button type="button" class="btn btn-sm ${count === n ? 'btn-gold' : 'btn-ghost'} tabular" data-action="select-taboo-count" data-count="${n}">${n}</button>
              `).join('')}
            </div>
          </div>
          <div class="grid-2">
            ${Array.from({ length: count }, (_, idx) => `
              <div class="field">
                <label class="field-label" for="tb-p-${idx}">${idx % 2 === 0 ? 'قرمزي' : 'ذهبي'} — لاعب ${idx + 1}</label>
                <input id="tb-p-${idx}" class="input" type="text" maxlength="16" value="${escapeHtml(state.localNames[idx] || `لاعب ${idx + 1}`)}" data-input="localName" data-index="${idx}" />
              </div>
            `).join('')}
          </div>
          <button type="button" class="btn btn-gold" data-action="start-taboo-local">
            ${icon('ban', 18)}
            <span>ابدأ تحدي الكلمة الممنوعة</span>
          </button>
        ` : `
          <div class="field">
            <label class="field-label" for="tb-host-name">اسمك داخل الغرفة</label>
            <input id="tb-host-name" class="input" type="text" maxlength="18" placeholder="مثلاً: خالد" value="${escapeHtml(state.myName)}" data-input="myName" />
          </div>
          <button type="button" class="btn btn-gold" data-action="create-taboo-online" ${state.connecting ? 'disabled' : ''}>
            ${icon('wifi', 18)}
            <span>${state.connecting ? 'جاري فتح الغرفة...' : 'إنشاء غرفة الكلمة الممنوعة'}</span>
          </button>
        `}
      </div>
    </div>
  `;
}

export function renderTabooLobby(state) {
  const isHost = state.role === 'host';
  const count = state.players.length;
  return `
    <section class="screen" aria-label="غرفة الكلمة الممنوعة">
      <div class="panel stack-md" style="border-color:var(--accent-gold-border)">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:7px">
            <span class="pill is-gold">${icon('ban', 14)} <span>الكلمة الممنوعة</span></span>
            <span class="pill is-live tabular"><span class="live-dot"></span><span>${count} / ${state.maxPlayers}</span></span>
          </div>
          <button type="button" class="btn btn-ghost btn-sm" data-action="leave-room">${icon('arrowLeft', 15)} <span>خروج</span></button>
        </div>

        <div class="room-code-box" style="border-color:var(--accent-gold-border)">
          <span class="field-label">كود غرفة الكلمة الممنوعة</span>
          <div class="room-code-digits tabular">${escapeHtml(state.roomCode)}</div>
          <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px;width:100%">
            <button type="button" class="btn btn-secondary btn-sm" data-action="copy-link">${icon('copy', 15)} <span>نسخ الرابط</span></button>
            <button type="button" class="btn btn-gold btn-sm" data-action="share-whatsapp">${icon('share', 15)} <span>واتساب</span></button>
          </div>
        </div>

        <div class="field">
          <span class="field-label">اللاعبون والفرق (اضغط شارة الفريق للتبديل)</span>
          <div class="roster-grid">
            ${state.players.map((p, idx) => `
              <div class="roster-card ${p.isHost ? 'is-host' : ''}">
                <span class="player-dot" style="background:${safeColor(p.color)}">${idx + 1}</span>
                <div style="min-width:0;flex:1">
                  <div style="font-weight:700;font-size:0.88rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${escapeHtml(p.name)}</div>
                </div>
                ${isHost ? `
                  <button type="button" class="team-badge ${p.team === 'gold' ? 'is-gold-team' : 'is-red-team'}" data-action="toggle-player-team" data-player="${escapeHtml(p.id)}">
                    ${p.team === 'gold' ? 'ذهبي' : 'قرمزي'}
                  </button>
                ` : `<span class="team-badge ${p.team === 'gold' ? 'is-gold-team' : 'is-red-team'}">${p.team === 'gold' ? 'ذهبي' : 'قرمزي'}</span>`}
              </div>
            `).join('')}
          </div>
        </div>

        ${isHost ? `
          <button type="button" class="btn btn-gold" data-action="start-taboo-online" ${count < 2 ? 'disabled' : ''}>
            ${icon('flame', 19)}
            <span>${count >= 2 ? `ابدأ اللعب الآن (${count} لاعبين)` : 'بانتظار لاعب آخر على الأقل (الحد الأدنى 2)'}</span>
          </button>
        ` : `
          <div class="pill is-gold" style="justify-content:center;padding:13px;border-radius:14px">
            <span>جاهز! بانتظار قائد الغرفة يضغط ابدأ...</span>
          </div>
        `}
      </div>
    </section>
  `;
}

export function renderTabooPlay(state) {
  const tb = state.tabooState;
  if (!tb) return '';
  const isLocal = state.playMode === 'local';
  const isHost = state.role === 'host';
  const card = tb.cards?.[tb.cardIndex] || null;
  const teamLabel = tb.activeTeam === 'gold' ? 'الفريق الذهبي' : 'الفريق القرمزي';
  const canControl = isLocal || isHost || tb.isDescriber;
  const canSeeCard = isLocal || (isHost ? (tb.describerId === state.myId || state.players.find((p) => p.id === state.myId)?.team !== tb.activeTeam) : tb.canSeeCard);

  if (tb.phase === 'done') {
    const winnerText = tb.redScore > tb.goldScore
      ? 'فوز الفريق القرمزي! 🏆'
      : tb.goldScore > tb.redScore
        ? 'فوز الفريق الذهبي! 🏆'
        : 'تعادل مثير بين الفريقين!';
    return `
      <section class="screen" aria-label="نتيجة الكلمة الممنوعة">
        <div class="panel stack-md" style="text-align:center">
          <span class="pill is-gold" style="margin:0 auto">${icon('crown', 15)} <span>نهاية تحدي الكلمة الممنوعة</span></span>
          <h1 class="hero-title"><span>${winnerText}</span></h1>
          <div class="team-scoreboard">
            <div class="team-score-pill is-red-team"><span>القرمزي</span><strong class="tabular">${tb.redScore}</strong></div>
            <span style="font-weight:900;color:var(--text-muted)">VS</span>
            <div class="team-score-pill is-gold-team"><span>الذهبي</span><strong class="tabular">${tb.goldScore}</strong></div>
          </div>
          <div class="stack-sm">
            ${isLocal || isHost ? `<button type="button" class="btn btn-gold" data-action="taboo-replay">${icon('replay', 18)} <span>جولة جديدة ببطاقات جديدة</span></button>` : ''}
            <button type="button" class="btn btn-ghost" data-action="back-home"><span>العودة للرئيسية</span></button>
          </div>
        </div>
      </section>
    `;
  }

  return `
    <section class="screen" aria-label="ساحة الكلمة الممنوعة">
      <div class="hud-bar">
        <div style="display:flex;align-items:center;gap:7px">
          <button type="button" class="btn btn-ghost btn-sm" style="min-height:30px;padding:3px 9px;font-size:0.74rem" data-action="brand-home" title="خروج من الجولة">
            ${icon('arrowLeft', 13)}
            <span>خروج</span>
          </button>
          <span class="pill is-gold tabular">الدور ${tb.roundNum} / ${tb.totalRounds}</span>
        </div>
        <span class="pill ${tb.activeTeam === 'gold' ? 'is-gold' : 'is-crimson'}">${teamLabel}</span>
        <div id="taboo-timer-pill" class="pill timer-pill tabular ${tb.phase === 'turn' && tb.timeLeft <= 8 ? 'is-urgent' : ''}">
          ${icon('clock', 14)}
          <span id="taboo-timer-value">${tb.timeLeft}ث</span>
        </div>
      </div>

      <div class="team-scoreboard">
        <div class="team-score-pill is-red-team"><span>القرمزي</span><strong class="tabular">${tb.redScore}</strong></div>
        <span style="font-weight:900;color:var(--text-muted)">VS</span>
        <div class="team-score-pill is-gold-team"><span>الذهبي</span><strong class="tabular">${tb.goldScore}</strong></div>
      </div>

      ${tb.phase === 'ready' ? `
        <div class="privacy-shield">
          <span class="pill is-gold">${icon('ban', 15)} <span>استعد للشرح!</span></span>
          <h2 class="hero-title" style="font-size:1.55rem">دور <span>${escapeHtml(tb.describerName)}</span></h2>
          <p class="hero-sub">اشرح الكلمة لفريقك (${teamLabel}) بالصوت دون ذكر أي كلمة من الكلمات الممنوعة الأربعة!</p>
          ${isLocal || isHost ? `
            <button type="button" class="btn btn-gold" data-action="taboo-begin-turn">
              ${icon('flame', 19)}
              <span>جاهز — ابدأ العدّ التنازلي (${tb.turnDurationSec}ث)</span>
            </button>
          ` : `<span class="pill is-violet">بانتظار بدء الدور...</span>`}
        </div>
      ` : tb.phase === 'turn_end' ? `
        <div class="panel stack-md" style="text-align:center">
          <span class="pill is-crimson" style="margin:0 auto">${icon('clock', 15)} <span>انتهى الوقت!</span></span>
          <h2 style="margin:0;font-family:var(--font-display)">ملخص دور ${escapeHtml(tb.describerName)}</h2>
          <div class="grid-3">
            <div class="reveal-player-card" style="align-items:center"><span class="field-label">صحيحة</span><strong style="color:var(--status-success);font-size:1.3rem">+${tb.turnHits}</strong></div>
            <div class="reveal-player-card" style="align-items:center"><span class="field-label">ممنوعة</span><strong style="color:var(--status-error);font-size:1.3rem">-${tb.turnFaults}</strong></div>
            <div class="reveal-player-card" style="align-items:center"><span class="field-label">تخطي</span><strong style="font-size:1.3rem">${tb.turnSkips}</strong></div>
          </div>
          ${isLocal || isHost ? `
            <button type="button" class="btn btn-primary" data-action="taboo-next-turn">
              <span>الدور التالي</span>
              ${icon('arrowLeft', 18)}
            </button>
          ` : `<span class="pill is-gold" style="margin:0 auto">بانتظار الدور التالي...</span>`}
        </div>
      ` : `
        <div class="panel stack-md">
          ${canSeeCard && card ? `
            <div class="taboo-card">
              <span class="field-label" style="color:var(--accent-gold-bright)">الكلمة المطلوب شرحها</span>
              <div class="taboo-target-word">${escapeHtml(card.word)}</div>
              <div class="taboo-forbidden-box">
                <span class="field-label" style="color:#fda4af;display:flex;align-items:center;justify-content:center;gap:5px">
                  ${icon('ban', 14)} <span>كلمات ممنوع نطقها!</span>
                </span>
                <div class="taboo-forbidden-list">
                  ${card.forbidden.map((fw) => `<span class="taboo-forbidden-chip">${escapeHtml(fw)}</span>`).join('')}
                </div>
              </div>
            </div>
          ` : `
            <div class="privacy-shield" style="min-height:220px">
              <span class="pill is-live">${icon('users', 15)} <span>فريقك يشرح الآن!</span></span>
              <h2 style="margin:0;font-family:var(--font-display)">استمع إلى ${escapeHtml(tb.describerName)} وخمّن الكلمة بسرعة!</h2>
            </div>
          `}

          <div class="taboo-actions-grid">
            ${canControl ? `
              <button type="button" class="btn btn-kids" data-action="taboo-act" data-kind="correct">
                ${icon('check', 18)} <span>عرفوها! (+1)</span>
              </button>
              <button type="button" class="btn btn-ghost" data-action="taboo-act" data-kind="skip">
                ${icon('skip', 18)} <span>تخطي</span>
              </button>
            ` : ''}
            ${canSeeCard ? `
              <button type="button" class="btn btn-primary" style="grid-column:1 / -1" data-action="taboo-act" data-kind="fault">
                ${icon('ban', 18)} <span>نطق كلمة ممنوعة! (-1)</span>
              </button>
            ` : ''}
          </div>
        </div>
      `}
    </section>
  `;
}
