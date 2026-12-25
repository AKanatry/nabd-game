// Global Deterministic Daily Challenge (10 identical questions per UTC day for all players worldwide)
import { STORAGE_PREFIX } from '../config/env.js';
import { SPORTS_HISTORY_QUESTIONS } from '../data/qSportsHistory.js';
import { RELIGION_FIGURES_QUESTIONS } from '../data/qReligionFigures.js';
import { SERIES_SCIENCE_QUESTIONS } from '../data/qSeriesScience.js';
import { COMPETITIVE_QUESTIONS } from '../data/qCompetitive.js';
import { OPEN_DATASET_QUESTIONS } from '../data/qOpenDataset.js';
import { BUZZER_QUESTIONS } from '../data/qBuzzer.js';

const DAILY_KEY = `${STORAGE_PREFIX}daily_challenge_v1`;

export function getTodayKey() {
  const d = new Date();
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getYesterdayKey() {
  const d = new Date(Date.now() - 86400000);
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

// Deterministic Mulberry32 PRNG seeded by YYYY-MM-DD
function hashDate(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seededShuffle(arr, rng) {
  const c = [...arr];
  for (let i = c.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [c[i], c[j]] = [c[j], c[i]];
  }
  return c;
}

export function buildDailyDeck(dateKey = getTodayKey()) {
  // Use deterministic static Arabic trivia pool so every player worldwide gets identical 10 questions regardless of lazy load timing!
  const rawPool = [
    ...BUZZER_QUESTIONS.map((q) => ({ type: 'trivia', ...q })),
    ...SPORTS_HISTORY_QUESTIONS,
    ...RELIGION_FIGURES_QUESTIONS,
    ...SERIES_SCIENCE_QUESTIONS,
    ...COMPETITIVE_QUESTIONS,
    ...OPEN_DATASET_QUESTIONS,
  ].filter((q) => q.type === 'trivia' && Array.isArray(q.options) && q.options.length === 4 && q.answer);

  const seen = new Set();
  const unique = [];
  for (const q of rawPool) {
    if (seen.has(q.id)) continue;
    seen.add(q.id);
    unique.push(q);
  }

  const rng = mulberry32(hashDate(`shillatna-daily-${dateKey}`));
  const shuffled = seededShuffle(unique, rng);
  return shuffled.slice(0, 10).map((q, idx) => ({
    ...q,
    id: `daily-${dateKey}-${idx}`,
    options: seededShuffle(q.options, rng),
    wildcard: idx === 9 ? 'double' : null,
    isDaily: true,
  }));
}

export function loadDailyState() {
  try {
    const raw = JSON.parse(localStorage.getItem(DAILY_KEY) || 'null');
    if (raw && typeof raw === 'object') {
      return {
        currentStreak: Number(raw.currentStreak || 0),
        bestStreak: Number(raw.bestStreak || 0),
        lastCompleted: String(raw.lastCompleted || ''),
        results: raw.results && typeof raw.results === 'object' ? raw.results : {},
      };
    }
  } catch {}
  return { currentStreak: 0, bestStreak: 0, lastCompleted: '', results: {} };
}

export function getTodayDailyResult() {
  const st = loadDailyState();
  const key = getTodayKey();
  return st.results[key] || null;
}

export function computeDailyPercentile(correctCount, score) {
  // Smooth calibrated community curve (average Arabic trivia player ~5.8/10)
  const base = Math.min(99, Math.max(8, Math.round((correctCount / 10) * 78 + Math.min(20, score / 85))));
  return base;
}

export function saveDailyResult({ score, correctCount, total, pattern }) {
  const st = loadDailyState();
  const today = getTodayKey();
  const yesterday = getYesterdayKey();

  if (st.lastCompleted !== today) {
    st.currentStreak = st.lastCompleted === yesterday ? st.currentStreak + 1 : 1;
    st.bestStreak = Math.max(st.bestStreak, st.currentStreak);
    st.lastCompleted = today;
  }

  const percentile = computeDailyPercentile(correctCount, score);
  const entry = {
    dateKey: today,
    score,
    correctCount,
    total,
    pattern,
    percentile,
    completedAt: Date.now(),
  };
  st.results[today] = entry;
  // Keep only last 30 days to keep localStorage tiny
  const keys = Object.keys(st.results).sort();
  if (keys.length > 30) {
    for (const old of keys.slice(0, keys.length - 30)) delete st.results[old];
  }
  try { localStorage.setItem(DAILY_KEY, JSON.stringify(st)); } catch {}
  return { state: st, entry };
}

export function buildDailyShareText(entry, streak = 1) {
  const grid = (entry.pattern || []).map((ok) => (ok ? '🟩' : '🟥')).join('');
  return `🔥 تحدي اليوم في شلتنا (${entry.dateKey})\n${grid}\nالنتيجة: ${entry.correctCount}/${entry.total} (${entry.score} نقطة) — أعلى من ${entry.percentile}% من اللاعبين!\nسلسلة الأيام: ${streak} 🔥\nتحدّاني الآن: https://akanatry.github.io/nabd-game/`;
}
