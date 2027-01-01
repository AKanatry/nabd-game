import { sanitizeTournament } from './tournament.js';
import { parseNumberAnswer } from '../shared/scoring.js';
import { afterSuspense } from '../ui/roundMotion.js';
import gsap from 'gsap';
import { gameStore, makePlayer } from './gameStore.js';
import { peerRoom } from './peerRoom.js';
import { soundFx } from './soundFx.js';
import { clearRoomSession } from './roomSession.js';
import { burstCelebration, showToast, spawnReaction } from '../ui/effects.js';

const lastReactionAt = new Map(); // per-peer anti-spam throttle

const HEX_COLOR_RE = /^#[0-9a-fA-F]{6}$/;
const ALLOWED_Q_TYPES = new Set(['trivia', 'who', 'poll', 'open', 'number']);
const ALLOWED_ART_KEYS = new Set(['candle', 'key', 'rain', 'silhouettes', 'flame', 'mask']);

function sanitizeText(str, maxLen) {
  return String(str ?? '')
    .replace(/[\u0000-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLen);
}

function safeInt(val, fallback = 0, min = 0, max = 1000000) {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, Math.round(n)));
}

function sanitizePlayers(list, fallback = []) {
  if (!Array.isArray(list)) return fallback;
  return list.slice(0, 12).map((p, idx) => ({
    id: sanitizeText(p?.id || `p-${idx}`, 48),
    name: sanitizeText(p?.name || `لاعب ${idx + 1}`, 18) || `لاعب ${idx + 1}`,
    color: HEX_COLOR_RE.test(String(p?.color || '')) ? p.color : '#F43F5E',
    isHost: Boolean(p?.isHost),
    team: p?.team === 'gold' ? 'gold' : 'red',
    hearts: safeInt(p?.hearts, 3, 0, 5),
    eliminated: Boolean(p?.eliminated),
    lifelines: {
      fifty: p?.lifelines?.fifty !== false,
      time: p?.lifelines?.time !== false,
      double: p?.lifelines?.double !== false,
    },
    vipSlotId: p?.vipSlotId ? sanitizeText(p.vipSlotId, 24) : null,
    vipLabel: p?.vipLabel ? sanitizeText(p.vipLabel, 28) : null,
    score: safeInt(p?.score, 0, 0, 1000000),
    streak: safeInt(p?.streak, 0, 0, 200),
    bestStreak: safeInt(p?.bestStreak, 0, 0, 200),
    correctCount: safeInt(p?.correctCount, 0, 0, 200),
    clutchCount: safeInt(p?.clutchCount, 0, 0, 200),
    totalSpeedMs: safeInt(p?.totalSpeedMs, 0, 0, 10000000),
    speedSamples: safeInt(p?.speedSamples, 0, 0, 200),
    spotlightCount: safeInt(p?.spotlightCount, 0, 0, 200),
  }));
}

function sanitizeQuestion(q, idx = 0) {
  return {
    id: sanitizeText(q?.id || `q-${idx}`, 48),
    cat: sanitizeText(q?.cat || 'general', 24),
    kidsCat: q?.kidsCat ? sanitizeText(q.kidsCat, 24) : undefined,
    engCat: q?.engCat ? sanitizeText(q.engCat, 24) : undefined,
    mlCat: q?.mlCat ? sanitizeText(q.mlCat, 24) : undefined,
    vibe: q?.vibe ? sanitizeText(q.vibe, 24) : undefined,
    diff: ['easy', 'medium', 'hard'].includes(q?.diff) ? q.diff : undefined,
    type: ALLOWED_Q_TYPES.has(q?.type) ? q.type : 'trivia',
    text: sanitizeText(q?.text || '', 260),
    answer: q?.answer !== undefined ? sanitizeText(q.answer, 140) : undefined,
    options: Array.isArray(q?.options) ? q.options.slice(0, 8).map((o) => sanitizeText(o, 140)) : undefined,
    unit: q?.unit ? sanitizeText(q.unit, 24) : undefined,
    placeholder: q?.placeholder ? sanitizeText(q.placeholder, 80) : undefined,
    author: q?.author ? sanitizeText(q.author, 24) : undefined,
    art: ALLOWED_ART_KEYS.has(q?.art) ? q.art : undefined,
    artDesc: q?.artDesc ? sanitizeText(q.artDesc, 160) : undefined,
    wildcard: q?.wildcard === 'double' || q?.wildcard === 'lightning' ? q.wildcard : null,
    isTieBreaker: Boolean(q?.isTieBreaker),
    isCompat: Boolean(q?.isCompat),
  };
}

function sanitizeDeck(deck) {
  if (!Array.isArray(deck)) return [];
  return deck.slice(0, 40).map((q, idx) => sanitizeQuestion(q, idx));
}

function sanitizeRoundResult(res) {
  if (!res || typeof res !== 'object') return null;
  const cleanPerPlayer = {};
  if (res.perPlayer && typeof res.perPlayer === 'object') {
    for (const [k, v] of Object.entries(res.perPlayer).slice(0, 16)) {
      cleanPerPlayer[sanitizeText(k, 48)] = {
        value: sanitizeText(v?.value ?? '', 140),
        label: sanitizeText(v?.label ?? 'لم يجب', 140),
        won: Boolean(v?.won),
        earned: safeInt(v?.earned, 0, 0, 10000),
        penalty: safeInt(v?.penalty, 0, 0, 10000),
        doubled: Boolean(v?.doubled),
        lostHeart: Boolean(v?.lostHeart),
        eliminated: Boolean(v?.eliminated),
      };
    }
  }
  const cleanTally = {};
  if (res.tally && typeof res.tally === 'object') {
    for (const [k, v] of Object.entries(res.tally).slice(0, 16)) {
      cleanTally[sanitizeText(k, 140)] = safeInt(v, 0, 0, 50);
    }
  }
  return {
    question: sanitizeText(res.question || '', 260),
    type: ALLOWED_Q_TYPES.has(res.type) ? res.type : 'trivia',
    cat: sanitizeText(res.cat || '', 24),
    wildcard: res.wildcard === 'double' || res.wildcard === 'lightning' ? res.wildcard : null,
    tally: cleanTally,
    compatMatched: Boolean(res.compatMatched),
    winningKey: Array.isArray(res.winningKey)
      ? res.winningKey.slice(0, 16).map((v) => sanitizeText(v, 140))
      : sanitizeText(res.winningKey ?? '', 140),
    headline: sanitizeText(res.headline || '', 180),
    perPlayer: cleanPerPlayer,
  };
}

