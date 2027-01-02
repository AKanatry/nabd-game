// Starting and playing a question match, and the daily challenge
import { soundFx } from '../engine/soundFx.js';
import { gameStore, makePlayer, CLOSED_GATES, RESET_MODE_FLAGS } from '../engine/gameStore.js';
import { peerRoom } from '../engine/peerRoom.js';
import { answerBuzzerLocally, beginLocalTurn, pickAnswer, startTimer, stopTimer } from '../engine/roundFlow.js';
import { buildDailyShareText, getTodayDailyResult, loadDailyState } from '../engine/dailyChallenge.js';
import { ensureQuestionBank, ensureTriviaBank } from '../engine/questionBanks.js';
import { copyText } from '../engine/share.js';
import { burstCelebration, showToast, spawnReaction } from '../ui/effects.js';
import { generateAndShareWinnerCard } from '../ui/shareCard.js';
import { closers, exclusive } from './shared.js';

const REACTION_GAP_MS = 650;
const NEXT_ROUND_GAP_MS = 350;
const LIFELINE_TEXTS = {
  fifty: '50:50 — تم حذف إجابتين خاطئتين!',
  time: '+10 ثوانٍ إضافية للتفكير!',
  double: 'بطاقة ×2 مُفعّلة — نقاطك مضاعفة لهذه الجولة!',
};
let lastReactionAt = 0;
let lastNextAt = 0;

// Online, the server runs the match: the leader only proposes the deck and the settings
function proposeMatch() {
  gameStore.promoteSpectators();
  const s = gameStore.state;
  const deck = gameStore.buildDeckForCurrentSettings();
  if (!deck.length) {
    showToast('لا توجد أسئلة لهذا الاختيار — جربوا تصنيفاً آخر', 'error');
    return;
  }
  peerRoom.sendToServer('START_MATCH', {
    deck,
    players: s.players,
    gameMode: s.gameMode,
    customTimerSec: s.customTimerSec,
    isVip: s.isVip,
    isCompat: s.isVip && s.vipMode === 'compat',
    isKids: s.isKids,
    isEnglish: s.isEnglish,
    isMostLikely: s.isMostLikely,
  });
}

const start = exclusive(async () => {
  soundFx.joined();
  await ensureQuestionBank();
  const s = gameStore.state;
  if (s.screen === 'home') return;
  if (s.playMode === 'online') {
    proposeMatch();
    return;
  }
  if (gameStore.startMatch().length) startTimer();
  else showToast('لا توجد أسئلة لهذا الاختيار — جربوا تصنيفاً آخر', 'error');
});

