// What the room leader's device does with messages from the other players.
// Question matches run on the server, so only lobby joins, Spy, Taboo and reactions arrive here.
import { gameStore, makePlayer } from './gameStore.js';
import { peerRoom } from './peerRoom.js';
import { soundFx } from './soundFx.js';
import { cleanText } from './sanitize.js';
import { syncLobbyToAllGuests } from './lobbySync.js';
import { showToast, spawnReaction } from '../ui/effects.js';

const REACTION_GAP_MS = 700;

export function createHostMessages(hooks) {
  const lastReactionAt = new Map();

  function relayReaction(data, fromId, senderName) {
    const now = Date.now();
    if (now - (lastReactionAt.get(fromId) || 0) < REACTION_GAP_MS) return;
    lastReactionAt.set(fromId, now);
    const reactionId = cleanText(data.reactionId, 24);
    soundFx.pop();
    spawnReaction(reactionId, senderName);
    peerRoom.broadcast('REACTION', { reactionId, senderName }, fromId);
  }

  function addSpectator(entry, s) {
    gameStore.setState({ spectators: [...(s.spectators || []).filter((sp) => sp.id !== entry.id), entry] });
  }

  function resyncPartyGame(peerId, isSpectator, s) {
    if (s.isTaboo && s.tabooState) hooks.onHostTabooSyncGuest(peerId, isSpectator);
    else if (s.isSpy && s.spyState) hooks.onHostSpySyncGuest(peerId, isSpectator);
    // Question matches are resynced by the server itself (MATCH_SNAPSHOT)
  }

  function onJoin(data, fromId, s) {
    const known = s.players.some((p) => p.id === fromId);
    const inGame = s.screen !== 'lobby';
    if (inGame && known) {
      resyncPartyGame(fromId, false, s);
      return;
    }
    if (s.isVip && !(s.vipInviteKey && data.inviteKey === s.vipInviteKey)) {
      peerRoom.kickGuest(fromId, 'دعوة غرفة كبار الشخصيات غير صالحة أو منتهية');
      return;
    }
    const display = Boolean(data.display);

    // Latecomers watch the running game instead of being turned away
    if (inGame) {
      const name = cleanText(data.name, 18) || 'متفرّج';
      addSpectator({ id: fromId, name, display }, s);
      resyncPartyGame(fromId, true, s);
      showToast(`انضم ${name} كمتفرّج في الجمهور 👁️`, 'gold');
      return;
    }

    const name = cleanText(data.name, 18) || 'ضيف';
    // A TV screen watches: never a player, never promoted
    if (!known && (display || s.players.length >= s.maxPlayers)) {
      addSpectator({ id: fromId, name, display }, s);
      peerRoom.sendToGuest(fromId, 'SPECTATOR_MODE', { isSpectator: true });
      syncLobbyToAllGuests();
      showToast(display ? 'اتصلت شاشة العرض' : `الغرفة ممتلئة — انضم ${name} كمتفرّج 👁️`, 'gold');
      return;
    }

    const badge = s.isVip ? { id: null, label: 'ضيف بدعوة خاصة', color: null } : null;
    const players = known
      ? s.players.map((p) => (p.id === fromId ? { ...p, name } : p))
      : [...s.players, makePlayer(fromId, name, s.players.length, false, badge)];
    gameStore.setState({ players, connected: players.length > 1 });
    syncLobbyToAllGuests();
    if (!known) showToast(`انضم ${name} (${players.length}/${s.maxPlayers})`, 'gold');
  }

  function onTabooAction(data, sender, s) {
    const tb = s.tabooState;
    if (!s.isTaboo || !tb) return;
    const isDescriber = sender.id === tb.describerId;
    const isMonitor = sender.team !== tb.activeTeam;
    const kind = cleanText(data.kind, 16);
    const allowed = kind === 'fault' ? isDescriber || isMonitor : ['correct', 'skip'].includes(kind) && isDescriber;
    if (allowed) hooks.onHostTabooAction(kind);
  }

  return {
    forget: (peerId) => lastReactionAt.delete(peerId),

    receive(type, data, fromId) {
      const s = gameStore.state;
      if (type === 'JOIN_HELLO') return onJoin(data, fromId, s);

      const sender = s.players.find((p) => p.id === fromId);
      const watcher = sender ? null : (s.spectators || []).find((sp) => sp.id === fromId);
      if (type === 'REACTION' && (sender || watcher)) {
        return relayReaction(data, fromId, sender ? sender.name : `${watcher.name} (جمهور)`);
      }
      if (!sender || s.screen !== 'play') return undefined;

      if (type === 'TABOO_ACTION') onTabooAction(data, sender, s);
      else if (type === 'SPY_VOTE' && s.isSpy) hooks.onHostSpyVote(fromId, cleanText(data.targetId, 48));
      else if (type === 'SPY_GUESS' && s.isSpy) hooks.onHostSpyGuess(fromId, cleanText(data.word, 80));
      return undefined;
    },
  };
}
