// Connects the room socket to the game: connection events here, messages in hostMessages / guestMessages
import { gameStore } from './gameStore.js';
import { peerRoom } from './peerRoom.js';
import { soundFx } from './soundFx.js';
import { clearRoomSession } from './roomSession.js';
import { cleanText } from './sanitize.js';
import { createGuestMessages } from './guestMessages.js';
import { createHostMessages } from './hostMessages.js';
import { syncLobbyToAllGuests } from './lobbySync.js';
import { showToast } from '../ui/effects.js';

export function bindRoomHandlers(hooks) {
  const receiveAsPlayer = createGuestMessages(hooks);
  const leader = createHostMessages(hooks);
  const inRoom = (s) => s.playMode === 'online' && s.screen !== 'home';

  peerRoom.setHandlers({
    onRoleChange(role) {
      gameStore.setState({ role });
    },

    onRoomLock(locked) {
      if (gameStore.state.roomLocked !== locked) gameStore.setState({ roomLocked: locked });
    },

    onTransferFailed() {
      showToast('هذا اللاعب غير متصل الآن — القيادة بقيت معك', 'error');
    },

    onHostGuestJoin() {
      soundFx.joined();
    },

    onHostGuestLeave(peerId, intentional = true) {
      const s = gameStore.state;
      if ((s.spectators || []).some((sp) => sp.id === peerId)) {
        gameStore.setState({ spectators: s.spectators.filter((sp) => sp.id !== peerId) });
        if (s.screen === 'lobby') syncLobbyToAllGuests();
        return;
      }

      const leftPlayer = s.players.find((p) => p.id === peerId);
      if (!leftPlayer) return;
      if (s.screen !== 'lobby' && !intentional) {
        showToast(`انقطع اتصال ${leftPlayer.name} مؤقتاً — بانتظار عودته تلقائياً...`, 'gold');
        return;
      }

      leader.forget(peerId);
      gameStore.setState({ players: s.players.filter((p) => p.id !== peerId) });
      if (s.screen === 'lobby') syncLobbyToAllGuests();
      showToast(`خرج ${leftPlayer.name} من الغرفة`, 'error');
      if (s.screen !== 'play') return;
      if (s.isSpy) hooks.onHostSpyLeave(peerId);
      else if (s.isTaboo) hooks.onHostTabooLeave(peerId);
    },

    onGuestConnected(myPeerId) {
      soundFx.joined();
      const s = gameStore.state;
      gameStore.setState({ role: 'guest', myId: myPeerId, connected: true, connecting: false, errorMsg: '' });
      if (s.isDisplay) peerRoom.sendToServer('DISPLAY_MODE', {});
      peerRoom.sendToHost('JOIN_HELLO', {
        id: myPeerId,
        display: Boolean(s.isDisplay),
        name: s.isDisplay ? 'شاشة العرض' : cleanText(s.myName || 'ضيف', 18),
        inviteKey: s.isVip ? s.vipInviteKey : '',
      });
      if (s.screen === 'home') {
        showToast(s.isVip ? 'تم دخولك لغرفة كبار الشخصيات بالدعوة الخاصة!' : 'تم الاتصال بغرفة شلتنا!', 'gold');
      }
    },

    onGuestDisconnected(reason) {
      hooks.stopTimer();
      clearRoomSession();
      if (!inRoom(gameStore.state)) return;
      gameStore.setState({ connected: false, reconnecting: false });
      showToast(reason || 'انقطع الاتصال بالغرفة', 'error');
    },

    onReconnecting() {
      if (inRoom(gameStore.state)) gameStore.setState({ connected: false, reconnecting: true });
    },

    onReconnected() {
      const s = gameStore.state;
      if (!inRoom(s)) return;
      gameStore.setState({ connected: true, reconnecting: false });
      // A running match is restored by the server snapshot; do not push a stale lobby over it
      if (s.role === 'host' && s.screen === 'lobby' && !peerRoom.hasServerMatch) syncLobbyToAllGuests();
      showToast('تمت إعادة الاتصال بالغرفة بنجاح!', 'gold');
    },

    onMessage({ type, data }, from) {
      if (!data || typeof data !== 'object') return;
      // The leader gets messages from players by id; server messages are handled the same way on every device
      if (gameStore.state.role === 'host' && from !== 'server') leader.receive(type, data, from);
      else receiveAsPlayer(type, data, from);
    },

    onError(err) {
      clearRoomSession();
      gameStore.setState({ reconnecting: false, connecting: false, errorMsg: err.message });
      showToast(err.message, 'error');
    },
  });
}
