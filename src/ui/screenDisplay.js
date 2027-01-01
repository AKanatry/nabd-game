// Big read-only view for a TV or iPad that watches the room without playing
import { CAT_MAP } from '../data/categories.js';
import { inviteUrlFor } from './consoleUi.js';
import { renderQrSvg } from './qrCode.js';
import { icon } from './icons.js';
import { escapeHtml, safeColor } from './effects.js';
import { timeShare } from './screenPlay.js';

const clock = (sec) => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;

function frame(inner) {
  return `
    <section class="screen bc-tv" aria-label="شاشة العرض">
      ${inner}
      <button type="button" class="btn btn-ghost btn-sm bc-tv-exit" data-action="brand-home">
        ${icon('arrowLeft', 14)} <span>إغلاق شاشة العرض</span>
      </button>
    </section>
  `;
}

function playerChips(players, note = () => '') {
  return `
    <div class="bc-tv-players">
      ${players.map((p) => `
        <div class="bc-tv-player">
          <span class="player-dot" style="background:${safeColor(p.color)}">${escapeHtml(Array.from(p.name || '?')[0])}</span>
          <strong>${escapeHtml(p.name)}</strong>
          ${note(p)}
        </div>
      `).join('')}
    </div>
  `;
}

function board(players, res = null) {
  // Places moved this round, so rows slide from where they were
  const ranked = [...players].sort((a, b) => b.score - a.score);
  const earlier = (p) => p.score - (res?.perPlayer?.[p.id]?.earned || 0) + (res?.perPlayer?.[p.id]?.penalty || 0);
  const before = [...ranked].sort((a, b) => earlier(b) - earlier(a)).map((p) => p.id);
  return `
    <div class="bc-tv-board">
      ${ranked.slice(0, 8).map((p, i) => `
        <div class="leaderboard-row ${i === 0 ? 'is-first' : ''}" style="--move:${before.indexOf(p.id) - i}">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="player-dot" style="background:${safeColor(p.color)}">${i + 1}</span>
            <strong>${escapeHtml(p.name)}</strong>
          </div>
          <strong class="tabular" style="color:var(--accent-gold-bright)" data-count-from="${earlier(p)}" data-count-to="${p.score}">${p.score}</strong>
        </div>
      `).join('')}
    </div>
  `;
}

function lobby(state) {
  return frame(`
    <h1 class="bc-tv-title">انضموا من جوالاتكم</h1>
    <div class="bc-tv-join">
      ${renderQrSvg(inviteUrlFor(state.roomCode, false, ''), 'رمز الانضمام')}
      <div>
        <span class="field-label">أو أدخلوا الكود</span>
        <div class="bc-tv-code tabular" dir="ltr">${escapeHtml(state.roomCode)}</div>
      </div>
    </div>
    ${playerChips(state.players)}
    <p class="hero-sub">بانتظار قائد الغرفة يبدأ <span class="bc-dots" aria-hidden="true"><i></i><i></i><i></i></span></p>
  `);
}

function question(state, store) {
  const q = store.currentQuestion;
  if (!q) return frame('<h1 class="bc-tv-title">بانتظار السؤال</h1>');
  const reveal = state.phase === 'reveal';
  const res = state.lastRoundResult;
  const options = !reveal && q.type !== 'open' ? store.getOptionsForQuestion(q) : [];
  const answered = Object.keys(state.answers).length;
  const active = state.players.filter((p) => !p.eliminated);
  const holder = state.players.find((p) => p.id === state.buzzerHolder);

  return frame(`
    <div class="row-between">
      <span class="pill is-crimson tabular">سؤال ${state.currentIndex + 1} / ${state.deck.length}</span>
      <span class="pill">${escapeHtml(CAT_MAP[q.cat]?.title || 'تحدي شلتنا')}</span>
      <div id="hud-timer" class="pill timer-pill tabular ${!reveal && state.timeLeft <= 4 ? 'is-urgent' : ''}">
        ${icon('clock', 18)} <span id="hud-timer-value">${reveal ? 'كشف' : `${state.timeLeft}ث`}</span>
      </div>
    </div>
    ${reveal ? '' : `
      <div class="bc-timebar ${state.timeLeft <= 4 ? 'is-urgent' : ''}" id="hud-timebar" aria-hidden="true">
        <span style="width:${timeShare(state)}%"></span>
      </div>
    `}
    <h1 class="bc-tv-title" ${state.isEnglish ? 'dir="ltr"' : ''}>${escapeHtml(q.text)}</h1>
    ${reveal && res ? `
      <div class="bc-tv-answer">${escapeHtml(res.headline)}</div>
      ${board(state.players, res)}
    ` : `
      ${options.length ? `
        <div class="bc-tv-options" ${state.isEnglish ? 'dir="ltr"' : ''}>
          ${options.map((o) => `<div class="bc-tv-option">${escapeHtml(o.label)}</div>`).join('')}
        </div>
      ` : ''}
      ${q.type === 'number' ? '<p class="hero-sub">اكتبوا تخمينكم في جوالاتكم — الأقرب يفوز</p>' : ''}
      ${holder ? `<div class="bc-tv-answer">${escapeHtml(holder.name)} خطف الجرس!</div>` : ''}
      <p class="hero-sub tabular">أجاب <span id="hud-answered-count">${answered}/${active.length}</span></p>
      <div id="waiting-roster">
        ${playerChips(state.players, (p) => `<span data-wait-id="${escapeHtml(p.id)}" class="${state.answers[p.id] !== undefined ? 'is-answered' : ''}">${state.answers[p.id] !== undefined ? '<span class="pill is-live">جاوب</span>' : ''}</span>`)}
      </div>
    `}
  `);
}

