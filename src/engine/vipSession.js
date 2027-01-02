// VIP rooms: entering, guest invitations, short-lived tokens and the challenge wheel
import { gameStore, makePlayer, CLOSED_GATES, RESET_MODE_FLAGS } from './gameStore.js';
import { peerRoom } from './peerRoom.js';
import { soundFx } from './soundFx.js';
import { startTimer } from './roundFlow.js';
import { authenticateVipServer, revokeVipInviteServer, rotateVipTokenServer, verifyVipGuestInviteServer } from './vipClient.js';
import { VIP_ART_MAP, clearServerVipDeck, getServerVipDeck, setServerVipDeck } from '../data/qVip.js';
import { getServerCompatBank, setServerCompatBank } from '../data/qVipCompat.js';
import { VIP_WHEEL_SEGMENTS, getServerWheelPrompts, pickWheelPrompt, setServerWheelPrompts } from '../data/qVipWheel.js';
import { STORAGE_PREFIX } from '../config/env.js';
import { burstCelebration, showToast, spinWheel } from '../ui/effects.js';

const ROTATE_EVERY_MS = 12 * 60 * 1000; // tokens live 20 minutes
const VIP_MAX_PLAYERS = 8;
const WHEEL_TICKS = 12;

let rotateTimerId = null;
let wheelTickId = null;
let wheelDoneId = null;

// ---- Content: lives in memory only, and in this tab's session so a refresh keeps it
export const exportVipContent = () => ({
  deck: getServerVipDeck(),
  compat: getServerCompatBank(),
  wheel: getServerWheelPrompts(),
});

export function importVipContent({ deck, compat, wheel }) {
  setServerVipDeck(deck);
  setServerCompatBank(compat);
  setServerWheelPrompts(wheel);
}

function preloadArt() {
  for (const { src } of Object.values(VIP_ART_MAP)) new Image().src = src;
}

function rememberName(name) {
  try { localStorage.setItem(`${STORAGE_PREFIX}name`, name); } catch {}
}

// ---- Tokens
function stopTokenRotation() {
  clearInterval(rotateTimerId);
  rotateTimerId = null;
}

async function rotateToken() {
  const s = gameStore.state;
  if (!s.isVip || s.playMode !== 'online') {
    stopTokenRotation();
    return;
  }
  const key = s.role === 'host' ? 'vipHostToken' : 'vipGuestToken';
  const current = s[key];
  if (!current) return;
  try {
    const res = await rotateVipTokenServer(current);
    // The room may have been left, or the token replaced, while the request was under way
    if (!res?.token || gameStore.state[key] !== current) return;
    if (key === 'vipHostToken') peerRoom.vipHostToken = res.token;
    gameStore.setState({ [key]: res.token });
  } catch {}
}

export function startTokenRotation(immediately = false) {
  stopTokenRotation();
  rotateTimerId = setInterval(rotateToken, ROTATE_EVERY_MS);
  if (immediately) rotateToken();
}

export function endVipSession() {
  const s = gameStore.state;
  stopTokenRotation();
  stopWheel();
  if (s.isVip && s.role === 'host' && s.vipHostToken) revokeVipInviteServer(s.vipHostToken);
  clearServerVipDeck();
  setServerCompatBank([]);
  setServerWheelPrompts({});
}

// ---- Entering
export async function enterVip(rawName, passcode) {
  if (gameStore.state.connecting) return;
  soundFx.tap();
  if (rawName) {
    gameStore.state.myName = rawName;
    rememberName(rawName);
  }
  gameStore.setState({ connecting: true, vipGateError: '' });

  let auth;
  try {
    auth = await authenticateVipServer(passcode);
  } catch (err) {
    soundFx.mismatch();
    gameStore.setState({ connecting: false, vipGateError: err.message });
    return;
  }
  const onThisDevice = gameStore.state.vipGateMode === 'local';
  const needed = onThisDevice && gameStore.state.vipMode === 'compat' ? auth.compat : auth.questions;
  if (!needed?.length) {
    revokeVipInviteServer(auth.hostToken);
    gameStore.setState({ connecting: false, vipGateError: 'أسئلة VIP غير متاحة الآن، حاول بعد قليل' });
    return;
  }
  importVipContent({ deck: auth.questions, compat: auth.compat, wheel: auth.wheelPrompts });
  preloadArt();
  const name = rawName || auth.slot.label;
  rememberName(name);

  if (onThisDevice) startVipOnThisDevice(auth, name);
  else await openVipRoom(auth, name);
}

function startVipOnThisDevice(auth, name) {
  revokeVipInviteServer(auth.hostToken); // no room will be opened with it
  soundFx.joined();
  const me = makePlayer('local-0', name, 0, true, auth.slot);
  const partner = makePlayer('local-1', gameStore.state.localNames[1] || 'الشريك', 1, false);
  gameStore.setState({
    ...RESET_MODE_FLAGS,
    ...CLOSED_GATES,
    isVip: true,
    gameMode: 'classic',
    vipSlot: auth.slot,
    vipHostToken: '',
    vipInviteKey: '',
    myName: name,
    playMode: 'local',
    role: 'host',
    myId: me.id,
    players: [me, partner],
    connecting: false,
    showVipGate: false,
  });
  gameStore.startMatch();
  startTimer();
}

