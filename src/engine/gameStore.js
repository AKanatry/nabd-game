import { buildFreshDeck, getFullQuestionPool } from '../data/categories.js';
import { recordGroupMatch } from '../engine/groupHistory.js';
import { getPlayablePack, buildPackDeck } from './userPacks.js';
import { scoreRound, resolveAnswerLabel } from '../shared/scoring.js';
import { questionSeconds } from '../shared/question.js';
import { shuffle } from '../shared/random.js';
import { buildVipDeck } from '../data/qVip.js';
import { buildVipCompatDeck } from '../data/qVipCompat.js';
import { buildKidsDeck } from '../data/qKids.js';
import { buildEnglishDeck } from '../data/qEnglish.js';
import { buildMostLikelyDeck } from '../data/qMostLikely.js';
import { buildBuzzerDeck } from '../data/qBuzzer.js';
import { buildClosestDeck } from '../data/qClosest.js';
import { buildDailyDeck, saveDailyResult } from './dailyChallenge.js';
import { getActiveTheme } from './themeManager.js';
import { recordMatchStats } from './playerStats.js';
import { STORAGE_PREFIX } from '../config/env.js';

export const PLAYER_COLORS = [
  '#F43F5E',
  '#F59E0B',
  '#10B981',
  '#38BDF8',
  '#A855F7',
  '#FB7185',
  '#FACC15',
  '#2DD4BF',
  '#818CF8',
  '#FB923C',
];

export function makePlayer(id, name, idx, isHost = false, vipSlot = null) {
  return {
    id,
    name: (name || vipSlot?.label || `لاعب ${idx + 1}`).trim().slice(0, 18),
    color: vipSlot?.color || PLAYER_COLORS[idx % PLAYER_COLORS.length],
    isHost,
    team: idx % 2 === 0 ? 'red' : 'gold',
    hearts: 3,
    eliminated: false,
    lifelines: { fifty: true, time: true, double: true },
    vipSlotId: vipSlot?.id || null,
    vipLabel: vipSlot?.label || null,
    score: 0,
    streak: 0,
    bestStreak: 0,
    correctCount: 0,
    clutchCount: 0,
    totalSpeedMs: 0,
    speedSamples: 0,
    spotlightCount: 0,
  };
}

function loadDefaultLocalNames(count) {
  const defaults = ['أحمد', 'سارة', 'خالد', 'نور', 'فهد', 'ريم', 'عمر', 'ليان'];
  try {
    const saved = JSON.parse(localStorage.getItem(`${STORAGE_PREFIX}local_names`) || '[]');
    if (Array.isArray(saved) && saved.length) {
      return Array.from({ length: count }, (_, i) => saved[i] || defaults[i] || `لاعب ${i + 1}`);
    }
  } catch {}
  return Array.from({ length: count }, (_, i) => defaults[i] || `لاعب ${i + 1}`);
}

