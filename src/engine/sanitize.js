// Everything that arrives over the room socket passes through here before it reaches the store
import { QUESTION_TYPES, cleanText, oneOf, sanitizeQuestion } from '../shared/question.js';

export { cleanText, oneOf, sanitizeQuestion };

const HEX_COLOR_RE = /^#[0-9a-fA-F]{6}$/;

export const flag = (value, fallback) => (typeof value === 'boolean' ? value : fallback);
export const plainObject = (value, fallback = {}) => (value && typeof value === 'object' && !Array.isArray(value) ? value : fallback);
export const idList = (value, fallback = []) => (Array.isArray(value) ? value.slice(0, 12).map((id) => cleanText(id, 140)) : fallback);

export function sanitizeSpectators(list, fallback = []) {
  if (!Array.isArray(list)) return fallback;
  return list.slice(0, 15).map((sp) => ({
    id: cleanText(sp?.id, 48),
    name: cleanText(sp?.name || 'متفرّج', 18),
    display: Boolean(sp?.display),
  }));
}

export function safeInt(val, fallback = 0, min = 0, max = 1000000) {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, Math.round(n)));
}

export function sanitizePlayers(list, fallback = []) {
  if (!Array.isArray(list)) return fallback;
  return list.slice(0, 12).map((p, idx) => ({
    id: cleanText(p?.id || `p-${idx}`, 48),
    name: cleanText(p?.name || `لاعب ${idx + 1}`, 18) || `لاعب ${idx + 1}`,
    color: HEX_COLOR_RE.test(String(p?.color || '')) ? p.color : '#F43F5E',
    isHost: Boolean(p?.isHost),
    team: p?.team === 'gold' ? 'gold' : 'red',
    hearts: safeInt(p?.hearts, 3, 0, 5),
    eliminated: Boolean(p?.eliminated),
    lifelines: {
      fifty: p?.lifelines?.fifty !== false,
      time: p?.lifelines?.time !== false,
      double: p?.lifelines?.double !== false,
    },
    vipSlotId: p?.vipSlotId ? cleanText(p.vipSlotId, 24) : null,
    vipLabel: p?.vipLabel ? cleanText(p.vipLabel, 28) : null,
    score: safeInt(p?.score, 0, 0, 1000000),
    streak: safeInt(p?.streak, 0, 0, 200),
    bestStreak: safeInt(p?.bestStreak, 0, 0, 200),
    correctCount: safeInt(p?.correctCount, 0, 0, 200),
    clutchCount: safeInt(p?.clutchCount, 0, 0, 200),
    totalSpeedMs: safeInt(p?.totalSpeedMs, 0, 0, 10000000),
    speedSamples: safeInt(p?.speedSamples, 0, 0, 200),
    spotlightCount: safeInt(p?.spotlightCount, 0, 0, 200),
  }));
}

export function sanitizeDeck(deck) {
  if (!Array.isArray(deck)) return [];
  return deck.slice(0, 40).map((q, idx) => sanitizeQuestion(q, idx));
}

export function sanitizeRoundResult(res) {
  if (!res || typeof res !== 'object') return null;
  const cleanPerPlayer = {};
  if (res.perPlayer && typeof res.perPlayer === 'object') {
    for (const [k, v] of Object.entries(res.perPlayer).slice(0, 16)) {
      cleanPerPlayer[cleanText(k, 48)] = {
        value: cleanText(v?.value ?? '', 140),
        label: cleanText(v?.label ?? 'لم يجب', 140),
        won: Boolean(v?.won),
        earned: safeInt(v?.earned, 0, 0, 10000),
        penalty: safeInt(v?.penalty, 0, 0, 10000),
        doubled: Boolean(v?.doubled),
        lostHeart: Boolean(v?.lostHeart),
        eliminated: Boolean(v?.eliminated),
      };
    }
  }
  const cleanTally = {};
  if (res.tally && typeof res.tally === 'object') {
    for (const [k, v] of Object.entries(res.tally).slice(0, 16)) {
      cleanTally[cleanText(k, 140)] = safeInt(v, 0, 0, 50);
    }
  }
  return {
    question: cleanText(res.question || '', 260),
    type: oneOf(QUESTION_TYPES, res.type, 'trivia'),
    cat: cleanText(res.cat || '', 24),
    wildcard: oneOf(['double', 'lightning'], res.wildcard, null),
    tally: cleanTally,
    compatMatched: Boolean(res.compatMatched),
    winningKey: Array.isArray(res.winningKey)
      ? res.winningKey.slice(0, 16).map((v) => cleanText(v, 140))
      : cleanText(res.winningKey ?? '', 140),
    headline: cleanText(res.headline || '', 180),
    perPlayer: cleanPerPlayer,
  };
}
