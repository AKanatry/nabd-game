// "الكلمة الممنوعة / بدون كلام" (Taboo) UI Screens — Gate Modal, Lobby & Live Play
import { TABOO_CATEGORIES } from '../data/qTaboo.js';
import {
  renderBoardingPassTicket,
  renderConsoleTopBar,
  renderRosterCapacityCard,
  renderSegmentedControl,
  renderStickyFooter,
} from './consoleUi.js';
import { icon } from './icons.js';
import { escapeHtml } from './effects.js';

export function renderTabooGateModal(state) {
  const isLocal = state.tabooGateMode !== 'online';
  const rawCount = state.tabooPlayerCount || 4;
  const count = [2, 4, 6, 8].includes(rawCount) ? rawCount : 4;
  return `
    <div class="modal-backdrop" data-action="close-taboo-gate-bg">
      <div class="modal-card mode-taboo" role="dialog" aria-modal="true" aria-labelledby="taboo-gate-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="taboo-badge-box" style="width:40px;height:40px;border-radius:12px">${icon('ban', 20, 2.2)}</span>
            <div>
              <span class="bc-tech-label" style="font-size:0.6rem">MODE // 03 • TABOO</span>
              <h3 id="taboo-gate-title" style="margin:0;font-family:var(--font-display);font-size:1.1rem;color:#fdba74">
                الكلمة الممنوعة (بدون كلام)
              </h3>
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
          <span class="field-label">اختر تصنيف البطاقات (100 بطاقة)</span>
          <div class="bc-cat-grid is-compact-3">
            ${TABOO_CATEGORIES.map((c) => {
              const active = state.tabooCat === c.id;
              return `
                <button type="button" class="cat-chip ${active ? 'is-selected' : ''}" data-action="select-taboo-cat" data-cat="${c.id}">
                  <span class="bc-cat-check" aria-hidden="true"></span>
                  <span style="color:${active ? '#fb923c' : 'var(--text-muted)'}">${icon(c.icon, 15)}</span>
                  <span class="cat-title">${c.title}</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>

        ${isLocal ? `
          <div class="bc-settings-pair">
            ${renderSegmentedControl({
              id: 'taboo-duration',
              label: 'وقت كل دور',
              activeValue: state.tabooDurationSec,
              action: 'select-taboo-duration',
              dataAttr: 'seconds',
              options: [45, 60, 90].map((sec) => ({ value: sec, label: `${sec}ث` })),
            })}
            ${renderSegmentedControl({
              id: 'taboo-count',
              label: 'اللاعبون (فريقين)',
              activeValue: count,
              action: 'select-taboo-count',
              dataAttr: 'count',
              sandThumb: true,
              options: [2, 4, 6, 8].map((n) => ({ value: n, label: `${n}` })),
            })}
          </div>
          <div class="grid-2">
            ${Array.from({ length: count }, (_, idx) => `
              <div class="field">
                <label class="field-label" for="tb-p-${idx}">${idx % 2 === 0 ? 'قرمزي' : 'ذهبي'} — لاعب ${idx + 1}</label>
                <input id="tb-p-${idx}" class="input" style="min-height:40px;padding:7px 10px" type="text" maxlength="16" value="${escapeHtml(state.localNames[idx] || `لاعب ${idx + 1}`)}" data-input="localName" data-index="${idx}" />
              </div>
            `).join('')}
          </div>
          <button type="button" class="btn btn-gold bc-sticky-cta" data-action="start-taboo-local">
            ${icon('ban', 18)}
            <span>ابدأ التحدي ←</span>
          </button>
        ` : `
          ${renderSegmentedControl({
            id: 'taboo-duration',
            label: 'وقت كل دور',
            activeValue: state.tabooDurationSec,
            action: 'select-taboo-duration',
            dataAttr: 'seconds',
            options: [45, 60, 90].map((sec) => ({ value: sec, label: `${sec}ث` })),
          })}
          <div class="field">
            <label class="field-label" for="tb-host-name">اسمك داخل الغرفة</label>
            <input id="tb-host-name" class="input" type="text" maxlength="18" placeholder="مثلاً: خالد" value="${escapeHtml(state.myName)}" data-input="myName" />
          </div>
          <button type="button" class="btn btn-gold bc-sticky-cta" data-action="create-taboo-online" ${state.connecting ? 'disabled' : ''}>
            ${icon('wifi', 18)}
            <span>${state.connecting ? 'جاري فتح الغرفة...' : 'افتح غرفة الكلمة الممنوعة ←'}</span>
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
    <section class="screen mode-taboo" aria-label="غرفة الكلمة الممنوعة">
      <div class="panel bc-console-panel stack-md">
        ${renderConsoleTopBar({
          modeCode: 'MODE // 03',
          modeLabel: 'الكلمة الممنوعة',
          modeIcon: 'ban',
          pillClass: 'is-gold',
          countText: `${count} / ${state.maxPlayers}`,
          isHost,
        })}

        ${renderBoardingPassTicket({
          code: state.roomCode,
          techLabel: 'LOBBY // ACCESS CODE',
          caption: 'فريقين — يلزم لاعبين على الأقل',
        })}

        ${renderRosterCapacityCard({
          players: state.players,
          maxPlayers: state.maxPlayers,
          myId: state.myId,
          isHost,
          showCapacity: true,
          capacityValues: [2, 4, 6, 8],
          gameMode: 'teams',
          title: 'اللاعبون والفرق',
          emptyText: 'بانتظار عضو فريق...',
          allowTransferHost: false,
          teamPillFn: (p) => (isHost
            ? `<button type="button" class="team-badge ${p.team === 'gold' ? 'is-gold-team' : 'is-red-team'}" data-action="toggle-player-team" data-player="${escapeHtml(p.id)}">${p.team === 'gold' ? 'ذهبي' : 'قرمزي'}</button>`
            : `<span class="team-badge ${p.team === 'gold' ? 'is-gold-team' : 'is-red-team'}">${p.team === 'gold' ? 'ذهبي' : 'قرمزي'}</span>`),
        })}

        ${isHost ? renderStickyFooter({
          ctaHtml: `
            <button type="button" class="btn btn-gold bc-sticky-cta" data-action="start-taboo-online" ${count < 2 ? 'disabled' : ''}>
              ${icon('flame', 18)}
              <span>${count >= 2 ? `ابدأ التحدي (${count}) ←` : 'بانتظار لاعب آخر للبدء'}</span>
            </button>
          `,
          helperText: count < 2 ? 'الحد الأدنى لبدء الكلمة الممنوعة لاعبان' : '',
        }) : renderStickyFooter({
          ctaHtml: `
            <div class="pill is-gold" style="width:100%;justify-content:center;padding:12px;border-radius:12px">
              <span>جاهز! بانتظار قائد الغرفة يضغط ابدأ...</span>
            </div>
          `,
        })}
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
  const canSeeCard = isLocal || (isHost ? (tb.describerId === state.myId || state.players.find((p) => p.id === state.myId)?.team !== tb.activeTeam) : tb.canSeeCard);
  const canControl = isLocal || tb.isDescriber || (isHost && canSeeCard);

  if (tb.phase === 'done') {
    const winnerText = tb.redScore > tb.goldScore
      ? 'فوز الفريق القرمزي! 🏆'
      : tb.goldScore > tb.redScore
        ? 'فوز الفريق الذهبي! 🏆'
        : 'تعادل مثير بين الفريقين!';
    return `
      <section class="screen mode-taboo" aria-label="نتيجة الكلمة الممنوعة">
        <div class="panel bc-console-panel stack-md" style="text-align:center">
          <div class="bc-ticket-card stack-xs" style="align-items:center">
            <span class="bc-tech-label">SCOREBOARD // TABOO FINAL</span>
            <span class="pill is-gold" style="margin:0 auto">${icon('crown', 15)} <span>نهاية الكلمة الممنوعة</span></span>
            <h1 class="hero-title" style="font-size:1.65rem"><span>${winnerText}</span></h1>
          </div>
          <div class="team-scoreboard">
            <div class="team-score-pill is-red-team"><span>القرمزي</span><strong class="tabular">${tb.redScore}</strong></div>
            <span style="font-weight:900;color:var(--text-muted)">VS</span>
            <div class="team-score-pill is-gold-team"><span>الذهبي</span><strong class="tabular">${tb.goldScore}</strong></div>
          </div>
          ${renderStickyFooter({
            ctaHtml: `
              ${isLocal || isHost ? `<button type="button" class="btn btn-gold bc-sticky-cta" data-action="taboo-replay">${icon('replay', 18)} <span>جولة جديدة ←</span></button>` : ''}
              ${!isLocal && isHost ? '<button type="button" class="btn btn-ghost btn-sm" data-action="back-lobby"><span>الردهة</span></button>' : ''}
              <button type="button" class="btn ${isLocal || isHost ? 'btn-ghost btn-sm' : 'btn-gold bc-sticky-cta'}" data-action="back-home"><span>الرئيسية</span></button>
            `,
          })}
        </div>
      </section>
    `;
  }

  return `
    <section class="screen mode-taboo" aria-label="ساحة الكلمة الممنوعة">
      <div class="hud-bar">
        <div style="display:flex;align-items:center;gap:7px">
          <button type="button" class="btn btn-ghost btn-sm" data-action="brand-home" title="خروج من الجولة">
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
          <span class="bc-turn-badge" aria-hidden="true">${escapeHtml(Array.from(tb.describerName || '?')[0])}</span>
          <h2 class="hero-title" style="font-size:1.55rem">دور <span>${escapeHtml(tb.describerName)}</span></h2>
          <p class="hero-sub">اشرح الكلمة لفريقك (${teamLabel}) بالصوت دون ذكر أي كلمة من الكلمات الممنوعة الأربعة!</p>
          ${isLocal || isHost ? `
            <button type="button" class="btn btn-gold" data-action="taboo-begin-turn">
              ${icon('flame', 19)}
              <span>جاهز — ابدأ العدّ التنازلي (${tb.turnDurationSec}ث)</span>
            </button>
          ` : `<span class="pill is-violet">بانتظار بدء الدور <span class="bc-dots" aria-hidden="true"><i></i><i></i><i></i></span></span>`}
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
          ` : `<span class="pill is-gold" style="margin:0 auto">بانتظار الدور التالي <span class="bc-dots" aria-hidden="true"><i></i><i></i><i></i></span></span>`}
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

          ${canControl && canSeeCard ? '<p class="hero-sub" style="margin:0;text-align:center">اسحب البطاقة: يمين «عرفوها»، يسار «تخطي»</p>' : ''}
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