export function createInitialState() {
  return {
    screen: 'home', // 'home' | 'lobby' | 'play' | 'summary'
    playMode: 'online', // 'online' | 'local'
    role: 'host', // 'host' | 'guest'
    myId: 'host',
    roomCode: '',
    connected: false,
    connecting: false,
    errorMsg: '',

    // Setup
    myName: localStorage.getItem(`${STORAGE_PREFIX}name`) || '',
    maxPlayers: 6, // Online devices limit (2..10)
    localPlayerCount: 3, // Same-device players (2..8)
    localNames: loadDefaultLocalNames(8),

    // Categories, Mode, Difficulty & Timer Settings
    selectedCats: ['all'],
    gameMode: 'classic',
    tournament: null, // 'classic' | 'teams' | 'survival' | 'buzzer' | 'closest'
    difficulty: 'all', // 'all' | 'easy' | 'medium' | 'hard'
    customTimerSec: 0, // 0 = auto default per mode, or 10 | 15 | 20 | 30 | 45
    roundCount: 10,

    // "مين فينا؟" (Most Likely To) Party Mode
    isMostLikely: false,
    mostLikelyCat: 'ml_all',
    showMostLikelyGate: false,
    mlGateMode: 'local', // 'local' | 'online'

    // "الكلمة الممنوعة" (Taboo) Party Mode
    isTaboo: false,
    tabooCat: 'tb_all',
    tabooDurationSec: 60,
    tabooPlayerCount: 4,
    showTabooGate: false,
    tabooGateMode: 'local', // 'local' | 'online'
    tabooState: null,

    // Daily Challenge (Global 10 Questions)
    isDaily: false,
    dailyResult: null,
    showDailyModal: false,

    // Spy / Imposter Game Mode
    isSpy: false,
    spyCat: 'spy_all',
    spyDurationSec: 180,
    spyPlayerCount: 4,
    showSpyGate: false,
    spyGateMode: 'local', // 'local' | 'online'
    spyState: null,

    // Dedicated Kids Educational & Riddles Section
    isKids: false,
    kidsCat: 'kids_all',
    kidsPlayerCount: 1,
    showKidsGate: false,
    kidsGateMode: 'local', // 'local' | 'online'

    // Dedicated International English Trivia Section
    isEnglish: false,
    engCat: 'en_all',
    showEnglishGate: false,
    engGateMode: 'local', // 'local' | 'online'

    // VIP Exclusive Private Room State (authenticated via Cloudflare Worker API)
    isVip: false,
    vipMode: 'classic', // 'classic' | 'compat'
    vipCustomQuestions: [],
    showVipWheel: false,
    vipWheelState: {
      spinning: false,
      angle: 0,
      targetPlayer: null,
      segment: null,
      prompt: '',
      usedKeys: [],
    },
    vipSlot: null,
    vipHostToken: '',
    vipGuestToken: '',
    vipInviteKey: '',
    pendingVipInvite: '',
    vipVibe: 'vip_all',
    showVipGate: false,
    vipGateError: '',
    vipGateMode: 'online', // 'online' | 'local'

    // Online room
    roomLocked: false,
    matchId: '',
    showQr: false,
    showInvite: false,
    isDisplay: false,
    reconnecting: false,
    activePackId: '',
    editingPackId: '',
    editingQuestion: -1,
    reportedQuestions: [],

    // Spectator Mode (Live Audience)
    isSpectator: false,
    spectators: [], // [{ id, name }]

    // Active Roster & Match State
    players: [],
    deck: [],
    currentIndex: 0,
    phase: 'question', // 'question' | 'pass' | 'reveal'
    localTurnIndex: 0,
    roundStartedAt: 0,
    roundDurationSec: 15,
    timeLeft: 15,
    answers: {}, // { [playerId]: { value, timeMs } }
    openVotes: {}, // { [voterId]: targetPlayerId }
    customCountByPlayer: {}, // anti-spam cap: max 3 custom Qs per player per match
    fiftyEliminated: [], // option IDs eliminated by current player's 50:50 lifeline
    personalDoubles: {}, // { [playerId]: true } for x2 personal lifeline this round
    buzzerHolder: null,
    buzzerLockedOut: [],
    buzzerPausedAt: 0,
    buzzerDeadline: 0,
    buzzerWinner: null,
    buzzerPenalties: {},
    tieBreakersUsed: 0,
    lastRoundResult: null,
    history: [],
    statsRecorded: false,
    lastMatchRewards: null,

    // Modals & Preferences
    showCustomModal: false,
    showSettingsModal: false,
    settingsTab: 'theme', // 'theme' | 'stats'
    activeTheme: getActiveTheme(),
    canInstallPwa: false,
  };
}

// Turning every special mode off is the start of switching to any mode
export const RESET_MODE_FLAGS = {
  isVip: false,
  isKids: false,
  isEnglish: false,
  isSpy: false,
  isMostLikely: false,
  isTaboo: false,
  isDaily: false,
  isSpectator: false,
  isDisplay: false,
  spectators: [],
  spyState: null,
  tabooState: null,
};

export const CLOSED_GATES = {
  showKidsGate: false,
  showEnglishGate: false,
  showSpyGate: false,
  showMostLikelyGate: false,
  showTabooGate: false,
  showDailyModal: false,
};

