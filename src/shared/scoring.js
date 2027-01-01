// Round scoring shared by the browser (local play) and the Durable Object (online play)
export const WILDCARD_MULTIPLIERS = { double: 2, lightning: 1.5 };

// Accepts Arabic-Indic and Persian digits; returns null for anything that is not a number
export function parseNumberAnswer(raw) {
  const text = String(raw ?? '')
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06F0))
    .replace(/٫/g, '.')
    .replace(/[\s,٬]/g, '');
  return /^-?\d{1,12}(\.\d{1,4})?$/.test(text) ? Number(text) : null;
}

export function distanceFrom(q, value) {
  const n = parseNumberAnswer(value);
  return n === null ? Infinity : Math.round(Math.abs(n - Number(q.answer)) * 1e4) / 1e4;
}

export function resolveAnswerLabel(players, q, val) {
  if (val === null || val === undefined || val === '') return 'لم يجب';
  if (q.type === 'who') {
    const p = players.find((pl) => pl.id === val);
    return p ? p.name : String(val);
  }
  return String(val);
}

// Pure: returns the round result and the updated players without touching `match`
export function scoreRound(q, match) {
  const answers = match.answers || {};
  const mult = WILDCARD_MULTIPLIERS[q.wildcard] || 1;
  const maxTimeMs = Math.max(5000, (match.roundDurationSec || 15) * 1000);
  const isSurvival = match.gameMode === 'survival' && !match.isVip;
  const isBuzzer = match.gameMode === 'buzzer' && q.type === 'trivia';

  const isCompat = Boolean(q.isCompat || match.isCompat);

  let winningKey = null;
  let headline = '';
  const tally = {};
  let compatMatched = false;

  // Closest wins: distances in rank order, so ties share a place
  let places = [];
  if (q.type === 'number') {
    winningKey = q.answer;
    const diffs = match.players.filter((p) => !p.eliminated).map((p) => distanceFrom(q, answers[p.id]?.value));
    places = [...new Set(diffs.filter(Number.isFinite))].sort((a, b) => a - b);
    const winners = match.players.filter((p) => !p.eliminated && distanceFrom(q, answers[p.id]?.value) === places[0]);
    const truth = `الجواب: ${q.answer}${q.unit ? ` ${q.unit}` : ''}`;
    headline = places.length
      ? `${truth} — ${places[0] === 0 ? 'أصابها بالضبط' : 'الأقرب'}: ${winners.map((p) => p.name).join(' و ')}`
      : `${truth} — لم يجب أحد!`;
  } else if (q.type === 'trivia') {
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

    if (isCompat) {
      const answeredVals = Object.values(answers).map((a) => a?.value).filter(Boolean);
      compatMatched = answeredVals.length >= 2 && new Set(answeredVals).size === 1;
      headline = compatMatched
        ? `✨ تطابقت إجابتكما بالكامل! (${answeredVals[0]})`
        : 'اختلفتما هذه الجولة — فرصة رائعة للتعارف أكثر!';
    } else if (topKeys.length === 1) {
      headline = q.type === 'who'
        ? `الأغلبية اختارت: ${resolveAnswerLabel(match.players, q, topKeys[0])}`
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
  const players = match.players.map((p) => {
    if (p.eliminated) {
      perPlayer[p.id] = {
        value: '',
        label: 'مُقصى (مشاهد)',
        won: false,
        earned: 0,
        lostHeart: false,
        penalty: 0,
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

    if (q.type === 'number') {
      const diff = distanceFrom(q, val);
      won = Number.isFinite(diff) && diff === places[0];
      if (won) earned = Math.round((150 + (diff === 0 ? 50 : 0)) * mult);
      // Second place only means something with at least three different guesses
      else if (places.length >= 3 && diff === places[1]) earned = Math.round(60 * mult);
    } else if (q.type === 'trivia') {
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
      if (isCompat) {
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
      label: resolveAnswerLabel(match.players, q, val),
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
  };
  return { result, players };
}
