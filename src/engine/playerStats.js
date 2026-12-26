// Persistent Local Player Statistics, XP Rank Ladder & Unlockable Achievement Badges
import { STORAGE_PREFIX } from '../config/env.js';

const STATS_KEY = `${STORAGE_PREFIX}player_stats_v1`;

export const RANKS = [
  { id: 'rookie', title: 'مبتدئ الشلة', minXp: 0, color: '#94A3B8' },
  { id: 'rising', title: 'نجم صاعد', minXp: 250, color: '#38BDF8' },
  { id: 'pro', title: 'محترف التحدي', minXp: 700, color: '#10B981' },
  { id: 'expert', title: 'خبير السهرات', minXp: 1500, color: '#A855F7' },
  { id: 'master', title: 'عبقري الشلة', minXp: 3000, color: '#F59E0B' },
  { id: 'legend', title: 'أسطورة شلتنا', minXp: 5500, color: '#F43F5E' },
];

export const ACHIEVEMENTS = [
  { id: 'first_win', title: 'أول انتصار', desc: 'حقق الفوز في أول جلسة لك', icon: 'trophy' },
  { id: 'sniper', title: 'القنّاص', desc: 'أجب بشكل صحيح 100% في جلسة', icon: 'target' },
  { id: 'streak_5', title: 'سلسلة نارية', desc: 'حقق 5 إجابات صحيحة متتالية', icon: 'flame' },
  { id: 'buzzer_ace', title: 'أسرع جرس', desc: 'اكسب جولة في طور الجرس السريع', icon: 'bell' },
  { id: 'survival_king', title: 'الناجي الأخير', desc: 'فُز في طور البقاء (3 قلوب)', icon: 'heart' },
  { id: 'daily_hero', title: 'بطل اليوم', desc: 'أكمل تحدي اليوم العالمي', icon: 'calendar' },
  { id: 'spy_hunter', title: 'كاشف الجاسوس', desc: 'العب جولة في لعبة الجاسوس', icon: 'eye' },
  { id: 'veteran', title: 'عميد الشلة', desc: 'العب 10 جلسات مكتملة', icon: 'crown' },
];

function createDefaultStats() {
  return {
    xp: 0,
    matches: 0,
    wins: 0,
    totalCorrect: 0,
    totalQuestions: 0,
    bestStreak: 0,
    bestScore: 0,
    catCorrect: {},
    unlocked: [],
    lastUpdated: 0,
  };
}

export function loadPlayerStats() {
  try {
    const raw = JSON.parse(localStorage.getItem(STATS_KEY) || 'null');
    if (raw && typeof raw === 'object') {
      return { ...createDefaultStats(), ...raw };
    }
  } catch {}
  return createDefaultStats();
}

export function savePlayerStats(stats) {
  try {
    localStorage.setItem(STATS_KEY, JSON.stringify({ ...stats, lastUpdated: Date.now() }));
  } catch {}
}

export function getRankInfo(xp = 0) {
  let current = RANKS[0];
  let next = RANKS[1] || null;
  for (let i = 0; i < RANKS.length; i++) {
    if (xp >= RANKS[i].minXp) {
      current = RANKS[i];
      next = RANKS[i + 1] || null;
    }
  }
  const progress = next
    ? Math.min(100, Math.round(((xp - current.minXp) / (next.minXp - current.minXp)) * 100))
    : 100;
  return { current, next, progress };
}

export function getStrongestCategory(catCorrect = {}) {
  let best = null;
  let max = 0;
  for (const [cat, count] of Object.entries(catCorrect)) {
    if (count > max) {
      max = count;
      best = cat;
    }
  }
  return best;
}

export function recordMatchStats({
  won = false,
  score = 0,
  correctCount = 0,
  totalQuestions = 0,
  bestStreak = 0,
  gameMode = 'classic',
  isDaily = false,
  isSpy = false,
  history = [],
  myId = '',
}) {
  const stats = loadPlayerStats();
  stats.matches += 1;
  if (won) stats.wins += 1;
  stats.totalCorrect += Math.max(0, correctCount);
  stats.totalQuestions += Math.max(0, totalQuestions);
  stats.bestStreak = Math.max(stats.bestStreak, bestStreak || 0);
  stats.bestScore = Math.max(stats.bestScore, score || 0);

  const earnedXp = (won ? 120 : 50) + correctCount * 20 + (isDaily ? 60 : 0);
  stats.xp += earnedXp;

  if (Array.isArray(history)) {
    for (const h of history) {
      if (h?.cat && h?.perPlayer?.[myId]?.won) {
        stats.catCorrect[h.cat] = (stats.catCorrect[h.cat] || 0) + 1;
      }
    }
  }

  const unlockSet = new Set(stats.unlocked || []);
  const newlyUnlocked = [];
  const grant = (id) => {
    if (!unlockSet.has(id)) {
      unlockSet.add(id);
      const badge = ACHIEVEMENTS.find((a) => a.id === id);
      if (badge) newlyUnlocked.push(badge);
    }
  };

  const triviaTotal = Array.isArray(history) ? history.filter((h) => h?.type === 'trivia').length : totalQuestions;
  if (won) grant('first_win');
  if (triviaTotal >= 5 && correctCount >= triviaTotal) grant('sniper');
  if (stats.bestStreak >= 5) grant('streak_5');
  if (gameMode === 'buzzer' && correctCount >= 1) grant('buzzer_ace');
  if (gameMode === 'survival' && won) grant('survival_king');
  if (isDaily) grant('daily_hero');
  if (isSpy) grant('spy_hunter');
  if (stats.matches >= 10) grant('veteran');

  stats.unlocked = [...unlockSet];
  savePlayerStats(stats);
  return { stats, earnedXp, newlyUnlocked };
}
