import { gameStore, makePlayer } from './gameStore.js';
import { peerRoom } from './peerRoom.js';
import { verifyVipHash } from './vipAuth.js';
import { soundFx } from './soundFx.js';
import { burstCelebration, showToast, spawnReaction } from '../ui/effects.js';

export function syncLobbyToAllGuests() {
  const s = gameStore.state;
  peerRoom.broadcast('LOBBY_SYNC', {
    players: s.players,
    selectedCats: s.selectedCats,
    vipVibe: s.vipVibe,
    isVip: s.isVip,
    roundCount: s.roundCount,
    maxPlayers: s.maxPlayers,
  });
}

export function bindRoomHandlers({ startTimer, stopTimer, finalizeReveal, triggerHostReveal }) {
  peerRoom.setHandlers({
    onHostGuestJoin(peerId) {
      const s = gameStore.state;
      if (s.screen !== 'lobby') {
        peerRoom.kickGuest(peerId, 'الجولة بدأت بالفعل — انتظر الجولة القادمة');
        return;
      }
      if (s.players.length >= s.maxPlayers) {
        peerRoom.kickGuest(peerId, `الغرفة مكتملة (${s.maxPlayers}/${s.maxPlayers})`);
        return;
      }
      soundFx.joined();
    },

    onHostGuestLeave(peerId) {
      const s = gameStore.state;
      const leftPlayer = s.players.find((p) => p.id === peerId);
      const remaining = s.players.filter((p) => p.id !== peerId);
      gameStore.setState({ players: remaining });
      syncLobbyToAllGuests();

      if (leftPlayer) {
        showToast(`خرج ${leftPlayer.name} من الغرفة`, 'error');
      }
      // If we were waiting for this player's answer, check if remaining all answered
      if (s.screen === 'play' && s.phase === 'question' && remaining.length > 0 && gameStore.allPlayersAnswered()) {
        triggerHostReveal();
      }
    },

    onGuestConnected(myPeerId) {
      soundFx.joined();
      const s = gameStore.state;
      gameStore.setState({ role: 'guest', myId: myPeerId, connected: true, connecting: false, errorMsg: '' });
      peerRoom.sendToHost('JOIN_HELLO', {
        id: myPeerId,
        name: s.myName || s.vipSlot?.label || 'ضيف',
        vipHash: s.isVip ? s.vipHash : '',
        inviteKey: s.isVip ? s.vipInviteKey : '',
      });
      showToast(s.isVip ? 'تم دخولك لغرفة VIP بالدعوة الخاصة!' : 'تم الاتصال بغرفة شلتنا!', 'gold');
    },

    onGuestDisconnected() {
      stopTimer();
      if (gameStore.state.playMode === 'online' && gameStore.state.screen !== 'home') {
        gameStore.setState({ connected: false });
        showToast('انقطع الاتصال بالغرفة', 'error');
      }
    },

    onMessage({ type, data }, fromPeerId) {
      const s = gameStore.state;

      // --- HOST RECEIVES FROM GUEST ---
      if (s.role === 'host') {
        if (type === 'JOIN_HELLO') {
          let vipSlot = null;
          if (s.isVip) {
            // Allow guests invited via the host's private VIP invite key (even without a VIP passcode!)
            const validInvite = Boolean(s.vipInviteKey && data.inviteKey === s.vipInviteKey);
            vipSlot = data.vipHash ? verifyVipHash(data.vipHash) : null;
            if (!validInvite && !vipSlot) {
              peerRoom.kickGuest(fromPeerId, 'دعوة غرفة VIP غير صالحة أو منتهية');
              return;
            }
          }
          const exists = s.players.some((p) => p.id === fromPeerId);
          const guestBadge = vipSlot || (s.isVip ? { id: null, label: 'ضيف بدعوة خاصة', color: null } : null);
          const nextPlayers = exists
            ? s.players.map((p) => (p.id === fromPeerId ? { ...p, name: data.name || p.name } : p))
            : [...s.players, makePlayer(fromPeerId, data.name, s.players.length, false, guestBadge)];
          gameStore.setState({ players: nextPlayers, connected: nextPlayers.length > 1 });
          syncLobbyToAllGuests();
          showToast(`انضم ${data.name || 'ضيف جديد'} (${nextPlayers.length}/${s.maxPlayers})`, 'gold');
          return;
        }

        if (type === 'SUBMIT_ANSWER' && s.phase === 'question') {
          const nextAnswers = gameStore.recordAnswer(fromPeerId, data.value);
          soundFx.tap();
          peerRoom.broadcast('ANSWER_COUNT', { answeredIds: Object.keys(nextAnswers) });
          if (gameStore.allPlayersAnswered(nextAnswers)) {
            triggerHostReveal();
          }
          return;
        }

        if (type === 'OPEN_VOTE' && s.phase === 'reveal') {
          if (gameStore.voteBestOpenAnswer(fromPeerId, data.targetId)) {
            soundFx.match();
            peerRoom.broadcast('OPEN_VOTE_SYNC', {
              openVotes: gameStore.state.openVotes,
              players: gameStore.state.players,
            });
          }
          return;
        }

        if (type === 'CUSTOM_Q') {
          gameStore.injectCustomQuestion(data.text, data.author);
          peerRoom.broadcast('CUSTOM_Q', data, fromPeerId);
          soundFx.pop();
          showToast(`${data.author} أضاف سؤالاً خاصاً للجولة الجاية!`, 'gold');
          return;
        }

        if (type === 'REACTION') {
          soundFx.pop();
          spawnReaction(data.reactionId, data.senderName);
          peerRoom.broadcast('REACTION', data, fromPeerId);
          return;
        }
        return;
      }

      // --- GUEST RECEIVES FROM HOST ---
      if (type === 'KICKED') {
        peerRoom.destroy();
        gameStore.setState({
          screen: 'home',
          connected: false,
          connecting: false,
          errorMsg: data.reason || 'تعذر الدخول للغرفة',
        });
        return;
      }

      if (type === 'LOBBY_SYNC') {
        gameStore.setState({
          screen: s.screen === 'summary' ? 'lobby' : s.screen,
          players: data.players || s.players,
          selectedCats: data.selectedCats || s.selectedCats,
          vipVibe: data.vipVibe || s.vipVibe,
          isVip: typeof data.isVip === 'boolean' ? data.isVip : s.isVip,
          roundCount: data.roundCount || s.roundCount,
          maxPlayers: data.maxPlayers || s.maxPlayers,
          connected: true,
        });
        return;
      }

      if (type === 'START_MATCH') {
        soundFx.joined();
        gameStore.setState({ players: data.players || s.players });
        gameStore.startMatch(data.deck);
        startTimer();
        return;
      }

      if (type === 'ANSWER_COUNT') {
        const stub = { ...s.answers };
        for (const id of data.answeredIds || []) {
          if (!stub[id]) stub[id] = { value: '__locked__', timeMs: 0 };
        }
        gameStore.setState({ answers: stub });
        return;
      }

      if (type === 'REVEAL_SYNC') {
        stopTimer();
        gameStore.setState({
          phase: 'reveal',
          players: data.players,
          answers: data.answers,
          lastRoundResult: data.result,
          history: [...s.history, data.result],
        });
        const myRes = data.result?.perPlayer?.[s.myId];
        if (myRes?.won) {
          soundFx.match();
          burstCelebration(34);
        } else {
          soundFx.mismatch();
        }
        return;
      }

      if (type === 'OPEN_VOTE_SYNC') {
        soundFx.pop();
        gameStore.setState({
          openVotes: data.openVotes,
          players: data.players,
        });
        return;
      }

      if (type === 'NEXT_ROUND') {
        const continued = gameStore.nextRound();
        if (continued) {
          soundFx.tap();
          startTimer();
        } else {
          stopTimer();
          soundFx.match();
          burstCelebration(60);
        }
        return;
      }

      if (type === 'CUSTOM_Q') {
        gameStore.injectCustomQuestion(data.text, data.author);
        soundFx.pop();
        showToast(`${data.author} أضاف سؤالاً خاصاً للجولة الجاية!`, 'gold');
        return;
      }

      if (type === 'REACTION') {
        soundFx.pop();
        spawnReaction(data.reactionId, data.senderName);
      }
    },

    onError(err) {
      gameStore.setState({ connecting: false, errorMsg: err.message });
      showToast(err.message, 'error');
    },
  });
}
