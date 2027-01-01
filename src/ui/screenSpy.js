import { SPY_CATEGORIES } from '../data/qSpy.js';
import {
  renderBoardingPassTicket,
  renderConsoleTopBar,
  renderRosterCapacityCard,
  renderSegmentedControl,
  renderStickyFooter,
} from './consoleUi.js';
import { icon } from './icons.js';
import { escapeHtml, safeColor } from './effects.js';

export function renderSpyGateModal(state) {
  const isLocal = state.spyGateMode !== 'online';
  const count = Math.min(8, Math.max(3, state.spyPlayerCount || 4));
  return `
    <div class="modal-backdrop" data-action="close-spy-gate-bg">
      <div class="modal-card mode-spy" role="dialog" aria-modal="true" aria-labelledby="spy-gate-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="spy-badge-box" style="width:40px;height:40px;border-radius:12px">${icon('eye', 20, 2.2)}</span>
            <div>
              <span class="bc-tech-label" style="font-size:0.6rem">MODE // 04 • SPY</span>
              <h3 id="spy-gate-title" style="margin:0;font-family:var(--font-display);font-size:1.1rem;color:#fda4af">
                لعبة الجاسوس — الدخيل بالشلة
              </h3>
            </div>
          </div>
          <button type="button" class="icon-btn" data-action="close-spy-gate" aria-label="إغلاق">
            ${icon('close', 18)}
          </button>
        </div>

        <div class="segmented" role="tablist">
          <button
            type="button"
            class="segmented-btn ${isLocal ? 'is-active' : ''}"
            data-action="set-spy-gate-mode"
            data-mode="local"
          >
            ${icon('smartphone', 15)}
            <span>على نفس الجهاز</span>
          </button>
          <button
            type="button"
            class="segmented-btn ${!isLocal ? 'is-active' : ''}"
            data-action="set-spy-gate-mode"
            data-mode="online"
          >
            ${icon('wifi', 15)}
            <span>غرفة أونلاين</span>
          </button>
        </div>

        <div class="field">
          <span class="field-label">اختر مجال الكلمة السرية</span>
          <div class="bc-cat-grid is-compact-3">
            ${SPY_CATEGORIES.map((c) => {
              const active = state.spyCat === c.id;
              return `
                <button
                  type="button"
                  class="cat-chip ${active ? 'is-selected' : ''}"
                  data-action="select-spy-cat"
                  data-cat="${c.id}"
                >
                  <span class="bc-cat-check" aria-hidden="true"></span>
                  <span style="color:${active ? '#fda4af' : 'var(--text-muted)'}">${icon(c.icon, 15)}</span>
                  <span class="cat-title">${c.title}</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>

        ${isLocal ? `
          <div class="bc-settings-pair">
            ${renderSegmentedControl({
              id: 'spy-duration',
              label: 'مدة النقاش',
              activeValue: state.spyDurationSec,
              action: 'select-spy-duration',
              dataAttr: 'seconds',
              options: [120, 180, 300].map((sec) => ({ value: sec, label: `${sec / 60} د` })),
            })}
            ${renderSegmentedControl({
              id: 'spy-player-count',
              label: 'اللاعبون (3–8)',
              activeValue: count,
              action: 'select-spy-count',
              dataAttr: 'count',
              sandThumb: true,
              options: [3, 4, 5, 6, 8].map((n) => ({ value: n, label: `${n}` })),
            })}
          </div>

          <div class="grid-2">
            ${Array.from({ length: count }, (_, idx) => `
              <div class="field">
                <label class="field-label" for="spy-p-${idx}">لاعب ${idx + 1}</label>
                <input
                  id="spy-p-${idx}"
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

          <button type="button" class="btn btn-primary bc-sticky-cta" data-action="start-spy-local">
            ${icon('eye', 18)}
            <span>وزّع البطاقات (${count}) ←</span>
          </button>
        ` : `
          ${renderSegmentedControl({
            id: 'spy-duration',
            label: 'مدة النقاش والأسئلة',
            activeValue: state.spyDurationSec,
            action: 'select-spy-duration',
            dataAttr: 'seconds',
            options: [120, 180, 300].map((sec) => ({ value: sec, label: `${sec / 60} د` })),
          })}
          <div class="field">
            <label class="field-label" for="spy-host-name">اسمك داخل غرفة الجاسوس</label>
            <input
              id="spy-host-name"
              class="input"
              type="text"
              maxlength="18"
              placeholder="اسمك باللعبة"
              value="${escapeHtml(state.myName)}"
              data-input="myName"
            />
          </div>
          <button type="button" class="btn btn-primary bc-sticky-cta" data-action="create-spy-room" ${state.connecting ? 'disabled' : ''}>
            ${icon('wifi', 18)}
            <span>${state.connecting ? 'جاري فتح الغرفة...' : 'افتح غرفة الجاسوس ←'}</span>
          </button>
        `}
      </div>
    </div>
  `;
}

export function renderSpyLobby(state) {
  const isHost = state.role === 'host';
  const count = state.players.length;

  return `
    <section class="screen mode-spy" aria-label="غرفة لعبة الجاسوس">
      <div class="panel bc-console-panel stack-md">
        ${renderConsoleTopBar({
          modeCode: 'MODE // 04',
          modeLabel: 'لعبة الجاسوس',
          modeIcon: 'eye',
          pillClass: 'is-crimson',
          countText: `${count} / ${state.maxPlayers}`,
          isHost,
        })}

        ${renderBoardingPassTicket({
          code: state.roomCode,
          techLabel: 'LOBBY // ACCESS CODE',
          caption: 'يلزم 3 لاعبين على الأقل للبدء',
        })}

        ${renderRosterCapacityCard({
          players: state.players,
          maxPlayers: state.maxPlayers,
          myId: state.myId,
          isHost,
          showCapacity: true,
          capacityValues: [4, 6, 8, 10],
          title: 'المتواجدون الآن',
          emptyText: 'بانتظار محقق...',
          allowTransferHost: false,
        })}

        <div class="field">
          <div class="bc-cat-head">
            <span class="field-label">مجال الكلمة السرية ${!isHost ? '— يتحكم به القائد' : ''}</span>
            <span class="bc-tech-label" style="font-size:0.6rem">SPY DECK</span>
          </div>
          <div class="bc-cat-grid is-compact-3">
            ${SPY_CATEGORIES.map((c) => {
              const active = state.spyCat === c.id;
              return `
                <button
                  type="button"
                  class="cat-chip ${active ? 'is-selected' : ''}"
                  data-action="select-spy-cat"
                  data-cat="${c.id}"
                  ${!isHost ? 'disabled' : ''}
                >
                  <span class="bc-cat-check" aria-hidden="true"></span>
                  <span style="color:${active ? '#fda4af' : 'var(--text-muted)'}">${icon(c.icon, 15)}</span>
                  <span class="cat-title">${c.title}</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>

        ${isHost ? renderStickyFooter({
          ctaHtml: `
            <button type="button" class="btn btn-primary bc-sticky-cta" data-action="start-spy-online" ${count < 3 ? 'disabled' : ''}>
              ${icon('eye', 18)}
              <span>${count >= 3 ? `توزيع البطاقات (${count}) ←` : `بانتظار ${3 - count} لاعبين إضافيين`}</span>
            </button>
          `,
          helperText: count < 3 ? 'الحد الأدنى لبدء الجاسوس 3 لاعبين' : '',
        }) : renderStickyFooter({
          ctaHtml: `
            <div class="pill is-gold" style="width:100%;justify-content:center;padding:12px;border-radius:12px">
              ${icon('eye', 16)}
              <span>بانتظار قائد الغرفة يوزّع البطاقات السرية...</span>
            </div>
          `,
        })}
      </div>
    </section>
  `;
}

// A searchlight runs over the players and stops on the spy
function renderSpotlight(players, spyIds) {
  return `
    <div class="rm-lineup" style="--n:${players.length}">
      ${players.map((p, i) => `
        <span class="rm-spot ${spyIds.includes(p.id) ? 'is-spy' : ''}" style="--i:${i}">${escapeHtml(p.name)}</span>
      `).join('')}
    </div>
  `;
}

export function renderSpyPlay(state) {
  const spy = state.spyState;
  if (!spy) return '';
  const canControl = state.playMode === 'local' || state.role === 'host';

  // Phase 1: Local Pass & Reveal Secret Roles
  if (spy.phase === 'reveal_roles') {
    const curPlayer = state.players[spy.revealIdx];
    const isSpy = spy.spyIds.includes(curPlayer?.id);

    if (!spy.cardVisible) {
      return `
        <section class="screen" aria-label="كشف البطاقة السرية">
          <div class="row-between" style="margin-bottom:-4px">
            <button type="button" class="btn btn-ghost btn-sm" data-action="brand-home" title="خروج من اللعبة">
              ${icon('arrowLeft', 13)} <span>خروج</span>
            </button>
            <span class="pill is-crimson tabular">${spy.revealIdx + 1} / ${state.players.length}</span>
          </div>
          <div class="privacy-shield">
            <span class="player-dot" style="width:54px;height:54px;border-radius:16px;font-size:1.35rem;background:${safeColor(curPlayer?.color)}">
              ${spy.revealIdx + 1}
            </span>
            <h2 class="hero-title" style="font-size:1.5rem">دور <span>${escapeHtml(curPlayer?.name || '')}</span></h2>
            <p class="hero-sub">تأكد ما حد يناظر الشاشة! اضغط لتعرف إن كنت من الشلة أم أنت الجاسوس.</p>
            <button type="button" class="btn btn-gold rm-hold" data-action="spy-show-card" data-hold>
              ${icon('eye', 19)}
              <span>اضغط مطوّلاً لكشف بطاقتي</span>
            </button>
          </div>
        </section>
      `;
    }

    return `
      <section class="screen" aria-label="بطاقتك السرية">
        <div class="panel stack-md rm-secret" style="text-align:center;border-color:${isSpy ? 'var(--accent-crimson-border)' : 'var(--status-success-border)'}">
          <span class="pill ${isSpy ? 'is-crimson' : 'is-live'}" style="margin:0 auto">
            ${icon(isSpy ? 'skull' : 'check', 15)}
            <span>${isSpy ? 'أنت الجاسوس الدخيل!' : 'أنت من الشلة'}</span>
          </span>
          <div class="field-label">التصنيف: ${escapeHtml(spy.categoryLabel)}</div>
          ${isSpy ? `
            <h2 class="hero-title" style="font-size:1.85rem"><span>أنت الجاسوس!</span></h2>
            <p class="hero-sub">ما عندك الكلمة السرية! استمع لأسئلة الشلة وحاول تتصرف طبيعي وتخمن الكلمة بدون ما تنكشف.</p>
          ` : `
            <div style="font-size:0.86rem;color:var(--text-muted)">الكلمة السرية هي:</div>
            <h2 class="hero-title" style="font-size:2.2rem;color:#6ee7b7">${escapeHtml(spy.secretWord)}</h2>
            <p class="hero-sub">اسأل أسئلة ذكية تكشف فيها الجاسوس بدون ما تفضح الكلمة السرية!</p>
          `}
          <button type="button" class="btn btn-primary" data-action="spy-next-card">
            <span>${spy.revealIdx + 1 < state.players.length ? 'أخفيت البطاقة — سلم للجهاز التالي' : 'الكل جاهز — ابدأ النقاش!'}</span>
          </button>
        </div>
      </section>
    `;
  }

  // Phase 2: Discussion + Online Personal Role Card + Timer
  if (spy.phase === 'discuss') {
    const mins = Math.floor((spy.timeLeft || 0) / 60);
    const secs = String((spy.timeLeft || 0) % 60).padStart(2, '0');
    const myRoleIsSpy = state.playMode === 'online' ? spy.myIsSpy : false;

    return `
      <section class="screen mode-spy" aria-label="مرحلة النقاش">
        <div class="panel bc-console-panel stack-md">
          <div class="row-between">
            <div style="display:flex;align-items:center;gap:7px">
              <button type="button" class="btn btn-ghost btn-sm" data-action="brand-home" title="خروج من اللعبة">
                ${icon('arrowLeft', 13)} <span>خروج</span>
              </button>
              <span class="pill is-crimson">${icon('eye', 14)} <span>التصنيف: ${escapeHtml(spy.categoryLabel)}</span></span>
            </div>
            <span id="spy-timer-pill" class="pill timer-pill tabular ${spy.timeLeft <= 20 ? 'is-urgent' : ''}">
              ${icon('clock', 14)}
              <span id="spy-timer-val">${mins}:${secs}</span>
            </span>
          </div>

          ${state.playMode === 'online' && !state.isSpectator ? `
            <div class="room-code-box" style="border-color:${myRoleIsSpy ? 'var(--accent-crimson-border)' : 'var(--status-success-border)'}">
              <span class="field-label">بطاقتك السرية (تظهر لك وحدك!)</span>
              ${spy.cardVisible ? `
                ${myRoleIsSpy ? `
                  <strong style="font-size:1.35rem;color:#fda4af">أنت الجاسوس الدخيل!</strong>
                  <span style="font-size:0.8rem;color:var(--text-muted)">حاول تندمج وتخمن الكلمة من كلام الشلة</span>
                ` : `
                  <strong style="font-size:1.55rem;color:#6ee7b7">${escapeHtml(spy.myWord || '')}</strong>
                  <span style="font-size:0.8rem;color:var(--text-muted)">أنت من الشلة — اكشف الجاسوس!</span>
                `}
                <button type="button" class="btn btn-ghost btn-sm" data-action="spy-toggle-my-card">إخفاء البطاقة</button>
              ` : `
                <button type="button" class="btn btn-gold btn-sm" data-action="spy-toggle-my-card">
                  ${icon('eye', 15)}
                  <span>اضغط لرؤية بطاقتك السرية</span>
                </button>
              `}
            </div>
          ` : state.isSpectator ? `
            <div class="pill is-gold" style="justify-content:center;padding:10px 14px;border-radius:12px">
              <span>أنت في وضع الجمهور — تتابع النقاش بدون كشف الكلمة السرية 👁️</span>
            </div>
          ` : ''}

          <div class="wildcard-strip" style="text-align:center;flex-direction:column;gap:4px">
            <span style="font-size:0.74rem;opacity:0.85">سؤال مقترح لبداية النقاش:</span>
            <span>«${escapeHtml(spy.starterQuestion)}»</span>
          </div>

          <p class="hero-sub" style="text-align:center">كل لاعب يسأل غيره سؤالاً سريعاً — ولما تشكون بأحد ابدؤوا التصويت!</p>

          ${canControl ? `
            <button type="button" class="btn btn-primary" data-action="spy-start-vote">
              ${icon('target', 19)}
              <span>ابدأ التصويت لكشف الجاسوس</span>
            </button>
          ` : `
            <div class="pill is-gold" style="justify-content:center;padding:12px;border-radius:14px">
              <span>بانتظار قائد الغرفة يبدأ التصويت</span>${'<span class="bc-dots" aria-hidden="true"><i></i><i></i><i></i></span>'}
            </div>
          `}
        </div>
      </section>
    `;
  }

  // Phase 3: Voting for the Spy
  if (spy.phase === 'vote') {
    const myVote = spy.votes?.[state.myId];
    const votedCount = Object.keys(spy.votes || {}).length;
    const isLocal = state.playMode === 'local';

    return `
      <section class="screen mode-spy" aria-label="التصويت لكشف الجاسوس">
        <div class="panel bc-console-panel stack-md">
          <div class="row-between">
            <div style="display:flex;align-items:center;gap:7px">
              <button type="button" class="btn btn-ghost btn-sm" data-action="brand-home" title="خروج من اللعبة">
                ${icon('arrowLeft', 13)} <span>خروج</span>
              </button>
              <span class="pill is-crimson">${icon('target', 14)} <span>صوّت: مين الجاسوس؟</span></span>
            </div>
            ${!isLocal ? `<span class="pill tabular">${votedCount}/${state.players.length}</span>` : ''}
          </div>

          <p class="hero-sub" style="text-align:center">
            ${state.isSpectator ? 'أنت في وضع الجمهور — تتابع التصويت مباشرة 👁️' : isLocal ? 'اتفقوا بالشلة واضغطوا على الشخص اللي تتهمونه إنه الجاسوس:' : (myVote ? 'تم تثبيت صوتك — بانتظار البقية...' : 'اختر اللاعب اللي تشك إنه الجاسوس:')}
          </p>

          <div class="options-grid">
            ${state.players.map((p) => {
              const disabled = state.isSpectator || (!isLocal && (Boolean(myVote) || p.id === state.myId));
              const picked = myVote === p.id;
              return `
                <button
                  type="button"
                  class="option-btn ${picked ? 'is-picked' : ''}"
                  data-action="spy-cast-vote"
                  data-target="${escapeHtml(p.id)}"
                  ${disabled ? 'disabled' : ''}
                >
                  <span class="player-dot" style="width:24px;height:24px;font-size:0.75rem;background:${safeColor(p.color)}">?</span>
                  <span>${escapeHtml(p.name)}</span>
                  ${!isLocal && spy.votes?.[p.id] ? '<span class="pill is-live bc-voted">صوّت</span>' : ''}
                </button>
              `;
            }).join('')}
          </div>

          ${!isLocal && state.role === 'host' ? `
            <button type="button" class="btn btn-ghost btn-sm" style="align-self:center" data-action="spy-finish-vote">
              ${icon('eye', 15)}
              <span>إعلان نتيجة التصويت الآن</span>
            </button>
          ` : ''}
        </div>
      </section>
    `;
  }

  // Phase 4: Spy's Last Chance to Guess the Secret Word!
  if (spy.phase === 'spy_guess') {
    const spyNames = state.players.filter((p) => spy.spyIds.includes(p.id)).map((p) => p.name).join(' و ');
    const canGuess = state.playMode === 'local' || spy.myIsSpy;

    return `
      <section class="screen mode-spy" aria-label="فرصة الجاسوس الأخيرة">
        <div class="panel bc-console-panel stack-md">
          ${renderSpotlight(state.players, spy.spyIds)}
          <span class="pill is-gold rm-after-spot" style="margin:0 auto;--n:${state.players.length}">
            ${icon('crown', 15)}
            <span>تم كشف الجاسوس: ${escapeHtml(spyNames)}!</span>
          </span>
          <h2 class="hero-title" style="font-size:1.45rem;text-align:center">الفرصة الأخيرة للجاسوس!</h2>
          <p class="hero-sub" style="text-align:center">
            ${canGuess ? 'إذا خمّنت الكلمة السرية صح من الخيارات تحت، تخطف الفوز من الشلة!' : `بانتظار ${escapeHtml(spyNames)} يخمن الكلمة السرية`}
            ${canGuess ? '' : '<span class="bc-dots" aria-hidden="true"><i></i><i></i><i></i></span>'}
          </p>
          <div class="options-grid">
            ${(spy.guessOptions || []).map((w) => `
              <button
                type="button"
                class="option-btn"
                data-action="spy-guess-word"
                data-word="${escapeHtml(w)}"
                ${!canGuess ? 'disabled' : ''}
              >
                <span>${escapeHtml(w)}</span>
              </button>
            `).join('')}
          </div>
          ${!canGuess && state.role === 'host' ? `
            <button type="button" class="btn btn-ghost btn-sm" style="align-self:center" data-action="spy-skip-guess">تخطّي التخمين (الجاسوس غير متصل)</button>
          ` : ''}
        </div>
      </section>
    `;
  }

  // Phase 5: Spy Round Result!
  const spyNames = state.players.filter((p) => spy.spyIds.includes(p.id)).map((p) => p.name).join(' و ');
  const crewWon = spy.winner === 'crew';

  return `
    <section class="screen mode-spy" aria-label="نتيجة لعبة الجاسوس">
      <div class="panel bc-console-panel stack-md" style="text-align:center">
        <span class="bc-tech-label" style="margin:0 auto">SCOREBOARD // SPY RESULT</span>
        <span class="pill ${crewWon ? 'is-live' : 'is-crimson'}" style="margin:0 auto">
          ${icon(crewWon ? 'trophy' : 'skull', 16)}
          <span>${crewWon ? 'فازت الشلة!' : 'انتصر الجاسوس!'}</span>
        </span>
        ${crewWon ? '' : renderSpotlight(state.players, spy.spyIds)}
        <h2 class="hero-title" style="font-size:1.55rem">${escapeHtml(spy.resultHeadline || '')}</h2>
        <div class="bc-ticket-card stack-xs" style="align-items:center">
          <span class="bc-tech-label">SECRET // REVEAL</span>
          <span class="field-label">الكلمة السرية كانت</span>
          <strong style="font-size:1.7rem;color:#6ee7b7">${escapeHtml(spy.secretWord)}</strong>
          <span style="font-size:0.86rem;color:var(--accent-gold-bright)">الجاسوس: ${escapeHtml(spyNames)}</span>
        </div>

        ${renderStickyFooter({
          ctaHtml: canControl
            ? `<button type="button" class="btn btn-primary bc-sticky-cta" data-action="spy-rematch">${icon('replay', 18)} <span>جولة جديدة ←</span></button>
               ${state.playMode === 'online' ? '<button type="button" class="btn btn-ghost btn-sm" data-action="back-lobby"><span>الردهة</span></button>' : ''}
               <button type="button" class="btn btn-ghost btn-sm" data-action="leave-room"><span>الرئيسية</span></button>`
            : `<button type="button" class="btn btn-ghost bc-sticky-cta" data-action="leave-room"><span>العودة للرئيسية</span></button>`,
          helperText: !canControl ? 'بانتظار قائد الغرفة يبدأ جولة جديدة...' : '',
        })}
      </div>
    </section>
  `;
}
