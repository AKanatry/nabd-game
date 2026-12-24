// Authoritative Server-Side Match Engine inside Cloudflare Durable Object
// Prevents even a malicious Host from forging scores, peeking answers, or rigging lifelines!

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
    totalSpeedMs: 0,
    speedSamples: 0,
    spotlightCount: 0,
  }));

  const match = {
    active: deck.length > 0 && players.length > 0,
    gameMode: ['classic', 'teams', 'survival'].includes(data.gameMode) ? data.gameMode : 'classic',
    customTimerSec: Math.max(0, Math.min(60, Math.round(Number(data.customTimerSec) || 0))),
    isVip: Boolean(data.isVip),
    isKids: Boolean(data.isKids),
    isEnglish: Boolean(data.isEnglish),
    deck,
    players,
    currentIndex: 0,
    phase: 'question',
    roundStartedAt: Date.now(),
    roundDurationSec: 15,
    answers: {},
    openVotes: {},
    personalDoubles: {},
    lastRoundResult: null,
  };
  match.roundDurationSec = getServerQuestionTime(match, deck[0]);
  return match;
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

  let winningKey = null;
  let headline = '';
  const tally = {};

  if (q.type === 'trivia') {
    winningKey = q.answer;
    headline = `الإجابة الصحيحة: ${q.answer}`;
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
    if (topKeys.length === 1) {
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
    let spotlight = p.spotlightCount;

    if (q.type === 'trivia') {
      won = val === q.answer;
      if (won) {
        const speedRatio = Math.max(0, 1 - (ans.timeMs || maxTimeMs) / maxTimeMs);
        const speedBonus = Math.round(speedRatio * 50);
        const nextStreak = p.streak + 1;
        const streakBonus = nextStreak >= 2 ? 25 * (nextStreak - 1) : 0;
        earned = Math.round((100 + speedBonus + streakBonus) * mult);
      }
    } else if (q.type === 'who' || q.type === 'poll') {
      won = Array.isArray(winningKey) && winningKey.includes(val);
      if (won) earned = Math.round(100 * mult);
      if (q.type === 'who' && Array.isArray(winningKey) && winningKey.includes(p.id)) {
        spotlight += 1;
      }
    } else {
      won = Boolean(val);
      if (won) earned = 50;
    }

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
    perPlayer[p.id] = {
      value: val,
      label: resolveLabel(match, q, val),
      won,
      earned,
      doubled: personalMult > 1 && earned > 0,
      lostHeart,
      eliminated: nowEliminated,
    };

    return {
      ...p,
      hearts: nextHearts,
      eliminated: nowEliminated,
      score: p.score + earned,
      streak: nextStreak,
      bestStreak: Math.max(p.bestStreak, nextStreak),
      correctCount: p.correctCount + (q.type === 'trivia' && won ? 1 : 0),
      totalSpeedMs: p.totalSpeedMs + (won && ans?.timeMs ? ans.timeMs : 0),
      speedSamples: p.speedSamples + (won && ans?.timeMs ? 1 : 0),
      spotlightCount: spotlight,
    };
  });

  const result = {
    question: q.text,
    type: q.type,
    cat: q.cat,
    wildcard: q.wildcard,
    winningKey,
    headline,
    perPlayer,
    serverVerified: true,
  };
  match.phase = 'reveal';
  match.lastRoundResult = result;
  return result;
}
