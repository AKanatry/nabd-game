import { distanceFrom } from '../shared/scoring.js';
import { CAT_MAP, DIFF_LABELS, MODE_BADGES, WILDCARDS } from '../data/categories.js';
import { VIP_ART_MAP } from '../data/qVip.js';
import { KIDS_CAT_MAP } from '../data/qKids.js';
import { ENG_CAT_MAP } from '../data/qEnglish.js';
import { renderSpyPlay } from './screenSpy.js';
import { renderTabooPlay } from './screenTaboo.js';
import { renderStickyFooter } from './consoleUi.js';
import { REACTIONS, icon } from './icons.js';
import { escapeHtml, safeColor } from './effects.js';

function renderLiveReactionDock() {
  return `
    <div class="reaction-bar is-compact" aria-label="تفاعلات مباشرة">
      ${REACTIONS.map((r) => `
        <button
          type="button"
          class="reaction-btn"
          data-action="send-reaction"
          data-reaction="${r.id}"
          aria-label="${r.label}"
          title="${r.label}"
          style="color:${r.color}"
        >${icon(r.icon, 17, 2.2)}</button>
      `).join('')}
    </div>
  `;
}

function renderHearts(hearts = 3) {
  const n = Math.max(0, Math.min(3, hearts));
  return `<span class="hearts-strip" aria-label="${n} قلوب">${Array.from({ length: 3 }, (_, i) =>
    `<span class="heart-pip ${i < n ? 'is-full' : 'is-empty'}">${icon('heart', 12, 2.4)}</span>`
  ).join('')}</span>`;
}

export function timeShare(state) {
  const full = state.roundDurationSec || 15;
  return Math.max(0, Math.min(100, Math.round((state.timeLeft / full) * 100)));
}

export function timerTone(timeLeft) {
  return timeLeft <= 4 ? 'is-low' : (timeLeft <= 7 ? 'is-mid' : '');
}

