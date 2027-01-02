import { REACTIONS, icon } from './icons.js';
import { renderStickyFooter } from './consoleUi.js';
import { escapeHtml, safeColor } from './effects.js';

function getCompatTier(pct) {
  if (pct >= 85) return { label: 'توأم روح حقيقي 💘', desc: 'تطابق استثنائي في الذوق والمشاعر والتفاصيل!' };
  if (pct >= 65) return { label: 'كيمياء نارية 🔥', desc: 'انسجام قوي جداً وتفاهم واضح بينكما!' };
  if (pct >= 45) return { label: 'انسجام جميل ✨', desc: 'نقاط التقاء رائعة مع اختلافات ممتعة تكمل بعضكما!' };
  return { label: 'عالم من المفاجآت 🌙', desc: 'اختلافات مثيرة تفتح باباً لسهرات اكتشاف جديدة!' };
}

// Settles the arguments afterwards: every question, its answer, and who got it
function renderReview(state) {
  const rounds = state.history.filter((h) => h?.question);
  if (!rounds.length) return '';
  return `
    <details class="review" data-keep="review-${rounds.length}">
      <summary>راجعوا الأسئلة (${rounds.length})</summary>
      <ol class="review-list">
        ${rounds.map((h) => {
          const right = state.players.filter((p) => h.perPlayer?.[p.id]?.won).map((p) => p.name);
          const scored = h.type === 'trivia' || h.type === 'number';
          return `
            <li>
              <strong dir="auto">${escapeHtml(h.question)}</strong>
              <span dir="auto">${escapeHtml(h.headline || '')}</span>
              ${scored ? `<small>${right.length ? `أصابها: ${escapeHtml(right.join('، '))}` : 'لم يصبها أحد'}</small>` : ''}
            </li>
          `;
        }).join('')}
      </ol>
    </details>
  `;
}

