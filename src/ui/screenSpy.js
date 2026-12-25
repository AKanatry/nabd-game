import { SPY_CATEGORIES } from '../data/qSpy.js';
import { icon } from './icons.js';
import { escapeHtml, safeColor } from './effects.js';

export function renderSpyGateModal(state) {
  const isLocal = state.spyGateMode !== 'online';
  const count = Math.min(8, Math.max(3, state.spyPlayerCount || 4));
  return `
    <div class="modal-backdrop" data-action="close-spy-gate-bg">
      <div class="modal-card" style="border-color:rgba(244, 63, 94, 0.5)" role="dialog" aria-modal="true" aria-labelledby="spy-gate-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="spy-badge-box" style="width:40px;height:40px;border-radius:12px">${icon('eye', 20, 2.2)}</span>
            <div>
              <h3 id="spy-gate-title" style="margin:0;font-family:var(--font-display);font-size:1.14rem;color:#fda4af">
                لعبة الجاسوس — الدخيل بالشلة
              </h3>
              <span style="font-size:0.76rem;color:var(--text-muted)">الكل يعرف الكلمة السرية إلا الجاسوس — اكشفوه قبل ما يكشفها!</span>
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
          <div class="grid-2">
            ${SPY_CATEGORIES.map((c) => {
              const active = state.spyCat === c.id;
              return `
                <button
                  type="button"
                  class="cat-chip ${active ? 'is-selected' : ''}"
                  data-action="select-spy-cat"
                  data-cat="${c.id}"
                >
                  <span style="color:${active ? '#fda4af' : 'var(--text-muted)'}">${icon(c.icon, 16)}</span>
                  <span class="cat-title">${c.title}</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>

        <div class="row-between">
          <span class="field-label">مدة النقاش والأسئلة</span>
          <div class="count-pills">
            ${[120, 180, 300].map((sec) => `
              <button
                type="button"
                class="btn btn-sm ${state.spyDurationSec === sec ? 'btn-primary' : 'btn-ghost'} tabular"
                data-action="select-spy-duration"
                data-seconds="${sec}"
              >${sec / 60} د</button>
            `).join('')}
          </div>
        </div>

        ${isLocal ? `
          <div class="row-between">
            <span class="field-label">عدد اللاعبين (3 إلى 8)</span>
            <div class="count-pills">
              ${[3, 4, 5, 6, 8].map((n) => `
                <button
                  type="button"
                  class="btn btn-sm ${count === n ? 'btn-primary' : 'btn-ghost'} tabular"
                  data-action="select-spy-count"
                  data-count="${n}"
                >${n}</button>
              `).join('')}
            </div>
          </div>

          <div class="grid-2">
            ${Array.from({ length: count }, (_, idx) => `
              <div class="field">
                <label class="field-label" for="spy-p-${idx}">لاعب ${idx + 1}</label>
                <input
                  id="spy-p-${idx}"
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

          <button type="button" class="btn btn-primary" data-action="start-spy-local">
            ${icon('eye', 19)}
            <span>وزّع البطاقات السرية الآن (${count} لاعبين)</span>
          </button>
        ` : `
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
          <button type="button" class="btn btn-primary" data-action="create-spy-room" ${state.connecting ? 'disabled' : ''}>
            ${icon('wifi', 18)}
            <span>${state.connecting ? 'جاري فتح غرفة الجاسوس...' : 'افتح غرفة الجاسوس أونلاين'}</span>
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
    <section class="screen" aria-label="غرفة لعبة الجاسوس">
      <div class="panel stack-md" style="border-color:var(--accent-crimson-border)">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:7px">
            <span class="pill is-crimson">
              ${icon('eye', 14)}
              <span>لعبة الجاسوس</span>
            </span>
            <span class="pill is-live tabular">
              <span class="live-dot"></span>
              <span>${count} / ${state.maxPlayers}</span>
            </span>
          </div>
          <button type="button" class="btn btn-ghost btn-sm" data-action="leave-room">
            ${icon('arrowLeft', 15)}
            <span>خروج</span>
          </button>
        </div>

        <div class="room-code-box">
          <span class="field-label">كود غرفة الجاسوس — يلزم 3 لاعبين على الأقل</span>
          <div class="room-code-digits tabular">${escapeHtml(state.roomCode)}</div>
          <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px;width:100%">
            <button type="button" class="btn btn-secondary btn-sm" data-action="copy-link">
              ${icon('copy', 15)}
              <span>نسخ الرابط</span>
            </button>
            <button type="button" class="btn btn-ghost btn-sm" data-action="copy-code">
              ${icon('check', 15)}
              <span>نسخ الكود</span>
            </button>
            <button type="button" class="btn btn-gold btn-sm" data-action="share-whatsapp">
              ${icon('share', 15)}
              <span>إرسال واتساب</span>
            </button>
          </div>
        </div>

        <div class="field">
          <span class="field-label">المتواجدون الآن (${count})</span>
          <div class="roster-grid">
            ${state.players.map((p, idx) => `
              <div class="roster-card ${p.isHost ? 'is-host' : ''}">
                <span class="player-dot" style="background:${safeColor(p.color)}">${idx + 1}</span>
                <div style="min-width:0;flex:1">
                  <div style="font-weight:700;font-size:0.9rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${escapeHtml(p.name)}</div>
                  <div style="font-size:0.72rem;color:${p.isHost ? 'var(--accent-gold-bright)' : 'var(--status-success)'}">${p.isHost ? 'قائد الغرفة' : 'متصل'}</div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="field">
          <span class="field-label">مجال الكلمة السرية ${!isHost ? '— يتحكم به القائد' : ''}</span>
          <div class="grid-2">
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
                  <span style="color:${active ? '#fda4af' : 'var(--text-muted)'}">${icon(c.icon, 16)}</span>
                  <span class="cat-title">${c.title}</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>

        ${isHost ? `
          <button type="button" class="btn btn-primary" data-action="start-spy-online" ${count < 3 ? 'disabled' : ''}>
            ${icon('eye', 19)}
            <span>${count >= 3 ? `توزيع البطاقات السرية (${count} لاعبين)` : `بانتظار ${3 - count} لاعبين إضافيين (الحد الأدنى 3)`}</span>
          </button>
        ` : `
          <div class="pill is-gold" style="justify-content:center;padding:13px;border-radius:14px">
            ${icon('eye', 16)}
            <span>بانتظار قائد الغرفة يوزّع البطاقات السرية...</span>
          </div>
        `}
      </div>
    </section>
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
            <button type="button" class="btn btn-ghost btn-sm" style="min-height:30px;padding:3px 9px;font-size:0.74rem" data-action="brand-home" title="خروج من اللعبة">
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
            <button type="button" class="btn btn-gold" data-action="spy-show-card">
              ${icon('eye', 19)}
              <span>اكشف بطاقتي سراً</span>
            </button>
          </div>
        </section>
      `;
    }

    return `
      <section class="screen" aria-label="بطاقتك السرية">
        <div class="panel stack-md" style="text-align:center;border-color:${isSpy ? 'var(--accent-crimson-border)' : 'var(--status-success-border)'}">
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
      <section class="screen" aria-label="مرحلة النقاش">
        <div class="panel stack-md">
          <div class="row-between">
            <div style="display:flex;align-items:center;gap:7px">
              <button type="button" class="btn btn-ghost btn-sm" style="min-height:30px;padding:3px 9px;font-size:0.74rem" data-action="brand-home" title="خروج من اللعبة">
                ${icon('arrowLeft', 13)} <span>خروج</span>
              </button>
              <span class="pill is-crimson">${icon('eye', 14)} <span>التصنيف: ${escapeHtml(spy.categoryLabel)}</span></span>
            </div>
            <span id="spy-timer-pill" class="pill timer-pill tabular ${spy.timeLeft <= 20 ? 'is-urgent' : ''}">
              ${icon('clock', 14)}
              <span id="spy-timer-val">${mins}:${secs}</span>
            </span>
          </div>

          ${state.playMode === 'online' ? `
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
              <span>بانتظار قائد الغرفة يبدأ التصويت...</span>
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
      <section class="screen" aria-label="التصويت لكشف الجاسوس">
        <div class="panel stack-md">
          <div class="row-between">
            <div style="display:flex;align-items:center;gap:7px">
              <button type="button" class="btn btn-ghost btn-sm" style="min-height:30px;padding:3px 9px;font-size:0.74rem" data-action="brand-home" title="خروج من اللعبة">
                ${icon('arrowLeft', 13)} <span>خروج</span>
              </button>
              <span class="pill is-crimson">${icon('target', 14)} <span>صوّت: مين الجاسوس؟</span></span>
            </div>
            ${!isLocal ? `<span class="pill tabular">${votedCount}/${state.players.length}</span>` : ''}
          </div>

          <p class="hero-sub" style="text-align:center">
            ${isLocal ? 'اتفقوا بالشلة واضغطوا على الشخص اللي تتهمونه إنه الجاسوس:' : (myVote ? 'تم تثبيت صوتك — بانتظار البقية...' : 'اختر اللاعب اللي تشك إنه الجاسوس:')}
          </p>

          <div class="options-grid">
            ${state.players.map((p) => {
              const disabled = !isLocal && (Boolean(myVote) || p.id === state.myId);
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
      <section class="screen" aria-label="فرصة الجاسوس الأخيرة">
        <div class="panel stack-md" style="border-color:var(--accent-gold-border)">
          <span class="pill is-gold" style="margin:0 auto">
            ${icon('crown', 15)}
            <span>تم كشف الجاسوس: ${escapeHtml(spyNames)}!</span>
          </span>
          <h2 class="hero-title" style="font-size:1.45rem;text-align:center">الفرصة الأخيرة للجاسوس!</h2>
          <p class="hero-sub" style="text-align:center">
            ${canGuess ? 'إذا خمّنت الكلمة السرية صح من الخيارات تحت، تخطف الفوز من الشلة!' : `بانتظار ${escapeHtml(spyNames)} يخمن الكلمة السرية...`}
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
        </div>
      </section>
    `;
  }

  // Phase 5: Spy Round Result!
  const spyNames = state.players.filter((p) => spy.spyIds.includes(p.id)).map((p) => p.name).join(' و ');
  const crewWon = spy.winner === 'crew';

  return `
    <section class="screen" aria-label="نتيجة لعبة الجاسوس">
      <div class="panel stack-md" style="text-align:center;border-color:${crewWon ? 'var(--status-success-border)' : 'var(--accent-crimson-border)'}">
        <span class="pill ${crewWon ? 'is-live' : 'is-crimson'}" style="margin:0 auto">
          ${icon(crewWon ? 'trophy' : 'skull', 16)}
          <span>${crewWon ? 'فازت الشلة!' : 'انتصر الجاسوس!'}</span>
        </span>
        <h2 class="hero-title" style="font-size:1.6rem">${escapeHtml(spy.resultHeadline || '')}</h2>
        <div class="room-code-box">
          <span class="field-label">الكلمة السرية كانت</span>
          <strong style="font-size:1.65rem;color:#6ee7b7">${escapeHtml(spy.secretWord)}</strong>
          <span style="font-size:0.86rem;color:var(--accent-gold-bright)">الجاسوس: ${escapeHtml(spyNames)}</span>
        </div>

        <div class="stack-sm">
          ${canControl ? `
            <button type="button" class="btn btn-primary" data-action="spy-rematch">
              ${icon('replay', 18)}
              <span>جولة جاسوس جديدة بكلمة جديدة</span>
            </button>
          ` : `
            <div class="pill is-gold" style="justify-content:center;padding:12px;border-radius:14px">
              <span>بانتظار قائد الغرفة يبدأ جولة جديدة...</span>
            </div>
          `}
          <button type="button" class="btn btn-ghost" data-action="leave-room">
            <span>العودة للرئيسية</span>
          </button>
        </div>
      </div>
    </section>
  `;
}
