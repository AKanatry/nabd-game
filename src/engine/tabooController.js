// "الكلمة الممنوعة / بدون كلام" (Taboo) Game Controller — Supports Both Local Team Play & Online Room Play
import { gameStore } from './gameStore.js';
import { peerRoom } from './peerRoom.js';
import { buildTabooDeck } from '../data/qTaboo.js';
import { soundFx } from './soundFx.js';
import { burstCelebration, showToast } from '../ui/effects.js';

let tabooTimerId = null;

export function stopTabooTimer() {
  if (tabooTimerId) {
    clearInterval(tabooTimerId);
    tabooTimerId = null;
  }
}

export function startTabooTimer() {
  stopTabooTimer();
  tabooTimerId = setInterval(() => {
    const s = gameStore.state;
    const tb = s.tabooState;
    if (!s.isTaboo || s.screen !== 'play' || !tb || tb.phase !== 'turn') {
      stopTabooTimer();
      return;
    }
    const elapsed = Math.floor((Date.now() - (tb.turnStartedAt || Date.now())) / 1000);
    const rem = Math.max(0, (tb.turnDurationSec || 60) - elapsed);
    if (rem === tb.timeLeft && rem > 0) return;
    tb.timeLeft = rem;

    const el = document.getElementById('taboo-timer-value');
    const pill = document.getElementById('taboo-timer-pill');
    if (el) el.textContent = `${rem}ث`;
    if (pill) pill.classList.toggle('is-urgent', rem <= 8);

    if (rem > 0 && rem <= 5) soundFx.tick(true);
    if (rem === 0) {
      stopTabooTimer();
      if (s.playMode === 'local' || s.role === 'host') {
        finishTabooTurn();
      }
    }
  }, 250);
}

export function syncTabooToGuest(peerId, isSpectator = false) {
  const s = gameStore.state;
  if (s.playMode !== 'online' || s.role !== 'host' || !s.tabooState) return;
  const tb = s.tabooState;
  const activeCard = tb.cards[tb.cardIndex] || null;
  const describerId = tb.describerId;
  const p = s.players.find((pl) => pl.id === peerId);
  const isDescriber = !isSpectator && peerId === describerId;
  const isSameTeam = p ? p.team === tb.activeTeam : false;
  const canSeeCard = isSpectator ? false : (isDescriber || !isSameTeam);
  const elapsed = tb.phase === 'turn' ? Math.floor((Date.now() - (tb.turnStartedAt || Date.now())) / 1000) : 0;
  const rem = tb.phase === 'turn' ? Math.max(0, (tb.turnDurationSec || 60) - elapsed) : tb.timeLeft;

  peerRoom.sendToGuest(peerId, 'TABOO_SYNC', {
    phase: tb.phase,
    roundNum: tb.roundNum,
    totalRounds: tb.totalRounds,
    activeTeam: tb.activeTeam,
    describerId,
    describerName: tb.describerName,
    redScore: tb.redScore,
    goldScore: tb.goldScore,
    turnHits: tb.turnHits,
    turnFaults: tb.turnFaults,
    turnSkips: tb.turnSkips,
    turnDurationSec: tb.turnDurationSec,
    turnStartedAt: tb.turnStartedAt,
    timeLeft: rem,
    card: canSeeCard ? activeCard : null,
    canSeeCard,
    isDescriber,
    isSpectator,
    players: s.players,
  });
}

function broadcastTabooState() {
  const s = gameStore.state;
  if (s.playMode !== 'online' || s.role !== 'host' || !s.tabooState) return;
  for (const p of s.players) {
    if (p.id === s.myId) continue;
    syncTabooToGuest(p.id, false);
  }
  for (const sp of (s.spectators || [])) {
    syncTabooToGuest(sp.id, true);
  }
}

export function startTabooMatch() {
  if (gameStore.state.playMode === 'online' && gameStore.state.role === 'host') {
    gameStore.promoteSpectators();
  }
  const s = gameStore.state;
  const cards = buildTabooDeck(s.tabooCat || 'tb_all', 60);
  let players = s.players.map((p, idx) => ({
    ...p,
    team: p.team === 'gold' ? 'gold' : p.team === 'red' ? 'red' : (idx % 2 === 0 ? 'red' : 'gold'),
    score: 0,
  }));
  // Ensure both teams have at least 1 player when 2+ players exist so opponents never leak words to teammates
  if (players.length >= 2) {
    const hasRed = players.some((p) => p.team === 'red');
    const hasGold = players.some((p) => p.team === 'gold');
    if (!hasRed || !hasGold) {
      players = players.map((p, idx) => ({ ...p, team: idx % 2 === 0 ? 'red' : 'gold' }));
    }
  }
  const firstDescriber = players.find((p) => p.team === 'red') || players[0];

  const tabooState = {
    phase: 'ready', // 'ready' | 'turn' | 'turn_end' | 'done'
    cards,
    cardIndex: 0,
    roundNum: 1,
    totalRounds: Math.max(4, Math.min(8, players.length * 2)),
    activeTeam: firstDescriber?.team || 'red',
    describerId: firstDescriber?.id || '',
    describerName: firstDescriber?.name || 'لاعب 1',
    redIdx: firstDescriber?.team === 'red' ? 1 : 0,
    goldIdx: firstDescriber?.team === 'gold' ? 1 : 0,
    redScore: 0,
    goldScore: 0,
    turnHits: 0,
    turnFaults: 0,
    turnSkips: 0,
    turnDurationSec: s.tabooDurationSec || 60,
    turnStartedAt: 0,
    timeLeft: s.tabooDurationSec || 60,
  };

  gameStore.setState({
    screen: 'play',
    isTaboo: true,
    players,
    tabooState,
    errorMsg: '',
  });
  soundFx.joined();
  broadcastTabooState();
}