// Trivia reveal: the options again, with who picked what
function renderRevealOptions(state, store, q, res) {
  if (q.type !== 'trivia') return '';
  const options = store.getOptionsForQuestion(q);
  if (!options.length) return '';
  const isEng = q.cat === 'english' || state.isEnglish;
  const singleCol = options.length > 4 || options.some((o) => String(o.label || '').length > 36);
  return `
    <div class="rm-options ${singleCol ? 'is-single-col' : ''}" ${isEng ? 'dir="ltr"' : ''}>
      ${options.map((opt) => {
        const pickers = state.players.filter((p) => res.perPlayer?.[p.id]?.value === opt.id);
        const kind = opt.id === res.winningKey ? 'is-right' : (pickers.length ? 'is-wrong' : 'is-idle');
        return `
          <div class="rm-option ${kind}">
            <span>${escapeHtml(opt.label)}</span>
            <span class="rm-pickers">
              ${pickers.map((p, i) => `<span class="rm-picker" style="--i:${i};background:${safeColor(p.color)}" title="${escapeHtml(p.name)}">${escapeHtml(Array.from(p.name || '?')[0])}</span>`).join('')}
            </span>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

export function renderPlay(state, store) {
  if (state.isSpy) return renderSpyPlay(state);
  if (state.isTaboo) return renderTabooPlay(state);
  const q = store.currentQuestion;
  if (!q) return '';

  const total = state.deck.length;
  const num = state.currentIndex + 1;
  const pct = Math.round((num / Math.max(1, total)) * 100);
  const activePlayers = state.players.filter((p) => !p.eliminated);
  const answeredCount = Object.keys(state.answers).length;
  const totalPlayers = activePlayers.length || state.players.length;
  const myPlayer = state.playMode === 'local' && state.phase === 'reveal'
    ? store.getRankedPlayers()[0]
    : state.players.find((p) => p.id === store.activePlayerId);
  const wc = q.wildcard ? WILDCARDS[q.wildcard] : null;
  const isTeams = state.gameMode === 'teams' && !state.isVip;
  const isSurvival = state.gameMode === 'survival' && !state.isVip;
  const teamScores = isTeams ? store.getTeamScores() : null;
  const playModeClass = state.isVip
    ? 'mode-vip'
    : state.isDaily
      ? 'mode-daily'
      : state.isMostLikely
        ? 'mode-ml'
        : state.isKids
          ? 'mode-kids'
          : state.isEnglish
            ? 'mode-eng'
            : 'mode-main';

  return `
    <section class="screen ${playModeClass}" aria-label="ساحة التحدي">
      <div class="hud-bar">
        <div style="display:flex;align-items:center;gap:7px">
          <button type="button" class="btn btn-ghost btn-sm" data-action="brand-home" title="خروج من الجولة">
            ${icon('arrowLeft', 13)}
            <span>خروج</span>
          </button>
          <span class="pill is-crimson tabular">${num} / ${total}</span>
          <span class="pill tabular">
            ${icon('users', 13)}
            <span id="hud-answered-count">${answeredCount}/${totalPlayers}</span>
          </span>
        </div>

        <div style="display:flex;align-items:center;gap:6px">
          ${isSurvival && myPlayer ? renderHearts(myPlayer.hearts) : ''}
          ${myPlayer && myPlayer.streak >= 2 ? `
            <span class="pill is-gold tabular">${icon('flame', 13)} ${myPlayer.streak}×</span>
          ` : ''}
          ${myPlayer ? `
            <span class="pill tabular">${icon('trophy', 13)} ${myPlayer.score}</span>
          ` : ''}
        </div>

        <div
          id="hud-timer"
          class="pill timer-pill tabular ${state.phase === 'question' && state.timeLeft <= 4 ? 'is-urgent' : ''}"
        >
          <svg class="rm-ring ${timerTone(state.timeLeft)}" id="hud-ring" viewBox="0 0 24 24" aria-hidden="true">
            <circle class="rm-ring-track" cx="12" cy="12" r="9" />
            <circle class="rm-ring-arc" cx="12" cy="12" r="9" pathLength="100" style="stroke-dashoffset:${state.phase === 'reveal' ? 0 : 100 - timeShare(state)}" />
          </svg>
          <span id="hud-timer-value">${state.phase === 'reveal' ? 'كشف' : `${state.timeLeft}ث`}</span>
        </div>
      </div>

      <div class="progress-track" aria-hidden="true">
        <div class="progress-fill" style="width:${pct}%"></div>
      </div>

      ${state.phase === 'question' ? `
        <div class="bc-timebar ${state.timeLeft <= 4 ? 'is-urgent' : ''}" id="hud-timebar" aria-hidden="true">
          <span style="width:${timeShare(state)}%"></span>
        </div>
      ` : ''}

      ${isTeams && teamScores ? `
        <div class="team-scoreboard">
          <div class="team-score-pill is-red-team">
            <span>الفريق القرمزي</span>
            <strong class="tabular">${teamScores.red}</strong>
          </div>
          <span style="font-size:0.74rem;color:var(--text-muted);font-weight:800">ضد</span>
          <div class="team-score-pill is-gold-team">
            <span>الفريق الذهبي</span>
            <strong class="tabular">${teamScores.gold}</strong>
          </div>
        </div>
      ` : ''}

      ${q.isTieBreaker ? `
        <div class="wildcard-strip" style="background:linear-gradient(90deg,rgba(225,29,72,0.28),rgba(245,158,11,0.28));border-color:var(--accent-gold-bright)">
          ${icon('crown', 17)}
          <span>جولة فاصلة لحسم الصدارة — أسرع إجابة صحيحة تحسم اللقب!</span>
        </div>
      ` : (wc ? `
        <div class="wildcard-strip">
          ${icon(wc.id === 'double' ? 'crown' : 'zap', 17)}
          <span>${wc.label}</span>
        </div>
      ` : '')}

      ${state.phase === 'pass'
        ? renderPassShield(state)
        : renderQuestionSection(state, store, q)}

      ${state.showCustomModal ? renderCustomModal() : ''}
    </section>
  `;
}

function renderPassShield(state) {
  const nextPlayer = state.players[state.localTurnIndex];
  return `
    <div class="privacy-shield">
      <span class="player-dot" style="width:52px;height:52px;border-radius:16px;font-size:1.3rem;background:${safeColor(nextPlayer?.color)}">
        ${state.localTurnIndex + 1}
      </span>
      <h2 class="hero-title" style="font-size:1.5rem">دور <span>${escapeHtml(nextPlayer?.name || '')}</span></h2>
      <p class="hero-sub">إجابات الباقين مخفية بأمان (${state.localTurnIndex + 1} من ${state.players.length}). سلم الجهاز واضغط لتكمل.</p>
      <button type="button" class="btn btn-gold" data-action="unlock-pass">
        ${icon('eye', 19)}
        <span>جاهز — أظهر السؤال</span>
      </button>
    </div>
  `;
}

function renderQuestionSection(state, store, q) {
  const isReveal = state.phase === 'reveal';
  const isEng = q.cat === 'english' || state.isEnglish;
  const catInfo = q.cat === 'vip'
    ? { title: 'كبار الشخصيات', icon: 'crown' }
    : q.cat === 'kids'
      ? (KIDS_CAT_MAP[q.kidsCat] || { title: 'قسم الأطفال', icon: 'smile' })
      : isEng
        ? (ENG_CAT_MAP[q.engCat] || { title: 'English Trivia', icon: 'globe' })
        : (CAT_MAP[q.cat] || { title: 'عام', icon: 'sparkles' });
  const modeLabel = q.author
    ? `سؤال من ${q.author}`
    : (q.cat === 'kids' ? 'قسم الأطفال' : (isEng ? 'English Trivia' : (MODE_BADGES[q.type] || 'تحدي سريع')));
  const activePlayer = state.players.find((p) => p.id === store.activePlayerId);
  const artInfo = q.art ? VIP_ART_MAP[q.art] : null;
  const artCaption = q.artDesc || artInfo?.mood || '';

  return `
    <article class="question-card ${isReveal ? '' : 'rm-enter'} ${artInfo ? 'has-art' : ''} ${state.isVip ? 'is-vip' : (state.isKids || q.cat === 'kids' ? 'is-kids' : (isEng ? 'is-eng' : ''))}">
      ${artInfo ? `
        <div class="vip-art-wrap">
          <img class="vip-art-img" src="${artInfo.src}" alt="${escapeHtml(artCaption)}" loading="eager" />
          <div class="vip-art-scrim"></div>
          <div class="vip-art-overlay-top">
            <span class="pill is-gold" style="background:rgba(12,10,14,0.82)">
              ${icon('crown', 13)}
              <span>كبار الشخصيات • ${escapeHtml(artInfo.mood)}</span>
            </span>
            <span class="pill is-crimson" style="background:rgba(12,10,14,0.82)">${escapeHtml(modeLabel)}</span>
          </div>
          ${q.artDesc ? `<div class="vip-art-caption">${escapeHtml(q.artDesc)}</div>` : ''}
        </div>
        <div class="vip-question-body">
          ${state.playMode === 'local' && !isReveal && activePlayer ? `
            <div style="display:flex"><span class="pill is-gold">دور: ${escapeHtml(activePlayer.name)}</span></div>
          ` : ''}
          <h2 class="question-text">${escapeHtml(q.text)}</h2>
        </div>
      ` : `
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
            <span class="pill ${q.cat === 'kids' ? 'is-kids' : (isEng ? 'is-eng' : 'is-crimson')}">
              ${icon(catInfo.icon, 13)}
              <span>${catInfo.title}</span>
            </span>
            <span class="pill is-violet">${escapeHtml(modeLabel)}</span>
            ${q.diff && DIFF_LABELS[q.diff] ? `
              <span class="pill is-diff-${q.diff}">${DIFF_LABELS[q.diff]}</span>
            ` : ''}
          </div>
          ${state.playMode === 'local' && !isReveal && state.gameMode !== 'buzzer' && activePlayer ? `
            <span class="pill is-gold">دور: ${escapeHtml(activePlayer.name)}</span>
          ` : ''}
        </div>
        <h2 class="question-text ${isEng ? 'is-ltr' : ''}" ${isEng ? 'dir="ltr"' : ''}>${escapeHtml(q.text)}</h2>
      `}
    </article>

    ${isReveal
      ? renderRevealArea(state, store, q)
      : renderAnswerArea(state, store, q)}
  `;
}

function renderAnswerArea(state, store, q) {
  const myId = store.activePlayerId;
  const myPlayer = state.players.find((p) => p.id === myId);
  const alreadyLocked = state.playMode === 'online' && state.answers[myId] !== undefined;

  if (state.isSpectator) {
    return `
      <div class="panel stack-sm" style="text-align:center;border-color:rgba(168,85,247,0.4)">
        <span class="pill is-violet" style="margin:0 auto">${icon('eye', 15)} <span>وضع الجمهور — مشاهدة حية</span></span>
        <p class="hero-sub" style="margin:0">أرسل تفاعلاتك الحية لتشجيع الشلة، وستدخل كلاعب تلقائياً في الجولة القادمة!</p>
      </div>
      ${renderLiveReactionDock()}
    `;
  }

  if (myPlayer?.eliminated) {
    return `
      <div class="panel stack-sm" style="text-align:center;border-color:rgba(239,68,68,0.4)">
        <span class="pill is-crimson" style="margin:0 auto">${icon('skull', 15)} <span>نفدت قلوبك — وضع المشاهدة</span></span>
        <p class="hero-sub">شاهد بقية الشلة وهم يتنافسون على البقاء حتى إعلان البطل!</p>
      </div>
      ${renderLiveReactionDock()}
    `;
  }

  // --- BUZZER MODE (أسرع إجابة / الجرس السريع) ---
  if (state.gameMode === 'buzzer' && q.type === 'trivia') {
    const holderId = state.buzzerHolder;
    const lockedOut = state.buzzerLockedOut || [];
    const options = store.getOptionsForQuestion(q);
    const isEng = q.cat === 'english' || state.isEnglish;
    const singleCol = options.length > 4 || options.some((o) => String(o.label || '').length > 36);

    if (!holderId) {
      if (state.playMode === 'local') {
        return `
          <div class="panel stack-sm" style="text-align:center">
            <span class="pill is-gold" style="margin:0 auto">${icon('bell', 15)} <span>اضغط اسمك أولاً لخطف الجرس (نقاط مضاعفة!)</span></span>
            <div class="grid-2">
              ${state.players.map((p) => {
                const blocked = lockedOut.includes(p.id);
                return `
                  <button
                    type="button"
                    class="buzzer-player-btn ${blocked ? 'is-locked' : ''}"
                    style="--buzz-color:${safeColor(p.color)}"
                    data-action="buzz-claim"
                    data-player="${escapeHtml(p.id)}"
                    ${blocked ? 'disabled' : ''}
                  >
                    ${icon('bell', 18)}
                    <span>${escapeHtml(p.name)}${blocked ? ' (مُقفل)' : ''}</span>
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        `;
      }

      const iAmLocked = lockedOut.includes(state.myId);
      return `
        <div class="panel stack-sm" style="text-align:center">
          <button
            type="button"
            class="buzzer-slam-btn ${iAmLocked ? 'is-locked' : ''}"
            data-action="buzz-claim"
            data-player="${escapeHtml(state.myId)}"
            ${iAmLocked ? 'disabled' : ''}
          >
            ${icon('bell', 30, 2.4)}
            <span>${iAmLocked ? 'أخطأت (-50) — بانتظار البقية' : 'اضغط الجرس الآن!'}</span>
            <small>${iAmLocked ? 'لا يمكنك الضغط مجدداً هذه الجولة' : 'أسرع ضغطة تخطف نقاط ×2 — الخطأ بخصم -50'}</small>
          </button>
        </div>
        ${renderLiveReactionDock()}
      `;
    }

    const holder = state.players.find((p) => p.id === holderId);
    const canAnswer = state.playMode === 'local' || holderId === state.myId;
    if (!canAnswer) {
      return `
        <div class="panel stack-sm rm-buzz" style="text-align:center;border-color:var(--accent-gold-border)">
          <span class="pill is-gold" style="margin:0 auto">${icon('bell', 15)} <span>${escapeHtml(holder?.name || 'لاعب')} خطف الجرس!</span></span>
          <p class="hero-sub" style="margin:0">بانتظار إجابته خلال ثوانٍ — لو أخطأ سيُفتح الجرس لك فوراً!</p>
        </div>
        ${renderLiveReactionDock()}
      `;
    }

    return `
      <div class="wildcard-strip rm-buzz" style="background:var(--accent-gold-soft);border-color:var(--accent-gold-border);color:var(--accent-gold-bright)">
        ${icon('bell', 17)}
        <span>الجرس لك يا ${escapeHtml(holder?.name || '')}! اختر الإجابة الصحيحة الآن (×2 نقاط)</span>
      </div>
      <div class="options-grid ${singleCol ? 'is-single-col' : ''}" ${isEng ? 'dir="ltr"' : ''}>
        ${options.map((opt) => `
          <button type="button" class="option-btn" data-action="buzz-answer" data-value="${escapeHtml(opt.id)}">
            <span>${escapeHtml(opt.label)}</span>
          </button>
        `).join('')}
      </div>
    `;
  }

  if (alreadyLocked) {
    return `
      <div class="panel stack-md">
        <div class="row-between">
          <span class="pill is-live">${icon('check', 14)} تم تثبيت إجابتك</span>
          <span class="field-label">بانتظار باقي الشلة...</span>
        </div>
        <div id="waiting-roster" class="roster-grid">
          ${state.players.map((p, idx) => {
            const done = state.answers[p.id] !== undefined;
            return `
              <div class="roster-card ${done ? 'is-answered' : ''}" data-wait-id="${escapeHtml(p.id)}">
                <span class="player-dot" style="background:${safeColor(p.color)}">${idx + 1}</span>
                <div style="min-width:0;flex:1">
                  <div style="font-weight:700;font-size:0.86rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escapeHtml(p.name)}</div>
                  <div class="wait-status" style="font-size:0.72rem;color:${done ? 'var(--tint-green)' : 'var(--text-muted)'}">${done ? 'جاوب!' : 'يفكر...'}</div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
        ${state.role === 'host' && state.players.length > 1 ? `
          <button type="button" class="btn btn-ghost btn-sm" style="align-self:center" data-action="force-reveal">
            ${icon('eye', 15)}
            <span>كشف الإجابات الآن</span>
          </button>
        ` : ''}
      </div>
    `;
  }

  const lifelines = myPlayer?.lifelines || { fifty: false, time: false, double: false };
  const canFifty = lifelines.fifty && q.type === 'trivia' && Array.isArray(q.options) && q.options.length >= 4 && state.fiftyEliminated.length === 0;
  const canTime = lifelines.time;
  const isDoubled = Boolean(state.personalDoubles?.[myId]);
  const canDouble = lifelines.double && !isDoubled;

  const lifelinesHtml = !state.isVip ? `
    <div class="lifeline-bar" aria-label="بطاقات المساعدة">
      <button type="button" class="lifeline-btn" data-action="use-lifeline" data-kind="fifty" ${!canFifty ? 'disabled' : ''}>
        ${icon('scissors', 14)}
        <span>50:50</span>
      </button>
      <button type="button" class="lifeline-btn" data-action="use-lifeline" data-kind="time" ${!canTime ? 'disabled' : ''}>
        ${icon('clock', 14)}
        <span>+10ث</span>
      </button>
      <button type="button" class="lifeline-btn ${isDoubled ? 'is-armed' : ''}" data-action="use-lifeline" data-kind="double" ${!canDouble ? 'disabled' : ''}>
        ${icon('zap', 14)}
        <span>${isDoubled ? '×2 مُفعّل' : '×2 نقاط'}</span>
      </button>
    </div>
  ` : '';

  if (q.type === 'number') {
    return `
      ${lifelinesHtml}
      <form class="panel stack-sm" data-form="open-answer" novalidate>
        <label class="field-label" for="open-answer-input">خمّن الرقم${q.unit ? ` (${escapeHtml(q.unit)})` : ''} — الأقرب يفوز</label>
        <input id="open-answer-input" class="input tabular" type="text" inputmode="decimal" maxlength="12" autocomplete="off" enterkeyhint="send" dir="ltr" style="text-align:center;font-size:1.6rem" placeholder="0" />
        <button type="submit" class="btn btn-primary">
          ${icon('send', 18)}
          <span>تثبيت الرقم</span>
        </button>
      </form>
    `;
  }

  if (q.type === 'open') {
    return `
      ${lifelinesHtml}
      <form class="panel stack-sm" data-form="open-answer" novalidate>
        <label class="field-label" for="open-answer-input">اكتب ردك السريع (حتى 90 حرف)</label>
        <input
          id="open-answer-input"
          class="input"
          type="text"
          maxlength="90"
          autocomplete="off"
          enterkeyhint="send"
          placeholder="${escapeHtml(q.placeholder || 'اكتب إجابتك هنا...')}"
        />
        <button type="submit" class="btn btn-primary">
          ${icon('send', 18)}
          <span>تثبيت الإجابة</span>
        </button>
      </form>
    `;
  }

  const options = store.getOptionsForQuestion(q);
  const singleCol = options.length > 4 || options.some((o) => String(o.label || '').length > 36);
  const isEng = q.cat === 'english' || state.isEnglish;

  return `
    ${lifelinesHtml}
    <div class="options-grid ${singleCol ? 'is-single-col' : ''}" ${isEng ? 'dir="ltr"' : ''}>
      ${options.map((opt) => {
        const eliminated = state.fiftyEliminated.includes(opt.id);
        return `
          <button
            type="button"
            class="option-btn ${eliminated ? 'is-eliminated' : ''}"
            data-action="pick-answer"
            data-value="${escapeHtml(opt.id)}"
            ${eliminated ? 'disabled' : ''}
          >
            <span>${escapeHtml(opt.label)}</span>
          </button>
        `;
      }).join('')}
    </div>
    ${state.playMode === 'online' ? renderLiveReactionDock() : ''}
  `;
}

function renderVoteBars(q, res, store) {
  if ((q.type !== 'who' && q.type !== 'poll') || !res?.tally) return '';
  const entries = Object.entries(res.tally).sort((a, b) => b[1] - a[1]);
  const totalVotes = entries.reduce((sum, [, c]) => sum + c, 0);
  if (totalVotes === 0) return '';
  return `
    <div class="panel stack-xs" style="padding:14px">
      <span class="field-label">توزيع أصوات الشلة (${totalVotes})</span>
      ${entries.map(([key, count], idx) => {
        const pct = Math.round((count / totalVotes) * 100);
        const label = store.resolveLabel(q, key);
        return `
          <div class="vote-bar-row">
            <div class="row-between" style="font-size:0.84rem">
              <strong>${escapeHtml(label)}</strong>
              <span class="tabular" style="color:${idx === 0 ? 'var(--accent-gold-bright)' : 'var(--text-secondary)'}">${pct}% (${count})</span>
            </div>
            <div class="vote-bar-track">
              <div class="vote-bar-fill ${idx === 0 ? 'is-top' : ''}" style="width:${pct}%"></div>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

// Places gained or lost this round, worked out from what each player just earned
function rankMoves(ranked, res) {
  const before = ranked
    .map((p, i) => ({ id: p.id, i, score: p.score - (res.perPlayer?.[p.id]?.earned || 0) + (res.perPlayer?.[p.id]?.penalty || 0) }))
    .sort((a, b) => b.score - a.score || a.i - b.i);
  const moves = {};
  ranked.forEach((p, i) => {
    const was = before.findIndex((row) => row.id === p.id);
    if (before.some((row) => row.score > 0)) moves[p.id] = was - i;
  });
  return moves;
}

function renderRevealArea(state, store, q) {
  const res = state.lastRoundResult;
  if (!res) return '';
  const canAdvance = !state.isSpectator && (state.playMode === 'local' || state.role === 'host');
  const isLast = state.currentIndex >= state.deck.length - 1;
  const myId = state.playMode === 'local' ? 'local-group' : state.myId;
  const myOpenVote = state.openVotes[myId];
  const allRanked = store.getRankedPlayers();
  const ranked = allRanked.slice(0, 5);
  const moves = rankMoves(allRanked, res);

  return `
    <div class="stack-md rm-reveal ${q.type === 'trivia' ? 'has-suspense' : ''}">
      ${renderRevealOptions(state, store, q, res)}

      <div class="bc-ticket-card stack-xs" style="align-items:center;text-align:center;border-color:var(--status-success-border)">
        <span class="bc-tech-label" style="color:var(--tint-green)">كشف الإجابة</span>
        <div style="display:flex;align-items:center;gap:7px;font-weight:800;font-size:0.96rem;color:#ecfdf5">
          ${icon(q.type === 'trivia' ? 'target' : 'sparkles', 17)}
          <span>${escapeHtml(res.headline)}</span>
        </div>
      </div>

      ${renderVoteBars(q, res, store)}

      <div class="answer-pill-grid">
        ${(q.type === 'number' ? [...state.players].sort((a, b) => distanceFrom({ answer: res.winningKey }, res.perPlayer?.[a.id]?.value) - distanceFrom({ answer: res.winningKey }, res.perPlayer?.[b.id]?.value)) : state.players).map((p) => {
          const info = res.perPlayer?.[p.id] || { label: 'لم يجب', won: false, earned: 0, penalty: 0 };
          const canVoteOpen = !state.isSpectator && q.type === 'open' && !myOpenVote && p.id !== myId && info.label !== 'لم يجب';
          return `
            <div class="reveal-player-card ${info.won ? 'is-win' : (q.type === 'trivia' ? 'is-lose' : '')}">
              <div class="row-between">
                <div style="display:flex;align-items:center;gap:6px;min-width:0">
                  ${q.type === 'trivia' ? `<span class="bc-verdict ${info.won ? 'is-right' : 'is-wrong'}" aria-label="${info.won ? 'إجابة صحيحة' : 'إجابة خاطئة'}">${icon(info.won ? 'check' : 'close', 13, 3)}</span>` : ''}
                  <strong class="reveal-name" style="--dot:${safeColor(p.color)}">${escapeHtml(p.name)}</strong>
                </div>
                <div style="display:flex;align-items:center;gap:4px">
                  ${info.lostHeart ? `<span class="pill is-crimson" style="padding:2px 6px;font-size:0.7rem">-1 قلب</span>` : ''}
                  ${info.penalty > 0 ? `<span class="pill is-crimson tabular" style="padding:2px 6px;font-size:0.7rem">-${info.penalty}</span>` : ''}
                  ${info.earned > 0 ? `<span class="pill is-gold tabular" style="padding:2px 7px;font-size:0.72rem">+${info.earned}${info.doubled ? ' (×2)' : ''}</span>` : ''}
                </div>
              </div>
              <div style="font-weight:700;font-size:0.94rem;word-break:break-word">${escapeHtml(info.label)}${q.type === 'number' && Number.isFinite(distanceFrom({ answer: res.winningKey }, info.value)) ? ` <span class="field-label">${distanceFrom({ answer: res.winningKey }, info.value) === 0 ? 'بالضبط!' : `الفرق ${distanceFrom({ answer: res.winningKey }, info.value)}`}</span>` : ''}</div>
              ${canVoteOpen ? `
                <button type="button" class="btn btn-ghost btn-sm" style="margin-top:4px;width:100%" data-action="vote-open" data-target="${escapeHtml(p.id)}">
                  ${icon('crown', 14)}
                  <span>أقوى إجابة (+60)</span>
                </button>
              ` : ''}
            </div>
          `;
        }).join('')}
      </div>

      <div class="panel stack-xs" style="padding:14px">
        <div class="row-between" style="margin-bottom:4px">
          <span class="field-label">الترتيب المباشر</span>
          <span class="pill tabular" style="font-size:0.72rem">أفضل ${ranked.length}</span>
        </div>
        ${ranked.map((p, idx) => `
          <div class="leaderboard-row ${idx === 0 ? 'is-first' : ''}" style="--move:${moves[p.id] || 0}">
            <div style="display:flex;align-items:center;gap:8px">
              <span class="player-dot" style="width:24px;height:24px;font-size:0.76rem;background:${safeColor(p.color)}">${idx + 1}</span>
              <strong style="font-size:0.9rem">${escapeHtml(p.name)}</strong>
              ${p.streak >= 2 ? `<span class="pill is-crimson tabular" style="padding:1px 6px;font-size:0.7rem">${p.streak}×</span>` : ''}
              ${moves[p.id] ? `<span class="bc-rank-move ${moves[p.id] > 0 ? 'is-up' : 'is-down'}" aria-label="${moves[p.id] > 0 ? 'صعد' : 'نزل'}">${moves[p.id] > 0 ? '▲' : '▼'}${Math.abs(moves[p.id])}</span>` : ''}
            </div>
            <strong class="tabular" style="color:var(--accent-gold-bright)" data-count-from="${p.score - (res.perPlayer?.[p.id]?.earned || 0) + (res.perPlayer?.[p.id]?.penalty || 0)}" data-count-to="${p.score}">${p.score}</strong>
          </div>
        `).join('')}
      </div>

      <div class="reaction-bar" aria-label="تفاعلات مباشرة">
        ${REACTIONS.map((r) => `
          <button
            type="button"
            class="reaction-btn"
            data-action="send-reaction"
            data-reaction="${r.id}"
            aria-label="${r.label}"
            title="${r.label}"
            style="color:${r.color}"
          >${icon(r.icon, 19, 2.2)}</button>
        `).join('')}
      </div>

      ${renderStickyFooter({
        screenLevel: true,
        ctaHtml: `
          ${!state.isSpectator && !state.isKids && !state.isEnglish && !state.isDaily && !(state.isVip && state.vipMode === 'compat') ? `
            <button type="button" class="btn btn-ghost btn-sm" data-action="open-custom-modal" title="سؤال من عندي">
              ${icon('plus', 15)}
              <span>سؤال</span>
            </button>
          ` : ''}
          ${q.type === 'trivia' && !state.isVip && !state.isDaily && !String(q.id).startsWith('pack-') && !String(q.id).startsWith('custom-') ? `
            <button type="button" class="btn btn-ghost btn-sm" data-action="report-question" ${state.reportedQuestions.includes(q.id) ? 'disabled' : ''}>
              <span>${state.reportedQuestions.includes(q.id) ? 'تم البلاغ' : 'بلّغ عن خطأ'}</span>
            </button>
          ` : ''}
          ${state.isVip ? `
            <button type="button" class="btn btn-secondary btn-sm" data-action="open-vip-wheel">
              ${icon('wheel', 15)}
              <span>الأحكام</span>
            </button>
          ` : ''}
          ${canAdvance ? `
            <button type="button" class="btn btn-primary bc-sticky-cta" data-action="next-round">
              <span>${isLast ? 'عرض النتائج ←' : 'التالي ←'}</span>
            </button>
          ` : `
            <div class="pill is-gold" style="flex:1;justify-content:center;min-height:46px;border-radius:12px">
              <span>بانتظار قائد الغرفة ينتقل للتالي...</span>
            </div>
          `}
        `,
      })}
    </div>
  `;
}

function renderCustomModal() {
  return `
    <div class="modal-backdrop" data-action="close-custom-modal-bg">
      <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="custom-q-title">
        <div class="row-between">
          <h3 id="custom-q-title" style="margin:0;font-family:var(--font-display);font-size:1.1rem">
            أضف سؤالاً من عندك للجولة القادمة
          </h3>
          <button type="button" class="icon-btn" data-action="close-custom-modal" aria-label="إغلاق">
            ${icon('close', 18)}
          </button>
        </div>
        <form class="stack-sm" data-form="custom-question">
          <label class="field-label" for="custom-q-input">اكتب سؤالاً للشلة</label>
          <textarea
            id="custom-q-input"
            class="textarea"
            rows="3"
            maxlength="140"
            placeholder="مثلاً: شو أطرف موقف صار للشلة بآخر طلعة؟"
            required
          ></textarea>
          <button type="submit" class="btn btn-primary">
            ${icon('sparkles', 18)}
            <span>أضفه للسؤال الجاي</span>
          </button>
        </form>
      </div>
    </div>
  `;
}
