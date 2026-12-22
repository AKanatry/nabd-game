import { MODE_LABELS } from '../data/questions.js';
import { REACTIONS, icon, pulseWaveSvg } from './icons.js';
import { escapeHtml } from './effects.js';

export function renderPlay(state, store) {
  const q = store.currentQuestion;
  if (!q) return '';

  const total = state.deck.length;
  const num = state.currentIndex + 1;
  const pct = Math.round((num / Math.max(1, total)) * 100);
  const myKey = store.myKey;
  const partnerKey = store.partnerKey;
  const myAnswer = state.answers[myKey];
  const partnerAnswered = state.answers[partnerKey] !== null;
  const lastEntry = state.history[state.history.length - 1];

  return `
    <section class="screen" aria-label="ساحة اللعب">
      <div class="hud-bar">
        <div class="hud-metric tabular">
          <span style="color:var(--accent-rose)">${icon('heart', 17)}</span>
          <span>${num} / ${total}</span>
        </div>

        <div class="hud-metric tabular">
          ${state.streak >= 2 ? `
            <span class="pill is-gold" style="padding:4px 9px">
              ${icon('flame', 14)}
              <span>${state.streak}×</span>
            </span>
          ` : ''}
          <span class="pill is-rose" style="padding:4px 10px">
            ${icon('trophy', 14)}
            <span>${state.score}</span>
          </span>
        </div>

        <div
          id="hud-timer"
          class="pill timer-pill tabular ${state.phase === 'question' && state.timeLeft <= 4 ? 'is-urgent' : ''}"
        >
          ${icon('clock', 14)}
          <span id="hud-timer-value">${state.phase === 'reveal' ? 'كشف' : `${state.timeLeft}ث`}</span>
        </div>
      </div>

      <div class="progress-track" aria-hidden="true">
        <div class="progress-fill" style="width:${pct}%"></div>
      </div>

      ${state.phase === 'pass'
        ? renderPassShield(state)
        : renderQuestionArea(state, store, q, myAnswer, partnerAnswered, lastEntry)}

      ${state.showCustomModal ? renderCustomModal() : ''}
    </section>
  `;
}

function renderPassShield(state) {
  return `
    <div class="privacy-shield">
      <div class="avatar-badge is-partner" style="width:60px;height:60px;border-radius:20px">
        ${icon('lock', 26)}
      </div>
      <h2 class="hero-title" style="font-size:1.5rem">دور <span>${escapeHtml(state.p2Name)}</span></h2>
      <p class="hero-sub">إجابة ${escapeHtml(state.p1Name)} مخفية بأمان. سلم الجهاز واضغط لتجاوب.</p>
      <button type="button" class="btn btn-gold" data-action="unlock-pass">
        ${icon('eye', 19)}
        <span>جاهز — أظهر السؤال</span>
      </button>
    </div>
  `;
}

function renderQuestionArea(state, store, q, myAnswer, partnerAnswered, lastEntry) {
  const isReveal = state.phase === 'reveal';
  const modeLabel = q.pack === 'custom'
    ? (q.author ? `سؤال من ${q.author}` : 'سؤال خاص')
    : (MODE_LABELS[q.type] || 'سؤال سريع');
  const activeTurnName = state.playMode === 'local'
    ? (state.localTurn === 'p1' ? state.p1Name : state.p2Name)
    : null;

  return `
    <article class="question-card">
      <div class="row-between">
        <span class="pill ${q.author ? 'is-gold' : 'is-rose'}">
          ${icon(q.author ? 'chatHeart' : 'sparkles', 14)}
          <span>${escapeHtml(modeLabel)}</span>
        </span>
        ${activeTurnName && !isReveal ? `
          <span class="pill is-gold">دور: ${escapeHtml(activeTurnName)}</span>
        ` : ''}
        ${state.playMode === 'online' && !isReveal ? `
          <span class="pill ${partnerAnswered ? 'is-live' : ''}">
            <span class="live-dot"></span>
            <span>${partnerAnswered ? 'الشريك جاوب!' : 'الشريك يفكر...'}</span>
          </span>
        ` : ''}
      </div>

      <h2 class="question-text">${escapeHtml(q.text)}</h2>
      ${pulseWaveSvg(isReveal && lastEntry?.matched)}
    </article>

    ${isReveal
      ? renderRevealBlock(state, store, q, lastEntry)
      : renderAnswerControls(state, store, q, myAnswer)}
  `;
}

