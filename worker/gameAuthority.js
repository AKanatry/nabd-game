// Authoritative Server-Side Match Engine inside Cloudflare Durable Object
// Prevents even a malicious Host from forging scores, peeking answers, rigging lifelines, or faking buzzer locks!

import { scoreRound } from '../src/shared/scoring.js';

const WILDCARDS = {
  double: { id: 'double', multiplier: 2, timeOverride: null },
  lightning: { id: 'lightning', multiplier: 1.5, timeOverride: 9 },
};

const BASE_TIMES = { trivia: 15, who: 14, poll: 15, open: 35, number: 20 };

function cleanStr(v, max = 140) {
  return String(v ?? '').replace(/[\u0000-\u001F\u007F]/g, '').trim().slice(0, max);
}

export function getServerQuestionTime(match, q) {
  if (!q) return match.customTimerSec || 15;
  if (match.customTimerSec > 0) {
    if (q.type === 'open') return Math.max(match.customTimerSec, 25);
    return match.customTimerSec;
  }
  if (match.gameMode === 'buzzer' && q.type === 'trivia') return 16;
  if (match.isKids || q.cat === 'kids') return 22;
  if (match.isEnglish || q.cat === 'english') return 18;
  if (q.wildcard && WILDCARDS[q.wildcard]?.timeOverride) {
    return WILDCARDS[q.wildcard].timeOverride;
  }
  return BASE_TIMES[q.type] || 15;
}

export function stripAnswersForClient(deck) {
  return (Array.isArray(deck) ? deck : []).map((q) => {
    const copy = { ...q };
    delete copy.answer;
    return copy;
  });
}

export function sanitizeServerQuestion(q, idx = 0) {
  const allowedTypes = new Set(['trivia', 'who', 'poll', 'open', 'number']);
  return {
    id: cleanStr(q?.id || `q-${idx}`, 48),
    cat: cleanStr(q?.cat || 'general', 24),
    kidsCat: q?.kidsCat ? cleanStr(q.kidsCat, 24) : undefined,
    engCat: q?.engCat ? cleanStr(q.engCat, 24) : undefined,
    mlCat: q?.mlCat ? cleanStr(q.mlCat, 24) : undefined,
    vibe: q?.vibe ? cleanStr(q.vibe, 24) : undefined,
    diff: ['easy', 'medium', 'hard'].includes(q?.diff) ? q.diff : undefined,
    type: allowedTypes.has(q?.type) ? q.type : 'trivia',
    text: cleanStr(q?.text || '', 260),
    answer: q?.answer !== undefined ? cleanStr(q.answer, 140) : undefined,
    options: Array.isArray(q?.options) ? q.options.slice(0, 8).map((o) => cleanStr(o, 140)) : undefined,
    unit: q?.unit ? cleanStr(q.unit, 24) : undefined,
    placeholder: q?.placeholder ? cleanStr(q.placeholder, 80) : undefined,
    author: q?.author ? cleanStr(q.author, 24) : undefined,
    art: ['candle', 'key', 'rain', 'silhouettes', 'flame', 'mask'].includes(q?.art) ? q.art : undefined,
    artDesc: q?.artDesc ? cleanStr(q.artDesc, 160) : undefined,
    wildcard: q?.wildcard === 'double' || q?.wildcard === 'lightning' ? q.wildcard : null,
    isTieBreaker: Boolean(q?.isTieBreaker),
    isCompat: Boolean(q?.isCompat),
  };
}

export function initServerMatch(data) {
  const deck = (Array.isArray(data.deck) ? data.deck : []).slice(0, 32).map((q, i) => sanitizeServerQuestion(q, i));
  const players = (Array.isArray(data.players) ? data.players : []).slice(0, 12).map((p, idx) => ({
    id: cleanStr(p?.id || `p-${idx}`, 48),
    name: cleanStr(p?.name || `لاعب ${idx + 1}`, 18) || `لاعب ${idx + 1}`,
    color: /^#[0-9a-fA-F]{6}$/.test(String(p?.color || '')) ? p.color : '#F43F5E',
    isHost: Boolean(p?.isHost),
    team: p?.team === 'gold' ? 'gold' : 'red',
    hearts: 3,
    eliminated: false,
    lifelines: { fifty: true, time: true, double: true },
    vipSlotId: p?.vipSlotId ? cleanStr(p.vipSlotId, 24) : null,
    vipLabel: p?.vipLabel ? cleanStr(p.vipLabel, 28) : null,
    score: 0,
    streak: 0,
    bestStreak: 0,
    correctCount: 0,
    clutchCount: 0,
    totalSpeedMs: 0,
    speedSamples: 0,
    spotlightCount: 0,
  }));

  const allowedModes = ['classic', 'teams', 'survival', 'buzzer', 'closest'];
  const match = {
    active: deck.length > 0 && players.length > 0,
    gameMode: allowedModes.includes(data.gameMode) ? data.gameMode : 'classic',
    customTimerSec: Math.max(0, Math.min(60, Math.round(Number(data.customTimerSec) || 0))),
    isVip: Boolean(data.isVip),
    isKids: Boolean(data.isKids),
    isEnglish: Boolean(data.isEnglish),
    isMostLikely: Boolean(data.isMostLikely),
    isCompat: Boolean(data.isCompat),
    deck,
    players,
    currentIndex: 0,
    phase: 'question',
    roundStartedAt: Date.now(),
    roundDurationSec: 15,
    answers: {},
    openVotes: {},
    customCountByPlayer: {},
    personalDoubles: {},
    buzzerHolder: null,
    buzzerLockedOut: [],
    buzzerPausedAt: 0,
    buzzerDeadline: 0,
    buzzerWinner: null,
    buzzerPenalties: {},
    lastRoundResult: null,
  };
  match.roundDurationSec = getServerQuestionTime(match, deck[0]);
  return match;
}

