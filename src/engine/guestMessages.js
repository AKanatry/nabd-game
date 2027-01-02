// What a player's device does with each message from the server or from the room leader
import { sanitizeTournament } from './tournament.js';
import { gameStore } from './gameStore.js';
import { peerRoom } from './peerRoom.js';
import { soundFx } from './soundFx.js';
import { DIFFICULTY_IDS, GAME_MODES } from '../shared/question.js';
import {
  cleanText, flag, idList, oneOf, plainObject, safeInt,
  sanitizeDeck, sanitizePlayers, sanitizeQuestion, sanitizeRoundResult, sanitizeSpectators,
} from './sanitize.js';
import { burstCelebration, showToast, spawnReaction, spinWheel } from '../ui/effects.js';

// The question match belongs to the server: a player's device, even the leader's, cannot fake these
const SERVER_ONLY = new Set([
  'START_MATCH', 'NEXT_ROUND', 'REVEAL_SYNC', 'ANSWER_COUNT', 'BUZZ_LOCKED', 'BUZZ_REOPEN', 'LIFELINE_RESULT',
  'EXTEND_TIME', 'OPEN_VOTE_SYNC', 'CUSTOM_Q', 'MATCH_SNAPSHOT', 'HOST_STATE_RESTORE', 'HOST_MIGRATED',
]);

const isStale = (data, s) => typeof data.roundIndex === 'number' && data.roundIndex !== s.currentIndex;
const inCurrentQuestion = (data, s) => s.screen === 'play' && s.phase === 'question' && !isStale(data, s);

