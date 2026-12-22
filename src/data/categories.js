import { SPORTS_HISTORY_QUESTIONS } from './qSportsHistory.js';
import { RELIGION_FIGURES_QUESTIONS } from './qReligionFigures.js';
import { SERIES_SCIENCE_QUESTIONS } from './qSeriesScience.js';
import { SOCIAL_PARTY_QUESTIONS } from './qSocialParty.js';
import { OPEN_DATASET_QUESTIONS } from './qOpenDataset.js';
import { COMPETITIVE_QUESTIONS } from './qCompetitive.js';
import { generateProceduralPool } from './qProcedural.js';
import { sessionMemory } from '../engine/sessionMemory.js';

export const CATEGORIES = [
  { id: 'all', title: 'كوكتيل شامل', icon: 'sparkles' },
  { id: 'sports', title: 'رياضة', icon: 'trophy' },
  { id: 'social', title: 'اجتماعي وشلة', icon: 'users' },
  { id: 'history', title: 'تاريخ', icon: 'landmark' },
  { id: 'religion', title: 'ديني وإسلامي', icon: 'moon' },
  { id: 'politics', title: 'سياسة وعالم', icon: 'globe' },
  { id: 'figures', title: 'شخصيات ومشاهير', icon: 'award' },
  { id: 'series', title: 'مسلسلات وأفلام', icon: 'film' },
  { id: 'science', title: 'علوم وتقنية', icon: 'cpu' },
  { id: 'geography', title: 'جغرافيا ودول', icon: 'compass' },
  { id: 'riddles', title: 'ألغاز وذكاء', icon: 'brain' },
  { id: 'party', title: 'مواقف وجرأة', icon: 'flame' },
];

export const CAT_MAP = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));

export const MODE_BADGES = {
  trivia: 'سؤال معرفة',
  who: 'تصويت الشلة',
  poll: 'توافق الشلة',
  open: 'صراحة الشلة',
};

export const WILDCARDS = {
  double: { id: 'double', label: 'جولة الدبل ×2 نقاط', multiplier: 2, timeOverride: null },
  lightning: { id: 'lightning', label: 'جولة البرق السريع (9ث!)', multiplier: 1.5, timeOverride: 9 },
};

export function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function getFullQuestionPool() {
  const combined = [
    ...SPORTS_HISTORY_QUESTIONS,
    ...RELIGION_FIGURES_QUESTIONS,
    ...SERIES_SCIENCE_QUESTIONS,
    ...SOCIAL_PARTY_QUESTIONS,
    ...COMPETITIVE_QUESTIONS,
    ...OPEN_DATASET_QUESTIONS,
    ...generateProceduralPool(),
  ];

  // Deduplicate by normalized question text so no duplicate ever leaks across datasets
  const seenText = new Set();
  return combined.filter((q) => {
    const key = String(q.text || '').replace(/[؟?!.,\s]+/g, '').trim();
    if (!key || seenText.has(key)) return false;
    seenText.add(key);
    return true;
  });
}

export function getPoolStats(selectedCats = ['all']) {
  const pool = filterByCategories(getFullQuestionPool(), selectedCats);
  const { unseen } = sessionMemory.getUnseenFirst(pool);
  return { total: pool.length, unseen: unseen.length };
}

function filterByCategories(pool, selectedCats) {
  if (!selectedCats || !selectedCats.length || selectedCats.includes('all')) {
    return pool;
  }
  const set = new Set(selectedCats);
  return pool.filter((q) => set.has(q.cat));
}

export function buildFreshDeck(selectedCats = ['all'], count = 10) {
  const pool = filterByCategories(getFullQuestionPool(), selectedCats);
  const { unseen, previouslySeen } = sessionMemory.getUnseenFirst(pool);

  // Always prioritize unseen questions first; shuffle unseen randomly
  const ordered = [...shuffle(unseen), ...previouslySeen];

  // Ensure diverse categories and limit open-text prompts to max 2 per session
  const picked = [];
  const usedIds = new Set();
  let openCount = 0;
  let lastCat = '';

  const candidates = [...ordered];
  while (picked.length < count && candidates.length > 0) {
    // Prefer a question from a different category than the previous one when available
    let idx = candidates.findIndex(
      (q) => !usedIds.has(q.id) && q.cat !== lastCat && (q.type !== 'open' || openCount < 2)
    );
    if (idx === -1) {
      idx = candidates.findIndex(
        (q) => !usedIds.has(q.id) && (q.type !== 'open' || openCount < 2)
      );
    }
    if (idx === -1) break;

    const [raw] = candidates.splice(idx, 1);
    usedIds.add(raw.id);
    if (raw.type === 'open') openCount++;
    lastCat = raw.cat;

    // Shuffle option order EVERY session so answers can never be memorized by position!
    const prepared = {
      ...raw,
      options: raw.options ? shuffle(raw.options) : undefined,
      wildcard: null,
    };

    picked.push(prepared);
  }

  // Sprinkle exciting Wildcard Modifiers on ~25% of non-open rounds (never round 1)
  for (let i = 1; i < picked.length; i++) {
    const q = picked[i];
    if (q.type === 'open') continue;
    const roll = Math.random();
    if (i === picked.length - 1 || roll < 0.14) {
      q.wildcard = 'double';
    } else if (roll < 0.24 && q.type === 'trivia') {
      q.wildcard = 'lightning';
    }
  }

  // Record these IDs immediately in persistent session memory so next session is 100% fresh!
  sessionMemory.markSeen(picked.map((q) => q.id));

  return picked;
}