export const actions = {
  'open-daily-modal': () => {
    soundFx.tap();
    gameStore.setState({ showDailyModal: true, errorMsg: '' });
  },
  ...closers('daily-modal', () => gameStore.setState({ showDailyModal: false })),
  'start-daily-challenge': ({ s }) => {
    soundFx.joined();
    const me = makePlayer('local-0', s.myName || 'بطل اليوم', 0, true);
    gameStore.setState({
      ...RESET_MODE_FLAGS,
      ...CLOSED_GATES,
      isDaily: true,
      gameMode: 'classic',
      playMode: 'local',
      role: 'host',
      myId: me.id,
      players: [me],
    });
    gameStore.startMatch();
    startTimer();
  },
  'share-daily-result': ({ s }) => {
    soundFx.stamp();
    const entry = s.dailyResult || getTodayDailyResult();
    if (!entry) return undefined;
    return copyText(buildDailyShareText(entry, loadDailyState().currentStreak || 1), 'تم نسخ نتيجة تحدي اليوم — الصقها في واتساب! 🔥');
  },

  'start-local': exclusive(async () => {
    soundFx.joined();
    await ensureTriviaBank();
    const s = gameStore.state;
    // The bank can take seconds: the player may have opened a room or another mode meanwhile
    if (s.screen !== 'home' || s.connecting) return;
    gameStore.seatLocalPlayers(Math.min(8, Math.max(2, s.localPlayerCount || 2)), { gameMode: s.gameMode });
    gameStore.startMatch();
    startTimer();
  }),
  'start-online': start,
  rematch: start,

  'pick-answer': ({ btn }) => pickAnswer(btn.dataset.value),
  'unlock-pass': () => {
    soundFx.tap();
    beginLocalTurn();
  },
  'buzz-claim': ({ btn, s }) => {
    if (s.playMode === 'online') peerRoom.sendToServer('BUZZ_CLAIM', { roundIndex: s.currentIndex });
    else if (gameStore.claimBuzzerLocal(btn.dataset.player || s.myId)) soundFx.buzzer();
  },
  'buzz-answer': ({ btn, s }) => {
    soundFx.lockIn();
    const { value } = btn.dataset;
    if (s.playMode === 'online') peerRoom.sendToServer('BUZZ_ANSWER', { value, roundIndex: s.currentIndex });
    else answerBuzzerLocally(value);
  },
  'use-lifeline': ({ btn, s }) => {
    const { kind } = btn.dataset;
    if (s.playMode === 'online') {
      soundFx.tap();
      peerRoom.sendToServer('USE_LIFELINE', { kind, roundIndex: s.currentIndex });
      return;
    }
    if (!gameStore.useLifeline(gameStore.activePlayerId, kind)) return;
    soundFx.lifeline();
    showToast(LIFELINE_TEXTS[kind], 'gold');
  },
  'force-reveal': ({ s }) => {
    if (s.playMode !== 'online' || s.role !== 'host' || s.phase !== 'question') return;
    soundFx.tap();
    peerRoom.sendToServer('FORCE_REVEAL', { roundIndex: s.currentIndex });
  },
  'vote-open': ({ btn, s }) => {
    const targetId = btn.dataset.target;
    if (s.playMode === 'online') {
      peerRoom.sendToServer('OPEN_VOTE', { targetId });
    } else if (gameStore.voteBestOpenAnswer('local-group', targetId)) {
      soundFx.match();
      burstCelebration(22);
    }
  },
  'next-round': ({ s }) => {
    if (s.phase !== 'reveal' || Date.now() - lastNextAt < NEXT_ROUND_GAP_MS) return;
    lastNextAt = Date.now();
    soundFx.tap();
    if (s.playMode === 'online') {
      const isLast = s.currentIndex + 1 >= s.deck.length;
      peerRoom.sendToServer('NEXT_ROUND', {
        tieBreakerQuestion: isLast && gameStore.needsTieBreaker() ? gameStore.buildTieBreakerQuestion() : null,
      });
      return;
    }
    const { continued, tieBreaker } = gameStore.nextRound();
    if (!continued) {
      stopTimer();
      soundFx.fanfare();
      burstCelebration(60);
      return;
    }
    if (tieBreaker) showToast('تعادل مثير! جولة فاصلة لحسم الصدارة!', 'gold');
    startTimer();
  },

  'send-reaction': ({ btn, s }) => {
    if (Date.now() - lastReactionAt < REACTION_GAP_MS) return;
    lastReactionAt = Date.now();
    const reactionId = btn.dataset.reaction;
    const online = s.playMode === 'online';
    const senderName = (online && s.players.find((p) => p.id === s.myId)?.name) || '';
    soundFx.pop();
    spawnReaction(reactionId, senderName);
    if (!online) return;
    if (s.role === 'host') peerRoom.broadcast('REACTION', { reactionId, senderName });
    else peerRoom.sendToHost('REACTION', { reactionId, senderName });
  },
  'open-custom-modal': () => {
    soundFx.tap();
    gameStore.setState({ showCustomModal: true });
  },
  ...closers('custom-modal', () => gameStore.setState({ showCustomModal: false })),

  'share-winner-card': async ({ s }) => {
    soundFx.pop();
    const teams = s.gameMode === 'teams' && !s.isVip ? gameStore.getTeamScores() : null;
    const outcome = await generateAndShareWinnerCard(s, gameStore.getRankedPlayers(), teams);
    if (outcome === 'downloaded') showToast('تم حفظ بطاقة الفوز كصورة — شاركها مع الشلة!', 'gold');
    else if (outcome === 'shared') showToast('تمت مشاركة بطاقة الفوز بنجاح!', 'gold');
  },
};