export function createGuestMessages(hooks) {
  const handlers = {
    KICKED(data) {
      hooks.onKicked(cleanText(data.reason, 120) || 'تعذر الدخول للغرفة');
    },

    SPECTATOR_MODE(data) {
      gameStore.setState({ isSpectator: Boolean(data.isSpectator) });
      if (data.isSpectator) showToast('انضممت في وضع الجمهور (مشاهدة وتفاعل حي 👁️)', 'gold');
    },

    HOST_STATE_RESTORE(data) {
      hooks.onHostStateRestore(data);
    },

    HOST_MIGRATED(data, s) {
      const newHostId = cleanText(data.newHostId, 48);
      const removedPlayerId = cleanText(data.removedPlayerId, 48);
      if (!newHostId) return;
      const iAmNewHost = newHostId === s.myId || newHostId === peerRoom.myPeerId;
      if (iAmNewHost) {
        peerRoom.role = 'host';
      } else if (s.role === 'host') {
        peerRoom.role = 'guest';
      }
      const updatedPlayers = s.players
        .filter((p) => !removedPlayerId || p.id !== removedPlayerId)
        .map((p) => ({ ...p, isHost: p.id === newHostId }));
      const newHostName = updatedPlayers.find((p) => p.id === newHostId)?.name || 'قائد جديد';
      gameStore.setState({
        role: iAmNewHost ? 'host' : 'guest',
        players: updatedPlayers,
      });
      soundFx.joined();
      showToast(iAmNewHost ? 'أصبحت أنت قائد الغرفة الآن! 👑' : `انتقلت قيادة الغرفة إلى ${newHostName} 👑`, 'gold');
    },

    BUZZ_LOCKED(data, s) {
      if (!inCurrentQuestion(data, s)) return;
      const holderId = cleanText(data.holderId, 48);
      const holderName = cleanText(data.holderName, 18);
      const lockedOut = idList(data.lockedOut, s.buzzerLockedOut);
      const remMs = safeInt(data.remainingMs, 7000, 1000, 15000);
      soundFx.buzzer();
      gameStore.setState({
        buzzerHolder: holderId,
        buzzerLockedOut: lockedOut,
        buzzerPausedAt: Date.now(),
        buzzerDeadline: Date.now() + remMs,
      });
      showToast(holderId === s.myId ? '🔔 الجرس لك! أجب خلال 7 ثوانٍ!' : `🔔 ${holderName} ضغط الجرس أولاً!`, 'gold');
    },

    BUZZ_REOPEN(data, s) {
      if (!inCurrentQuestion(data, s)) return;
      const lockedOut = idList(data.lockedOut);
      const pauseShift = s.buzzerPausedAt ? Math.max(0, Date.now() - s.buzzerPausedAt) : 0;
      soundFx.mismatch();
      gameStore.setState({
        buzzerHolder: null,
        buzzerDeadline: 0,
        buzzerPausedAt: 0,
        roundStartedAt: (s.roundStartedAt || Date.now()) + pauseShift,
        buzzerLockedOut: lockedOut,
        buzzerPenalties: plainObject(data.penalties, s.buzzerPenalties),
      });
      showToast(data.left ? 'خرج حامل الجرس — الجرس مفتوح للبقية الآن 🔔' : 'إجابة خاطئة (-50)! الجرس مفتوح للبقية الآن 🔔', data.left ? 'gold' : 'error');
    },

    TABOO_SYNC(data, s) {
      const dur = safeInt(data.turnDurationSec, 60, 20, 180);
      const tl = safeInt(data.timeLeft, dur, 0, dur);
      const phase = ['ready', 'turn', 'turn_end', 'done'].includes(data.phase) ? data.phase : 'ready';
      if (phase !== 'turn') hooks.onTabooTimerStop();
      const safeCard = data.card && typeof data.card === 'object'
        ? {
            word: cleanText(data.card.word || '', 60),
            forbidden: Array.isArray(data.card.forbidden)
              ? data.card.forbidden.slice(0, 8).map((w) => cleanText(w, 40))
              : [],
          }
        : null;
      gameStore.setState({
        screen: 'play',
        isTaboo: true,
        isSpectator: flag(data.isSpectator, s.isSpectator),
        players: sanitizePlayers(data.players, s.players),
        tabooState: {
          phase,
          roundNum: safeInt(data.roundNum, 1, 1, 20),
          totalRounds: safeInt(data.totalRounds, 4, 1, 20),
          activeTeam: data.activeTeam === 'gold' ? 'gold' : 'red',
          describerId: cleanText(data.describerId, 48),
          describerName: cleanText(data.describerName, 18),
          redScore: safeInt(data.redScore, 0, 0, 500),
          goldScore: safeInt(data.goldScore, 0, 0, 500),
          turnHits: safeInt(data.turnHits, 0, 0, 100),
          turnFaults: safeInt(data.turnFaults, 0, 0, 100),
          turnSkips: safeInt(data.turnSkips, 0, 0, 100),
          turnDurationSec: dur,
          // Compute local monotonic start timestamp from remaining seconds to eliminate cross-device clock skew!
          turnStartedAt: Date.now() - (dur - tl) * 1000,
          timeLeft: tl,
          cards: safeCard ? [safeCard] : [],
          cardIndex: 0,
          canSeeCard: Boolean(data.canSeeCard),
          isDescriber: Boolean(data.isDescriber),
        },
      });
      if (phase === 'turn') hooks.onGuestTabooTimerStart();
      if (phase === 'done') {
        soundFx.fanfare();
        burstCelebration(55);
      }
    },

    VIP_WHEEL_SPIN(data, s) {
      soundFx.wheelTick();
      const prevAngle = Number(s.vipWheelState?.angle) || 0;
      const nextAngle = safeInt(data.angle, 0, 0, 1e9);
      const isSpinning = Boolean(data.spinning);
      gameStore.setState({
        showVipWheel: true,
        vipWheelState: {
          ...s.vipWheelState,
          spinning: isSpinning,
          angle: nextAngle,
          targetPlayer: data.targetPlayer ? cleanText(data.targetPlayer, 18) : null,
          segment: data.segment || null,
          prompt: cleanText(data.prompt, 240),
        },
      });
      if (isSpinning) spinWheel(prevAngle, nextAngle);
    },

    TOURNEY(data, s) {
      const over = Boolean(data.tournament?.over) && !s.tournament?.over;
      gameStore.setState({ tournament: sanitizeTournament(data.tournament) });
      if (over) {
        soundFx.fanfare();
        burstCelebration(90);
      }
    },

    LOBBY_SYNC(data, s) {
      hooks.onSpyTimerStop();
      hooks.onTabooTimerStop();
      hooks.stopTimer();
      const nextPlayers = sanitizePlayers(data.players, s.players);
      const iAmActivePlayer = nextPlayers.some((p) => p.id === s.myId);
      gameStore.setState({
        screen: s.screen === 'summary' || s.screen === 'play' ? 'lobby' : s.screen,
        players: nextPlayers,
        spectators: sanitizeSpectators(data.spectators, s.spectators),
        isSpectator: iAmActivePlayer ? false : s.isSpectator,
        selectedCats: Array.isArray(data.selectedCats) ? data.selectedCats.slice(0, 15).map((c) => cleanText(c, 24)) : s.selectedCats,
        gameMode: oneOf(GAME_MODES, data.gameMode, s.gameMode),
        difficulty: oneOf(DIFFICULTY_IDS, data.difficulty, s.difficulty),
        customTimerSec: safeInt(data.customTimerSec, s.customTimerSec, 0, 60),
        vipVibe: cleanText(data.vipVibe || s.vipVibe, 24),
        vipMode: data.vipMode === 'compat' ? 'compat' : 'classic',
        isVip: flag(data.isVip, s.isVip),
        isKids: flag(data.isKids, s.isKids),
        kidsCat: cleanText(data.kidsCat || s.kidsCat, 24),
        isEnglish: flag(data.isEnglish, s.isEnglish),
        engCat: cleanText(data.engCat || s.engCat, 24),
        isMostLikely: flag(data.isMostLikely, s.isMostLikely),
        mostLikelyCat: cleanText(data.mostLikelyCat || s.mostLikelyCat, 24),
        isTaboo: flag(data.isTaboo, s.isTaboo),
        tabooCat: cleanText(data.tabooCat || s.tabooCat, 24),
        tabooDurationSec: safeInt(data.tabooDurationSec, s.tabooDurationSec, 30, 120),
        isSpy: flag(data.isSpy, s.isSpy),
        spyCat: cleanText(data.spyCat || s.spyCat, 24),
        spyDurationSec: safeInt(data.spyDurationSec, s.spyDurationSec, 60, 600),
        roundCount: safeInt(data.roundCount, s.roundCount, 5, 25),
        maxPlayers: safeInt(data.maxPlayers, s.maxPlayers, 1, 10),
        connected: true,
      });
    },

    MATCH_SNAPSHOT(data, s) {
      const dur = safeInt(data.roundDurationSec, 15, 5, 120);
      const rem = safeInt(data.remainingSec, dur, 0, dur);
      const players = sanitizePlayers(data.players, s.players);
      const deck = sanitizeDeck(data.deck);
      const matchId = cleanText(data.matchId, 32);
      const sameMatch = matchId === s.matchId;
      const holder = data.buzzerHolder ? cleanText(data.buzzerHolder, 48) : null;
      const patch = {
        matchId,
        players,
        deck,
        isSpectator: Boolean(data.isSpectator),
        gameMode: oneOf(GAME_MODES, data.gameMode, s.gameMode),
        customTimerSec: safeInt(data.customTimerSec, 0, 0, 60),
        isVip: Boolean(data.isVip),
        vipMode: data.isCompat ? 'compat' : 'classic',
        isKids: Boolean(data.isKids),
        isEnglish: Boolean(data.isEnglish),
        isMostLikely: Boolean(data.isMostLikely),
        isSpy: false,
        isTaboo: false,
        currentIndex: safeInt(data.currentIndex, 0, 0, 40),
        phase: data.phase === 'reveal' ? 'reveal' : 'question',
        roundStartedAt: Date.now() - (dur - rem) * 1000,
        roundDurationSec: dur,
        timeLeft: rem,
        answers: plainObject(data.answers),
        openVotes: plainObject(data.openVotes),
        personalDoubles: plainObject(data.personalDoubles),
        fiftyEliminated: idList(data.fiftyEliminated),
        customCountByPlayer: { ...s.customCountByPlayer, [s.myId]: safeInt(data.customUsed, 0, 0, 3) },
        buzzerHolder: holder,
        buzzerLockedOut: idList(data.buzzerLockedOut),
        buzzerPenalties: plainObject(data.buzzerPenalties),
        buzzerPausedAt: holder ? Date.now() : 0,
        buzzerDeadline: holder ? Date.now() + safeInt(data.buzzerRemainingMs, 1000, 0, 15000) : 0,
        lastRoundResult: sanitizeRoundResult(data.lastRoundResult),
        history: (Array.isArray(data.history) ? data.history.slice(-40) : []).map(sanitizeRoundResult).filter(Boolean),
        statsRecorded: sameMatch ? s.statsRecorded : false,
        lastMatchRewards: sameMatch ? s.lastMatchRewards : null,
        connected: true,
      };
      peerRoom.hasServerMatch = true;
      if (data.finished) {
        hooks.stopTimer();
        gameStore.state = { ...gameStore.state, ...patch };
        gameStore.recordMatchCompletion();
        gameStore.setState({ screen: 'summary' });
        return;
      }
      gameStore.setState({ ...patch, screen: 'play' });
      if (patch.phase === 'question') hooks.startTimer();
      else hooks.stopTimer();
    },

    SPY_ROLE(data, s) {
      soundFx.joined();
      const dur = safeInt(data.durationSec, 180, 5, 600);
      const nextPlayers = sanitizePlayers(data.players, s.players);
      const isSpec = typeof data.isSpectator === 'boolean'
        ? data.isSpectator
        : !nextPlayers.some((p) => p.id === s.myId);
      gameStore.setState({
        screen: 'play',
        isSpy: true,
        isSpectator: isSpec,
        players: nextPlayers,
        spyState: {
          phase: 'discuss',
          categoryLabel: cleanText(data.categoryLabel, 40),
          starterQuestion: cleanText(data.starterQuestion, 160),
          myIsSpy: Boolean(data.isSpy),
          myWord: data.isSpy ? '' : cleanText(data.word, 60),
          cardVisible: false,
          durationSec: dur,
          startedAt: Date.now(),
          timeLeft: dur,
          votes: {},
          spyIds: [],
          guessOptions: [],
          secretWord: '',
          winner: null,
          resultHeadline: '',
        },
      });
      hooks.onGuestSpyTimerStart();
    },

    SPY_STATE(data, s) {
      const cur = s.spyState || {};
      const nextPhase = ['discuss', 'vote', 'spy_guess', 'result'].includes(data.phase) ? data.phase : cur.phase;
      if (nextPhase === 'result' && cur.phase && cur.phase !== 'result') {
        hooks.onSpyResult(data.winner === 'spy' ? 'spy' : 'crew', cur);
      }
      if (nextPhase !== 'discuss') hooks.onSpyTimerStop();
      const cleanVotes = {};
      if (data.votes && typeof data.votes === 'object') {
        for (const [k, v] of Object.entries(data.votes).slice(0, 14)) {
          cleanVotes[cleanText(k, 48)] = cleanText(v, 48);
        }
      }
      gameStore.setState({
        spyState: {
          ...cur,
          phase: nextPhase,
          votes: cleanVotes,
          spyIds: Array.isArray(data.spyIds) ? data.spyIds.slice(0, 4).map((id) => cleanText(id, 48)) : (cur.spyIds || []),
          guessOptions: Array.isArray(data.guessOptions) ? data.guessOptions.slice(0, 8).map((w) => cleanText(w, 60)) : (cur.guessOptions || []),
          secretWord: nextPhase === 'result' ? cleanText(data.secretWord, 60) : '',
          winner: ['crew', 'spy'].includes(data.winner) ? data.winner : null,
          resultHeadline: cleanText(data.resultHeadline, 160),
        },
      });
      if (nextPhase === 'result') {
        soundFx.match();
        burstCelebration(50);
      } else if (nextPhase === 'vote' || nextPhase === 'spy_guess') {
        soundFx.pop();
      }
    },

    START_MATCH(data, s) {
      soundFx.joined();
      const nextPlayers = sanitizePlayers(data.players, s.players);
      const stillSpec = !nextPlayers.some((p) => p.id === s.myId);
      gameStore.setState({
        players: nextPlayers,
        isSpectator: stillSpec,
        gameMode: oneOf(GAME_MODES, data.gameMode, s.gameMode),
        customTimerSec: safeInt(data.customTimerSec, s.customTimerSec, 0, 60),
      });
      gameStore.startMatch(sanitizeDeck(data.deck), cleanText(data.matchId, 32));
      peerRoom.hasServerMatch = true;
      hooks.startTimer();
    },

    LIFELINE_RESULT(data, s) {
      if (!inCurrentQuestion(data, s)) return;
      const kind = String(data.kind || '');
      const pid = cleanText(data.playerId, 48);
      const nextPlayers = s.players.map((p) =>
        p.id === pid ? { ...p, lifelines: { ...p.lifelines, [kind]: false } } : p
      );
      if (kind === 'fifty' && pid === s.myId && Array.isArray(data.eliminated)) {
        const elim = data.eliminated.slice(0, 2).map((o) => cleanText(o, 140));
        gameStore.setState({ players: nextPlayers, fiftyEliminated: elim });
        soundFx.pop();
        showToast('50:50 — تم حذف إجابتين خاطئتين!', 'gold');
      } else if (kind === 'double') {
        const nextDoubles = { ...s.personalDoubles, [pid]: true };
        if (pid === s.myId) {
          gameStore.setState({ players: nextPlayers, personalDoubles: nextDoubles });
          soundFx.pop();
          showToast('بطاقة ×2 مُفعّلة — نقاطك مضاعفة لهذه الجولة!', 'gold');
        } else {
          gameStore.state = { ...gameStore.state, players: nextPlayers, personalDoubles: nextDoubles };
          const byName = cleanText(data.byName, 18);
          if (byName) showToast(`${byName} فعّل بطاقة التدبيل ×2!`, 'gold');
        }
      }
    },

    EXTEND_TIME(data, s) {
      if (!inCurrentQuestion(data, s)) return;
      const addedSec = safeInt(data.addedSec, 10, 1, 15);
      const pid = cleanText(data.playerId, 48);
      const nextPlayers = pid
        ? s.players.map((p) => (p.id === pid ? { ...p, lifelines: { ...p.lifelines, time: false } } : p))
        : s.players;
      const nextDur = (s.roundDurationSec || 15) + addedSec;
      const nextLeft = (s.timeLeft || 0) + addedSec;
      if (pid === s.myId) {
        gameStore.setState({ players: nextPlayers, roundDurationSec: nextDur, timeLeft: nextLeft });
      } else {
        gameStore.state = { ...gameStore.state, players: nextPlayers, roundDurationSec: nextDur, timeLeft: nextLeft };
        const valEl = document.getElementById('hud-timer-value');
        if (valEl) valEl.textContent = `${nextLeft}ث`;
      }
      soundFx.pop();
      const byName = cleanText(data.byName, 18);
      showToast(byName ? `${byName} مدّد وقت الجولة +${addedSec}ث!` : `تم تمديد وقت الجولة +${addedSec}ث!`, 'gold');
    },

    ANSWER_COUNT(data, s) {
      if (isStale(data, s)) return;
      const stub = { ...s.answers };
      for (const id of (Array.isArray(data.answeredIds) ? data.answeredIds.slice(0, 12) : [])) {
        const cleanId = cleanText(id, 48);
        if (cleanId && !stub[cleanId]) stub[cleanId] = { value: '__locked__', timeMs: 0 };
      }
      // Patch HUD/waiting badges surgically without full innerHTML re-render (prevents typing wipe/freeze!)
      gameStore.state = { ...gameStore.state, answers: stub };
      hooks.patchAnswerProgress();
    },

    REVEAL_SYNC(data, s) {
      if (!inCurrentQuestion(data, s)) return;
      hooks.stopTimer();
      const cleanResult = sanitizeRoundResult(data.result);
      gameStore.setState({
        phase: 'reveal',
        players: sanitizePlayers(data.players, s.players),
        answers: plainObject(data.answers),
        buzzerHolder: null,
        buzzerPausedAt: 0,
        buzzerDeadline: 0,
        lastRoundResult: cleanResult,
        history: cleanResult ? [...s.history, cleanResult] : s.history,
      });
      hooks.celebrateReveal(Boolean(cleanResult?.perPlayer?.[s.myId]?.won));
    },

    OPEN_VOTE_SYNC(data, s) {
      soundFx.pop();
      gameStore.setState({
        openVotes: plainObject(data.openVotes, s.openVotes),
        players: sanitizePlayers(data.players, s.players),
      });
    },

    NEXT_ROUND(data, s) {
      if (data.finished) {
        hooks.stopTimer();
        if (data.players) gameStore.state = { ...gameStore.state, players: sanitizePlayers(data.players, s.players) };
        gameStore.finishMatch();
        soundFx.fanfare();
        burstCelebration(60);
        return;
      }
      if (typeof data.currentIndex === 'number' && data.currentIndex <= s.currentIndex) return;
      const tbQ = data.tieBreakerQuestion ? sanitizeQuestion(data.tieBreakerQuestion, s.deck.length) : null;
      const { continued } = gameStore.nextRound(tbQ);
      if (continued) {
        soundFx.tap();
        if (tbQ) showToast('تعادل مثير! جولة فاصلة لحسم الصدارة!', 'gold');
        hooks.startTimer();
      } else {
        hooks.stopTimer();
        soundFx.match();
        burstCelebration(60);
      }
    },

    CUSTOM_Q(data) {
      const author = cleanText(data.author, 18);
      gameStore.injectCustomQuestion(cleanText(data.text, 140), author);
      soundFx.pop();
      showToast(`${author} أضاف سؤالاً خاصاً للجولة الجاية!`, 'gold');
    },

    REACTION(data) {
      soundFx.pop();
      spawnReaction(data.reactionId, data.senderName);
    },
  };

  return (type, data, from) => {
    if (SERVER_ONLY.has(type) && from !== 'server') return;
    if (Object.hasOwn(handlers, type)) handlers[type](data, gameStore.state);
  };
}
