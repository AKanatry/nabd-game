import { gameStore, makePlayer } from './gameStore.js';
import { peerRoom } from './peerRoom.js';
import { soundFx } from './soundFx.js';
import { burstCelebration, showToast, spawnReaction } from '../ui/effects.js';

const lastReactionAt = new Map(); // per-peer anti-spam throttle

function sanitizeText(str, maxLen) {
  return String(str ?? '')
    .replace(/[\u0000-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLen);
}

export function syncLobbyToAllGuests() {
  const s = gameStore.state;
  peerRoom.broadcast('LOBBY_SYNC', {
    players: s.players,
    selectedCats: s.selectedCats,
    vipVibe: s.vipVibe,
    isVip: s.isVip,
    isKids: s.isKids,
    kidsCat: s.kidsCat,
    isEnglish: s.isEnglish,
    engCat: s.engCat,
    roundCount: s.roundCount,
    maxPlayers: s.maxPlayers,
  });
}

export function bindRoomHandlers({ startTimer, stopTimer, triggerHostReveal, patchAnswerProgress }) {
  peerRoom.setHandlers({
    onHostGuestJoin(peerId) {
      const s = gameStore.state;
      const alreadyInRoom = s.players.some((p) => p.id === peerId);
      if (s.screen !== 'lobby' && !alreadyInRoom) {
        peerRoom.kickGuest(peerId, 'الجولة بدأت بالفعل — انتظر الجولة القادمة');
        return;
      }
      if (!alreadyInRoom && s.players.length >= s.maxPlayers) {
        peerRoom.kickGuest(peerId, `الغرفة مكتملة (${s.maxPlayers}/${s.maxPlayers})`);
        return;
      }
      soundFx.joined();
    },

    onHostGuestLeave(peerId) {
      lastReactionAt.delete(peerId);
      const s = gameStore.state;
      const leftPlayer = s.players.find((p) => p.id === peerId);
      const remaining = s.players.filter((p) => p.id !== peerId);
      gameStore.setState({ players: remaining });
      syncLobbyToAllGuests();

      if (leftPlayer) {
        showToast(`خرج ${leftPlayer.name} من الغرفة`, 'error');
      }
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
        name: sanitizeText(s.myName || 'ضيف', 18),
        inviteKey: s.isVip ? s.vipInviteKey : '',
      });
      if (s.screen === 'home') {
        showToast(s.isVip ? 'تم دخولك لغرفة كبار الشخصيات بالدعوة الخاصة!' : 'تم الاتصال بغرفة شلتنا!', 'gold');
      }
    },

    onGuestDisconnected(reason) {
      stopTimer();
      if (gameStore.state.playMode === 'online' && gameStore.state.screen !== 'home') {
        gameStore.setState({ connected: false });
        showToast(reason || 'انقطع الاتصال بالغرفة', 'error');
      }
    },

    onReconnecting() {
      if (gameStore.state.playMode === 'online' && gameStore.state.screen !== 'home') {
        gameStore.setState({ connected: false });
        showToast('انقطع الإنترنت لحظياً — جاري إعادة الاتصال تلقائياً...', 'gold');
      }
    },

    onReconnected() {
      const s = gameStore.state;
      if (s.playMode === 'online' && s.screen !== 'home') {
        gameStore.setState({ connected: true });
        if (s.role === 'host') syncLobbyToAllGuests();
        showToast('تمت إعادة الاتصال بالغرفة بنجاح!', 'gold');
      }
    },

    onMessage({ type, data }, fromPeerId) {
      if (!data || typeof data !== 'object') return;
      const s = gameStore.state;

      // --- HOST RECEIVES FROM GUEST (Authoritative Anti-Cheat Validation) ---
      if (s.role === 'host') {
        if (type === 'JOIN_HELLO') {
          const exists = s.players.some((p) => p.id === fromPeerId);
          if (s.screen !== 'lobby') {
            // Seamless mid-game reconnect if this guest was already part of the match!
            if (exists) {
              peerRoom.sendToGuest(fromPeerId, 'REJOIN_SYNC', {
                screen: s.screen,
                phase: s.phase,
                isVip: s.isVip,
                isKids: s.isKids,
                kidsCat: s.kidsCat,
                isEnglish: s.isEnglish,
                engCat: s.engCat,
                players: s.players,
                deck: s.deck,
                currentIndex: s.currentIndex,
                answers: s.phase === 'reveal' ? s.answers : Object.fromEntries(
                  Object.keys(s.answers).map((id) => [id, { value: id === fromPeerId ? s.answers[id].value : '__locked__', timeMs: 0 }])
                ),
                openVotes: s.openVotes,
                lastRoundResult: s.lastRoundResult,
                roundStartedAt: s.roundStartedAt,
                roundDurationSec: s.roundDurationSec,
              });
              return;
            }
            peerRoom.kickGuest(fromPeerId, 'الجولة بدأت بالفعل');
            return;
          }
          if (s.isVip) {
            const validInvite = Boolean(s.vipInviteKey && data.inviteKey === s.vipInviteKey);
            if (!validInvite) {
              peerRoom.kickGuest(fromPeerId, 'دعوة غرفة كبار الشخصيات غير صالحة أو منتهية');
              return;
            }
          }
          const cleanName = sanitizeText(data.name || 'ضيف', 18) || 'ضيف';
          const guestBadge = s.isVip ? { id: null, label: 'ضيف بدعوة خاصة', color: null } : null;
          const nextPlayers = exists
            ? s.players.map((p) => (p.id === fromPeerId ? { ...p, name: cleanName } : p))
            : [...s.players, makePlayer(fromPeerId, cleanName, s.players.length, false, guestBadge)];
          gameStore.setState({ players: nextPlayers, connected: nextPlayers.length > 1 });
          syncLobbyToAllGuests();
          if (!exists) {
            showToast(`انضم ${cleanName} (${nextPlayers.length}/${s.maxPlayers})`, 'gold');
          }
          return;
        }

        // Ignore packets from players not in the active roster
        const sender = s.players.find((p) => p.id === fromPeerId);
        if (!sender) return;

        if (type === 'SUBMIT_ANSWER' && s.screen === 'play' && s.phase === 'question') {
          // Anti-glitch: reject stale answers from a previous round!
          if (typeof data.roundIndex === 'number' && data.roundIndex !== s.currentIndex) return;
          // Anti-cheat: immutable once answered
          if (s.answers[fromPeerId] !== undefined) return;

          const q = gameStore.currentQuestion;
          if (!q) return;

          let cleanVal = '';
          if (q.type === 'open') {
            cleanVal = sanitizeText(data.value, 90);
          } else {
            const rawVal = String(data.value ?? '');
            const validIds = new Set(gameStore.getOptionsForQuestion(q).map((o) => o.id));
            cleanVal = rawVal === '' ? '' : (validIds.has(rawVal) ? rawVal : '');
          }

          // Record silently so we NEVER wipe an active text input or mid-tap button on Host!
          const nextAnswers = gameStore.recordAnswer(fromPeerId, cleanVal, { silent: true });
          soundFx.tap();
          peerRoom.broadcast('ANSWER_COUNT', {
            roundIndex: s.currentIndex,
            answeredIds: Object.keys(nextAnswers),
          });
          if (gameStore.allPlayersAnswered(nextAnswers)) {
            triggerHostReveal();
          } else if (typeof patchAnswerProgress === 'function') {
            patchAnswerProgress();
          }
          return;
        }

        if (type === 'OPEN_VOTE' && s.screen === 'play' && s.phase === 'reveal') {
          const targetId = String(data.targetId || '');
          const validTarget = s.players.some((p) => p.id === targetId && p.id !== fromPeerId);
          if (!validTarget) return;
          if (gameStore.voteBestOpenAnswer(fromPeerId, targetId)) {
            soundFx.match();
            peerRoom.broadcast('OPEN_VOTE_SYNC', {
              openVotes: gameStore.state.openVotes,
              players: gameStore.state.players,
            });
          }
          return;
        }

        if (type === 'CUSTOM_Q' && s.screen === 'play') {
          const used = s.customCountByPlayer[fromPeerId] || 0;
          if (used >= 3) return; // Anti-spam: max 3 custom questions per player per match
          const text = sanitizeText(data.text, 140);
          if (!text) return;
          gameStore.setState({
            customCountByPlayer: { ...s.customCountByPlayer, [fromPeerId]: used + 1 },
          });
          gameStore.injectCustomQuestion(text, sender.name);
          peerRoom.broadcast('CUSTOM_Q', { text, author: sender.name }, fromPeerId);
          soundFx.pop();
          showToast(`${sender.name} أضاف سؤالاً خاصاً للجولة الجاية!`, 'gold');
          return;
        }

        if (type === 'REACTION') {
          const now = Date.now();
          if (now - (lastReactionAt.get(fromPeerId) || 0) < 700) return; // Anti-flood throttle
          lastReactionAt.set(fromPeerId, now);
          const reactionId = String(data.reactionId || '');
          soundFx.pop();
          spawnReaction(reactionId, sender.name);
          peerRoom.broadcast('REACTION', { reactionId, senderName: sender.name }, fromPeerId);
          return;
        }
        return;
      }

      // --- GUEST RECEIVES FROM HOST ---
      if (type === 'KICKED') {
        peerRoom.destroy();
        gameStore.setState({
          screen: 'home',
          isVip: false,
          vipInviteKey: '',
          connected: false,
          connecting: false,
          errorMsg: sanitizeText(data.reason, 120) || 'تعذر الدخول للغرفة',
        });
        return;
      }

      if (type === 'LOBBY_SYNC') {
        gameStore.setState({
          screen: s.screen === 'summary' ? 'lobby' : s.screen,
          players: Array.isArray(data.players) ? data.players : s.players,
          selectedCats: Array.isArray(data.selectedCats) ? data.selectedCats : s.selectedCats,
          vipVibe: data.vipVibe || s.vipVibe,
          isVip: typeof data.isVip === 'boolean' ? data.isVip : s.isVip,
          isKids: typeof data.isKids === 'boolean' ? data.isKids : s.isKids,
          kidsCat: data.kidsCat || s.kidsCat,
          isEnglish: typeof data.isEnglish === 'boolean' ? data.isEnglish : s.isEnglish,
          engCat: data.engCat || s.engCat,
          roundCount: Number(data.roundCount) || s.roundCount,
          maxPlayers: Number(data.maxPlayers) || s.maxPlayers,
          connected: true,
        });
        return;
      }

      if (type === 'REJOIN_SYNC') {
        gameStore.setState({
          screen: data.screen || 'play',
          phase: data.phase || 'question',
          isVip: typeof data.isVip === 'boolean' ? data.isVip : s.isVip,
          isKids: typeof data.isKids === 'boolean' ? data.isKids : s.isKids,
          kidsCat: data.kidsCat || s.kidsCat,
          isEnglish: typeof data.isEnglish === 'boolean' ? data.isEnglish : s.isEnglish,
          engCat: data.engCat || s.engCat,
          players: Array.isArray(data.players) ? data.players : s.players,
          deck: Array.isArray(data.deck) ? data.deck : s.deck,
          currentIndex: typeof data.currentIndex === 'number' ? data.currentIndex : s.currentIndex,
          answers: data.answers || {},
          openVotes: data.openVotes || {},
          lastRoundResult: data.lastRoundResult || null,
          roundStartedAt: data.roundStartedAt || Date.now(),
          roundDurationSec: data.roundDurationSec || 15,
          connected: true,
        });
        if (data.screen === 'play' && data.phase === 'question') startTimer();
        else stopTimer();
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
        if (typeof data.roundIndex === 'number' && data.roundIndex !== s.currentIndex) return;
        const stub = { ...s.answers };
        for (const id of data.answeredIds || []) {
          if (!stub[id]) stub[id] = { value: '__locked__', timeMs: 0 };
        }
        // Patch HUD/waiting badges surgically without full innerHTML re-render (prevents typing wipe/freeze!)
        gameStore.state = { ...gameStore.state, answers: stub };
        if (typeof patchAnswerProgress === 'function') patchAnswerProgress();
        return;
      }

      if (type === 'REVEAL_SYNC') {
        if (typeof data.roundIndex === 'number' && data.roundIndex !== s.currentIndex) return;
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
        gameStore.setState({ openVotes: data.openVotes, players: data.players });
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