export function renderSummary(state, store) {
  const ranked = store.getRankedPlayers();
  const winner = ranked[0];
  // Everyone level with the leader shares the title
  const winners = ranked.filter((p) => winner && winner.score > 0 && p.score === winner.score && Boolean(p.eliminated) === Boolean(winner.eliminated));
  const isTie = winners.length > 1;
  const winnerNames = isTie ? winners.map((p) => p.name).join(' و ') : (winner?.name || 'بطل الشلة');
  const placeOf = (p) => (winners.includes(p) ? 1 : ranked.indexOf(p) + 1);
  const canRestart = !state.isSpectator && (state.playMode === 'local' || state.role === 'host');
  const isTeams = state.gameMode === 'teams' && !state.isVip;
  const isSurvival = state.gameMode === 'survival' && !state.isVip;
  const isBuzzer = state.gameMode === 'buzzer' && !state.isVip;
  const isCompat = state.isVip && state.vipMode === 'compat';
  const teamScores = isTeams ? store.getTeamScores() : null;
  const winningTeamText = isTeams
    ? (teamScores.red > teamScores.gold ? 'الفريق القرمزي' : teamScores.gold > teamScores.red ? 'الفريق الذهبي' : 'تعادل الفريقين!')
    : '';

  const totalRounds = Math.max(1, state.history.length);
  const triviaRounds = Math.max(1, state.history.filter((h) => h?.type === 'trivia').length);
  const hasTriviaRounds = state.history.some((h) => h?.type === 'trivia');
  const compatMatches = isCompat ? state.history.filter((h) => h.compatMatched).length : 0;
  const compatPct = isCompat ? Math.round((compatMatches / totalRounds) * 100) : 0;
  const compatTier = isCompat ? getCompatTier(compatPct) : null;

  const titleBadge = isCompat
    ? 'نتيجة مقياس التوافق (VIP)'
    : state.isDaily
      ? 'تحدي اليوم العالمي'
      : state.isMostLikely
        ? 'نتائج «مين فينا؟»'
        : isBuzzer
          ? 'بطل الجرس السريع'
          : isTeams
            ? 'بطل تحدي الفرق'
            : isSurvival
              ? 'الناجي الأخير في طور البقاء'
              : state.isKids
                ? 'بطل مغامرة الأطفال'
                : state.isEnglish
                  ? 'English Trivia Champion'
                  : 'زعيم الشلة لهذه الجلسة';

  // Rich dynamic MVP awards
  const fastest = [...ranked]
    .filter((p) => p.speedSamples > 0)
    .sort((a, b) => a.totalSpeedMs / a.speedSamples - b.totalSpeedMs / b.speedSamples)[0];
  const sniper = [...ranked]
    .filter((p) => p.correctCount > 0)
    .sort((a, b) => b.correctCount - a.correctCount)[0];
  const streakKing = [...ranked].sort((a, b) => b.bestStreak - a.bestStreak)[0];
  const clutchHero = [...ranked].sort((a, b) => (b.clutchCount || 0) - (a.clutchCount || 0))[0];
  const spotlightStar = [...ranked].sort((a, b) => (b.spotlightCount || 0) - (a.spotlightCount || 0))[0];

  const top3 = [ranked[1] || null, ranked[0] || null, ranked[2] || null];
  const rewards = state.lastMatchRewards;
  const sumModeClass = state.isVip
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
    <section class="screen ${sumModeClass}" aria-label="نتائج شلتنا">
      <div class="panel bc-console-panel stack-md">
        <div class="bc-ticket-card hero-header">
          <span class="bc-tech-label">النتيجة النهائية</span>
          <span class="pill ${state.isDaily ? 'is-live' : state.isKids ? 'is-kids' : state.isEnglish ? 'is-eng' : 'is-gold'}">
            ${icon(isCompat ? 'heart' : state.isDaily ? 'calendar' : isBuzzer ? 'bell' : isTeams ? 'shield' : isSurvival ? 'heart' : state.isKids ? 'smile' : state.isEnglish ? 'globe' : 'crown', 15)}
            <span>${isTie && !isTeams && !isCompat ? 'تعادل على الصدارة' : titleBadge}</span>
          </span>
          <h1 class="hero-title">
            <span>${escapeHtml(isCompat ? `${compatPct}% توافق!` : isTeams ? winningTeamText : winnerNames)}</span>
          </h1>
          <p class="hero-sub tabular">
            ${isCompat
              ? `${compatTier.label} — تطابقت إجابتكما في ${compatMatches} من أصل ${totalRounds} أسئلة!`
              : isTeams
                ? `القرمزي ${teamScores.red} نقطة — الذهبي ${teamScores.gold} نقطة`
                : `${isTie ? 'لكل منهم' : 'جمع'} ${winner?.score || 0} نقطة في ${state.history.length} جولات بدون تكرار!`}
          </p>
        </div>

        ${isCompat ? `
          <div class="compat-meter-box">
            <div class="compat-ring" style="--compat-pct:${compatPct}%">
              <div class="compat-ring-inner">
                <strong class="tabular">${compatPct}%</strong>
                <span>${compatMatches}/${totalRounds} تطابق</span>
              </div>
            </div>
            <p style="margin:6px 0 0;font-size:0.86rem;color:var(--text-secondary);text-align:center">${compatTier.desc}</p>
          </div>
        ` : ''}

        ${state.isDaily && state.dailyResult ? `
          <div class="panel stack-sm" style="text-align:center;border-color:var(--status-success-border);background:var(--status-success-soft)">
            <div style="font-size:1.45rem;letter-spacing:2px">${(state.dailyResult.pattern || []).map((ok) => (ok ? '🟩' : '🟥')).join('')}</div>
            <strong class="tabular">نتيجتك المسجّلة اليوم: ${state.dailyResult.correctCount}/${state.dailyResult.total} 🔥 سلسلتك: ${state.dailyResult.streak || 1} يوم</strong>
            <button type="button" class="btn btn-gold btn-sm" style="margin:0 auto" data-action="share-daily-result">
              ${icon('copy', 15)} <span>نسخ نتيجة تحدي اليوم للمشاركة</span>
            </button>
          </div>
        ` : ''}

        ${rewards ? `
          <div class="row-between" style="padding:10px 14px;border-radius:14px;background:var(--accent-gold-soft);border:1px solid var(--accent-gold-border);flex-wrap:wrap;gap:8px">
            <span class="pill is-gold tabular">${icon('sparkles', 14)} <span>+${rewards.earnedXp} XP لملفك</span></span>
            ${rewards.newlyUnlocked?.length ? `
              <span style="font-size:0.8rem;color:var(--accent-gold-bright);font-weight:700">
                وسام جديد: ${rewards.newlyUnlocked.map((b) => b.title).join('، ')} 🏆
              </span>
            ` : `
              <button type="button" class="btn btn-ghost btn-sm" data-action="open-stats-modal">
                <span>عرض ملفك ورتبتك</span>
              </button>
            `}
          </div>
        ` : ''}

        ${isTeams && teamScores ? `
          <div class="team-scoreboard">
            <div class="team-score-pill is-red-team"><span>الفريق القرمزي</span><strong class="tabular">${teamScores.red}</strong></div>
            <span style="font-size:0.8rem;color:var(--text-muted);font-weight:900">ضد</span>
            <div class="team-score-pill is-gold-team"><span>الفريق الذهبي</span><strong class="tabular">${teamScores.gold}</strong></div>
          </div>
        ` : ''}

        ${!isCompat && ranked.length >= 2 ? `
          <div class="podium-grid">
            ${top3.map((p) => {
              if (!p) return `<div></div>`;
              const rank = placeOf(p);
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

        ${!isCompat ? `
          <div class="grid-2">
            <div class="reveal-player-card" style="text-align:center;align-items:center">
              <span style="color:var(--accent-gold-bright)">${icon('zap', 18)}</span>
              <span class="field-label" style="font-size:0.74rem">البرق (أسرع مجيب)</span>
              <strong style="font-size:0.86rem">${escapeHtml(fastest?.name || '—')}</strong>
              ${fastest ? `<span class="tabular" style="font-size:0.72rem;color:var(--text-muted)">${(fastest.totalSpeedMs / fastest.speedSamples / 1000).toFixed(1)}ث</span>` : ''}
            </div>
            <div class="reveal-player-card" style="text-align:center;align-items:center">
              <span style="color:var(--status-success)">${icon('target', 18)}</span>
              <span class="field-label" style="font-size:0.74rem">القنّاص (أعلى دقة)</span>
              <strong style="font-size:0.86rem">${escapeHtml(sniper?.name || winner?.name || '—')}</strong>
              <span class="tabular" style="font-size:0.72rem;color:var(--text-muted)">${sniper ? `${Math.min(100, Math.round((sniper.correctCount / triviaRounds) * 100))}% دقة` : `${winner?.score || 0} نقطة`}</span>
            </div>
            <div class="reveal-player-card" style="text-align:center;align-items:center">
              <span style="color:var(--accent-crimson-hover)">${icon('flame', 18)}</span>
              <span class="field-label" style="font-size:0.74rem">ملك السلسلة</span>
              <strong style="font-size:0.86rem">${escapeHtml(streakKing?.name || '—')}</strong>
              <span class="tabular" style="font-size:0.72rem;color:var(--text-muted)">${streakKing?.bestStreak || 0} متتالية</span>
            </div>
            <div class="reveal-player-card" style="text-align:center;align-items:center">
              <span style="color:var(--accent-violet)">${icon('sparkles', 18)}</span>
              <span class="field-label" style="font-size:0.74rem">${clutchHero?.clutchCount ? 'المحظوظ (آخر ثانية)' : 'نجم الأضواء'}</span>
              <strong style="font-size:0.86rem">${escapeHtml((clutchHero?.clutchCount ? clutchHero.name : (spotlightStar?.spotlightCount ? spotlightStar.name : winner?.name)) || '—')}</strong>
              <span style="font-size:0.72rem;color:var(--text-muted)">${clutchHero?.clutchCount ? `${clutchHero.clutchCount} حاسمة` : 'الأكثر حضوراً'}</span>
            </div>
          </div>
        ` : ''}

        <div class="stack-xs">
          ${ranked.map((p, idx) => `
            <div class="leaderboard-row ${idx === 0 || winners.includes(p) ? 'is-first' : ''}">
              <div style="display:flex;align-items:center;gap:9px">
                <span class="player-dot" style="background:${safeColor(p.color)}">${idx + 1}</span>
                <strong>${escapeHtml(p.name)}</strong>
                ${isTeams ? `<span class="team-badge ${p.team === 'gold' ? 'is-gold-team' : 'is-red-team'}">${p.team === 'gold' ? 'ذهبي' : 'قرمزي'}</span>` : ''}
                ${isSurvival ? `<span class="pill ${p.eliminated ? 'is-crimson' : 'is-live'}" style="padding:1px 6px;font-size:0.7rem">${p.eliminated ? 'مُقصى' : `❤ ${p.hearts}`}</span>` : ''}
              </div>
              <div style="display:flex;align-items:center;gap:8px">
                ${hasTriviaRounds ? `<span class="pill tabular" style="font-size:0.74rem">صح: ${p.correctCount}</span>` : ''}
                <strong class="tabular" style="color:var(--accent-gold-bright)">${p.score}</strong>
              </div>
            </div>
          `).join('')}
        </div>

        ${renderReview(state)}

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

        <div class="row-between" style="gap:8px;flex-wrap:wrap">
          <button type="button" class="btn btn-gold btn-sm" style="flex:1" data-action="share-winner-card">
            ${icon('download', 16)}
            <span>بطاقة الفوز (صورة)</span>
          </button>
          ${state.playMode === 'online' && state.role === 'host' ? `
            <button type="button" class="btn btn-secondary btn-sm" style="flex:1" data-action="back-lobby">
              <span>تغيير الإعدادات</span>
            </button>
          ` : ''}
        </div>

        ${renderStickyFooter({
          ctaHtml: `
            ${canRestart && !state.isDaily ? `
              <button type="button" class="btn btn-primary bc-sticky-cta" data-action="rematch">
                ${icon('replay', 18)}
                <span>تحدي الثأر ←</span>
              </button>
            ` : ''}
            <button type="button" class="btn ${canRestart && !state.isDaily ? 'btn-ghost btn-sm' : 'btn-primary bc-sticky-cta'}" data-action="back-home">
              <span>الرئيسية</span>
            </button>
          `,
          helperText: !canRestart && !state.isDaily ? 'بانتظار قائد الغرفة يبدأ جولة الثأر...' : '',
        })}
      </div>
    </section>
  `;
}
