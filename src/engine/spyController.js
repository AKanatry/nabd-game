// "الجاسوس" controller. Online, the leader's device holds the secret and tells each player only what they may know
import { createSpyRound } from '../data/qSpy.js';
import { gameStore } from './gameStore.js';
import { peerRoom } from './peerRoom.js';
import { recordMatchStats } from './playerStats.js';
import { soundFx } from './soundFx.js';
import { burstCelebration, showToast } from '../ui/effects.js';

const DEFAULT_SECONDS = 180;
const TWO_SPIES_FROM = 7;
let spyTimerId = null;

const isOnlineLeader = (s) => s.playMode === 'online' && s.role === 'host';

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
  clearInterval(spyTimerId);
  spyTimerId = null;
}

const secondsLeft = (spy) => Math.max(0, (spy.durationSec || DEFAULT_SECONDS) - Math.floor((Date.now() - (spy.startedAt || Date.now())) / 1000));

export function startSpyTimer() {
  stopSpyTimer();
  spyTimerId = setInterval(() => {
    const s = gameStore.state;
    const spy = s.spyState;
    if (!s.isSpy || s.screen !== 'play' || !spy || spy.phase !== 'discuss') {
      stopSpyTimer();
      return;
    }
    const next = secondsLeft(spy);
    if (next === spy.timeLeft && next > 0) return;
    spy.timeLeft = next;

    const valEl = document.getElementById('spy-timer-val');
    if (valEl) valEl.textContent = `${Math.floor(next / 60)}:${String(next % 60).padStart(2, '0')}`;
    document.getElementById('spy-timer-pill')?.classList.toggle('is-urgent', next <= 20);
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

function newRound(s) {
  const durationSec = s.spyDurationSec || DEFAULT_SECONDS;
  return {
    ...createSpyRound(s.players, s.spyCat, s.players.length >= TWO_SPIES_FROM ? 2 : 1),
    cardVisible: false,
    durationSec,
    timeLeft: durationSec,
    votes: {},
    winner: null,
    resultHeadline: '',
  };
}

export function startLocalSpyRound() {
  stopSpyTimer();
  const s = gameStore.state;
  gameStore.setState({
    screen: 'play',
    isSpy: true,
    spyState: { ...newRound(s), phase: 'reveal_roles', revealIdx: 0, startedAt: 0 },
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
  const round = newRound(s);
  const hostIsSpy = round.spyIds.includes(s.myId);
  gameStore.setState({
    screen: 'play',
    isSpy: true,
    spyState: {
      ...round,
      phase: 'discuss',
      myIsSpy: hostIsSpy,
      myWord: hostIsSpy ? '' : round.secretWord,
      startedAt: Date.now(),
    },
  });
  for (const p of s.players) if (p.id !== s.myId) sendRole(p.id, false);
  for (const sp of s.spectators || []) sendRole(sp.id, true);
  startSpyTimer();
}

// One private card per device: the spy and the audience never receive the secret word over the wire
function sendRole(peerId, isSpectator) {
  const { spyState: spy, players } = gameStore.state;
  const isSpy = !isSpectator && spy.spyIds.includes(peerId);
  peerRoom.sendToGuest(peerId, 'SPY_ROLE', {
    isSpy,
    isSpectator,
    word: isSpy || isSpectator ? '' : spy.secretWord,
    categoryLabel: spy.categoryLabel,
    starterQuestion: spy.starterQuestion,
    durationSec: spy.phase === 'discuss' ? secondsLeft(spy) : spy.durationSec,
    players,
  });
}

// What everyone may see in each phase
function publicState(spy) {
  const revealed = spy.phase === 'spy_guess' || spy.phase === 'result';
  return {
    phase: spy.phase,
    votes: spy.votes || {},
    spyIds: revealed ? spy.spyIds : [],
    guessOptions: spy.phase === 'spy_guess' ? spy.guessOptions : [],
    secretWord: spy.phase === 'result' ? spy.secretWord : '',
    winner: spy.winner,
    resultHeadline: spy.resultHeadline,
  };
}

// A device that (re)joined in the middle of a round
export function syncSpyToGuest(peerId, isSpectator = false) {
  const s = gameStore.state;
  if (!isOnlineLeader(s) || !s.spyState) return;
  sendRole(peerId, isSpectator);
  if (s.spyState.phase !== 'discuss') peerRoom.sendToGuest(peerId, 'SPY_STATE', publicState(s.spyState));
}

function updateRound(patch) {
  const s = gameStore.state;
  const spyState = { ...s.spyState, ...patch };
  gameStore.setState({ spyState });
  if (isOnlineLeader(s)) peerRoom.broadcast('SPY_STATE', publicState(spyState));
}

function finishRound(winner, resultHeadline) {
  const spy = gameStore.state.spyState;
  stopSpyTimer();
  updateRound({ phase: 'result', winner, resultHeadline });
  recordSpyOutcome(winner, spy);
  if (winner === 'spy') soundFx.match();
  else soundFx.fanfare();
  burstCelebration(55);
}

export function spyStartVote() {
  stopSpyTimer();
  if (gameStore.state.spyState) updateRound({ phase: 'vote', votes: {} });
}

function resolveAccused(accusedId) {
  const { spyState: spy, players } = gameStore.state;
  if (accusedId && spy.spyIds.includes(accusedId)) {
    updateRound({ phase: 'spy_guess' });
    soundFx.pop();
    return;
  }
  const accused = players.find((p) => p.id === accusedId);
  finishRound('spy', accused
    ? `الشلة اتهمت ${accused.name} وهو بريء! الجاسوس أفلت بالفوز!`
    : 'تعادل في التصويت! الجاسوس أفلت بالفوز!');
}

export function spyCastVote(voterId, targetId) {
  const s = gameStore.state;
  const spy = s.spyState;
  if (!spy || spy.phase !== 'vote' || !s.players.some((p) => p.id === targetId)) return;

  if (s.playMode === 'local') {
    soundFx.lockIn();
    resolveAccused(targetId);
    return;
  }
  if (spy.votes[voterId] || targetId === voterId) return;
  const votes = { ...spy.votes, [voterId]: targetId };

  if (s.role === 'guest') {
    soundFx.lockIn();
    peerRoom.sendToHost('SPY_VOTE', { targetId });
    gameStore.setState({ spyState: { ...spy, votes } });
    return;
  }
  soundFx.tap();
  updateRound({ votes });
  if (Object.keys(votes).length >= s.players.length) spyFinishVote();
}

export function spyFinishVote() {
  const spy = gameStore.state.spyState;
  if (!spy || spy.phase !== 'vote') return;
  const tally = {};
  for (const target of Object.values(spy.votes || {})) tally[target] = (tally[target] || 0) + 1;
  const top = Math.max(0, ...Object.values(tally));
  const leaders = Object.keys(tally).filter((id) => tally[id] === top);
  resolveAccused(leaders.length === 1 ? leaders[0] : null);
}

export function handleSpyPlayerLeave(peerId) {
  const s = gameStore.state;
  const spy = s.spyState;
  if (!s.isSpy || s.screen !== 'play' || !spy || spy.phase === 'result') return;

  if (!(spy.spyIds || []).some((id) => s.players.some((p) => p.id === id))) {
    finishRound('crew', 'غادر الجاسوس الغرفة! فازت الشلة!');
    return;
  }
  if (spy.phase !== 'vote') return;
  const votes = Object.fromEntries(
    Object.entries(spy.votes || {}).filter(([voter, target]) => voter !== peerId && target !== peerId)
  );
  updateRound({ votes });
  if (isOnlineLeader(s) && s.players.length && Object.keys(votes).length >= s.players.length) spyFinishVote();
}

export function spyGuessWord(guesserId, word) {
  const s = gameStore.state;
  const spy = s.spyState;
  if (!spy || spy.phase !== 'spy_guess') return;

  if (s.playMode === 'online') {
    if (s.role === 'guest') {
      if (!spy.myIsSpy) return;
      soundFx.lockIn();
      peerRoom.sendToHost('SPY_GUESS', { word });
      return;
    }
    if (!spy.spyIds.includes(guesserId)) return;
  }
  if (word === spy.secretWord) finishRound('spy', 'كشفوه لكن الجاسوس خمّن الكلمة السرية وخطف الفوز!');
  else finishRound('crew', `كفو يا شلة! الجاسوس خمّن «${word}» وطلعت غلط — فازت الشلة!`);
}

// The leader can close the round when the caught spy has dropped and cannot guess
export function spySkipGuess() {
  const s = gameStore.state;
  if (s.spyState?.phase !== 'spy_guess' || s.role !== 'host') return;
  finishRound('crew', 'الجاسوس ما خمّن الكلمة — فازت الشلة!');
}
