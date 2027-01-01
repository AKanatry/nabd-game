import { SPORTS_HISTORY_QUESTIONS } from './qSportsHistory.js';
import { RELIGION_FIGURES_QUESTIONS } from './qReligionFigures.js';
import { SERIES_SCIENCE_QUESTIONS } from './qSeriesScience.js';
import { SOCIAL_PARTY_QUESTIONS } from './qSocialParty.js';
import { OPEN_DATASET_QUESTIONS } from './qOpenDataset.js';
import { COMPETITIVE_QUESTIONS } from './qCompetitive.js';
import { generateProceduralPool } from './qProcedural.js';
import { sessionMemory } from '../engine/sessionMemory.js';
import { DATA_VERSION } from '../config/env.js';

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
  { id: 'party', title: 'مواقف وتحديات', icon: 'flame' },
];

export const CAT_MAP = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));

export const MODE_BADGES = {
  trivia: 'سؤال معرفة',
  who: 'تصويت الشلة',
  poll: 'توافق الشلة',
  open: 'صراحة الشلة',
  number: 'الأقرب يفوز',
};

export const DIFFICULTIES = [
  { id: 'all', title: 'متنوع', icon: 'sparkles' },
  { id: 'easy', title: 'سهل', icon: 'smile' },
  { id: 'medium', title: 'متوسط', icon: 'target' },
  { id: 'hard', title: 'صعب', icon: 'flame' },
];

export const DIFF_LABELS = {
  easy: 'سهل',
  medium: 'متوسط',
  hard: 'صعب',
};

export const TIMER_OPTIONS = [10, 15, 20, 30, 45];

export const WILDCARDS = {
  double: { id: 'double', label: 'جولة الدبل ×2 نقاط', multiplier: 2, timeOverride: null },
  lightning: { id: 'lightning', label: 'جولة البرق السريع (9ث!)', multiplier: 1.5, timeOverride: 9 },
};

let megaBankQuestions = [];
let cachedPool = null;

function normalizeArabicKey(str) {
  return String(str || '')
    .replace(/[\u064B-\u065F\u0670]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/[؟?!.,\s]+/g, '')
    .trim();
}

export function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const PIN_LAST_OPT_RE = /^(?:جميع ما (?:ذكر|سبق|ورد|تقدم)|كل ما (?:سبق|ذكر|ورد|تقدم)|لا شيء مما (?:سبق|ذكر)|جميع الإجابات|كل الإجابات|جميع الأجوبة|كل الأجوبة|all of (?:these|the above)|none of (?:these|the above))/i;

export function shuffleOptionsSmart(options) {
  if (!Array.isArray(options) || options.length < 2) return options;
  const normal = [];
  const pinned = [];
  for (const o of options) {
    if (PIN_LAST_OPT_RE.test(String(o || '').trim())) pinned.push(o);
    else normal.push(o);
  }
  return [...shuffle(normal), ...pinned];
}

// The large Arabic bank is split per category and fetched only when a match needs it
export const BANK_PARTS = ['figures', 'geography', 'history', 'politics', 'religion', 'riddles', 'science', 'series', 'social', 'sports'];

export function bankPartUrl(cat) {
  return `./data/mega/${cat}.json?v=${encodeURIComponent(DATA_VERSION)}`;
}

const partPromises = new Map();

function loadBankPart(cat) {
  if (!partPromises.has(cat)) {
    partPromises.set(cat, fetch(bankPartUrl(cat))
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('bank'))))
      .then((tuples) => {
        megaBankQuestions = megaBankQuestions.concat(tuples.map(([id, qCat, text, answer, distractors, diff]) => ({
          id,
          cat: qCat,
          type: 'trivia',
          text,
          answer,
          options: [answer, ...distractors],
          diff: diff === 'easy' || diff === 'hard' ? diff : 'medium',
        })));
        cachedPool = null;
      })
      .catch(() => { partPromises.delete(cat); }));
  }
  return partPromises.get(cat);
}

export function loadMegaBank(selectedCats = ['all']) {
  const wanted = !selectedCats?.length || selectedCats.includes('all')
    ? BANK_PARTS
    : BANK_PARTS.filter((cat) => selectedCats.includes(cat));
  return Promise.all(wanted.map(loadBankPart)).then(() => megaBankQuestions.length);
}

function inferStaticDifficulty(q) {
  if (q.diff === 'easy' || q.diff === 'medium' || q.diff === 'hard') return q.diff;
  if (q.type === 'who' || q.type === 'poll' || q.type === 'open') return 'easy';
  const id = String(q.id || '');
  if (id.startsWith('proc-cap-') || id.startsWith('proc-lm-')) return 'easy';
  if (id.startsWith('proc-cur-') || id.startsWith('proc-el-')) return 'medium';
  if (id.startsWith('proc-math-') || id.startsWith('proc-wc') || id.startsWith('proc-inv-')) return 'hard';
  const len = String(q.text || '').length;
  if (/\d{4}|معاهدة|قانون|نظرية|دبلوماسي|الكروموسوم|الهيموغلوبين/.test(q.text || '')) return 'hard';
  if (len <= 44) return 'easy';
  if (len >= 72) return 'hard';
  return 'medium';
}

