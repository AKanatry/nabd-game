import { REACTIONS, icon } from './icons.js';
import { escapeHtml, safeColor } from './effects.js';

export function renderSummary(state, store) {
  const ranked = store.getRankedPlayers();
  const winner = ranked[0];
  const canRestart = state.playMode === 'local' || state.role === 'host';
  const isTeams = state.gameMode === 'teams' && !state.isVip;
  const isSurvival = state.gameMode === 'survival' && !state.isVip;
  const teamScores = isTeams ? store.getTeamScores() : null;
  const winningTeamText = isTeams
    ? (teamScores.red > teamScores.gold ? 'الفريق القرمزي' : teamScores.gold > teamScores.red ? 'الفريق الذهبي' : 'تعادل الفريقين!')
    : '';
  const titleBadge = isTeams
    ? 'بطل تحدي الفرق'
    : isSurvival
      ? 'الناجي الأخير في طور البقاء'
      : state.isKids
        ? 'بطل مغامرة الأطفال'
        : state.isEnglish
          ? 'English Trivia Champion'
          : 'زعيم الشلة لهذه الجلسة';

  // Compute fun group awards
  const fastest = [...ranked]
    .filter((p) => p.speedSamples > 0)
    .sort((a, b) => a.totalSpeedMs / a.speedSamples - b.totalSpeedMs / b.speedSamples)[0];
  const streakKing = [...ranked].sort((a, b) => b.bestStreak - a.bestStreak)[0];
  const spotlightStar = [...ranked].sort((a, b) => b.spotlightCount - a.spotlightCount)[0];

  const top3 = [ranked[1] || null, ranked[0] || null, ranked[2] || null];

  return `
    <section class="screen" aria-label="نتائج شلتنا">
      <div class="panel stack-md">
        <div class="hero-header">
          <span class="pill ${state.isKids ? 'is-kids' : state.isEnglish ? 'is-eng' : 'is-gold'}">
            ${icon(isTeams ? 'shield' : isSurvival ? 'heart' : state.isKids ? 'smile' : state.isEnglish ? 'globe' : 'crown', 15)}
            <span>${titleBadge}</span>
          </span>
          <h1 class="hero-title"><span>${escapeHtml(isTeams ? winningTeamText : (winner?.name || 'بطل الشلة'))}</span></h1>
          <p class="hero-sub tabular">
            ${isTeams
              ? `القرمزي ${teamScores.red} نقطة — الذهبي ${teamScores.gold} نقطة`
              : `جمع ${winner?.score || 0} نقطة في ${state.history.length} جولات بدون تكرار!`}
          </p>
        </div>

        ${isTeams && teamScores ? `
          <div class="team-scoreboard">
            <div class="team-score-pill is-red-team">
              <span>الفريق القرمزي</span>
              <strong class="tabular">${teamScores.red}</strong>
            </div>
            <span style="font-size:0.8rem;color:var(--text-muted);font-weight:900">VS</span>
            <div class="team-score-pill is-gold-team">
              <span>الفريق الذهبي</span>
              <strong class="tabular">${teamScores.gold}</strong>
            </div>
          </div>
        ` : ''}

        ${ranked.length >= 2 ? `
          <div class="podium-grid">
            ${top3.map((p, slot) => {
              const rank = slot === 1 ? 1 : (slot === 0 ? 2 : 3);
              if (!p) return `<div></div>`;
              return `
                <div class="podium-col rank-${rank}">
                  <span style="color:${rank === 1 ? 'var(--accent-gold-bright)' : 'var(--text-muted)'}">
                    ${icon(rank === 1 ? 'crown' : 'award', rank === 1 ? 26 : 20)}
                  </span>
                  <strong style="font-size:0.95rem;word-break:break-word">${escapeHtml(p.name)}</strong>
                  <span class="pill ${rank === 1 ? 'is-gold' : ''} tabular">${p.score} نقطة</span>
                </div>
              `;
            }).join('')}
          </div>
        ` : ''}

        <div class="grid-3">
          <div class="reveal-player-card" style="text-align:center;align-items:center">
            <span style="color:var(--accent-gold-bright)">${icon('zap', 18)}</span>
            <span class="field-label" style="font-size:0.74rem">أسرع أصبع</span>
            <strong style="font-size:0.86rem">${escapeHtml(fastest?.name || '—')}</strong>
            ${fastest ? `<span class="tabular" style="font-size:0.72rem;color:var(--text-muted)">${(fastest.totalSpeedMs / fastest.speedSamples / 1000).toFixed(1)}ث</span>` : ''}
          </div>
          <div class="reveal-player-card" style="text-align:center;align-items:center">
            <span style="color:var(--accent-crimson-hover)">${icon('flame', 18)}</span>
            <span class="field-label" style="font-size:0.74rem">ملك السلسلة</span>
            <strong style="font-size:0.86rem">${escapeHtml(streakKing?.name || '—')}</strong>
            <span class="tabular" style="font-size:0.72rem;color:var(--text-muted)">${streakKing?.bestStreak || 0} متتالية</span>
          </div>
          <div class="reveal-player-card" style="text-align:center;align-items:center">
            <span style="color:var(--status-success)">${icon('sparkles', 18)}</span>
            <span class="field-label" style="font-size:0.74rem">نجم الشلة</span>
            <strong style="font-size:0.86rem">${escapeHtml((spotlightStar?.spotlightCount ? spotlightStar.name : winner?.name) || '—')}</strong>
            <span style="font-size:0.72rem;color:var(--text-muted)">الأكثر حضوراً</span>
          </div>
        </div>

        <div class="stack-xs">
          ${ranked.map((p, idx) => `
            <div class="leaderboard-row ${idx === 0 ? 'is-first' : ''}">
              <div style="display:flex;align-items:center;gap:9px">
                <span class="player-dot" style="background:${safeColor(p.color)}">${idx + 1}</span>
                <strong>${escapeHtml(p.name)}</strong>
                ${isTeams ? `<span class="team-badge ${p.team === 'gold' ? 'is-gold-team' : 'is-red-team'}">${p.team === 'gold' ? 'ذهبي' : 'قرمزي'}</span>` : ''}
                ${isSurvival ? `<span class="pill ${p.eliminated ? 'is-crimson' : 'is-live'}" style="padding:1px 6px;font-size:0.7rem">${p.eliminated ? 'مُقصى' : `❤ ${p.hearts}`}</span>` : ''}
              </div>
              <div style="display:flex;align-items:center;gap:8px">
                <span class="pill tabular" style="font-size:0.74rem">صح: ${p.correctCount}</span>
                <strong class="tabular" style="color:var(--accent-gold-bright)">${p.score}</strong>
              </div>
            </div>
          `).join('')}
        </div>

        <div class="reaction-bar" aria-label="احتفال الشلة">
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

        <div class="stack-sm">
          <button type="button" class="btn btn-gold" data-action="share-winner-card">
            ${icon('download', 18)}
            <span>مشاركة / حفظ بطاقة الفوز (صورة)</span>
          </button>
          ${canRestart ? `
            <button type="button" class="btn btn-primary" data-action="rematch">
              ${icon('replay', 18)}
              <span>جلسة جديدة بأسئلة جديدة كلياً</span>
            </button>
          ` : `
            <div class="pill is-gold" style="justify-content:center;padding:13px;border-radius:14px">
              <span>بانتظار قائد الغرفة يبدأ جلسة جديدة...</span>
            </div>
          `}
          ${state.playMode === 'online' && state.role === 'host' ? `
            <button type="button" class="btn btn-secondary" data-action="back-lobby">
              <span>تغيير التصنيفات بالغرفة</span>
            </button>
          ` : ''}
          <button type="button" class="btn btn-ghost" data-action="back-home">
            <span>العودة للرئيسية</span>
          </button>
        </div>
      </div>
    </section>
  `;
}