export function publishTournament() {
  peerRoom.broadcast('TOURNEY', { tournament: gameStore.state.tournament });
}

export function syncLobbyToAllGuests() {
  const s = gameStore.state;
  publishTournament();
  // Back in the lobby: drop the finished match so reconnecting devices are not sent to it again
  if (s.role === 'host' && s.screen === 'lobby' && (peerRoom.hasServerMatch || peerRoom.hostStateStored)) peerRoom.endMatch();
  peerRoom.broadcast('LOBBY_SYNC', {
    players: s.players,
    spectators: s.spectators || [],
    selectedCats: s.selectedCats,
    gameMode: s.gameMode,
    difficulty: s.difficulty,
    customTimerSec: s.customTimerSec,
    vipVibe: s.vipVibe,
    vipMode: s.vipMode,
    isVip: s.isVip,
    isKids: s.isKids,
    kidsCat: s.kidsCat,
    isEnglish: s.isEnglish,
    engCat: s.engCat,
    isMostLikely: s.isMostLikely,
    mostLikelyCat: s.mostLikelyCat,
    isTaboo: s.isTaboo,
    tabooCat: s.tabooCat,
    tabooDurationSec: s.tabooDurationSec,
    isSpy: s.isSpy,
    spyCat: s.spyCat,
    spyDurationSec: s.spyDurationSec,
    roundCount: s.roundCount,
    maxPlayers: s.maxPlayers,
  });
}