export function getFullQuestionPool() {
  if (cachedPool) return cachedPool;

  const combined = [
    ...SPORTS_HISTORY_QUESTIONS,
    ...RELIGION_FIGURES_QUESTIONS,
    ...SERIES_SCIENCE_QUESTIONS,
    ...SOCIAL_PARTY_QUESTIONS,
    ...COMPETITIVE_QUESTIONS,
    ...OPEN_DATASET_QUESTIONS,
    ...generateProceduralPool(),
    ...megaBankQuestions,
  ];

  const seenText = new Set();
  cachedPool = [];
  for (let i = 0; i < combined.length; i++) {
    const q = combined[i];
    const key = normalizeArabicKey(q.text);
    if (!key || seenText.has(key)) continue;
    seenText.add(key);
    cachedPool.push(q.diff ? q : { ...q, diff: inferStaticDifficulty(q) });
  }
  return cachedPool;
}

function filterByCategories(pool, selectedCats) {
  if (!selectedCats || !selectedCats.length || selectedCats.includes('all')) {
    return pool;
  }
  const set = new Set(selectedCats);
  const filtered = pool.filter((q) => set.has(q.cat));
  return filtered.length ? filtered : pool;
}

export function getPoolStats(selectedCats = ['all']) {
  const pool = filterByCategories(getFullQuestionPool(), selectedCats);
  let unseen = 0;
  for (let i = 0; i < pool.length; i++) {
    if (!sessionMemory.hasSeen(pool[i].id)) unseen++;
  }
  return { total: pool.length, unseen };
}

// Stratified O(count) cursor sampling so "كوكتيل شامل" builds instantaneously with rich category variety!
function buildBalancedCandidates(unseen, previouslySeen, selectedCats, maxNeeded = 120) {
  const isAll = !selectedCats || !selectedCats.length || selectedCats.includes('all');
  const activeCats = isAll
    ? CATEGORIES.filter((c) => c.id !== 'all').map((c) => c.id)
    : selectedCats;

  if (activeCats.length <= 1) {
    return [...shuffle(unseen), ...previouslySeen];
  }

  const buckets = new Map();
  const cursors = new Map();
  for (const cat of activeCats) {
    buckets.set(cat, []);
    cursors.set(cat, 0);
  }
  for (const q of shuffle(unseen)) {
    if (buckets.has(q.cat)) buckets.get(q.cat).push(q);
  }
  for (const q of previouslySeen) {
    if (buckets.has(q.cat)) buckets.get(q.cat).push(q);
  }

  const interleaved = [];
  const catOrder = shuffle(activeCats);
  let added = true;
  while (added && interleaved.length < maxNeeded) {
    added = false;
    for (const cat of catOrder) {
      const list = buckets.get(cat);
      const idx = cursors.get(cat);
      if (list && idx < list.length) {
        interleaved.push(list[idx]);
        cursors.set(cat, idx + 1);
        added = true;
        if (interleaved.length >= maxNeeded) break;
      }
    }
  }
  return interleaved;
}

export function buildFreshDeck(selectedCats = ['all'], count = 10, difficulty = 'all', playerCount = 2) {
  let pool = filterByCategories(getFullQuestionPool(), selectedCats);
  if (playerCount < 2) {
    pool = pool.filter((q) => q.type !== 'who');
  }
  if (difficulty && difficulty !== 'all') {
    const matching = pool.filter((q) => q.diff === difficulty);
    if (matching.length >= count) {
      pool = matching;
    } else if (matching.length > 0) {
      // Strictly prioritize matching difficulty first if a niche category has fewer than `count`
      const rest = pool.filter((q) => q.diff !== difficulty);
      pool = [...matching, ...rest];
    }
  }
  const { unseen, previouslySeen } = sessionMemory.getUnseenFirst(pool);
  const candidates = buildBalancedCandidates(unseen, previouslySeen, selectedCats, Math.max(count * 6, 90));

  const picked = [];
  const usedIds = new Set();
  const usedNorm = new Set();
  let openCount = 0;

  for (let i = 0; i < candidates.length && picked.length < count; i++) {
    const raw = candidates[i];
    if (usedIds.has(raw.id)) continue;
    const norm = normalizeArabicKey(raw.text);
    if (usedNorm.has(norm)) continue;
    if (raw.type === 'open' && openCount >= 2) continue;

    usedIds.add(raw.id);
    usedNorm.add(norm);
    if (raw.type === 'open') openCount++;

    picked.push({
      ...raw,
      options: raw.options ? shuffleOptionsSmart(raw.options) : undefined,
      wildcard: null,
    });
  }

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

  sessionMemory.markSeen(picked.map((q) => q.id));
  return picked;
}
