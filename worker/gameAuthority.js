// Authoritative Server-Side Match Engine inside Cloudflare Durable Object
// Prevents even a malicious Host from forging scores, peeking answers, rigging lifelines, or faking buzzer locks!

import { scoreRound } from '../src/shared/scoring.js';
import { GAME_MODES, cleanText, oneOf, questionSeconds, sanitizeQuestion } from '../src/shared/question.js';

export function stripAnswersForClient(deck) {
  return (Array.isArray(deck) ? deck : []).map((q) => {
    const copy = { ...q };
    delete copy.answer;
    return copy;
  });
}

export function initServerMatch(data) {
  const deck = (Array.isArray(data.deck) ? data.deck : []).slice(0, 32).map((q, i) => sanitizeQuestion(q, i));
  const players = (Array.isArray(data.players) ? data.players : []).slice(0, 12).map((p, idx) => ({
    id: cleanText(p?.id || `p-${idx}`, 48),
    name: cleanText(p?.name || `لاعب ${idx + 1}`, 18) || `لاعب ${idx + 1}`,
    color: /^#[0-9a-fA-F]{6}$/.test(String(p?.color || '')) ? p.color : '#F43F5E',
    isHost: Boolean(p?.isHost),
    team: p?.team === 'gold' ? 'gold' : 'red',
    hearts: 3,
    eliminated: false,
    lifelines: { fifty: true, time: true, double: true },
    vipSlotId: p?.vipSlotId ? cleanText(p.vipSlotId, 24) : null,
    vipLabel: p?.vipLabel ? cleanText(p.vipLabel, 28) : null,
    score: 0,
    streak: 0,
    bestStreak: 0,
    correctCount: 0,
    clutchCount: 0,
    totalSpeedMs: 0,
    speedSamples: 0,
    spotlightCount: 0,
  }));

  const match = {
    active: deck.length > 0 && players.length > 0,
    gameMode: oneOf(GAME_MODES, data.gameMode, 'classic'),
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
    away: {},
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
  match.roundDurationSec = questionSeconds(match, deck[0]);
  return match;
}

// A vanished device stops holding everyone else up after a short grace period
export const AWAY_GRACE_MS = 12000;

// Players the round still has to wait for: alive, and not gone for longer than the grace period
export function awaitedPlayers(match, now = Date.now()) {
  return match.players.filter((p) => !p.eliminated && !(now - (match.away?.[p.id] ?? now) >= AWAY_GRACE_MS));
}

// Gives the round clock back the time it spent paused behind a buzzer holder
export function releaseBuzzerHolder(match, now = Date.now()) {
  if (match.buzzerPausedAt) match.roundStartedAt = (match.roundStartedAt || now) + Math.max(0, now - match.buzzerPausedAt);
  match.buzzerHolder = null;
  match.buzzerPausedAt = 0;
  match.buzzerDeadline = 0;
}

export function allLockedOut(match, now = Date.now()) {
  return awaitedPlayers(match, now).every((p) => (match.buzzerLockedOut || []).includes(p.id));
}

// Wrong or timed-out buzzer answer: 50 points off, and this player is out for the round
function penalizeBuzzer(match, playerId, now) {
  match.buzzerPenalties = match.buzzerPenalties || {};
  match.buzzerPenalties[playerId] = (match.buzzerPenalties[playerId] || 0) + 50;
  match.buzzerLockedOut = [...new Set([...(match.buzzerLockedOut || []), playerId])];
  releaseBuzzerHolder(match, now);
}

export function releaseExpiredServerBuzzer(match, now = Date.now()) {
  if (!match || !match.active || match.phase !== 'question' || match.gameMode !== 'buzzer') return null;
  if (!match.buzzerHolder || !match.buzzerDeadline || now <= match.buzzerDeadline + 800) return null;
  const failedId = match.buzzerHolder;
  penalizeBuzzer(match, failedId, now);
  return { failedId, resolved: allLockedOut(match, now) };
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
    releaseBuzzerHolder(match);
    return { resolved: true, correct: true };
  }

  const now = Date.now();
  penalizeBuzzer(match, actorId, now);
  return { resolved: allLockedOut(match, now), correct: false, failedId: actorId };
}

export function evaluateServerRound(match) {
  const q = match.deck[match.currentIndex];
  if (!q) return null;
  const { result, players } = scoreRound(q, match);
  result.serverVerified = true;
  match.players = players;
  match.phase = 'reveal';
  releaseBuzzerHolder(match);
  match.lastRoundResult = result;
  return result;
}