function spy(state) {
  const round = state.spyState;
  if (!round) return lobby(state);
  if (round.phase === 'result') {
    return frame(`
      <h1 class="bc-tv-title">${escapeHtml(round.resultHeadline || 'انتهت الجولة')}</h1>
      <div class="bc-tv-answer">الكلمة السرية: ${escapeHtml(round.secretWord || '')}</div>
    `);
  }
  const title = round.phase === 'vote' ? 'صوّتوا: مين الجاسوس؟' : round.phase === 'spy_guess' ? 'الفرصة الأخيرة للجاسوس' : 'ناقشوا واكشفوا الجاسوس';
  return frame(`
    <span class="pill is-crimson" style="align-self:center">${escapeHtml(round.categoryLabel || 'الجاسوس')}</span>
    <h1 class="bc-tv-title">${title}</h1>
    ${round.phase === 'discuss' ? `
      <div id="spy-timer-pill" class="pill timer-pill tabular bc-tv-clock"><span id="spy-timer-val">${clock(round.timeLeft || 0)}</span></div>
      <p class="hero-sub">${escapeHtml(round.starterQuestion || '')}</p>
    ` : ''}
    ${playerChips(state.players, (p) => (round.votes?.[p.id] ? '<span class="pill is-live">صوّت</span>' : ''))}
  `);
}

function taboo(state) {
  const tb = state.tabooState;
  if (!tb) return lobby(state);
  const team = tb.activeTeam === 'gold' ? 'الفريق الذهبي' : 'الفريق القرمزي';
  return frame(`
    <div class="team-scoreboard">
      <div class="team-score-pill is-red-team"><span>القرمزي</span><strong class="tabular">${tb.redScore}</strong></div>
      <span style="font-weight:900;color:var(--text-muted)">VS</span>
      <div class="team-score-pill is-gold-team"><span>الذهبي</span><strong class="tabular">${tb.goldScore}</strong></div>
    </div>
    <h1 class="bc-tv-title">${tb.phase === 'turn_end' ? 'انتهى الوقت!' : `${escapeHtml(tb.describerName || '')} يشرح لـ${team}`}</h1>
    <div id="taboo-timer-pill" class="pill timer-pill tabular bc-tv-clock"><span id="taboo-timer-value">${tb.timeLeft}ث</span></div>
    <p class="hero-sub">الدور ${tb.roundNum} من ${tb.totalRounds}</p>
  `);
}

function summary(state) {
  const top = Math.max(0, ...state.players.map((p) => p.score));
  const names = state.players.filter((p) => top > 0 && p.score === top).map((p) => p.name).join(' و ');
  return frame(`
    <h1 class="bc-tv-title">${names ? `${icon('crown', 40)} ${escapeHtml(names)}` : 'انتهت الجولة'}</h1>
    ${board(state.players)}
  `);
}

export function renderDisplay(state, store) {
  if (state.screen === 'summary') return summary(state);
  if (state.screen === 'lobby') return lobby(state);
  if (state.isSpy) return spy(state);
  if (state.isTaboo) return taboo(state);
  return question(state, store);
}
