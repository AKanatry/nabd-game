import { createSpyRound } from '../data/qSpy.js';
import { gameStore } from './gameStore.js';
import { peerRoom } from './peerRoom.js';
import { recordMatchStats } from './playerStats.js';
import { soundFx } from './soundFx.js';
import { burstCelebration, showToast } from '../ui/effects.js';

let spyTimerId = null;

// Each device records its own outcome: the spy wins when the spy side wins, everyone else when the crew does
export function recordSpyOutcome(winner, spy) {
  const s = gameStore.state;
  if (s.isSpectator || !spy) return;
  if (s.playMode === 'local') {
    recordMatchStats({ won: winner === 'crew', isSpy: true });
    return;
  }
  const iAmSpy = Boolean(spy.myIsSpy || (spy.spyIds || []).includes(s.myId));
  recordMatchStats({ won: (winner === 'spy') === iAmSpy, isSpy: true });
}

export function stopSpyTimer() {
  if (spyTimerId) {
    clearInterval(spyTimerId);
    spyTimerId = null;
  }
}

export function startSpyTimer() {
  stopSpyTimer();
  spyTimerId = setInterval(() => {
    const s = gameStore.state;
    const spy = s.spyState;
    if (!s.isSpy || s.screen !== 'play' || !spy || spy.phase !== 'discuss') {
      stopSpyTimer();
      return;
    }
    const elapsed = Math.floor((Date.now() - (spy.startedAt || Date.now())) / 1000);
    const next = Math.max(0, (spy.durationSec || 180) - elapsed);
    if (next === spy.timeLeft && next > 0) return;
    spy.timeLeft = next;

    const valEl = document.getElementById('spy-timer-val');
    const pillEl = document.getElementById('spy-timer-pill');
    if (valEl) {
      const m = Math.floor(next / 60);
      const sec = String(next % 60).padStart(2, '0');
      valEl.textContent = `${m}:${sec}`;
    }
    if (pillEl) pillEl.classList.toggle('is-urgent', next <= 20);
    if (next > 0 && next <= 5) soundFx.tick(true);
    if (next === 0) {
      stopSpyTimer();
      if (s.playMode === 'local' || s.role === 'host') {
        showToast('انتهى وقت النقاش — وقت التصويت لكشف الجاسوس!', 'gold');
        spyStartVote();
      }
    }
  }, 250);
}

export function startLocalSpyRound() {
  stopSpyTimer();
  const s = gameStore.state;
  const spyCount = s.players.length >= 7 ? 2 : 1;
  const round = createSpyRound(s.players, s.spyCat, spyCount);
  gameStore.setState({
    screen: 'play',
    isSpy: true,
    spyState: {
      ...round,
      phase: 'reveal_roles',
      revealIdx: 0,
      cardVisible: false,
      durationSec: s.spyDurationSec || 180,
      startedAt: 0,
      timeLeft: s.spyDurationSec || 180,
      votes: {},
      winner: null,
      resultHeadline: '',
    },
  });
}

export function startOnlineSpyRound() {
  stopSpyTimer();
  gameStore.promoteSpectators();
  const s = gameStore.state;
  if (s.players.length < 3) {
    showToast('يلزم 3 لاعبين على الأقل لبدء لعبة الجاسوس', 'error');
    return;
  }
  const spyCount = s.players.length >= 7 ? 2 : 1;
  const round = createSpyRound(s.players, s.spyCat, spyCount);
  const dur = s.spyDurationSec || 180;

  // Send each guest their private card — Spy NEVER receives the secretWord over the wire!
  for (const p of s.players) {
    if (p.id === s.myId) continue;
    const isSpy = round.spyIds.includes(p.id);
    peerRoom.sendToGuest(p.id, 'SPY_ROLE', {
      isSpy,
      isSpectator: false,
      word: isSpy ? '' : round.secretWord,
      categoryLabel: round.categoryLabel,
      starterQuestion: round.starterQuestion,
      durationSec: dur,
      players: s.players,
    });
  }
  for (const sp of (s.spectators || [])) {
    peerRoom.sendToGuest(sp.id, 'SPY_ROLE', {
      isSpy: false,
      word: '',
      isSpectator: true,
      categoryLabel: round.categoryLabel,
      starterQuestion: round.starterQuestion,
      durationSec: dur,
      players: s.players,
    });
  }

  const hostIsSpy = round.spyIds.includes(s.myId);
  gameStore.setState({
    screen: 'play',
    isSpy: true,
    spyState: {
      ...round,
      phase: 'discuss',
      myIsSpy: hostIsSpy,
      myWord: hostIsSpy ? '' : round.secretWord,
      cardVisible: false,
      durationSec: dur,
      startedAt: Date.now(),
      timeLeft: dur,
      votes: {},
      winner: null,
      resultHeadline: '',
    },
  });
  startSpyTimer();
}

