import { isGameOver, standings } from '../engine/tournament.js';
import { icon } from './icons.js';
import { escapeHtml } from './effects.js';

const GAMES = [
  { id: 'quiz', label: 'أسئلة', flag: null },
  { id: 'ml', label: 'مين فينا؟', flag: 'isMostLikely' },
  { id: 'spy', label: 'الجاسوس', flag: 'isSpy' },
  { id: 'taboo', label: 'الممنوعة', flag: 'isTaboo' },
];

export function gameFlags(id) {
  const chosen = GAMES.find((g) => g.id === id);
  if (!chosen) return null;
  return { isSpy: false, isTaboo: false, isMostLikely: false, isKids: false, isEnglish: false, [chosen.flag || 'isSpy']: Boolean(chosen.flag) };
}

const button = (action, label, cls, extra = '') => `<button type="button" class="btn btn-sm ${cls}" data-action="${action}" ${extra}><span>${label}</span></button>`;

export function renderTournamentPanel(s) {
  if (s.playMode !== 'online' || s.isVip || s.isDaily) return '';
  const inLobby = s.screen === 'lobby';
  if (!inLobby && !isGameOver(s)) return '';
  const t = s.tournament;
  const host = s.role === 'host' && !s.isDisplay;
  if (!t) {
    return inLobby && host ? button('tourney-start', 'ابدأ بطولة السهرة 🏆', 'btn-gold') : '';
  }
  const rows = standings(t);
  // By points, not by name: two friends can share a name
  const leads = (r) => r.points > 0 && r.points === rows[0].points;
  const champions = rows.filter(leads).map((r) => r.name);
  const active = GAMES.find((g) => g.flag && s[g.flag])?.id || 'quiz';
  return `
    <div class="panel stack-sm rm-tourney">
      <div class="row-between">
        <span class="pill is-gold">${icon('trophy', 14)} <span>بطولة السهرة</span></span>
        <span class="field-label">لعبنا: ${t.games}</span>
      </div>
      ${t.over && champions.length ? `<h2 class="hero-title rm-champion" style="font-size:1.5rem;text-align:center">👑 بطل السهرة: <span>${escapeHtml(champions.join(' و '))}</span></h2>` : ''}
      ${rows.map((r, i) => `
        <div class="leaderboard-row ${leads(r) ? 'is-first' : ''}">
          <strong>${i + 1}. ${escapeHtml(r.name)}</strong>
          <div style="display:flex;align-items:center;gap:8px">
            ${!t.over && r.last ? `<span class="pill tabular">+${r.last}</span>` : ''}
            <strong class="tabular" style="color:var(--accent-gold-bright)">${r.points}</strong>
          </div>
        </div>
      `).join('') || '<p class="hero-sub" style="text-align:center">ابدؤوا أول لعبة لتظهر النقاط</p>'}
      ${host && inLobby && !t.over ? `
        <span class="field-label">اللعبة التالية</span>
        <div style="display:flex;flex-wrap:wrap;gap:6px">
          ${GAMES.map((g) => button('tourney-game', g.label, active === g.id ? 'btn-primary' : 'btn-ghost', `data-game="${g.id}" aria-pressed="${active === g.id}"`)).join('')}
        </div>
      ` : ''}
      ${host ? `
        <div style="display:flex;flex-wrap:wrap;gap:6px">
          ${!inLobby && !t.over ? button('back-lobby', 'اللعبة التالية ←', 'btn-primary') : ''}
          ${!t.over && t.games > 0 ? button('tourney-finish', 'توّجوا البطل', 'btn-gold') : ''}
          ${button('tourney-stop', t.over ? 'إغلاق البطولة' : 'إلغاء البطولة', 'btn-ghost')}
        </div>
      ` : ''}
    </div>
  `;
}