async function openVipRoom(auth, name) {
  gameStore.setState({
    ...RESET_MODE_FLAGS,
    isVip: true,
    gameMode: 'classic',
    vipSlot: auth.slot,
    vipHostToken: auth.hostToken,
    vipInviteKey: auth.inviteKey,
    myName: name,
    playMode: 'online',
    role: 'host',
    myId: 'host',
    players: [makePlayer('host', name, 0, true, auth.slot)],
    maxPlayers: VIP_MAX_PLAYERS,
  });
  try {
    await peerRoom.createVipRoomWithKey(auth.inviteKey, auth.hostToken);
  } catch (err) {
    revokeVipInviteServer(auth.hostToken);
    clearServerVipDeck();
    gameStore.setState({ isVip: false, vipHostToken: '', vipInviteKey: '', connecting: false, vipGateError: err.message });
    return;
  }
  startTokenRotation();
  gameStore.setState({ screen: 'lobby', roomCode: 'VIP', connected: true, connecting: false, showVipGate: false });
  showToast('غرفة كبار الشخصيات مفتوحة الآن — أرسل رابط الدعوة لأي ضيف تريد!', 'gold');
}

export async function joinVipAsGuest(rawName) {
  if (gameStore.state.connecting) return;
  soundFx.tap();
  const name = rawName || 'ضيف';
  const inviteKey = gameStore.state.pendingVipInvite;
  rememberName(name);
  gameStore.setState({
    ...RESET_MODE_FLAGS,
    isVip: true,
    gameMode: 'classic',
    vipInviteKey: inviteKey,
    myName: name,
    playMode: 'online',
    role: 'guest',
    connecting: true,
    vipGateError: '',
  });
  try {
    const verified = await verifyVipGuestInviteServer(inviteKey);
    preloadArt();
    const { peerId } = await peerRoom.joinVipRoomByInvite(inviteKey);
    startTokenRotation();
    gameStore.setState({
      screen: 'lobby',
      vipGuestToken: verified?.guestToken || '',
      myId: peerId,
      roomCode: 'VIP',
      connected: true,
      connecting: false,
      pendingVipInvite: '',
    });
  } catch (err) {
    gameStore.setState({ isVip: false, role: 'host', vipInviteKey: '', connecting: false, vipGateError: err.message });
  }
}

// ---- Wheel
export function stopWheel() {
  clearInterval(wheelTickId);
  clearTimeout(wheelDoneId);
  wheelTickId = null;
  wheelDoneId = null;
}

export function closeWheel() {
  stopWheel();
  gameStore.setState({ showVipWheel: false, vipWheelState: { ...gameStore.state.vipWheelState, spinning: false } });
}

function publishWheel(vipWheelState) {
  gameStore.setState({ vipWheelState });
  const s = gameStore.state;
  if (s.playMode === 'online' && s.role === 'host') peerRoom.broadcast('VIP_WHEEL_SPIN', vipWheelState);
}

export function turnWheel() {
  const s = gameStore.state;
  const wheel = s.vipWheelState || {};
  if (wheel.spinning) return;

  const index = Math.floor(Math.random() * VIP_WHEEL_SEGMENTS.length);
  const slice = 360 / VIP_WHEEL_SEGMENTS.length;
  const from = Number(wheel.angle) || 0;
  const landing = 360 - (index * slice + slice / 2) + (Math.random() * 16 - 8);
  const angle = Math.ceil(from / 360) * 360 + 1440 + landing;

  const used = new Set(wheel.usedKeys || []);
  const prompt = pickWheelPrompt(VIP_WHEEL_SEGMENTS[index].id, used);
  used.add(prompt.key);
  const roster = s.players.length ? s.players : [{ name: s.myName || 'أنت' }];
  const spin = {
    spinning: true,
    angle,
    targetPlayer: roster[Math.floor(Math.random() * roster.length)].name,
    segment: VIP_WHEEL_SEGMENTS[index],
    prompt: prompt.text,
    usedKeys: [...used],
  };
  publishWheel(spin);
  spinWheel(from, angle);

  stopWheel();
  let ticks = 0;
  wheelTickId = setInterval(() => {
    soundFx.wheelTick();
    ticks += 1;
    if (ticks >= WHEEL_TICKS) clearInterval(wheelTickId);
  }, 240);
  wheelDoneId = setTimeout(() => {
    stopWheel();
    if (!gameStore.state.showVipWheel || !gameStore.state.isVip) return;
    publishWheel({ ...spin, spinning: false });
    soundFx.match();
    burstCelebration(30);
  }, 3450);
}
