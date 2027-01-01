// Remembers finished multi-player matches on this device so the group can compare wins over time
import { STORAGE_PREFIX } from '../config/env.js';

const KEY = `${STORAGE_PREFIX}group_history_v1`;
const MAX_MATCHES = 100;

export function loadMatches() {
  try {
    const list = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

export function recordGroupMatch(players, at = Date.now()) {
  if (!Array.isArray(players) || players.length < 2) return;
  const scores = players.map((p) => ({ name: String(p.name || '').slice(0, 18), score: Number(p.score) || 0 }));
  const top = Math.max(...scores.map((p) => p.score));
  if (top <= 0) return;
  const winners = scores.filter((p) => p.score === top).map((p) => p.name);
  const list = [{ at, scores, winners }, ...loadMatches()].slice(0, MAX_MATCHES);
  try { localStorage.setItem(KEY, JSON.stringify(list)); } catch {}
}

export function getLeaderboard() {
  const table = new Map();
  for (const match of loadMatches()) {
    for (const p of match.scores || []) {
      const row = table.get(p.name) || { name: p.name, played: 0, wins: 0, points: 0 };
      row.played += 1;
      row.points += p.score;
      if (match.winners?.includes(p.name)) row.wins += 1;
      table.set(p.name, row);
    }
  }
  return [...table.values()].sort((a, b) => b.wins - a.wins || b.points - a.points);
}

export function clearGroupHistory() {
  try { localStorage.removeItem(KEY); } catch {}
}