export function spyStartVote() {
  stopSpyTimer();
  const s = gameStore.state;
  const spy = s.spyState;
  if (!spy) return;
  const nextSpy = { ...spy, phase: 'vote', votes: {} };
  gameStore.setState({ spyState: nextSpy });
  if (s.playMode === 'online' && s.role === 'host') {
    peerRoom.broadcast('SPY_STATE', { phase: 'vote', votes: {} });
  }
}

function resolveSpyAccused(accusedId) {
  const s = gameStore.state;
  const spy = s.spyState;
  if (!spy) return;
  const caught = accusedId && spy.spyIds.includes(accusedId);

  if (caught) {
    const nextSpy = { ...spy, phase: 'spy_guess' };
    gameStore.setState({ spyState: nextSpy });
    soundFx.pop();
    if (s.playMode === 'online' && s.role === 'host') {
      peerRoom.broadcast('SPY_STATE', {
        phase: 'spy_guess',
        spyIds: spy.spyIds,
        guessOptions: spy.guessOptions,
        votes: spy.votes,
      });
    }
    return;
  }

  const accusedPlayer = s.players.find((p) => p.id === accusedId);
  const headline = accusedPlayer
    ? `الشلة اتهمت ${accusedPlayer.name} وهو بريء! الجاسوس أفلت بالفوز!`
    : 'تعادل في التصويت! الجاسوس أفلت بالفوز!';
  const nextSpy = {
    ...spy,
    phase: 'result',
    winner: 'spy',
    resultHeadline: headline,
  };
  gameStore.setState({ spyState: nextSpy });
  recordSpyOutcome('spy', spy);
  soundFx.match();
  burstCelebration(50);
  if (s.playMode === 'online' && s.role === 'host') {
    peerRoom.broadcast('SPY_STATE', {
      phase: 'result',
      spyIds: spy.spyIds,
      secretWord: spy.secretWord,
      winner: 'spy',
      resultHeadline: headline,
      votes: spy.votes,
    });
  }
}

export function spyCastVote(voterId, targetId) {
  const s = gameStore.state;
  const spy = s.spyState;
  if (!spy || spy.phase !== 'vote') return;
  if (!s.players.some((p) => p.id === targetId)) return;

  if (s.playMode === 'local') {
    soundFx.lockIn();
    resolveSpyAccused(targetId);
    return;
  }

  if (s.role === 'guest') {
    if (spy.votes[s.myId] || targetId === s.myId) return;
    soundFx.lockIn();
    peerRoom.sendToHost('SPY_VOTE', { targetId });
    gameStore.setState({
      spyState: { ...spy, votes: { ...spy.votes, [s.myId]: targetId } },
    });
    return;
  }

  // Online Host authoritative tally
  if (spy.votes[voterId] || targetId === voterId) return;
  const nextVotes = { ...spy.votes, [voterId]: targetId };
  gameStore.setState({ spyState: { ...spy, votes: nextVotes } });
  soundFx.tap();
  peerRoom.broadcast('SPY_STATE', { phase: 'vote', votes: nextVotes });

  if (Object.keys(nextVotes).length >= s.players.length) {
    spyFinishVote();
  }
}

