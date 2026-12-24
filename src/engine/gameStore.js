import { buildFreshDeck, WILDCARDS } from '../data/categories.js';
import { buildVipDeck } from '../data/qVip.js';
import { buildKidsDeck } from '../data/qKids.js';
import { buildEnglishDeck } from '../data/qEnglish.js';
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

export const BASE_TIMES = {
  trivia: 15,
  who: 14,
  poll: 15,
  open: 35,
};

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
    gameMode: 'classic', // 'classic' | 'teams' | 'survival'
    difficulty: 'all', // 'all' | 'easy' | 'medium' | 'hard'
    customTimerSec: 0, // 0 = auto default per mode, or 10 | 15 | 20 | 30 | 45
    roundCount: 10,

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
    showKidsGate: false,
    kidsGateMode: 'local', // 'local' | 'online'

    // Dedicated International English Trivia Section
    isEnglish: false,
    engCat: 'en_all',
    showEnglishGate: false,
    engGateMode: 'local', // 'local' | 'online'

    // VIP Exclusive Private Room State (authenticated via Cloudflare Worker API)
    isVip: false,
    vipSlot: null,
    vipHostToken: '',
    vipInviteKey: '',
    pendingVipInvite: '',
    vipVibe: 'vip_all',
    showVipGate: false,
    vipGateError: '',
    vipGateMode: 'online', // 'online' | 'local'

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
    tieBreakersUsed: 0,
    lastRoundResult: null,
    history: [],

    showCustomModal: false,
    canInstallPwa: false,
  };
}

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
    if (!q) return this.state.customTimerSec || 15;
    if (this.state.customTimerSec > 0) {
      if (q.type === 'open') return Math.max(this.state.customTimerSec, 25);
      return this.state.customTimerSec;
    }
    if (this.state.isKids || q.cat === 'kids') return 22;
    if (this.state.isEnglish || q.cat === 'english') return 18;
    if (q.wildcard && WILDCARDS[q.wildcard]?.timeOverride) {
      return WILDCARDS[q.wildcard].timeOverride;
    }
    return BASE_TIMES[q.type] || 15;
  }

  getOptionsForQuestion(q) {
    if (!q) return [];
    if (q.type === 'who') {
      return this.state.players.map((p) => ({ id: p.id, label: p.name }));
    }
    return (q.options || []).map((label) => ({ id: label, label }));
  }

  resolveLabel(q, value) {
    if (value === null || value === undefined || value === '') return 'لم يجب';
    if (q.type === 'who') {
      const p = this.state.players.find((pl) => pl.id === value);
      return p ? p.name : String(value);
    }
    return String(value);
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
      const shuffled = [...wrong].sort(() => Math.random() - 0.5);
      const eliminated = shuffled.slice(0, 2);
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
    return this.state.isVip
      ? buildVipDeck(this.state.vipVibe, this.state.roundCount, this.state.players.length)
      : this.state.isKids
        ? buildKidsDeck(this.state.kidsCat, this.state.roundCount, this.state.difficulty)
        : this.state.isEnglish
          ? buildEnglishDeck(this.state.engCat, this.state.roundCount, this.state.difficulty)
          : buildFreshDeck(this.state.selectedCats, this.state.roundCount, this.state.difficulty, this.state.players.length);
  }

  startMatch(customDeck = null) {
    const deck = customDeck || this.buildDeckForCurrentSettings();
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
      tieBreakersUsed: 0,
      lastRoundResult: null,
      history: [],
      errorMsg: '',
    });
    return deck;
  }

  recordAnswer(playerId, value, { silent = false } = {}) {
    // Anti-cheat & anti-double-submit: once a player locks an answer for this round, it is immutable!
    if (this.state.answers[playerId] !== undefined) {
      return this.state.answers;
    }
    const elapsed = Math.max(250, Date.now() - (this.state.roundStartedAt || Date.now()));
    const nextAnswers = {
      ...this.state.answers,
      [playerId]: { value, timeMs: elapsed },
    };
    if (silent) {
      this.state = { ...this.state, answers: nextAnswers };
    } else {
      this.setState({ answers: nextAnswers });
    }
    return nextAnswers;
  }

  allPlayersAnswered(answersObj = this.state.answers) {
    const active = this.state.players.filter((p) => !p.eliminated);
    return active.length > 0 && active.every((p) => answersObj[p.id] !== undefined);
  }

  evaluateRound() {
    const q = this.currentQuestion;
    if (!q) return null;
    const answers = this.state.answers;
    const mult = q.wildcard && WILDCARDS[q.wildcard] ? WILDCARDS[q.wildcard].multiplier : 1;
    const maxTimeMs = this.getQuestionTime(q) * 1000;
    const isSurvival = this.state.gameMode === 'survival' && !this.state.isVip;

    let winningKey = null;
    let headline = '';
    const tally = {};

    if (q.type === 'trivia') {
      winningKey = q.answer;
      headline = `الإجابة الصحيحة: ${q.answer}`;
    } else if (q.type === 'who' || q.type === 'poll') {
      for (const p of this.state.players) {
        if (p.eliminated) continue;
        const val = answers[p.id]?.value;
        if (val) tally[val] = (tally[val] || 0) + 1;
      }
      const counts = Object.values(tally);
      const topCount = counts.length ? Math.max(...counts) : 0;
      const topKeys = Object.keys(tally).filter((k) => tally[k] === topCount && topCount > 0);
      winningKey = topKeys;
      if (topKeys.length === 1) {
        headline = q.type === 'who'
          ? `الأغلبية اختارت: ${this.resolveLabel(q, topKeys[0])}`
          : `إجماع الشلة: ${topKeys[0]}`;
      } else if (topKeys.length > 1) {
        headline = 'تعادل في تصويت الشلة!';
      } else {
        headline = 'لم يصوّت أحد في الوقت!';
      }
    } else {
      headline = 'صراحة الشلة — صوّتوا لأقوى إجابة!';
    }

    const perPlayer = {};
    const updatedPlayers = this.state.players.map((p) => {
      if (p.eliminated) {
        perPlayer[p.id] = {
          value: '',
          label: 'مُقصى (مشاهد)',
          won: false,
          earned: 0,
          lostHeart: false,
          eliminated: true,
        };
        return p;
      }

      const ans = answers[p.id];
      const val = ans?.value ?? '';
      let won = false;
      let earned = 0;
      let spotlight = p.spotlightCount;

      if (q.type === 'trivia') {
        won = val === q.answer;
        if (won) {
          const speedRatio = Math.max(0, 1 - (ans.timeMs || maxTimeMs) / maxTimeMs);
          const speedBonus = Math.round(speedRatio * 50);
          const nextStreak = p.streak + 1;
          const streakBonus = nextStreak >= 2 ? 25 * (nextStreak - 1) : 0;
          earned = Math.round((100 + speedBonus + streakBonus) * mult);
        }
      } else if (q.type === 'who' || q.type === 'poll') {
        won = Array.isArray(winningKey) && winningKey.includes(val);
        if (won) earned = Math.round(100 * mult);
        if (q.type === 'who' && Array.isArray(winningKey) && winningKey.includes(p.id)) {
          spotlight += 1;
        }
      } else {
        won = Boolean(val);
        if (won) earned = 50;
      }

      const personalMult = this.state.personalDoubles[p.id] ? 2 : 1;
      if (earned > 0 && personalMult > 1) earned *= personalMult;

      let nextHearts = p.hearts ?? 3;
      let lostHeart = false;
      let nowEliminated = false;
      if (isSurvival && q.type === 'trivia' && !won) {
        nextHearts = Math.max(0, nextHearts - 1);
        lostHeart = true;
        if (nextHearts === 0) nowEliminated = true;
      }

      const nextStreak = won ? p.streak + 1 : 0;
      perPlayer[p.id] = {
        value: val,
        label: this.resolveLabel(q, val),
        won,
        earned,
        doubled: personalMult > 1 && earned > 0,
        lostHeart,
        eliminated: nowEliminated,
      };

      return {
        ...p,
        hearts: nextHearts,
        eliminated: nowEliminated,
        score: p.score + earned,
        streak: nextStreak,
        bestStreak: Math.max(p.bestStreak, nextStreak),
        correctCount: p.correctCount + (q.type === 'trivia' && won ? 1 : 0),
        totalSpeedMs: p.totalSpeedMs + (won && ans?.timeMs ? ans.timeMs : 0),
        speedSamples: p.speedSamples + (won && ans?.timeMs ? 1 : 0),
        spotlightCount: spotlight,
      };
    });

    const result = {
      question: q.text,
      type: q.type,
      cat: q.cat,
      wildcard: q.wildcard,
      winningKey,
      headline,
      perPlayer,
    };

    this.setState({
      phase: 'reveal',
      players: updatedPlayers,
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
    this.setState({ deck: nextDeck, showCustomModal: false });
    return q;
  }

  needsTieBreaker() {
    if (this.state.isVip || this.state.players.length < 2 || this.state.tieBreakersUsed >= 2) return false;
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
        : buildFreshDeck(this.state.selectedCats, 1, this.state.difficulty, 1);
    const base = pool[0];
    if (!base) return null;
    return {
      ...base,
      id: `tb-${Date.now()}-${base.id}`,
      wildcard: 'lightning',
      isTieBreaker: true,
    };
  }

  nextRound(injectedTieBreaker = null) {
    const isSurvival = this.state.gameMode === 'survival' && !this.state.isVip;
    if (isSurvival && this.state.players.length >= 2) {
      const alive = this.state.players.filter((p) => !p.eliminated);
      if (alive.length <= 1) {
        this.setState({ screen: 'summary', fiftyEliminated: [], personalDoubles: {} });
        return { continued: false, tieBreaker: null };
      }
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

    if (nextIdx >= nextDeck.length) {
      this.setState({ screen: 'summary', fiftyEliminated: [], personalDoubles: {} });
      return { continued: false, tieBreaker: null };
    }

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
      lastRoundResult: null,
    });
    return { continued: true, tieBreaker: spawnedTieBreaker };
  }
}

export const gameStore = new GameStore();
