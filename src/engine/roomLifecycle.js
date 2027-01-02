// Opening, joining, leaving and coming back to an online room
import { gameStore, makePlayer, CLOSED_GATES, RESET_MODE_FLAGS } from './gameStore.js';
import { peerRoom } from './peerRoom.js';
import { soundFx } from './soundFx.js';
import { stopTimer } from './roundFlow.js';
import { clearRoomSession, loadRoomSession, saveRoomSession } from './roomSession.js';
import { clearInviteFromUrl } from './share.js';
import { syncLobbyToAllGuests } from './lobbySync.js';
import { handleSpyPlayerLeave, startSpyTimer, stopSpyTimer } from './spyController.js';
import { handleTabooPlayerLeave, startTabooTimer, stopTabooTimer, syncTabooToGuest } from './tabooController.js';
import { endVipSession, exportVipContent, importVipContent, startTokenRotation, stopWheel } from './vipSession.js';
import { loadEnglishBank } from '../data/qEnglish.js';
import { getJoinCode, setJoinCode } from '../ui/codeInput.js';
import { showToast } from '../ui/effects.js';

const MIN_SEATS = { isSpy: 4, isTaboo: 4 };
const ROOM_TITLES = [
  ['isSpy', 'غرفة الجاسوس'],
  ['isTaboo', 'غرفة الكلمة الممنوعة'],
  ['isMostLikely', 'غرفة «مين فينا؟»'],
  ['isKids', 'غرفة الأطفال'],
  ['isEnglish', 'غرفة English Trivia'],
];

// `mode` names the special game, e.g. 'isSpy'; empty opens a normal trivia room
export async function createOnlineRoom(mode = '') {
  const s = gameStore.state;
  if (s.connecting) return;
  soundFx.tap();
  const name = (s.myName || '').trim() || 'القائد';
  gameStore.setState({
    ...RESET_MODE_FLAGS,
    ...CLOSED_GATES,
    ...(mode ? { [mode]: true } : {}),
    playMode: 'online',
    role: 'host',
    myId: 'host',
    myName: name,
    maxPlayers: Math.max(MIN_SEATS[mode] || 0, s.maxPlayers || 6),
    gameMode: mode && mode !== 'isKids' && mode !== 'isEnglish' ? 'classic' : s.gameMode,
    players: [makePlayer('host', name, 0, true)],
    connecting: true,
    errorMsg: '',
  });
  try {
    const { code } = await peerRoom.createRoom();
    gameStore.setState({ screen: 'lobby', roomCode: code, connected: true, connecting: false });
    const title = ROOM_TITLES.find(([flag]) => flag === mode)?.[1] || 'غرفة شلتنا';
    showToast(`${title} مفتوحة بالكود #${code}`, 'gold');
  } catch (err) {
    gameStore.setState({ ...RESET_MODE_FLAGS, connecting: false, errorMsg: err.message });
  }
}

export async function joinOnlineRoom({ display = false } = {}) {
  if (gameStore.state.connecting) return;
  soundFx.tap();
  const code = getJoinCode();
  gameStore.setState({
    ...RESET_MODE_FLAGS,
    playMode: 'online',
    role: 'guest',
    gameMode: 'classic',
    isDisplay: display,
    myName: (gameStore.state.myName || '').trim() || 'صديق',
    connecting: true,
    errorMsg: '',
  });
  try {
    const joined = await peerRoom.joinRoom(code);
    gameStore.setState({
      screen: 'lobby',
      myId: joined.peerId,
      roomCode: joined.code,
      connected: true,
      connecting: false,
    });
  } catch (err) {
    gameStore.setState({ role: 'host', isDisplay: false, connecting: false, errorMsg: err.message });
  }
}

function stopAllClocks() {
  stopTimer();
  stopSpyTimer();
  stopTabooTimer();
}

export function returnToLobby() {
  stopAllClocks();
  stopWheel();
  gameStore.promoteSpectators();
  gameStore.setState({ screen: 'lobby', showVipWheel: false });
  syncLobbyToAllGuests();
}

export function leaveToHome(errorMsg = '') {
  stopAllClocks();
  const s = gameStore.state;
  const handOver = s.playMode === 'online' && s.role === 'host' && !s.isVip && s.players.length > 1;
  endVipSession();
  clearRoomSession();
  peerRoom.destroy(!handOver, handOver);
  setJoinCode('');
  clearInviteFromUrl();
  gameStore.setState({
    ...RESET_MODE_FLAGS,
    ...CLOSED_GATES,
    screen: 'home',
    role: 'host',
    roomCode: '',
    matchId: '',
    players: [],
    connected: false,
    connecting: false,
    reconnecting: false,
    roomLocked: false,
    showQr: false,
    showInvite: false,
    showCustomModal: false,
    fiftyEliminated: [],
    personalDoubles: {},
    buzzerHolder: null,
    buzzerLockedOut: [],
    buzzerPausedAt: 0,
    buzzerDeadline: 0,
    buzzerPenalties: {},
    vipMode: 'classic',
    vipCustomQuestions: [],
    showVipWheel: false,
    showVipGate: false,
    vipGateError: '',
    vipSlot: null,
    vipHostToken: '',
    vipGuestToken: '',
    vipInviteKey: '',
    pendingVipInvite: '',
    errorMsg,
  });
}