export function spyFinishVote() {
  const s = gameStore.state;
  const spy = s.spyState;
  if (!spy || spy.phase !== 'vote') return;
  const tally = {};
  for (const target of Object.values(spy.votes || {})) {
    tally[target] = (tally[target] || 0) + 1;
  }
  const entries = Object.entries(tally);
  const topCount = entries.length ? Math.max(...entries.map(([, c]) => c)) : 0;
  const topIds = entries.filter(([, c]) => c === topCount && topCount > 0).map(([id]) => id);
  const accusedId = topIds.length === 1 ? topIds[0] : null;
  resolveSpyAccused(accusedId);
}

export function handleSpyPlayerLeave(peerId) {
  const s = gameStore.state;
  const spy = s.spyState;
  if (!s.isSpy || s.screen !== 'play' || !spy || spy.phase === 'result') return;

  const remainingIds = new Set(s.players.map((p) => p.id));
  const remainingSpies = (spy.spyIds || []).filter((id) => remainingIds.has(id));

  if (remainingSpies.length === 0) {
    stopSpyTimer();
    const headline = 'غادر الجاسوس الغرفة! فازت الشلة!';
    gameStore.setState({
      spyState: {
        ...spy,
        phase: 'result',
        winner: 'crew',
        resultHeadline: headline,
      },
    });
    recordSpyOutcome('crew', spy);
    soundFx.fanfare();
    burstCelebration(50);
    if (s.playMode === 'online' && s.role === 'host') {
      peerRoom.broadcast('SPY_STATE', {
        phase: 'result',
        spyIds: spy.spyIds,
        secretWord: spy.secretWord,
        winner: 'crew',
        resultHeadline: headline,
        votes: spy.votes || {},
      });
    }
    return;
  }

  if (spy.phase === 'vote') {
    const nextVotes = { ...(spy.votes || {}) };
    delete nextVotes[peerId];
    for (const [voter, target] of Object.entries(nextVotes)) {
      if (target === peerId) delete nextVotes[voter];
    }
    gameStore.setState({ spyState: { ...spy, votes: nextVotes } });
    if (s.playMode === 'online' && s.role === 'host') {
      peerRoom.broadcast('SPY_STATE', { phase: 'vote', votes: nextVotes });
      if (s.players.length > 0 && Object.keys(nextVotes).length >= s.players.length) {
        spyFinishVote();
      }
    }
  }
}

export function spyGuessWord(guesserId, word) {
  const s = gameStore.state;
  const spy = s.spyState;
  if (!spy || spy.phase !== 'spy_guess') return;

  if (s.playMode === 'online' && s.role === 'guest') {
    if (!spy.myIsSpy) return;
    soundFx.lockIn();
    peerRoom.sendToHost('SPY_GUESS', { word });
    return;
  }

  if (s.playMode === 'online' && !spy.spyIds.includes(guesserId)) return;

  const guessedRight = word === spy.secretWord;
  const winner = guessedRight ? 'spy' : 'crew';
  const resultHeadline = guessedRight
    ? 'كشفوه لكن الجاسوس خمّن الكلمة السرية وخطف الفوز!'
    : `كفو يا شلة! الجاسوس خمّن «${word}» وطلعت غلط — فازت الشلة!`;

  finishSpyGuess(winner, resultHeadline);
}

// The leader can close the round when the caught spy has dropped and cannot guess
export function spySkipGuess() {
  const s = gameStore.state;
  if (s.spyState?.phase !== 'spy_guess' || s.role !== 'host') return;
  finishSpyGuess('crew', 'الجاسوس ما خمّن الكلمة — فازت الشلة!');
}

function finishSpyGuess(winner, resultHeadline) {
  const s = gameStore.state;
  const spy = s.spyState;
  gameStore.setState({
    spyState: {
      ...spy,
      phase: 'result',
      winner,
      resultHeadline,
    },
  });
  recordSpyOutcome(winner, spy);
  soundFx.fanfare();
  burstCelebration(60);

  if (s.playMode === 'online' && s.role === 'host') {
    peerRoom.broadcast('SPY_STATE', {
      phase: 'result',
      spyIds: spy.spyIds,
      secretWord: spy.secretWord,
      winner,
      resultHeadline,
      votes: spy.votes,
    });
  }
}
