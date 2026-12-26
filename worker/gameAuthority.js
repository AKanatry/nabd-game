// Authoritative Server-Side Match Engine inside Cloudflare Durable Object
// Prevents even a malicious Host from forging scores, peeking answers, rigging lifelines, or faking buzzer locks!

const WILDCARDS = {
  double: { id: 'double', multiplier: 2, timeOverride: null },
  lightning: { id: 'lightning', multiplier: 1.5, timeOverride: 9 },
};

const BASE_TIMES = { trivia: 15, who: 14, poll: 15, open: 35 };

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
  const allowedTypes = new Set(['trivia', 'who', 'poll', 'open']);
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

  const allowedModes = ['classic', 'teams', 'survival', 'buzzer'];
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

function resolveLabel(match, q, val) {
  if (val === null || val === undefined || val === '') return 'لم يجب';
  if (q.type === 'who') {
    const p = match.players.find((pl) => pl.id === val);
    return p ? p.name : String(val);
  }
  return String(val);
}

export function evaluateServerRound(match) {
  const q = match.deck[match.currentIndex];
  if (!q) return null;
  const answers = match.answers || {};
  const mult = q.wildcard && WILDCARDS[q.wildcard] ? WILDCARDS[q.wildcard].multiplier : 1;
  const maxTimeMs = Math.max(5000, (match.roundDurationSec || 15) * 1000);
  const isSurvival = match.gameMode === 'survival' && !match.isVip;
  const isBuzzer = match.gameMode === 'buzzer' && q.type === 'trivia';

  let winningKey = null;
  let headline = '';
  const tally = {};
  let compatMatched = false;

  if (q.type === 'trivia') {
    winningKey = q.answer;
    if (isBuzzer && match.buzzerWinner) {
      const bw = match.players.find((p) => p.id === match.buzzerWinner);
      headline = `🔔 ${bw?.name || 'بطل الجرس'} خطف الإجابة: ${q.answer}`;
    } else {
      headline = `الإجابة الصحيحة: ${q.answer}`;
    }
  } else if (q.type === 'who' || q.type === 'poll') {
    for (const p of match.players) {
      if (p.eliminated) continue;
      const val = answers[p.id]?.value;
      if (val) tally[val] = (tally[val] || 0) + 1;
    }
    const counts = Object.values(tally);
    const topCount = counts.length ? Math.max(...counts) : 0;
    const topKeys = Object.keys(tally).filter((k) => tally[k] === topCount && topCount > 0);
    winningKey = topKeys;

    if (q.isCompat || match.isCompat) {
      const answeredVals = Object.values(answers).map((a) => a?.value).filter(Boolean);
      compatMatched = answeredVals.length >= 2 && new Set(answeredVals).size === 1;
      headline = compatMatched
        ? `✨ تطابقت إجابتكما بالكامل! (${answeredVals[0]})`
        : 'اختلفتما هذه الجولة — فرصة رائعة للتعارف أكثر!';
    } else if (topKeys.length === 1) {
      headline = q.type === 'who'
        ? `الأغلبية اختارت: ${resolveLabel(match, q, topKeys[0])}`
        : `إجماع الشلة: ${topKeys[0]}`;
    } else if (topKeys.length > 1) {
      headline = 'تعادل في تصويت الشلة!';
    } else {
      headline = 'لم يصوّت أحد في الوقت!';
    }
  } else {
    headline = 'صراحة الشلة — صوّتوا لأقوى إجابة!';
  }

  const perPlayer = {};
  match.players = match.players.map((p) => {
    if (p.eliminated) {
      perPlayer[p.id] = {
        value: '',
        label: 'مُقصى (مشاهد)',
        won: false,
        earned: 0,
        lostHeart: false,
        eliminated: true,
      };
      return p;
    }

    const ans = answers[p.id];
    const val = ans?.value ?? '';
    let won = false;
    let earned = 0;
    let spotlight = p.spotlightCount || 0;
    let clutchHit = false;

    if (q.type === 'trivia') {
      if (isBuzzer) {
        won = match.buzzerWinner === p.id;
        if (won) {
          const speedRatio = Math.max(0, 1 - (ans?.timeMs || maxTimeMs) / maxTimeMs);
          earned = Math.round((220 + Math.round(speedRatio * 80)) * mult);
        }
      } else {
        won = val === q.answer;
        if (won) {
          const speedRatio = Math.max(0, 1 - (ans.timeMs || maxTimeMs) / maxTimeMs);
          const speedBonus = Math.round(speedRatio * 50);
          const nextStreak = p.streak + 1;
          const streakBonus = nextStreak >= 2 ? 25 * (nextStreak - 1) : 0;
          earned = Math.round((100 + speedBonus + streakBonus) * mult);
          if (maxTimeMs - (ans.timeMs || 0) <= 2500) clutchHit = true;
        }
      }
    } else if (q.type === 'who' || q.type === 'poll') {
      if (q.isCompat || match.isCompat) {
        won = compatMatched && Boolean(val);
        if (won) earned = 120;
      } else {
        won = Array.isArray(winningKey) && winningKey.includes(val);
        if (won) earned = Math.round(100 * mult);
        if (q.type === 'who' && Array.isArray(winningKey) && winningKey.includes(p.id)) {
          spotlight += 1;
        }
      }
    } else {
      won = Boolean(val);
      if (won) earned = 50;
    }

    const penalty = isBuzzer ? (match.buzzerPenalties?.[p.id] || 0) : 0;
    const personalMult = match.personalDoubles?.[p.id] ? 2 : 1;
    if (earned > 0 && personalMult > 1) earned *= personalMult;

    let nextHearts = p.hearts ?? 3;
    let lostHeart = false;
    let nowEliminated = false;
    if (isSurvival && q.type === 'trivia' && !won) {
      nextHearts = Math.max(0, nextHearts - 1);
      lostHeart = true;
      if (nextHearts === 0) nowEliminated = true;
    }

    const nextStreak = won ? p.streak + 1 : 0;
    const nextScore = Math.max(0, (p.score || 0) + earned - penalty);
    perPlayer[p.id] = {
      value: val,
      label: resolveLabel(match, q, val),
      won,
      earned,
      penalty,
      doubled: personalMult > 1 && earned > 0,
      lostHeart,
      eliminated: nowEliminated,
    };

    return {
      ...p,
      hearts: nextHearts,
      eliminated: nowEliminated,
      score: nextScore,
      streak: nextStreak,
      bestStreak: Math.max(p.bestStreak || 0, nextStreak),
      correctCount: (p.correctCount || 0) + (q.type === 'trivia' && won ? 1 : 0),
      clutchCount: (p.clutchCount || 0) + (clutchHit ? 1 : 0),
      totalSpeedMs: (p.totalSpeedMs || 0) + (won && ans?.timeMs ? ans.timeMs : 0),
      speedSamples: (p.speedSamples || 0) + (won && ans?.timeMs ? 1 : 0),
      spotlightCount: spotlight,
    };
  });

  const result = {
    question: q.text,
    type: q.type,
    cat: q.cat,
    wildcard: q.wildcard,
    winningKey,
    tally,
    compatMatched,
    headline,
    perPlayer,
    serverVerified: true,
  };
  match.phase = 'reveal';
  match.buzzerHolder = null;
  match.buzzerPausedAt = 0;
  match.buzzerDeadline = 0;
  match.lastRoundResult = result;
  return result;
}