export function releaseExpiredServerBuzzer(match, now = Date.now()) {
  if (!match || !match.active || match.phase !== 'question' || match.gameMode !== 'buzzer') return null;
  if (!match.buzzerHolder || !match.buzzerDeadline || now <= match.buzzerDeadline + 800) return null;
  const timedOutId = match.buzzerHolder;
  const pauseShift = match.buzzerPausedAt ? Math.max(0, now - match.buzzerPausedAt) : 0;
  match.roundStartedAt = (match.roundStartedAt || now) + pauseShift;
  match.buzzerPenalties = match.buzzerPenalties || {};
  match.buzzerPenalties[timedOutId] = (match.buzzerPenalties[timedOutId] || 0) + 50;
  match.buzzerLockedOut = [...new Set([...(match.buzzerLockedOut || []), timedOutId])];
  match.buzzerHolder = null;
  match.buzzerPausedAt = 0;
  match.buzzerDeadline = 0;
  const activeIds = match.players.filter((p) => !p.eliminated).map((p) => p.id);
  const allLocked = activeIds.length > 0 && activeIds.every((id) => match.buzzerLockedOut.includes(id));
  return { timedOut: true, failedId: timedOutId, lockedOut: match.buzzerLockedOut, resolved: allLocked };
}

export function claimServerBuzzer(match, actorId) {
  if (!match || !match.active || match.phase !== 'question' || match.gameMode !== 'buzzer') return null;
  const q = match.deck[match.currentIndex];
  if (!q || q.type !== 'trivia') return null;
  const player = match.players.find((p) => p.id === actorId);
  if (!player || player.eliminated) return null;
  // Auto-release stale/disconnected holder if their 7-second deadline already elapsed
  releaseExpiredServerBuzzer(match);
  if (match.buzzerHolder || (match.buzzerLockedOut || []).includes(actorId)) return null;

  match.buzzerHolder = actorId;
  match.buzzerPausedAt = Date.now();
  match.buzzerDeadline = match.buzzerPausedAt + 7000;
  return {
    holderId: actorId,
    holderName: player.name,
    deadline: match.buzzerDeadline,
    remainingMs: 7000,
    lockedOut: match.buzzerLockedOut || [],
  };
}

export function submitServerBuzzerAnswer(match, actorId, rawValue) {
  if (!match || !match.active || match.phase !== 'question' || match.gameMode !== 'buzzer') return null;
  if (match.buzzerHolder !== actorId) return null;
  const q = match.deck[match.currentIndex];
  if (!q || q.type !== 'trivia') return null;

  const expired = Boolean(match.buzzerDeadline && Date.now() > match.buzzerDeadline + 1200);
  const val = expired ? '' : String(rawValue ?? '');
  const validOpts = new Set(q.options || []);
  const cleanVal = validOpts.has(val) ? val : '';
  const elapsedMs = Math.max(250, Date.now() - (match.roundStartedAt || Date.now()));
  match.answers[actorId] = { value: cleanVal, timeMs: elapsedMs };

  if (cleanVal && cleanVal === q.answer) {
    match.buzzerWinner = actorId;
    match.buzzerHolder = null;
    match.buzzerPausedAt = 0;
    match.buzzerDeadline = 0;
    return { resolved: true, correct: true };
  }

  // Wrong or timed-out buzzer answer: -50 penalty, lock player out, and shift roundStartedAt to preserve paused round clock!
  const pauseShift = match.buzzerPausedAt ? Math.max(0, Date.now() - match.buzzerPausedAt) : 0;
  match.roundStartedAt = (match.roundStartedAt || Date.now()) + pauseShift;
  match.buzzerPenalties = match.buzzerPenalties || {};
  match.buzzerPenalties[actorId] = (match.buzzerPenalties[actorId] || 0) + 50;
  match.buzzerLockedOut = [...new Set([...(match.buzzerLockedOut || []), actorId])];
  match.buzzerHolder = null;
  match.buzzerPausedAt = 0;
  match.buzzerDeadline = 0;

  const activeIds = match.players.filter((p) => !p.eliminated).map((p) => p.id);
  const allLocked = activeIds.every((id) => match.buzzerLockedOut.includes(id));
  return {
    resolved: allLocked,
    correct: false,
    failedId: actorId,
    lockedOut: match.buzzerLockedOut,
  };
}

export function evaluateServerRound(match) {
  const q = match.deck[match.currentIndex];
  if (!q) return null;
  const { result, players } = scoreRound(q, match);
  result.serverVerified = true;
  match.players = players;
  match.phase = 'reveal';
  match.buzzerHolder = null;
  match.buzzerPausedAt = 0;
  match.buzzerDeadline = 0;
  match.lastRoundResult = result;
  return result;
}