function renderAnswerControls(state, store, q, myAnswer) {
  if (state.playMode === 'online' && myAnswer !== null) {
    const partnerName = state.role === 'host' ? state.p2Name : state.p1Name;
    return `
      <div class="panel stack-sm" style="text-align:center;align-items:center">
        <div class="pill is-live">
          ${icon('check', 15)}
          <span>تم تثبيت إجابتك</span>
        </div>
        <p class="hero-sub">بانتظار ${escapeHtml(partnerName)} يثبت إجابته لكشف النتيجة سوا...</p>
      </div>
    `;
  }

  if (q.type === 'open') {
    return `
      <form class="panel stack-sm" data-form="open-answer">
        <label class="field-label" for="open-answer-input">اكتب إجابتك السريعة (حد أقصى 80 حرف)</label>
        <input
          id="open-answer-input"
          class="input"
          type="text"
          maxlength="80"
          autocomplete="off"
          placeholder="${escapeHtml(q.placeholder || 'اكتب ردك هنا...')}"
          required
        />
        <button type="submit" class="btn btn-primary">
          ${icon('send', 18)}
          <span>تثبيت الإجابة</span>
        </button>
      </form>
    `;
  }

  const options = store.getQuestionOptions(q);
  const isDuo = q.type === 'who' || q.type === 'duo';

  return `
    <div class="options-list ${isDuo ? 'is-duo' : ''}">
      ${options.map((opt) => `
        <button
          type="button"
          class="option-btn ${myAnswer === opt.id ? 'is-picked' : ''}"
          data-action="pick-answer"
          data-value="${escapeHtml(opt.id)}"
        >
          <span>${escapeHtml(opt.label)}</span>
        </button>
      `).join('')}
    </div>
  `;
}

function renderRevealBlock(state, store, q, entry) {
  const isMatched = Boolean(entry?.matched);
  const canAdvance = state.playMode === 'local' || state.role === 'host';
  const isLast = state.currentIndex >= state.deck.length - 1;
  const myKey = state.playMode === 'local' ? 'p1' : store.myKey;
  const alreadyVoted = state.openVotes[myKey];

  const verdictText = q.type === 'open'
    ? (isMatched ? 'صراحة من القلب! +80 نقطة' : 'انتهى الوقت قبل الإجابة')
    : (isMatched ? `تطابق القلوب! +${entry.points} نقطة` : 'اختلاف لطيف — جربوا تفهموا بعض!');

  return `
    <div class="stack-md">
      <div class="verdict-banner ${isMatched ? 'is-match' : 'is-diff'}">
        ${icon(isMatched ? 'sparkles' : 'heart', 20)}
        <span>${verdictText}</span>
      </div>

      <div class="reveal-grid">
        <div class="reveal-card ${isMatched ? 'is-match' : ''}">
          <span class="reveal-name">${escapeHtml(state.p1Name)}</span>
          <span class="reveal-answer">${escapeHtml(entry?.p1Label || '')}</span>
        </div>
        <div class="reveal-card ${isMatched ? 'is-match' : ''}" style="animation-delay:80ms">
          <span class="reveal-name">${escapeHtml(state.p2Name)}</span>
          <span class="reveal-answer">${escapeHtml(entry?.p2Label || '')}</span>
        </div>
      </div>

      ${q.type === 'open' && !alreadyVoted ? `
        <button type="button" class="btn btn-gold" data-action="award-heart">
          ${icon('heart', 18)}
          <span>عجبتني إجابته! (+40 نقطة)</span>
        </button>
      ` : ''}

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
          >${icon(r.icon, 20, 2.2)}</button>
        `).join('')}
      </div>

      <div class="row-between" style="gap:10px">
        <button type="button" class="btn btn-ghost btn-sm" data-action="open-custom-modal">
          ${icon('plus', 16)}
          <span>سؤال من عندي</span>
        </button>

        ${canAdvance ? `
          <button type="button" class="btn btn-primary" style="flex:1" data-action="next-round">
            <span>${isLast ? 'عرض نتيجة التوافق' : 'السؤال التالي'}</span>
            ${icon('arrowLeft', 18)}
          </button>
        ` : `
          <div class="pill is-gold" style="flex:1;justify-content:center;min-height:50px;border-radius:16px">
            <span>بانتظار ${escapeHtml(state.p1Name)} ينتقل للتالي...</span>
          </div>
        `}
      </div>
    </div>
  `;
}

function renderCustomModal() {
  return `
    <div class="modal-backdrop" data-action="close-custom-modal-bg">
      <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="custom-q-title">
        <div class="row-between">
          <h3 id="custom-q-title" style="margin:0;font-family:var(--font-display);font-size:1.15rem">
            أضف سؤالاً خاصاً للجولة القادمة
          </h3>
          <button type="button" class="icon-btn" data-action="close-custom-modal" aria-label="إغلاق">
            ${icon('close', 18)}
          </button>
        </div>
        <form class="stack-sm" data-form="custom-question">
          <label class="field-label" for="custom-q-input">اكتب سؤالك اللي ببالك الحين</label>
          <textarea
            id="custom-q-input"
            class="textarea"
            rows="3"
            maxlength="140"
            placeholder="مثلاً: شو أول شي لفت انتباهك فيني؟"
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
