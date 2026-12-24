import { buildFreshDeck, WILDCARDS } from '../data/categories.js';
import { buildVipDeck } from '../data/qVip.js';
import { buildKidsDeck } from '../data/qKids.js';
import { buildEnglishDeck } from '../data/qEnglish.js';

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
    const saved = JSON.parse(localStorage.getItem('shillatna_local_names') || '[]');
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
    myName: localStorage.getItem('shillatna_name') || '',
    maxPlayers: 6, // Online devices limit (2..10)
    localPlayerCount: 3, // Same-device players (2..8)
    localNames: loadDefaultLocalNames(8),

    // Categories, Difficulty & Timer Settings
    selectedCats: ['all'],
    difficulty: 'all', // 'all' | 'easy' | 'medium' | 'hard'
    customTimerSec: 0, // 0 = auto default per mode, or 10 | 15 | 20 | 30 | 45
    roundCount: 10,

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
    lastRoundResult: null,
    history: [],

    showCustomModal: false,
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
    return [...this.state.players].sort((a, b) => b.score - a.score || b.bestStreak - a.bestStreak);
  }

  startMatch(customDeck = null) {
    const deck = customDeck || (
      this.state.isVip
        ? buildVipDeck(this.state.vipVibe, this.state.roundCount, this.state.players.length)
        : this.state.isKids
          ? buildKidsDeck(this.state.kidsCat, this.state.roundCount, this.state.difficulty)
          : this.state.isEnglish
            ? buildEnglishDeck(this.state.engCat, this.state.roundCount, this.state.difficulty)
            : buildFreshDeck(this.state.selectedCats, this.state.roundCount, this.state.difficulty, this.state.players.length)
    );
    const resetPlayers = this.state.players.map((p) => ({
      ...p,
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
    return this.state.players.length > 0 &&
      this.state.players.every((p) => answersObj[p.id] !== undefined);
  }

  evaluateRound() {
    const q = this.currentQuestion;
    if (!q) return null;
    const answers = this.state.answers;
    const mult = q.wildcard && WILDCARDS[q.wildcard] ? WILDCARDS[q.wildcard].multiplier : 1;
    const maxTimeMs = this.getQuestionTime(q) * 1000;

    let winningKey = null;
    let headline = '';
    const tally = {};

    if (q.type === 'trivia') {
      winningKey = q.answer;
      headline = `الإجابة الصحيحة: ${q.answer}`;
    } else if (q.type === 'who' || q.type === 'poll') {
      for (const p of this.state.players) {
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

      const nextStreak = won ? p.streak + 1 : 0;
      perPlayer[p.id] = {
        value: val,
        label: this.resolveLabel(q, val),
        won,
        earned,
      };

      return {
        ...p,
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

  nextRound() {
    const nextIdx = this.state.currentIndex + 1;
    if (nextIdx >= this.state.deck.length) {
      this.setState({ screen: 'summary' });
      return false;
    }
    const q = this.state.deck[nextIdx];
    const dur = this.getQuestionTime(q);
    this.setState({
      currentIndex: nextIdx,
      phase: 'question',
      localTurnIndex: 0,
      roundStartedAt: Date.now(),
      roundDurationSec: dur,
      timeLeft: dur,
      answers: {},
      openVotes: {},
      lastRoundResult: null,
    });
    return true;
  }
}

export const gameStore = new GameStore();