export function beginTabooTurn() {
  const s = gameStore.state;
  const tb = s.tabooState;
  if (!tb || tb.phase !== 'ready') return;
  const next = {
    ...tb,
    phase: 'turn',
    turnHits: 0,
    turnFaults: 0,
    turnSkips: 0,
    turnStartedAt: Date.now(),
    timeLeft: tb.turnDurationSec,
  };
  gameStore.setState({ tabooState: next });
  soundFx.buzzer();
  startTabooTimer();
  broadcastTabooState();
}

export function recordTabooAction(kind) {
  const s = gameStore.state;
  const tb = s.tabooState;
  if (!tb || tb.phase !== 'turn') return;
  if (s.playMode === 'online' && s.role !== 'host') {
    peerRoom.sendToHost('TABOO_ACTION', { kind });
    return;
  }

  let { redScore, goldScore, turnHits, turnFaults, turnSkips, cardIndex } = tb;
  if (kind === 'correct') {
    if (tb.activeTeam === 'gold') goldScore += 1;
    else redScore += 1;
    turnHits += 1;
    soundFx.match();
  } else if (kind === 'fault') {
    if (tb.activeTeam === 'gold') goldScore = Math.max(0, goldScore - 1);
    else redScore = Math.max(0, redScore - 1);
    turnFaults += 1;
    soundFx.mismatch();
    showToast('كلمة ممنوعة! (-1 نقطة)', 'error');
  } else if (kind === 'skip') {
    turnSkips += 1;
    soundFx.tap();
  }

  cardIndex = tb.cards.length ? (cardIndex + 1) % tb.cards.length : 0;
  gameStore.setState({
    tabooState: { ...tb, redScore, goldScore, turnHits, turnFaults, turnSkips, cardIndex },
  });
  broadcastTabooState();
}

export function finishTabooTurn(force = false) {
  stopTabooTimer();
  const s = gameStore.state;
  const tb = s.tabooState;
  if (!tb || (!force && tb.phase !== 'turn') || (force && tb.phase !== 'turn' && tb.phase !== 'ready')) return;
  const isLast = tb.roundNum >= tb.totalRounds;
  const next = {
    ...tb,
    phase: isLast ? 'done' : 'turn_end',
    timeLeft: 0,
  };
  gameStore.setState({ tabooState: next });
  if (isLast) {
    soundFx.fanfare();
    burstCelebration(55);
  } else {
    soundFx.pop();
  }
  broadcastTabooState();
}

export function nextTabooTurn() {
  const s = gameStore.state;
  const tb = s.tabooState;
  if (!tb || tb.phase !== 'turn_end') return;

  const nextTeam = tb.activeTeam === 'red' ? 'gold' : 'red';
  const redPlayers = s.players.filter((p) => p.team !== 'gold');
  const goldPlayers = s.players.filter((p) => p.team === 'gold');
  let redIdx = tb.redIdx;
  let goldIdx = tb.goldIdx;

  let nextDescriber;
  if (nextTeam === 'gold' && goldPlayers.length) {
    nextDescriber = goldPlayers[goldIdx % goldPlayers.length];
    goldIdx += 1;
  } else if (redPlayers.length) {
    nextDescriber = redPlayers[redIdx % redPlayers.length];
    redIdx += 1;
  } else {
    nextDescriber = s.players[tb.roundNum % s.players.length];
  }

  const next = {
    ...tb,
    phase: 'ready',
    roundNum: tb.roundNum + 1,
    activeTeam: nextTeam,
    describerId: nextDescriber?.id || '',
    describerName: nextDescriber?.name || 'لاعب',
    redIdx,
    goldIdx,
    cardIndex: tb.cards.length ? (tb.cardIndex + 1) % tb.cards.length : 0,
    timeLeft: tb.turnDurationSec,
  };
  gameStore.setState({ tabooState: next });
  soundFx.tap();
  broadcastTabooState();
}

export function handleTabooPlayerLeave(leftId) {
  const s = gameStore.state;
  const tb = s.tabooState;
  if (!s.isTaboo || s.screen !== 'play' || !tb || tb.phase === 'done') return;
  if (s.players.length < 2) {
    stopTabooTimer();
    gameStore.setState({ tabooState: { ...tb, phase: 'done', timeLeft: 0 } });
    broadcastTabooState();
    return;
  }
  if (tb.describerId === leftId && (tb.phase === 'ready' || tb.phase === 'turn')) {
    stopTabooTimer();
    showToast('غادر الواصف الحالي — تم إنهاء الدور للانتقال للاعب التالي', 'gold');
    finishTabooTurn(true);
  } else {
    broadcastTabooState();
  }
}
