// Night tournament: several games in one online room, placement points added up.
// The host keeps the tally and publishes it; everyone else only displays it.
const PLACE_POINTS = [10, 7, 5];
const OTHER_PLACE = 3;

export function isGameOver(s) {
  if (s.screen === 'summary') return true;
  if (s.screen !== 'play') return false;
  return Boolean((s.isSpy && s.spyState?.phase === 'result') || (s.isTaboo && s.tabooState?.phase === 'done'));
}

const teamPoints = (players, red, gold) => players.map((p) => {
  const mine = p.team === 'gold' ? gold : red;
  const theirs = p.team === 'gold' ? red : gold;
  return [p, mine > theirs ? 7 : (mine < theirs ? 3 : 5)];
});

// Placement points keep games with very different score scales worth the same
export function pointsForGame(s) {
  const players = s.players;
  if (s.isSpy) {
    const spies = new Set(s.spyState?.spyIds || []);
    const spyWon = s.spyState?.winner === 'spy';
    return players.map((p) => [p, spies.has(p.id) === spyWon ? (spyWon ? 10 : 7) : 2]);
  }
  if (s.isTaboo) return teamPoints(players, s.tabooState?.redScore || 0, s.tabooState?.goldScore || 0);
  if (s.gameMode === 'teams') {
    const total = (team) => players.filter((p) => (p.team === 'gold') === (team === 'gold')).reduce((n, p) => n + (p.score || 0), 0);
    return teamPoints(players, total('red'), total('gold'));
  }
  // Survival ranks the living above the eliminated, whatever their score
  const rank = (p) => (s.gameMode === 'survival' && p.eliminated ? 0 : 1e9) + (p.score || 0);
  return players.map((p) => {
    const above = players.filter((o) => rank(o) > rank(p)).length;
    return [p, p.score > 0 ? (PLACE_POINTS[above] ?? OTHER_PLACE) : 0];
  });
}

export const newTournament = () => ({ games: 0, scores: {}, pending: false, over: false });

// Returns a new tournament when something changed, otherwise null
export function trackGame(s) {
  const t = s.tournament;
  if (!t || t.over) return null;
  if (isGameOver(s)) {
    if (!t.pending) return null;
    const scores = { ...t.scores };
    for (const [p, points] of pointsForGame(s)) {
      scores[p.id] = { name: p.name, points: (scores[p.id]?.points || 0) + points, last: points };
    }
    return { ...t, games: t.games + 1, scores, pending: false };
  }
  return s.screen === 'play' && !t.pending ? { ...t, pending: true } : null;
}

export function standings(t) {
  return Object.values(t?.scores || {}).sort((a, b) => b.points - a.points);
}

export function sanitizeTournament(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const num = (v) => Math.max(0, Math.min(100000, Math.round(Number(v) || 0)));
  const scores = {};
  for (const [id, v] of Object.entries(raw.scores || {}).slice(0, 24)) {
    scores[String(id).slice(0, 48)] = { name: String(v?.name || '').slice(0, 18), points: num(v?.points), last: num(v?.last) };
  }
  return { games: num(raw.games), scores, pending: Boolean(raw.pending), over: Boolean(raw.over) };
}
