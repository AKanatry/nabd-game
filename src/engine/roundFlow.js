// One question round on this device: countdown, answering, and the reveal
import { gameStore } from './gameStore.js';
import { peerRoom } from './peerRoom.js';
import { soundFx } from './soundFx.js';
import { vibrate } from './device.js';
import { parseNumberAnswer } from '../shared/scoring.js';
import { burstCelebration, showToast } from '../ui/effects.js';
import { afterSuspense } from '../ui/roundMotion.js';
import { paintAnswerProgress, paintTimer } from '../ui/hud.js';

// The leader's nudge waits so that answers sent at the last second arrive first
const LATE_ANSWER_MS = 450;
const BUZZ_NUDGE_MS = 1200;

let countdownId = null;
let handledBuzzDeadline = 0;

export function stopTimer() {
  clearInterval(countdownId);
  countdownId = null;
}

export function startTimer() {
  stopTimer();
  vibrate('turn');
  countdownId = setInterval(tick, 250);
}

function tick() {
  const s = gameStore.state;
  if (s.screen !== 'play' || s.phase !== 'question') {
    stopTimer();
    return;
  }
  // The round clock stands still while the buzzer holder answers inside their own window
  if (s.gameMode === 'buzzer' && s.buzzerHolder && s.buzzerDeadline) {
    checkBuzzerDeadline(s);
    return;
  }

  // Wall-clock based, so a phone that slept in the background does not drift
  const elapsedSec = Math.floor((Date.now() - (s.roundStartedAt || Date.now())) / 1000);
  const timeLeft = Math.max(0, (s.roundDurationSec || 15) - elapsedSec);
  if (timeLeft === s.timeLeft && timeLeft > 0) return;
  s.timeLeft = timeLeft;
  paintTimer(s);
  if (timeLeft > 0 && timeLeft <= 5) soundFx.tick(true);
  if (timeLeft === 0) {
    stopTimer();
    onTimeExpired();
  }
}

function checkBuzzerDeadline(s) {
  const late = Date.now() - s.buzzerDeadline;
  if (late < 0) return;
  if (s.playMode === 'local') {
    answerBuzzerLocally('', 'انتهى وقت الجرس (-50)! الجرس مفتوح للبقية 🔔');
    return;
  }
  if (handledBuzzDeadline === s.buzzerDeadline) return;
  if (s.buzzerHolder === s.myId) {
    handledBuzzDeadline = s.buzzerDeadline;
    peerRoom.sendToServer('BUZZ_ANSWER', { value: '', roundIndex: s.currentIndex });
  } else if (s.role === 'host' && late >= BUZZ_NUDGE_MS) {
    // The holder's device froze: the leader asks the server to release the buzzer
    handledBuzzDeadline = s.buzzerDeadline;
    peerRoom.sendToServer('BUZZ_TIMEOUT', { roundIndex: s.currentIndex });
  }
}

export function answerBuzzerLocally(value, wrongMessage = 'إجابة خاطئة (-50)! الجرس مفتوح للبقية 🔔') {
  const res = gameStore.submitBuzzerLocal(gameStore.state.buzzerHolder, value);
  if (res.resolved) {
    finalizeReveal();
    return;
  }
  soundFx.mismatch();
  showToast(wrongMessage, 'error');
}

// Whatever was typed when the time ran out still counts
function readDraft() {
  const draft = (document.getElementById('open-answer-input')?.value || '').trim().slice(0, 90);
  if (gameStore.currentQuestion?.type !== 'number') return draft;
  const number = parseNumberAnswer(draft);
  return number === null ? '' : String(number);
}

function onTimeExpired() {
  const s = gameStore.state;
  const draft = readDraft();

  if (s.playMode === 'local') {
    if (s.gameMode === 'buzzer') {
      finalizeReveal();
      return;
    }
    const activeId = gameStore.activePlayerId;
    if (activeId && s.answers[activeId] === undefined) gameStore.recordAnswer(activeId, draft);
    advanceLocalTurn();
    return;
  }

  const roundIndex = s.currentIndex;
  const me = s.players.find((p) => p.id === s.myId);
  if (me && !me.eliminated && s.answers[s.myId] === undefined) {
    gameStore.recordAnswer(s.myId, draft);
    peerRoom.sendToServer('SUBMIT_ANSWER', { value: draft, roundIndex });
  }
  if (s.role !== 'host') return;
  setTimeout(() => {
    const now = gameStore.state;
    if (now.screen === 'play' && now.phase === 'question' && now.currentIndex === roundIndex) {
      peerRoom.sendToServer('FORCE_REVEAL', { roundIndex });
    }
  }, LATE_ANSWER_MS);
}

export function pickAnswer(value) {
  const s = gameStore.state;
  if (s.phase !== 'question') return;

  if (s.playMode === 'local') {
    soundFx.lockIn();
    vibrate('lock');
    gameStore.recordAnswer(gameStore.activePlayerId, value);
    advanceLocalTurn();
    return;
  }

  if (s.answers[s.myId] !== undefined) return;
  if (!peerRoom.sendToServer('SUBMIT_ANSWER', { value, roundIndex: s.currentIndex })) {
    showToast('تعذر إرسال الإجابة — تحقق من الاتصال وحاول مجدداً', 'error');
    return;
  }
  soundFx.lockIn();
  vibrate('lock');
  gameStore.recordAnswer(s.myId, value);
}

function advanceLocalTurn() {
  const s = gameStore.state;
  const nextIdx = gameStore.getNextAliveLocalIndex(s.localTurnIndex + 1);
  if (nextIdx >= 0 && nextIdx < s.players.length) {
    stopTimer();
    gameStore.setState({ phase: 'pass', localTurnIndex: nextIdx, fiftyEliminated: [] });
  } else {
    finalizeReveal();
  }
}

// The phone reached the next player: their clock starts now
export function beginLocalTurn() {
  const seconds = gameStore.getQuestionTime(gameStore.currentQuestion);
  gameStore.setState({
    phase: 'question',
    roundStartedAt: Date.now(),
    roundDurationSec: seconds,
    timeLeft: seconds,
  });
  startTimer();
}

function finalizeReveal() {
  stopTimer();
  const result = gameStore.evaluateRound();
  if (result) celebrateReveal(Boolean(result.perPlayer?.[gameStore.state.players[0]?.id]?.won));
}

// currentQuestion still points at the revealed round here
export function celebrateReveal(won) {
  afterSuspense(gameStore.currentQuestion, () => {
    if (won) {
      soundFx.match();
      vibrate('win');
      burstCelebration(34);
    } else {
      soundFx.mismatch();
      vibrate('miss');
    }
  });
}

export function patchAnswerProgress() {
  paintAnswerProgress(gameStore.state);
}
