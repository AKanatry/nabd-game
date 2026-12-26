// Dedicated International English Trivia Bank (15,276 deduplicated OpenTriviaQA MCQs)
// Lazy-loaded on demand from ./data/english-bank.json so Arabic mode stays zero-overhead!

import { sessionMemory } from '../engine/sessionMemory.js';
import { DATA_VERSION } from '../config/env.js';

export const ENG_CATEGORIES = [
  { id: 'en_all', title: 'All Mix (شامل)', icon: 'sparkles' },
  { id: 'en_movies_tv', title: 'Movies & TV', icon: 'film' },
  { id: 'en_sports', title: 'Sports', icon: 'trophy' },
  { id: 'en_music', title: 'Music', icon: 'volumeOn' },
  { id: 'en_gaming', title: 'Video Games', icon: 'zap' },
  { id: 'en_science', title: 'Science & Tech', icon: 'cpu' },
  { id: 'en_world', title: 'World & Geography', icon: 'globe' },
  { id: 'en_history', title: 'History & Lit', icon: 'landmark' },
  { id: 'en_animals', title: 'Animals & Nature', icon: 'compass' },
  { id: 'en_general', title: 'Brain & General', icon: 'brain' },
];

export const ENG_CAT_MAP = Object.fromEntries(ENG_CATEGORIES.map((c) => [c.id, c]));

// Instant fallback mini-bank while english-bank.json finishes downloading (~0.3s)
const FALLBACK_ENGLISH = [
  ['enf1', 'en_science', 'Which planet is known as the Red Planet?', 'Mars', ['Venus', 'Jupiter', 'Saturn']],
  ['enf2', 'en_world', 'What is the capital city of Japan?', 'Tokyo', ['Kyoto', 'Osaka', 'Seoul']],
  ['enf3', 'en_movies_tv', 'Who directed the sci-fi thriller "Inception"?', 'Christopher Nolan', ['Steven Spielberg', 'James Cameron', 'Ridley Scott']],
  ['enf4', 'en_sports', 'Which country won the 2022 FIFA World Cup?', 'Argentina', ['France', 'Brazil', 'Croatia']],
  ['enf5', 'en_animals', 'Which marine animal is famous for having three hearts?', 'Octopus', ['Dolphin', 'Great White Shark', 'Blue Whale']],
  ['enf6', 'en_history', 'In which year did the Berlin Wall fall?', '1989', ['1985', '1991', '1979']],
  ['enf7', 'en_gaming', 'What is the best-selling video game of all time?', 'Minecraft', ['Grand Theft Auto V', 'Tetris', 'Fortnite']],
  ['enf8', 'en_music', 'Which classical composer wrote the Fifth Symphony?', 'Ludwig van Beethoven', ['Wolfgang Mozart', 'Johann Sebastian Bach', 'Frédéric Chopin']],
  ['enf9', 'en_science', 'What is the chemical symbol for Gold?', 'Au', ['Ag', 'Gd', 'Go']],
  ['enf10', 'en_world', 'Which is the largest ocean on Earth?', 'Pacific Ocean', ['Atlantic Ocean', 'Indian Ocean', 'Arctic Ocean']],
].map(([id, engCat, text, answer, distractors]) => ({
  id,
  cat: 'english',
  engCat,
  type: 'trivia',
  text,
  answer,
  options: [answer, ...distractors],
}));

let englishBank = [];
let englishPromise = null;

function shuffleArr(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function isEnglishBankLoaded() {
  return englishBank.length > 0;
}

export function loadEnglishBank() {
  if (englishBank.length > 0) return Promise.resolve(englishBank.length);
  if (englishPromise) return englishPromise;
  englishPromise = fetch(`./data/english-bank.json?v=${encodeURIComponent(DATA_VERSION)}`)
    .then((r) => (r.ok ? r.json() : []))
    .then((tuples) => {
      if (Array.isArray(tuples) && tuples.length > 0) {
        englishBank = tuples.map(([id, engCat, text, answer, distractors, diff]) => ({
          id,
          cat: 'english',
          engCat,
          diff: diff === 'easy' || diff === 'hard' ? diff : 'medium',
          type: 'trivia',
          text,
          answer,
          options: [answer, ...distractors],
        }));
        return englishBank.length;
      }
      englishPromise = null;
      return 0;
    })
    .catch(() => {
      englishPromise = null;
      return 0;
    });
  return englishPromise;
}

const PIN_LAST_EN_RE = /^(?:all of (?:these|the above)|none of (?:these|the above)|both of (?:these|the above))/i;

function shuffleOptionsSmartEn(options) {
  if (!Array.isArray(options) || options.length < 2) return options;
  const normal = [];
  const pinned = [];
  for (const o of options) {
    if (PIN_LAST_EN_RE.test(String(o || '').trim())) pinned.push(o);
    else normal.push(o);
  }
  return [...shuffleArr(normal), ...pinned];
}

export function buildEnglishDeck(engCat = 'en_all', count = 10, difficulty = 'all') {
  const source = englishBank.length > 0 ? englishBank : FALLBACK_ENGLISH;
  let pool = !engCat || engCat === 'en_all'
    ? source
    : source.filter((q) => q.engCat === engCat);

  if (difficulty && difficulty !== 'all') {
    const matching = pool.filter((q) => q.diff === difficulty);
    if (matching.length >= count) pool = matching;
    else if (matching.length > 0) pool = [...matching, ...pool.filter((q) => q.diff !== difficulty)];
  }

  const effectivePool = pool.length > 0 ? pool : source;
  const { unseen, previouslySeen } = sessionMemory.getUnseenFirst(effectivePool);

  let ordered;
  if (!engCat || engCat === 'en_all') {
    const subCats = ENG_CATEGORIES.filter((c) => c.id !== 'en_all').map((c) => c.id);
    const buckets = new Map(subCats.map((c) => [c, []]));
    const cursors = new Map(subCats.map((c) => [c, 0]));
    for (const q of shuffleArr(unseen)) {
      if (buckets.has(q.engCat)) buckets.get(q.engCat).push(q);
    }
    for (const q of previouslySeen) {
      if (buckets.has(q.engCat)) buckets.get(q.engCat).push(q);
    }
    ordered = [];
    const order = shuffleArr(subCats);
    let added = true;
    while (added && ordered.length < count * 3) {
      added = false;
      for (const c of order) {
        const list = buckets.get(c);
        const idx = cursors.get(c);
        if (list && idx < list.length) {
          ordered.push(list[idx]);
          cursors.set(c, idx + 1);
          added = true;
        }
      }
    }
  } else {
    ordered = [...shuffleArr(unseen), ...previouslySeen];
  }

  const picked = [];
  const usedIds = new Set();
  for (let i = 0; i < ordered.length && picked.length < count; i++) {
    const raw = ordered[i];
    if (usedIds.has(raw.id)) continue;
    usedIds.add(raw.id);
    picked.push({
      ...raw,
      options: raw.options ? shuffleOptionsSmartEn(raw.options) : undefined,
      wildcard: null,
    });
  }

  if (picked.length >= 3) {
    picked[picked.length - 1].wildcard = 'double';
  }

  sessionMemory.markSeen(picked.map((q) => q.id));
  return picked;
}