// This device just inherited leadership of a Spy/Taboo round: rebuild the leader's side of it
export function restoreHostState({ kind, state, elapsedMs, removedPlayerId }) {
  const s = gameStore.state;
  if (s.role !== 'host' || !state) return;
  const startedAt = Date.now() - (Number(elapsedMs) || 0);
  if (kind === 'spy') {
    const iAmSpy = (state.spyIds || []).includes(s.myId);
    gameStore.setState({
      screen: 'play',
      isSpy: true,
      spyState: { ...state, startedAt, myIsSpy: iAmSpy, myWord: iAmSpy ? '' : state.secretWord, cardVisible: false },
    });
    if (removedPlayerId) handleSpyPlayerLeave(removedPlayerId);
    if (gameStore.state.spyState?.phase === 'discuss') startSpyTimer();
    return;
  }
  gameStore.setState({ screen: 'play', isTaboo: true, tabooState: { ...state, turnStartedAt: startedAt } });
  if (removedPlayerId) handleTabooPlayerLeave(removedPlayerId);
  if (gameStore.state.tabooState?.phase === 'turn') startTabooTimer();
  for (const p of gameStore.state.players) if (p.id !== s.myId) syncTabooToGuest(p.id, false);
}

// ---- Surviving a page refresh
const SESSION_STATE_KEYS = [
  'screen', 'playMode', 'role', 'myId', 'myName', 'roomCode', 'players', 'spectators', 'isSpectator', 'isDisplay', 'maxPlayers',
  'isVip', 'vipMode', 'vipVibe', 'vipSlot', 'vipHostToken', 'vipGuestToken', 'vipInviteKey', 'vipCustomQuestions',
  'isKids', 'isEnglish', 'isSpy', 'isMostLikely', 'isTaboo', 'spyState', 'tabooState',
  'gameMode', 'selectedCats', 'difficulty', 'customTimerSec', 'roundCount',
  'kidsCat', 'engCat', 'mostLikelyCat', 'tabooCat', 'tabooDurationSec', 'spyCat', 'spyDurationSec',
  'matchId', 'statsRecorded', 'roomLocked', 'tournament',
];

function persistRoomSession() {
  const s = gameStore.state;
  if (s.playMode !== 'online' || s.screen === 'home') return;
  const peer = peerRoom.getSession();
  if (!peer) return;
  const state = Object.fromEntries(SESSION_STATE_KEYS.map((key) => [key, s[key]]));
  saveRoomSession({ peer, state, vip: s.isVip ? exportVipContent() : null });
}

export function startSessionPersistence() {
  let pending = 0;
  gameStore.subscribe(() => {
    clearTimeout(pending);
    pending = setTimeout(persistRoomSession, 150);
  });
  // A refresh is not a "leave": keep the seat and come back to it
  window.addEventListener('pagehide', persistRoomSession);
}

export async function restoreRoomSession() {
  const saved = loadRoomSession();
  if (!saved) return;
  // An invitation to a different room wins over the remembered one
  const code = getJoinCode();
  const invite = gameStore.state.pendingVipInvite;
  if ((code && code !== saved.state.roomCode) || (invite && invite !== saved.state.vipInviteKey)) {
    clearRoomSession();
    return;
  }

  if (saved.vip) importVipContent(saved.vip);
  gameStore.setState({ ...saved.state, pendingVipInvite: '', showVipGate: false, connected: false });
  if (saved.state.isEnglish) loadEnglishBank();

  try {
    await peerRoom.resume(saved.peer);
  } catch (err) {
    leaveToHome();
    showToast(err.message || 'انتهت الغرفة السابقة', 'error');
    return;
  }

  gameStore.setState({ connected: true });
  const s = gameStore.state;
  if (s.isVip) startTokenRotation(true);
  if (s.role === 'host') {
    // A question match the server no longer holds cannot be resumed: fall back to the lobby
    if (!peerRoom.hasServerMatch && !s.isSpy && !s.isTaboo && s.screen !== 'lobby') gameStore.setState({ screen: 'lobby' });
    if (gameStore.state.screen === 'lobby' && !peerRoom.hasServerMatch) syncLobbyToAllGuests();
  }
  if (s.isSpy && s.screen === 'play' && s.spyState?.phase === 'discuss') startSpyTimer();
  if (s.isTaboo && s.screen === 'play' && s.tabooState?.phase === 'turn') startTabooTimer();
  showToast('عدت إلى غرفتك 👋', 'gold');
}
