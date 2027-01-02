// Question and setting rules shared by the browser and the Durable Object, so both sides accept exactly the same data
export const GAME_MODES = ['classic', 'teams', 'survival', 'buzzer', 'closest'];
export const DIFFICULTY_IDS = ['all', 'easy', 'medium', 'hard'];
export const QUESTION_TYPES = ['trivia', 'who', 'poll', 'open', 'number'];
const ART_KEYS = ['candle', 'key', 'rain', 'silhouettes', 'flame', 'mask'];

export const oneOf = (list, value, fallback) => (list.includes(value) ? value : fallback);

export function cleanText(value, maxLen = 140) {
  return String(value ?? '').replace(/[\u0000-\u001F\u007F]/g, '').trim().slice(0, maxLen);
}

export function sanitizeQuestion(q, idx = 0) {
  const optional = (key, maxLen) => (q?.[key] ? cleanText(q[key], maxLen) : undefined);
  return {
    id: cleanText(q?.id || `q-${idx}`, 48),
    cat: cleanText(q?.cat || 'general', 24),
    kidsCat: optional('kidsCat', 24),
    engCat: optional('engCat', 24),
    mlCat: optional('mlCat', 24),
    vibe: optional('vibe', 24),
    diff: oneOf(['easy', 'medium', 'hard'], q?.diff, undefined),
    type: oneOf(QUESTION_TYPES, q?.type, 'trivia'),
    text: cleanText(q?.text, 260),
    answer: q?.answer !== undefined ? cleanText(q.answer, 140) : undefined,
    options: Array.isArray(q?.options) ? q.options.slice(0, 8).map((o) => cleanText(o, 140)) : undefined,
    unit: optional('unit', 24),
    placeholder: optional('placeholder', 80),
    author: optional('author', 24),
    art: oneOf(ART_KEYS, q?.art, undefined),
    artDesc: optional('artDesc', 160),
    wildcard: oneOf(['double', 'lightning'], q?.wildcard, null),
    isTieBreaker: Boolean(q?.isTieBreaker),
    isCompat: Boolean(q?.isCompat),
  };
}

const LIGHTNING_SECONDS = 9;
const BASE_SECONDS = { trivia: 15, who: 14, poll: 15, open: 35, number: 20 };

// `match` is either the server's match or the browser's game state: both use these field names
export function questionSeconds(match, q) {
  const custom = match.customTimerSec;
  if (!q) return custom || 15;
  if (custom > 0) return q.type === 'open' ? Math.max(custom, 25) : custom;
  if (match.gameMode === 'buzzer' && q.type === 'trivia') return 16;
  if (match.isKids || q.cat === 'kids') return 22;
  if (match.isEnglish || q.cat === 'english') return 18;
  if (q.wildcard === 'lightning') return LIGHTNING_SECONDS;
  return BASE_SECONDS[q.type] || 15;
}