export class GameStore {
  constructor() {
    this.state = createInitialState();
    this.listeners = new Set();
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  setState(patch) {
    this.state = { ...this.state, ...patch };
    for (const fn of this.listeners) fn(this.state);
  }

  // Seats `count` people around this one device and switches to the given mode
  seatLocalPlayers(count, { label = 'لاعب', ...mode } = {}) {
    const players = Array.from({ length: count }, (_, i) =>
      makePlayer(`local-${i}`, this.state.localNames[i] || `${label} ${i + 1}`, i, i === 0)
    );
    this.setState({
      ...RESET_MODE_FLAGS,
      ...CLOSED_GATES,
      gameMode: 'classic',
      ...mode,
      players,
      playMode: 'local',
      role: 'host',
      myId: players[0].id,
    });
  }

  get currentQuestion() {
    return this.state.deck[this.state.currentIndex] || null;
  }

  get activePlayerId() {
    if (this.state.playMode === 'local') {
      return this.state.players[this.state.localTurnIndex]?.id || null;
    }
    return this.state.myId;
  }

  getQuestionTime(q) {
    return questionSeconds(this.state, q);
  }

  getOptionsForQuestion(q) {
    if (!q) return [];
    if (q.type === 'who') {
      return this.state.players.map((p) => ({ id: p.id, label: p.name }));
    }
    return (q.options || []).map((label) => ({ id: label, label }));
  }

  resolveLabel(q, value) {
    return resolveAnswerLabel(this.state.players, q, value);
  }

  getRankedPlayers() {
    const isSurvival = this.state.gameMode === 'survival' && !this.state.isVip;
    return [...this.state.players].sort((a, b) => {
      if (isSurvival && Boolean(a.eliminated) !== Boolean(b.eliminated)) {
        return a.eliminated ? 1 : -1;
      }
      return b.score - a.score || (isSurvival ? (b.hearts || 0) - (a.hearts || 0) : 0) || b.bestStreak - a.bestStreak;
    });
  }

  getTeamScores() {
    let red = 0;
    let gold = 0;
    for (const p of this.state.players) {
      if (p.team === 'gold') gold += p.score || 0;
      else red += p.score || 0;
    }
    return { red, gold };
  }

  togglePlayerTeam(playerId) {
    const nextPlayers = this.state.players.map((p) =>
      p.id === playerId ? { ...p, team: p.team === 'gold' ? 'red' : 'gold' } : p
    );
    this.setState({ players: nextPlayers });
    return nextPlayers;
  }

  getNextAliveLocalIndex(fromIdx = 0) {
    for (let i = fromIdx; i < this.state.players.length; i++) {
      if (!this.state.players[i]?.eliminated) return i;
    }
    return -1;
  }

  useLifeline(playerId, kind) {
    const q = this.currentQuestion;
    const player = this.state.players.find((p) => p.id === playerId);
    if (!q || !player || player.eliminated || this.state.phase !== 'question') return null;
    if (!player.lifelines || !player.lifelines[kind]) return null;

    const markUsed = () =>
      this.state.players.map((p) =>
        p.id === playerId ? { ...p, lifelines: { ...p.lifelines, [kind]: false } } : p
      );

    if (kind === 'fifty') {
      if (q.type !== 'trivia' || !Array.isArray(q.options) || q.options.length < 4) return null;
      if (this.state.fiftyEliminated.length > 0) return null;
      const wrong = q.options.filter((o) => o !== q.answer);
      const eliminated = shuffle(wrong).slice(0, 2);
      this.setState({
        players: markUsed(),
        fiftyEliminated: eliminated,
      });
      return { kind: 'fifty', eliminated };
    }

    if (kind === 'time') {
      this.setState({
        players: markUsed(),
        roundDurationSec: this.state.roundDurationSec + 10,
        timeLeft: this.state.timeLeft + 10,
      });
      return { kind: 'time', addedSec: 10 };
    }

    if (kind === 'double') {
      if (this.state.personalDoubles[playerId]) return null;
      this.setState({
        players: markUsed(),
        personalDoubles: { ...this.state.personalDoubles, [playerId]: true },
      });
      return { kind: 'double' };
    }

    return null;
  }

  buildDeckForCurrentSettings() {
    if (this.state.isDaily) {
      return buildDailyDeck();
    }
    if (this.state.isMostLikely) {
      return buildMostLikelyDeck(this.state.mostLikelyCat, this.state.roundCount);
    }
    if (this.state.isVip) {
      let baseDeck = this.state.vipMode === 'compat'
        ? buildVipCompatDeck(this.state.roundCount)
        : buildVipDeck(this.state.vipVibe, this.state.roundCount, this.state.players.length);
      const custom = Array.isArray(this.state.vipCustomQuestions) ? this.state.vipCustomQuestions : [];
      if (custom.length > 0 && this.state.vipMode !== 'compat') {
        const merged = [...baseDeck];
        for (const cq of custom) {
          const pos = Math.floor(Math.random() * (merged.length + 1));
          merged.splice(pos, 0, { ...cq, cat: 'vip', art: cq.art || 'candle' });
        }
        baseDeck = merged.slice(0, Math.max(this.state.roundCount, custom.length));
      }
      return baseDeck;
    }
    if (this.state.isKids) {
      return buildKidsDeck(this.state.kidsCat, this.state.roundCount, this.state.difficulty);
    }
    if (this.state.isEnglish) {
      return buildEnglishDeck(this.state.engCat, this.state.roundCount, this.state.difficulty);
    }
    if (this.state.gameMode === 'closest') return buildClosestDeck(this.state.roundCount);
    const pack = this.state.activePackId ? getPlayablePack(this.state.activePackId) : null;
    if (pack) return buildPackDeck(pack, this.state.roundCount);
    if (this.state.gameMode === 'buzzer') {
      return buildBuzzerDeck(this.state.roundCount, this.state.difficulty, getFullQuestionPool(), this.state.selectedCats);
    }
    return buildFreshDeck(this.state.selectedCats, this.state.roundCount, this.state.difficulty, this.state.players.length);
  }

  startMatch(customDeck = null, matchId = '') {
    const deck = customDeck || this.buildDeckForCurrentSettings();
    // Without a question there is nothing to show: stay where we are
    if (!deck.length) return deck;
    const resetPlayers = this.state.players.map((p, idx) => ({
      ...p,
      team: p.team || (idx % 2 === 0 ? 'red' : 'gold'),
      hearts: 3,
      eliminated: false,
      lifelines: { fifty: true, time: true, double: true },
      score: 0,
      streak: 0,
      bestStreak: 0,
      correctCount: 0,
      clutchCount: 0,
      totalSpeedMs: 0,
      speedSamples: 0,
      spotlightCount: 0,
    }));
    const firstQ = deck[0];
    const dur = this.getQuestionTime(firstQ);

    this.setState({
      screen: 'play',
      players: resetPlayers,
      deck,
      currentIndex: 0,
      phase: 'question',
      localTurnIndex: 0,
      roundStartedAt: Date.now(),
      roundDurationSec: dur,
      timeLeft: dur,
      answers: {},
      openVotes: {},
      customCountByPlayer: {},
      fiftyEliminated: [],
      personalDoubles: {},
      buzzerHolder: null,
      buzzerLockedOut: [],
      buzzerPausedAt: 0,
      buzzerDeadline: 0,
      buzzerWinner: null,
      buzzerPenalties: {},
      tieBreakersUsed: 0,
      lastRoundResult: null,
      history: [],
      statsRecorded: false,
      lastMatchRewards: null,
      matchId,
      errorMsg: '',
    });
    return deck;
  }

  claimBuzzerLocal(playerId) {
    const s = this.state;
    if (s.phase !== 'question' || s.gameMode !== 'buzzer') return false;
    if (s.buzzerHolder || (s.buzzerLockedOut || []).includes(playerId)) return false;
    const p = s.players.find((pl) => pl.id === playerId && !pl.eliminated);
    if (!p) return false;
    this.setState({
      buzzerHolder: playerId,
      buzzerPausedAt: Date.now(),
      buzzerDeadline: Date.now() + 7000,
    });
    return true;
  }

  submitBuzzerLocal(playerId, value) {
    const s = this.state;
    const q = this.currentQuestion;
    if (!q || s.phase !== 'question' || s.buzzerHolder !== playerId) return { resolved: false, correct: false };
    const elapsed = Math.max(250, Date.now() - (s.roundStartedAt || Date.now()));
    const nextAnswers = { ...s.answers, [playerId]: { value, timeMs: elapsed } };

    if (value && value === q.answer) {
      this.setState({
        answers: nextAnswers,
        buzzerWinner: playerId,
        buzzerHolder: null,
        buzzerPausedAt: 0,
        buzzerDeadline: 0,
      });
      return { resolved: true, correct: true };
    }

    const nextPenalties = { ...s.buzzerPenalties, [playerId]: (s.buzzerPenalties[playerId] || 0) + 50 };
    const nextLocked = [...new Set([...(s.buzzerLockedOut || []), playerId])];
    const activeIds = s.players.filter((p) => !p.eliminated).map((p) => p.id);
    const allLocked = activeIds.every((id) => nextLocked.includes(id));
    const pauseShift = s.buzzerPausedAt ? Math.max(0, Date.now() - s.buzzerPausedAt) : 0;

    this.setState({
      answers: nextAnswers,
      buzzerPenalties: nextPenalties,
      buzzerLockedOut: nextLocked,
      buzzerHolder: null,
      buzzerPausedAt: 0,
      buzzerDeadline: 0,
      roundStartedAt: (s.roundStartedAt || Date.now()) + pauseShift,
    });
    return { resolved: allLocked, correct: false };
  }

  recordAnswer(playerId, value) {
    // Anti-cheat & anti-double-submit: once a player locks an answer for this round, it is immutable!
    if (this.state.answers[playerId] !== undefined) {
      return this.state.answers;
    }
    const elapsed = Math.max(250, Date.now() - (this.state.roundStartedAt || Date.now()));
    const nextAnswers = {
      ...this.state.answers,
      [playerId]: { value, timeMs: elapsed },
    };
    this.setState({ answers: nextAnswers });
    return nextAnswers;
  }

  evaluateRound() {
    const q = this.currentQuestion;
    if (!q) return null;
    const s = this.state;
    const { result, players: updatedPlayers } = scoreRound(q, {
      players: s.players,
      answers: s.answers,
      roundDurationSec: s.roundDurationSec || this.getQuestionTime(q),
      gameMode: s.gameMode,
      isVip: s.isVip,
      isCompat: s.isVip && s.vipMode === 'compat',
      buzzerWinner: s.buzzerWinner,
      buzzerPenalties: s.buzzerPenalties,
      personalDoubles: s.personalDoubles,
    });

    this.setState({
      phase: 'reveal',
      players: updatedPlayers,
      buzzerHolder: null,
      buzzerPausedAt: 0,
      buzzerDeadline: 0,
      lastRoundResult: result,
      history: [...this.state.history, result],
    });

    return result;
  }

  voteBestOpenAnswer(voterId, targetId) {
    if (this.state.openVotes[voterId] || voterId === targetId) return false;
    const updatedPlayers = this.state.players.map((p) =>
      p.id === targetId ? { ...p, score: p.score + 60, spotlightCount: p.spotlightCount + 1 } : p
    );
    this.setState({
      openVotes: { ...this.state.openVotes, [voterId]: targetId },
      players: updatedPlayers,
    });
    return true;
  }

  injectCustomQuestion(text, authorName) {
    const clean = text.trim().slice(0, 140);
    if (!clean) return null;
    const q = {
      id: `custom-${Date.now()}`,
      cat: 'party',
      type: 'open',
      text: clean,
      placeholder: 'اكتب ردك الصريح...',
      author: authorName || '',
      wildcard: null,
    };
    const nextDeck = [...this.state.deck];
    const insertAt = Math.min(this.state.currentIndex + 1, nextDeck.length);
    nextDeck.splice(insertAt, 0, q);
    this.setState({ deck: nextDeck });
    return q;
  }

  // In a team game the whole winning team wins, and a match nobody scored in has no winner
  didWin(me, ranked = this.getRankedPlayers()) {
    if (this.state.gameMode === 'teams' && !this.state.isVip) {
      const { red, gold } = this.getTeamScores();
      return me.team === 'gold' ? gold > red : red > gold;
    }
    return ranked[0]?.id === me.id && me.score > 0;
  }

  recordMatchCompletion() {
    const s = this.state;
    if (s.statsRecorded || s.isSpectator) return null;
    // A refreshed page must not count the same online match twice
    const recordedKey = `${STORAGE_PREFIX}recorded_match`;
    if (s.matchId) {
      try {
        if (sessionStorage.getItem(recordedKey) === s.matchId) return null;
        sessionStorage.setItem(recordedKey, s.matchId);
      } catch {}
    }
    const ranked = this.getRankedPlayers();
    const myId = s.playMode === 'local' ? s.players[0]?.id : s.myId;
    const me = s.players.find((p) => p.id === myId) || ranked[0];
    if (!me) return null;

    let dailyEntry = null;
    if (s.isDaily) {
      const pattern = s.history.map((h) => Boolean(h?.perPlayer?.[myId]?.won));
      const saved = saveDailyResult({
        score: me.score || 0,
        correctCount: me.correctCount || 0,
        total: s.history.length || 10,
        pattern,
      });
      dailyEntry = { ...saved.entry, streak: saved.state.currentStreak, firstAttempt: saved.firstAttempt };
    }

    recordGroupMatch(s.players);

    const won = this.didWin(me, ranked);
    const rewards = recordMatchStats({
      won,
      score: me.score || 0,
      correctCount: me.correctCount || 0,
      totalQuestions: s.history.length,
      bestStreak: me.bestStreak || 0,
      gameMode: s.gameMode,
      isDaily: s.isDaily && Boolean(dailyEntry?.firstAttempt),
      isSpy: s.isSpy,
      history: s.history,
      myId,
    });

    this.state = {
      ...this.state,
      statsRecorded: true,
      dailyResult: dailyEntry || s.dailyResult,
      lastMatchRewards: rewards,
    };
    return rewards;
  }

  needsTieBreaker() {
    if (this.state.isVip || this.state.isDaily || this.state.isMostLikely || this.state.players.length < 2 || this.state.tieBreakersUsed >= 2) return false;
    if (this.state.gameMode === 'teams') {
      const { red, gold } = this.getTeamScores();
      return red === gold;
    }
    const ranked = this.getRankedPlayers();
    if (ranked.length < 2) return false;
    if (this.state.gameMode === 'survival') {
      const alive = ranked.filter((p) => !p.eliminated);
      if (alive.length <= 1) return false;
      return alive[0].score === alive[1].score && alive[0].hearts === alive[1].hearts;
    }
    return ranked[0].score === ranked[1].score;
  }

  buildTieBreakerQuestion() {
    const pool = this.state.isKids
      ? buildKidsDeck(this.state.kidsCat, 1, this.state.difficulty)
      : this.state.isEnglish
        ? buildEnglishDeck(this.state.engCat, 1, this.state.difficulty)
        : buildBuzzerDeck(1, this.state.difficulty, getFullQuestionPool(), this.state.selectedCats);
    const base = pool[0];
    if (!base) return null;
    return {
      ...base,
      id: `tb-${Date.now()}-${base.id}`,
      wildcard: 'lightning',
      isTieBreaker: true,
    };
  }

  finishMatch() {
    this.recordMatchCompletion();
    this.setState({
      screen: 'summary',
      fiftyEliminated: [],
      personalDoubles: {},
      buzzerHolder: null,
      buzzerPausedAt: 0,
      buzzerDeadline: 0,
      buzzerLockedOut: [],
    });
    return { continued: false, tieBreaker: null };
  }

  nextRound(injectedTieBreaker = null) {
    if (this.state.gameMode === 'survival' && !this.state.isVip) {
      const alive = this.state.players.filter((p) => !p.eliminated).length;
      if (alive === 0 || (alive === 1 && this.state.players.length >= 2)) return this.finishMatch();
    }

    let nextDeck = this.state.deck;
    let nextTieCount = this.state.tieBreakersUsed;
    let spawnedTieBreaker = null;
    const nextIdx = this.state.currentIndex + 1;

    if (injectedTieBreaker && nextIdx >= nextDeck.length) {
      nextDeck = [...nextDeck, injectedTieBreaker];
      nextTieCount += 1;
      spawnedTieBreaker = injectedTieBreaker;
    } else if (nextIdx >= nextDeck.length && this.needsTieBreaker()) {
      const tb = this.buildTieBreakerQuestion();
      if (tb) {
        nextDeck = [...nextDeck, tb];
        nextTieCount += 1;
        spawnedTieBreaker = tb;
      }
    }

    if (nextIdx >= nextDeck.length) return this.finishMatch();

    const q = nextDeck[nextIdx];
    const dur = this.getQuestionTime(q);
    const firstAlive = this.getNextAliveLocalIndex(0);
    this.setState({
      deck: nextDeck,
      tieBreakersUsed: nextTieCount,
      currentIndex: nextIdx,
      phase: 'question',
      localTurnIndex: firstAlive >= 0 ? firstAlive : 0,
      roundStartedAt: Date.now(),
      roundDurationSec: dur,
      timeLeft: dur,
      answers: {},
      openVotes: {},
      fiftyEliminated: [],
      personalDoubles: {},
      buzzerHolder: null,
      buzzerLockedOut: [],
      buzzerPausedAt: 0,
      buzzerDeadline: 0,
      buzzerWinner: null,
      buzzerPenalties: {},
      lastRoundResult: null,
    });
    return { continued: true, tieBreaker: spawnedTieBreaker };
  }

  promoteSpectators() {
    const s = this.state;
    if (s.playMode !== 'online' || s.role !== 'host' || !(s.spectators || []).length) return false;
    const merged = [...s.players];
    const remainingSpecs = [];
    for (const sp of s.spectators) {
      if (!sp.display && merged.length < s.maxPlayers && !merged.some((p) => p.id === sp.id)) {
        const badge = s.isVip ? { id: null, label: 'ضيف بدعوة خاصة', color: null } : null;
        merged.push(makePlayer(sp.id, sp.name, merged.length, false, badge));
      } else {
        remainingSpecs.push(sp);
      }
    }
    if (merged.length === s.players.length) return false;
    this.setState({ players: merged, spectators: remainingSpecs });
    return true;
  }
}

export const gameStore = new GameStore();
