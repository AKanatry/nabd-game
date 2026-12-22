import { gameStore } from './gameStore.js';
import { peerSync } from './peerSync.js';
import { soundFx } from './soundFx.js';
import { burstCelebration, showToast, spawnReaction } from '../ui/effects.js';

export function bindPeerHandlers({ startTimer, stopTimer, finalizeReveal, triggerOnlineReveal }) {
  peerSync.setHandlers({
    onConnected() {
      soundFx.joined();
      const s = gameStore.state;
      gameStore.setState({ connected: true, connecting: false, errorMsg: '' });

      if (s.role === 'guest') {
        peerSync.send('HELLO_GUEST', { name: s.p2Name });
      } else {
        peerSync.send('HELLO_HOST', {
          name: s.p1Name,
          packId: s.packId,
          roundCount: s.roundCount,
        });
      }
      showToast('تم الاتصال بنجاح! جاهزين للعب', 'gold');
    },

    onMessage({ type, data }) {
      const s = gameStore.state;

      if (type === 'HELLO_GUEST' && s.role === 'host') {
        const partnerName = (data.name || 'حبيبتي').trim();
        gameStore.setState({ p2Name: partnerName, connected: true });
        peerSync.send('HELLO_HOST', {
          name: s.p1Name,
          packId: s.packId,
          roundCount: s.roundCount,
        });
        return;
      }

      if (type === 'HELLO_HOST' && s.role === 'guest') {
        gameStore.setState({
          p1Name: (data.name || 'المضيف').trim(),
          packId: data.packId || s.packId,
          roundCount: data.roundCount || s.roundCount,
          connected: true,
        });
        return;
      }

      if (type === 'SETTINGS') {
        gameStore.setState({ packId: data.packId, roundCount: data.roundCount });
        return;
      }

      if (type === 'START_MATCH') {
        soundFx.joined();
        gameStore.startMatch(data.deck);
        startTimer();
        return;
      }

      if (type === 'ANSWER') {
        const nextAnswers = gameStore.submitAnswer(data.playerKey, data.value);
        soundFx.tap();
        if (s.role === 'host' && nextAnswers.p1 !== null && nextAnswers.p2 !== null) {
          triggerOnlineReveal();
        }
        return;
      }

      if (type === 'REVEAL') {
        gameStore.setState({ answers: data.answers });
        finalizeReveal();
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
          burstCelebration(58);
        }
        return;
      }

      if (type === 'OPEN_HEART') {
        if (gameStore.addBonusHeart(data.voterKey)) {
          soundFx.match();
          burstCelebration(24);
          showToast(`${data.voterName} أعطاك قلب +40 نقطة!`, 'gold');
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

    onDisconnected() {
      stopTimer();
      if (gameStore.state.playMode === 'online' && gameStore.state.screen !== 'home') {
        gameStore.setState({ connected: false });
        showToast('انقطع اتصال الشريك — يمكنه الدخول مجدداً بنفس الكود', 'error');
      }
    },

    onError(err) {
      gameStore.setState({ connecting: false, errorMsg: err.message });
      showToast(err.message, 'error');
    },
  });
}