export function bindRoomHandlers({
  startTimer,
  stopTimer,
  triggerHostReveal,
  patchAnswerProgress,
  onHostSpyVote,
  onHostSpyGuess,
  onHostSpyLeave,
  onGuestSpyTimerStart,
  onSpyTimerStop,
  onHostTabooAction,
  onHostTabooSyncGuest,
  onHostTabooLeave,
  onGuestTabooTimerStart,
  onTabooTimerStop,
  onSpyResult,
  onHostStateRestore,
}) {
  peerRoom.setHandlers({
    onRoleChange(role) {
      gameStore.setState({ role });
    },

    onRoomLock(locked) {
      if (gameStore.state.roomLocked !== locked) gameStore.setState({ roomLocked: locked });
    },

    onHostGuestJoin(peerId) {
      // Allow latecomers or overflow guests to enter as live Spectators instead of kicking!
      soundFx.joined();
    },

    onHostGuestLeave(peerId, intentional = true) {
      const s = gameStore.state;
      const wasSpec = (s.spectators || []).some((sp) => sp.id === peerId);
      if (wasSpec) {
        const nextSpecs = (s.spectators || []).filter((sp) => sp.id !== peerId);
        gameStore.setState({ spectators: nextSpecs });
        if (s.screen === 'lobby') syncLobbyToAllGuests();
        return;
      }

      const leftPlayer = s.players.find((p) => p.id === peerId);
      if (s.screen !== 'lobby' && !intentional) {
        if (leftPlayer) {
          showToast(`انقطع اتصال ${leftPlayer.name} مؤقتاً — بانتظار عودته تلقائياً...`, 'gold');
        }
        return;
      }

      lastReactionAt.delete(peerId);
      const remaining = s.players.filter((p) => p.id !== peerId);
      gameStore.setState({ players: remaining });
      if (s.screen === 'lobby') syncLobbyToAllGuests();

      if (leftPlayer) {
        showToast(`خرج ${leftPlayer.name} من الغرفة`, 'error');
      }
      if (s.isSpy && s.screen === 'play') {
        if (typeof onHostSpyLeave === 'function') onHostSpyLeave(peerId);
        return;
      }
      if (s.isTaboo && s.screen === 'play') {
        if (typeof onHostTabooLeave === 'function') onHostTabooLeave(peerId);
        return;
      }
      if (!peerRoom.serverAuthority && s.screen === 'play' && s.phase === 'question' && remaining.length > 0 && gameStore.allPlayersAnswered()) {
        triggerHostReveal();
      }
    },

    onGuestConnected(myPeerId) {
      soundFx.joined();
      const s = gameStore.state;
      gameStore.setState({ role: 'guest', myId: myPeerId, connected: true, connecting: false, errorMsg: '' });
      if (s.isDisplay) peerRoom.sendToServer('DISPLAY_MODE', {});
      peerRoom.sendToHost('JOIN_HELLO', {
        id: myPeerId,
        display: Boolean(s.isDisplay),
        name: s.isDisplay ? 'شاشة العرض' : sanitizeText(s.myName || 'ضيف', 18),
        inviteKey: s.isVip ? s.vipInviteKey : '',
      });
      if (s.screen === 'home') {
        showToast(s.isVip ? 'تم دخولك لغرفة كبار الشخصيات بالدعوة الخاصة!' : 'تم الاتصال بغرفة شلتنا!', 'gold');
      }
    },

    onGuestDisconnected(reason) {
      stopTimer();
      clearRoomSession();
      if (gameStore.state.playMode === 'online' && gameStore.state.screen !== 'home') {
        gameStore.setState({ connected: false, reconnecting: false });
        showToast(reason || 'انقطع الاتصال بالغرفة', 'error');
      }
    },

    onReconnecting() {
      if (gameStore.state.playMode === 'online' && gameStore.state.screen !== 'home') {
        gameStore.setState({ connected: false, reconnecting: true });
      }
    },

    onReconnected() {
      const s = gameStore.state;
      if (s.playMode === 'online' && s.screen !== 'home') {
        gameStore.setState({ connected: true, reconnecting: false });
        // A running match is restored by the server snapshot; do not push a stale lobby over it
        if (s.role === 'host' && s.screen === 'lobby' && !peerRoom.hasServerMatch) syncLobbyToAllGuests();
        showToast('تمت إعادة الاتصال بالغرفة بنجاح!', 'gold');
      }
    },

    onMessage({ type, data }, fromPeerId) {
      if (!data || typeof data !== 'object') return;
      const s = gameStore.state;

      // --- HOST RECEIVES FROM GUEST (Non-server packets only; server-authoritative events run below for BOTH Host & Guest!) ---
      if (s.role === 'host' && fromPeerId !== 'server') {
        if (type === 'JOIN_HELLO') {
          const exists = s.players.some((p) => p.id === fromPeerId);
          if (s.screen !== 'lobby') {
            // Question matches are resynced by the server itself (MATCH_SNAPSHOT)
            const serverSyncs = peerRoom.serverAuthority && !s.isSpy && !s.isTaboo;
            // Seamless mid-game reconnect if this guest was already part of the match!
            if (exists) {
              if (serverSyncs) return;
              if (s.isSpy && s.spyState) {
                const spy = s.spyState;
                const guestIsSpy = (spy.spyIds || []).includes(fromPeerId);
                const elapsedSpy = spy.phase === 'discuss'
                  ? Math.floor((Date.now() - (spy.startedAt || Date.now())) / 1000)
                  : 0;
                const remSpy = Math.max(0, (spy.durationSec || 180) - elapsedSpy);
                peerRoom.sendToGuest(fromPeerId, 'SPY_ROLE', {
                  isSpy: guestIsSpy,
                  isSpectator: false,
                  word: guestIsSpy ? '' : spy.secretWord,
                  categoryLabel: spy.categoryLabel,
                  starterQuestion: spy.starterQuestion,
                  durationSec: remSpy,
                  players: s.players,
                });
                if (spy.phase !== 'discuss') {
                  peerRoom.sendToGuest(fromPeerId, 'SPY_STATE', {
                    phase: spy.phase,
                    votes: spy.votes || {},
                    spyIds: spy.phase === 'spy_guess' || spy.phase === 'result' ? spy.spyIds : [],
                    guessOptions: spy.phase === 'spy_guess' ? spy.guessOptions : [],
                    secretWord: spy.phase === 'result' ? spy.secretWord : '',
                    winner: spy.winner,
                    resultHeadline: spy.resultHeadline,
                  });
                }
                return;
              }

              if (s.isTaboo && s.tabooState) {
                if (typeof onHostTabooSyncGuest === 'function') onHostTabooSyncGuest(fromPeerId, false);
                return;
              }

              const clockNow = s.buzzerHolder && s.buzzerPausedAt ? s.buzzerPausedAt : Date.now();
              const elapsedSec = Math.floor((clockNow - (s.roundStartedAt || clockNow)) / 1000);
              const remainingSec = Math.max(0, (s.roundDurationSec || 15) - elapsedSec);
              const buzzerRemainingMs = s.buzzerHolder && s.buzzerDeadline ? Math.max(0, s.buzzerDeadline - Date.now()) : 0;
              peerRoom.sendToGuest(fromPeerId, 'REJOIN_SYNC', {
                screen: s.screen,
                phase: s.phase,
                gameMode: s.gameMode,
                isVip: s.isVip,
                vipMode: s.vipMode,
                isKids: s.isKids,
                kidsCat: s.kidsCat,
                isEnglish: s.isEnglish,
                engCat: s.engCat,
                isMostLikely: s.isMostLikely,
                mostLikelyCat: s.mostLikelyCat,
                isSpy: s.isSpy,
                spyCat: s.spyCat,
                difficulty: s.difficulty,
                customTimerSec: s.customTimerSec,
                players: s.players,
                deck: s.deck,
                currentIndex: s.currentIndex,
                answers: s.phase === 'reveal' ? s.answers : Object.fromEntries(
                  Object.keys(s.answers).map((id) => [id, { value: id === fromPeerId ? s.answers[id].value : '__locked__', timeMs: 0 }])
                ),
                openVotes: s.openVotes,
                buzzerHolder: s.buzzerHolder,
                buzzerLockedOut: s.buzzerLockedOut,
                buzzerDeadline: s.buzzerDeadline,
                buzzerRemainingMs,
                buzzerPenalties: s.buzzerPenalties,
                lastRoundResult: s.lastRoundResult,
                remainingSec,
                roundDurationSec: s.roundDurationSec,
              });
              return;
            }
            // Admit latecomer as a live Spectator (Audience Mode) instead of kicking!
            if (s.isVip) {
              const validInvite = Boolean(s.vipInviteKey && data.inviteKey === s.vipInviteKey);
              if (!validInvite) {
                peerRoom.kickGuest(fromPeerId, 'دعوة غرفة كبار الشخصيات غير صالحة أو منتهية');
                return;
              }
            }
            const specName = sanitizeText(data.name || 'متفرّج', 18) || 'متفرّج';
            const nextSpecs = [...(s.spectators || []).filter((sp) => sp.id !== fromPeerId), { id: fromPeerId, name: specName, display: Boolean(data.display) }];
            gameStore.setState({ spectators: nextSpecs });
            if (s.isTaboo && s.tabooState) {
              if (typeof onHostTabooSyncGuest === 'function') onHostTabooSyncGuest(fromPeerId, true);
              showToast(`انضم ${specName} كمتفرّج في الجمهور 👁️`, 'gold');
              return;
            }
            if (s.isSpy && s.spyState) {
              const spy = s.spyState;
              const remSec = spy.phase === 'discuss'
                ? Math.max(0, (spy.durationSec || 180) - Math.floor((Date.now() - (spy.startedAt || Date.now())) / 1000))
                : (spy.timeLeft || 0);
              peerRoom.sendToGuest(fromPeerId, 'SPY_ROLE', {
                isSpectator: true,
                isSpy: false,
                word: '',
                categoryLabel: spy.categoryLabel || '',
                starterQuestion: spy.starterQuestion || '',
                durationSec: remSec,
                players: s.players,
              });
              if (spy.phase !== 'discuss') {
                peerRoom.sendToGuest(fromPeerId, 'SPY_STATE', {
                  phase: spy.phase,
                  votes: spy.votes || {},
                  spyIds: spy.phase === 'spy_guess' || spy.phase === 'result' ? spy.spyIds : [],
                  guessOptions: spy.phase === 'spy_guess' ? spy.guessOptions : [],
                  secretWord: spy.phase === 'result' ? spy.secretWord : '',
                  winner: spy.winner,
                  resultHeadline: spy.resultHeadline,
                });
              }
              showToast(`انضم ${specName} كمتفرّج في الجمهور 👁️`, 'gold');
              return;
            }
            if (serverSyncs) {
              showToast(`انضم ${specName} كمتفرّج في الجمهور 👁️`, 'gold');
              return;
            }
            const specClockNow = s.buzzerHolder && s.buzzerPausedAt ? s.buzzerPausedAt : Date.now();
            const elapsedSec = Math.floor((specClockNow - (s.roundStartedAt || specClockNow)) / 1000);
            const remainingSec = Math.max(0, (s.roundDurationSec || 15) - elapsedSec);
            const specBuzzRemMs = s.buzzerHolder && s.buzzerDeadline ? Math.max(0, s.buzzerDeadline - Date.now()) : 0;
            peerRoom.sendToGuest(fromPeerId, 'REJOIN_SYNC', {
              isSpectator: true,
              spectators: nextSpecs,
              screen: s.screen,
              phase: s.phase,
              gameMode: s.gameMode,
              isVip: s.isVip,
              vipMode: s.vipMode,
              isKids: s.isKids,
              kidsCat: s.kidsCat,
              isEnglish: s.isEnglish,
              engCat: s.engCat,
              isMostLikely: s.isMostLikely,
              mostLikelyCat: s.mostLikelyCat,
              isSpy: s.isSpy,
              spyCat: s.spyCat,
              difficulty: s.difficulty,
              customTimerSec: s.customTimerSec,
              players: s.players,
              deck: s.deck,
              currentIndex: s.currentIndex,
              answers: s.phase === 'reveal' ? s.answers : {},
              openVotes: s.openVotes,
              buzzerHolder: s.buzzerHolder,
              buzzerLockedOut: s.buzzerLockedOut,
              buzzerDeadline: s.buzzerDeadline,
              buzzerRemainingMs: specBuzzRemMs,
              buzzerPenalties: s.buzzerPenalties,
              lastRoundResult: s.lastRoundResult,
              remainingSec,
              roundDurationSec: s.roundDurationSec,
            });
            showToast(`انضم ${specName} كمتفرّج في الجمهور 👁️`, 'gold');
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
          // A TV screen watches: never a player, never promoted
          if (data.display && !exists) {
            const nextSpecs = [...(s.spectators || []).filter((sp) => sp.id !== fromPeerId), { id: fromPeerId, name: cleanName, display: true }];
            gameStore.setState({ spectators: nextSpecs });
            peerRoom.sendToGuest(fromPeerId, 'SPECTATOR_MODE', { isSpectator: true });
            syncLobbyToAllGuests();
            showToast('اتصلت شاشة العرض', 'gold');
            return;
          }
          // If lobby is full, admit smoothly as a Spectator!
          if (!exists && s.players.length >= s.maxPlayers) {
            const nextSpecs = [...(s.spectators || []).filter((sp) => sp.id !== fromPeerId), { id: fromPeerId, name: cleanName }];
            gameStore.setState({ spectators: nextSpecs });
            peerRoom.sendToGuest(fromPeerId, 'SPECTATOR_MODE', { isSpectator: true });
            syncLobbyToAllGuests();
            showToast(`الغرفة ممتلئة — انضم ${cleanName} كمتفرّج 👁️`, 'gold');
            return;
          }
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

        // Allow spectators to send Live Reactions (throttled)!
        const specSender = (s.spectators || []).find((sp) => sp.id === fromPeerId);
        if (type === 'REACTION' && specSender) {
          const now = Date.now();
          if (now - (lastReactionAt.get(fromPeerId) || 0) < 700) return;
          lastReactionAt.set(fromPeerId, now);
          const reactionId = String(data.reactionId || '');
          soundFx.pop();
          spawnReaction(reactionId, `${specSender.name} (جمهور)`);
          peerRoom.broadcast('REACTION', { reactionId, senderName: `${specSender.name} (جمهور)` }, fromPeerId);
          return;
        }

        // Ignore packets from non-players
        const sender = s.players.find((p) => p.id === fromPeerId);
        if (!sender) return;

        if (type === 'TABOO_ACTION' && s.isTaboo && s.screen === 'play' && s.tabooState) {
          const kind = sanitizeText(data.kind || '', 16);
          const tb = s.tabooState;
          const isDescriber = fromPeerId === tb.describerId;
          const isMonitor = sender.team !== tb.activeTeam;
          const allowed = (kind === 'fault' && (isDescriber || isMonitor)) || ((kind === 'correct' || kind === 'skip') && isDescriber);
          if (allowed && typeof onHostTabooAction === 'function') {
            onHostTabooAction(kind);
          }
          return;
        }

        if (type === 'SUBMIT_ANSWER' && s.screen === 'play' && s.phase === 'question') {
          // Anti-glitch: reject stale answers from a previous round!
          if (typeof data.roundIndex === 'number' && data.roundIndex !== s.currentIndex) return;
          // Anti-cheat: immutable once answered
          if (s.answers[fromPeerId] !== undefined) return;

          const q = gameStore.currentQuestion;
          if (!q) return;

          let cleanVal = '';
          if (q.type === 'number') {
            cleanVal = String(parseNumberAnswer(data.value) ?? '');
          } else if (q.type === 'open') {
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

        if (type === 'USE_LIFELINE' && s.screen === 'play' && s.phase === 'question') {
          if (typeof data.roundIndex === 'number' && data.roundIndex !== s.currentIndex) return;
          const kind = data.kind;
          if (!['fifty', 'time', 'double'].includes(kind)) return;
          if (sender.eliminated || !sender.lifelines?.[kind]) return;
          const nextPlayers = s.players.map((p) =>
            p.id === fromPeerId ? { ...p, lifelines: { ...p.lifelines, [kind]: false } } : p
          );
          if (kind === 'double') {
            gameStore.state = {
              ...gameStore.state,
              players: nextPlayers,
              personalDoubles: { ...s.personalDoubles, [fromPeerId]: true },
            };
            showToast(`${sender.name} فعّل بطاقة التدبيل ×2!`, 'gold');
          } else if (kind === 'time') {
            const addedSec = 10;
            const nextDur = (s.roundDurationSec || 15) + addedSec;
            const nextLeft = (s.timeLeft || 0) + addedSec;
            gameStore.state = {
              ...gameStore.state,
              players: nextPlayers,
              roundDurationSec: nextDur,
              timeLeft: nextLeft,
            };
            const valEl = document.getElementById('hud-timer-value');
            if (valEl) valEl.textContent = `${nextLeft}ث`;
            peerRoom.broadcast('EXTEND_TIME', {
              roundIndex: s.currentIndex,
              addedSec,
              byName: sender.name,
            }, fromPeerId);
            showToast(`${sender.name} مدّد وقت الجولة +10ث!`, 'gold');
          } else {
            gameStore.state = { ...gameStore.state, players: nextPlayers };
          }
          return;
        }

        if (type === 'SPY_VOTE' && s.isSpy && s.screen === 'play') {
          if (typeof onHostSpyVote === 'function') {
            onHostSpyVote(fromPeerId, sanitizeText(data.targetId || '', 48));
          }
          return;
        }

        if (type === 'SPY_GUESS' && s.isSpy && s.screen === 'play') {
          if (typeof onHostSpyGuess === 'function') {
            onHostSpyGuess(fromPeerId, sanitizeText(data.word || '', 80));
          }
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
        clearRoomSession();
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

      if (type === 'SPECTATOR_MODE') {
        gameStore.setState({ isSpectator: Boolean(data.isSpectator) });
        if (data.isSpectator) showToast('انضممت في وضع الجمهور (مشاهدة وتفاعل حي 👁️)', 'gold');
        return;
      }

      if (type === 'HOST_STATE_RESTORE' && fromPeerId === 'server') {
        if (typeof onHostStateRestore === 'function') onHostStateRestore(data);
        return;
      }

      if (type === 'HOST_MIGRATED') {
        const newHostId = sanitizeText(data.newHostId || '', 48);
        const removedPlayerId = sanitizeText(data.removedPlayerId || '', 48);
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
        return;
      }

      if (type === 'BUZZ_LOCKED') {
        if (s.screen !== 'play' || s.phase !== 'question') return;
        if (typeof data.roundIndex === 'number' && data.roundIndex !== s.currentIndex) return;
        const holderId = sanitizeText(data.holderId || '', 48);
        const holderName = sanitizeText(data.holderName || '', 18);
        const lockedOut = Array.isArray(data.lockedOut) ? data.lockedOut.map((id) => sanitizeText(id, 48)) : s.buzzerLockedOut;
        const remMs = typeof data.remainingMs === 'number'
          ? Math.max(1000, Math.min(15000, data.remainingMs))
          : Math.max(1000, Math.min(15000, (Number(data.deadline) || Date.now() + 7000) - Date.now()));
        soundFx.buzzer();
        gameStore.setState({
          buzzerHolder: holderId,
          buzzerLockedOut: lockedOut,
          buzzerPausedAt: Date.now(),
          buzzerDeadline: Date.now() + remMs,
        });
        showToast(holderId === s.myId ? '🔔 الجرس لك! أجب خلال 7 ثوانٍ!' : `🔔 ${holderName} ضغط الجرس أولاً!`, 'gold');
        return;
      }

      if (type === 'BUZZ_REOPEN') {
        if (s.screen !== 'play' || s.phase !== 'question') return;
        if (typeof data.roundIndex === 'number' && data.roundIndex !== s.currentIndex) return;
        const lockedOut = Array.isArray(data.lockedOut) ? data.lockedOut.map((id) => sanitizeText(id, 48)) : [];
        const pauseShift = s.buzzerPausedAt ? Math.max(0, Date.now() - s.buzzerPausedAt) : 0;
        soundFx.mismatch();
        gameStore.setState({
          buzzerHolder: null,
          buzzerDeadline: 0,
          buzzerPausedAt: 0,
          roundStartedAt: (s.roundStartedAt || Date.now()) + pauseShift,
          buzzerLockedOut: lockedOut,
          buzzerPenalties: data.penalties && typeof data.penalties === 'object' ? data.penalties : s.buzzerPenalties,
        });
        showToast('إجابة خاطئة (-50)! الجرس مفتوح للبقية الآن 🔔', 'error');
        return;
      }

      if (type === 'TABOO_SYNC') {
        const dur = safeInt(data.turnDurationSec, 60, 20, 180);
        const tl = safeInt(data.timeLeft, dur, 0, dur);
        const phase = ['ready', 'turn', 'turn_end', 'done'].includes(data.phase) ? data.phase : 'ready';
        if (phase !== 'turn' && typeof onTabooTimerStop === 'function') onTabooTimerStop();
        const safeCard = data.card && typeof data.card === 'object'
          ? {
              word: sanitizeText(data.card.word || '', 60),
              forbidden: Array.isArray(data.card.forbidden)
                ? data.card.forbidden.slice(0, 8).map((w) => sanitizeText(w, 40))
                : [],
            }
          : null;
        gameStore.setState({
          screen: 'play',
          isTaboo: true,
          isSpectator: typeof data.isSpectator === 'boolean' ? data.isSpectator : s.isSpectator,
          players: sanitizePlayers(data.players, s.players),
          tabooState: {
            phase,
            roundNum: safeInt(data.roundNum, 1, 1, 20),
            totalRounds: safeInt(data.totalRounds, 4, 1, 20),
            activeTeam: data.activeTeam === 'gold' ? 'gold' : 'red',
            describerId: sanitizeText(data.describerId || '', 48),
            describerName: sanitizeText(data.describerName || '', 18),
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
        if (phase === 'turn' && typeof onGuestTabooTimerStart === 'function') onGuestTabooTimerStart();
        if (phase === 'done') {
          soundFx.fanfare();
          burstCelebration(55);
        }
        return;
      }

      if (type === 'VIP_WHEEL_SPIN') {
        soundFx.wheelTick();
        const prevAngle = Number(s.vipWheelState?.angle) || 0;
        const nextAngle = Number(data.angle) || 0;
        const isSpinning = Boolean(data.spinning);
        gameStore.setState({
          showVipWheel: true,
          vipWheelState: {
            ...s.vipWheelState,
            spinning: isSpinning,
            angle: nextAngle,
            targetPlayer: data.targetPlayer ? sanitizeText(data.targetPlayer, 18) : null,
            segment: data.segment || null,
            prompt: sanitizeText(data.prompt || '', 240),
          },
        });
        if (isSpinning) {
          const wheelEl = document.querySelector('.wheel-spinner');
          if (wheelEl) {
            gsap.fromTo(
              wheelEl,
              { rotation: prevAngle },
              { rotation: nextAngle, duration: 3.35, ease: 'power3.out' }
            );
          }
        }
        return;
      }

      if (type === 'TOURNEY') {
        const over = Boolean(data.tournament?.over) && !s.tournament?.over;
        gameStore.setState({ tournament: sanitizeTournament(data.tournament) });
        if (over) {
          soundFx.fanfare();
          burstCelebration(90);
        }
        return;
      }

      if (type === 'LOBBY_SYNC') {
        if (typeof onSpyTimerStop === 'function') onSpyTimerStop();
        if (typeof onTabooTimerStop === 'function') onTabooTimerStop();
        stopTimer();
        const nextPlayers = sanitizePlayers(data.players, s.players);
        const iAmActivePlayer = nextPlayers.some((p) => p.id === s.myId);
        gameStore.setState({
          screen: s.screen === 'summary' || s.screen === 'play' ? 'lobby' : s.screen,
          players: nextPlayers,
          spectators: Array.isArray(data.spectators)
            ? data.spectators.slice(0, 15).map((sp) => ({ id: sanitizeText(sp?.id || '', 48), name: sanitizeText(sp?.name || 'متفرّج', 18), display: Boolean(sp?.display) }))
            : s.spectators,
          isSpectator: iAmActivePlayer ? false : s.isSpectator,
          selectedCats: Array.isArray(data.selectedCats) ? data.selectedCats.slice(0, 15).map((c) => sanitizeText(c, 24)) : s.selectedCats,
          gameMode: ['classic', 'teams', 'survival', 'buzzer', 'closest'].includes(data.gameMode) ? data.gameMode : s.gameMode,
          difficulty: ['all', 'easy', 'medium', 'hard'].includes(data.difficulty) ? data.difficulty : s.difficulty,
          customTimerSec: safeInt(data.customTimerSec, s.customTimerSec, 0, 60),
          vipVibe: sanitizeText(data.vipVibe || s.vipVibe, 24),
          vipMode: data.vipMode === 'compat' ? 'compat' : 'classic',
          isVip: typeof data.isVip === 'boolean' ? data.isVip : s.isVip,
          isKids: typeof data.isKids === 'boolean' ? data.isKids : s.isKids,
          kidsCat: sanitizeText(data.kidsCat || s.kidsCat, 24),
          isEnglish: typeof data.isEnglish === 'boolean' ? data.isEnglish : s.isEnglish,
          engCat: sanitizeText(data.engCat || s.engCat, 24),
          isMostLikely: typeof data.isMostLikely === 'boolean' ? data.isMostLikely : s.isMostLikely,
          mostLikelyCat: sanitizeText(data.mostLikelyCat || s.mostLikelyCat, 24),
          isTaboo: typeof data.isTaboo === 'boolean' ? data.isTaboo : s.isTaboo,
          tabooCat: sanitizeText(data.tabooCat || s.tabooCat, 24),
          tabooDurationSec: safeInt(data.tabooDurationSec, s.tabooDurationSec, 30, 120),
          isSpy: typeof data.isSpy === 'boolean' ? data.isSpy : s.isSpy,
          spyCat: sanitizeText(data.spyCat || s.spyCat, 24),
          spyDurationSec: safeInt(data.spyDurationSec, s.spyDurationSec, 60, 600),
          roundCount: safeInt(data.roundCount, s.roundCount, 5, 25),
          maxPlayers: safeInt(data.maxPlayers, s.maxPlayers, 1, 10),
          connected: true,
        });
        return;
      }

      if (type === 'REJOIN_SYNC') {
        const cleanScreen = ['lobby', 'play', 'summary'].includes(data.screen) ? data.screen : 'play';
        const cleanPhase = ['question', 'reveal'].includes(data.phase) ? data.phase : 'question';
        const dur = safeInt(data.roundDurationSec, 15, 5, 60);
        const rem = safeInt(data.remainingSec, dur, 0, dur);
        gameStore.setState({
          isSpectator: Boolean(data.isSpectator),
          spectators: Array.isArray(data.spectators)
            ? data.spectators.slice(0, 15).map((sp) => ({ id: sanitizeText(sp?.id || '', 48), name: sanitizeText(sp?.name || 'متفرّج', 18), display: Boolean(sp?.display) }))
            : s.spectators,
          screen: cleanScreen,
          phase: cleanPhase,
          gameMode: ['classic', 'teams', 'survival', 'buzzer', 'closest'].includes(data.gameMode) ? data.gameMode : s.gameMode,
          isVip: typeof data.isVip === 'boolean' ? data.isVip : s.isVip,
          vipMode: data.vipMode === 'compat' ? 'compat' : 'classic',
          isKids: typeof data.isKids === 'boolean' ? data.isKids : s.isKids,
          kidsCat: sanitizeText(data.kidsCat || s.kidsCat, 24),
          isEnglish: typeof data.isEnglish === 'boolean' ? data.isEnglish : s.isEnglish,
          engCat: sanitizeText(data.engCat || s.engCat, 24),
          isMostLikely: typeof data.isMostLikely === 'boolean' ? data.isMostLikely : s.isMostLikely,
          mostLikelyCat: sanitizeText(data.mostLikelyCat || s.mostLikelyCat, 24),
          isSpy: typeof data.isSpy === 'boolean' ? data.isSpy : s.isSpy,
          spyCat: sanitizeText(data.spyCat || s.spyCat, 24),
          difficulty: ['all', 'easy', 'medium', 'hard'].includes(data.difficulty) ? data.difficulty : s.difficulty,
          customTimerSec: safeInt(data.customTimerSec, s.customTimerSec, 0, 60),
          players: sanitizePlayers(data.players, s.players),
          deck: Array.isArray(data.deck) ? sanitizeDeck(data.deck) : s.deck,
          currentIndex: safeInt(data.currentIndex, s.currentIndex, 0, 40),
          answers: data.answers && typeof data.answers === 'object' ? data.answers : {},
          openVotes: data.openVotes && typeof data.openVotes === 'object' ? data.openVotes : {},
          buzzerHolder: data.buzzerHolder ? sanitizeText(data.buzzerHolder, 48) : null,
          buzzerLockedOut: Array.isArray(data.buzzerLockedOut) ? data.buzzerLockedOut.map((id) => sanitizeText(id, 48)) : [],
          buzzerPausedAt: data.buzzerHolder ? Date.now() : 0,
          buzzerDeadline: typeof data.buzzerRemainingMs === 'number' && data.buzzerHolder
            ? Date.now() + Math.max(1000, Math.min(15000, data.buzzerRemainingMs))
            : (Number(data.buzzerDeadline) || 0),
          buzzerPenalties: data.buzzerPenalties && typeof data.buzzerPenalties === 'object' ? data.buzzerPenalties : {},
          lastRoundResult: sanitizeRoundResult(data.lastRoundResult),
          roundStartedAt: Date.now() - (dur - rem) * 1000,
          roundDurationSec: dur,
          timeLeft: rem,
          connected: true,
        });
        if (data.isSpectator) showToast('انضممت في وضع الجمهور — مشاهدة وتفاعل حي 👁️', 'gold');
        if (cleanScreen === 'play' && cleanPhase === 'question') startTimer();
        else stopTimer();
        return;
      }

      if (type === 'MATCH_SNAPSHOT' && fromPeerId === 'server') {
        const dur = safeInt(data.roundDurationSec, 15, 5, 120);
        const rem = safeInt(data.remainingSec, dur, 0, dur);
        const players = sanitizePlayers(data.players, s.players);
        const deck = sanitizeDeck(data.deck);
        const matchId = sanitizeText(data.matchId || '', 32);
        const sameMatch = matchId === s.matchId;
        const holder = data.buzzerHolder ? sanitizeText(data.buzzerHolder, 48) : null;
        const ids = (list) => (Array.isArray(list) ? list.slice(0, 12).map((id) => sanitizeText(id, 140)) : []);
        const obj = (v) => (v && typeof v === 'object' ? v : {});
        const patch = {
          matchId,
          players,
          deck,
          isSpectator: Boolean(data.isSpectator),
          gameMode: ['classic', 'teams', 'survival', 'buzzer', 'closest'].includes(data.gameMode) ? data.gameMode : s.gameMode,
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
          answers: obj(data.answers),
          openVotes: obj(data.openVotes),
          personalDoubles: obj(data.personalDoubles),
          fiftyEliminated: ids(data.fiftyEliminated),
          customCountByPlayer: { ...s.customCountByPlayer, [s.myId]: safeInt(data.customUsed, 0, 0, 3) },
          buzzerHolder: holder,
          buzzerLockedOut: ids(data.buzzerLockedOut),
          buzzerPenalties: obj(data.buzzerPenalties),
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
          stopTimer();
          gameStore.state = { ...gameStore.state, ...patch };
          gameStore.recordMatchCompletion();
          gameStore.setState({ screen: 'summary' });
          return;
        }
        gameStore.setState({ ...patch, screen: 'play' });
        if (patch.phase === 'question') startTimer();
        else stopTimer();
        return;
      }

      if (type === 'SPY_ROLE') {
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
            categoryLabel: sanitizeText(data.categoryLabel || '', 40),
            starterQuestion: sanitizeText(data.starterQuestion || '', 160),
            myIsSpy: Boolean(data.isSpy),
            myWord: data.isSpy ? '' : sanitizeText(data.word || '', 60),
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
        if (typeof onGuestSpyTimerStart === 'function') onGuestSpyTimerStart();
        return;
      }

      if (type === 'SPY_STATE') {
        const cur = s.spyState || {};
        const nextPhase = ['discuss', 'vote', 'spy_guess', 'result'].includes(data.phase) ? data.phase : cur.phase;
        if (nextPhase === 'result' && cur.phase && cur.phase !== 'result' && typeof onSpyResult === 'function') {
          onSpyResult(data.winner === 'spy' ? 'spy' : 'crew', cur);
        }
        if (nextPhase !== 'discuss' && typeof onSpyTimerStop === 'function') onSpyTimerStop();
        const cleanVotes = {};
        if (data.votes && typeof data.votes === 'object') {
          for (const [k, v] of Object.entries(data.votes).slice(0, 14)) {
            cleanVotes[sanitizeText(k, 48)] = sanitizeText(v, 48);
          }
        }
        gameStore.setState({
          spyState: {
            ...cur,
            phase: nextPhase,
            votes: cleanVotes,
            spyIds: Array.isArray(data.spyIds) ? data.spyIds.slice(0, 4).map((id) => sanitizeText(id, 48)) : (cur.spyIds || []),
            guessOptions: Array.isArray(data.guessOptions) ? data.guessOptions.slice(0, 8).map((w) => sanitizeText(w, 60)) : (cur.guessOptions || []),
            secretWord: nextPhase === 'result' ? sanitizeText(data.secretWord || '', 60) : '',
            winner: ['crew', 'spy'].includes(data.winner) ? data.winner : null,
            resultHeadline: sanitizeText(data.resultHeadline || '', 160),
          },
        });
        if (nextPhase === 'result') {
          soundFx.match();
          burstCelebration(50);
        } else if (nextPhase === 'vote' || nextPhase === 'spy_guess') {
          soundFx.pop();
        }
        return;
      }

      if (type === 'START_MATCH') {
        soundFx.joined();
        const nextPlayers = sanitizePlayers(data.players, s.players);
        const stillSpec = !nextPlayers.some((p) => p.id === s.myId);
        gameStore.setState({
          players: nextPlayers,
          isSpectator: stillSpec,
          gameMode: ['classic', 'teams', 'survival', 'buzzer', 'closest'].includes(data.gameMode) ? data.gameMode : s.gameMode,
          customTimerSec: safeInt(data.customTimerSec, s.customTimerSec, 0, 60),
        });
        gameStore.startMatch(sanitizeDeck(data.deck));
        gameStore.state.matchId = sanitizeText(data.matchId || '', 32);
        peerRoom.hasServerMatch = true;
        startTimer();
        return;
      }

      if (type === 'LIFELINE_RESULT') {
        if (s.screen !== 'play' || s.phase !== 'question') return;
        if (typeof data.roundIndex === 'number' && data.roundIndex !== s.currentIndex) return;
        const kind = String(data.kind || '');
        const pid = sanitizeText(data.playerId || '', 48);
        const nextPlayers = s.players.map((p) =>
          p.id === pid ? { ...p, lifelines: { ...p.lifelines, [kind]: false } } : p
        );
        if (kind === 'fifty' && pid === s.myId && Array.isArray(data.eliminated)) {
          const elim = data.eliminated.slice(0, 2).map((o) => sanitizeText(o, 140));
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
            const byName = sanitizeText(data.byName || '', 18);
            if (byName) showToast(`${byName} فعّل بطاقة التدبيل ×2!`, 'gold');
          }
        }
        return;
      }

      if (type === 'EXTEND_TIME') {
        if (s.screen !== 'play' || s.phase !== 'question') return;
        if (typeof data.roundIndex === 'number' && data.roundIndex !== s.currentIndex) return;
        const addedSec = safeInt(data.addedSec, 10, 1, 15);
        const pid = sanitizeText(data.playerId || '', 48);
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
        const byName = sanitizeText(data.byName || '', 18);
        showToast(byName ? `${byName} مدّد وقت الجولة +${addedSec}ث!` : `تم تمديد وقت الجولة +${addedSec}ث!`, 'gold');
        return;
      }

      if (type === 'ANSWER_COUNT') {
        if (typeof data.roundIndex === 'number' && data.roundIndex !== s.currentIndex) return;
        const stub = { ...s.answers };
        for (const id of (Array.isArray(data.answeredIds) ? data.answeredIds.slice(0, 12) : [])) {
          const cleanId = sanitizeText(id, 48);
          if (cleanId && !stub[cleanId]) stub[cleanId] = { value: '__locked__', timeMs: 0 };
        }
        // Patch HUD/waiting badges surgically without full innerHTML re-render (prevents typing wipe/freeze!)
        gameStore.state = { ...gameStore.state, answers: stub };
        if (typeof patchAnswerProgress === 'function') patchAnswerProgress();
        return;
      }

      if (type === 'REVEAL_SYNC') {
        if (s.screen !== 'play' || s.phase !== 'question') return;
        if (typeof data.roundIndex === 'number' && data.roundIndex !== s.currentIndex) return;
        stopTimer();
        const cleanResult = sanitizeRoundResult(data.result);
        gameStore.setState({
          phase: 'reveal',
          players: sanitizePlayers(data.players, s.players),
          answers: data.answers && typeof data.answers === 'object' ? data.answers : {},
          buzzerHolder: null,
          buzzerPausedAt: 0,
          buzzerDeadline: 0,
          lastRoundResult: cleanResult,
          history: cleanResult ? [...s.history, cleanResult] : s.history,
        });
        const won = Boolean(cleanResult?.perPlayer?.[s.myId]?.won);
        afterSuspense(gameStore.currentQuestion, () => {
          if (won) {
            soundFx.match();
            burstCelebration(34);
          } else {
            soundFx.mismatch();
          }
        });
        return;
      }

      if (type === 'OPEN_VOTE_SYNC') {
        soundFx.pop();
        gameStore.setState({
          openVotes: data.openVotes && typeof data.openVotes === 'object' ? data.openVotes : s.openVotes,
          players: sanitizePlayers(data.players, s.players),
        });
        return;
      }

      if (type === 'NEXT_ROUND') {
        if (data.finished) {
          stopTimer();
          if (data.players) gameStore.state = { ...gameStore.state, players: sanitizePlayers(data.players, s.players) };
          gameStore.recordMatchCompletion();
          gameStore.setState({
            screen: 'summary',
            fiftyEliminated: [],
            personalDoubles: {},
            buzzerHolder: null,
            buzzerLockedOut: [],
          });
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
      clearRoomSession();
      gameStore.setState({ reconnecting: false, connecting: false, errorMsg: err.message });
      showToast(err.message, 'error');
    },
  });
}
