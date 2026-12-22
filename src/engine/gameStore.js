import { buildDeck } from '../data/questions.js';

export const ROUND_TIMES = {
  who: 12,
  duo: 14,
  quiz: 16,
  open: 30,
};

export function createInitialState() {
  return {
    screen: 'home', // 'home' | 'lobby' | 'play' | 'summary'
    playMode: 'online', // 'online' | 'local'
    role: 'host', // 'host' | 'guest'
    roomCode: '',
    connected: false,
    connecting: false,
    errorMsg: '',

    // Players
    p1Name: localStorage.getItem('nabd_p1') || 'أنا',
    p2Name: localStorage.getItem('nabd_p2') || 'حبيبتي',

    // Match Settings
    packId: 'mix',
    roundCount: 10,

    // Active Match State
    deck: [],
    currentIndex: 0,
    phase: 'question', // 'question' | 'pass' | 'reveal'
    localTurn: 'p1', // for same-device mode
    answers: { p1: null, p2: null },
    openVotes: { p1: false, p2: false }, // heart vote on open answers
    timeLeft: 14,

    // Scoring & History
    score: 0,
    matches: 0,
    streak: 0,
    bestStreak: 0,
    history: [],

    // UI Modal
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

  get myKey() {
    if (this.state.playMode === 'local') return this.state.localTurn;
    return this.state.role === 'host' ? 'p1' : 'p2';
  }

  get partnerKey() {
    return this.myKey === 'p1' ? 'p2' : 'p1';
  }

  get currentQuestion() {
    return this.state.deck[this.state.currentIndex] || null;
  }

  getQuestionOptions(q) {
    if (!q) return [];
    if (q.type === 'who') {
      return [
        { id: 'p1', label: this.state.p1Name },
        { id: 'p2', label: this.state.p2Name },
      ];
    }
    return (q.options || []).map((label, idx) => ({ id: String(idx), label }));
  }

  resolveAnswerLabel(q, value) {
    if (value === null || value === undefined || value === '') return 'انتهى الوقت';
    if (q.type === 'open') return value;
    const opt = this.getQuestionOptions(q).find((o) => o.id === value);
    return opt ? opt.label : String(value);
  }

  startMatch(customDeck = null) {
    const deck = customDeck || buildDeck(this.state.packId, this.state.roundCount);
    const firstQ = deck[0];
    this.setState({
      screen: 'play',
      deck,
      currentIndex: 0,
      phase: 'question',
      localTurn: 'p1',
      answers: { p1: null, p2: null },
      openVotes: { p1: false, p2: false },
      timeLeft: ROUND_TIMES[firstQ?.type] || 14,
      score: 0,
      matches: 0,
      streak: 0,
      bestStreak: 0,
      history: [],
      errorMsg: '',
    });
    return deck;
  }

  submitAnswer(playerKey, value) {
    const nextAnswers = { ...this.state.answers, [playerKey]: value };
    this.setState({ answers: nextAnswers });
    return nextAnswers;
  }

  evaluateRound() {
    const q = this.currentQuestion;
    if (!q) return null;
    const { p1, p2 } = this.state.answers;
    const answeredBoth = p1 !== null && p2 !== null && p1 !== '' && p2 !== '';

    let matched = false;
    let points = 0;

    if (q.type === 'open') {
      matched = answeredBoth;
      points = answeredBoth ? 80 : 0;
    } else {
      matched = answeredBoth && p1 === p2;
      if (matched) {
        const nextStreak = this.state.streak + 1;
        points = 100 + (nextStreak >= 2 ? 25 * (nextStreak - 1) : 0);
      }
    }

    const nextStreak = matched ? this.state.streak + 1 : 0;
    const nextBest = Math.max(this.state.bestStreak, nextStreak);
    const nextMatches = this.state.matches + (matched ? 1 : 0);
    const nextScore = this.state.score + points;

    const entry = {
      question: q.text,
      type: q.type,
      p1Label: this.resolveAnswerLabel(q, p1),
      p2Label: this.resolveAnswerLabel(q, p2),
      matched,
      points,
    };

    this.setState({
      phase: 'reveal',
      score: nextScore,
      matches: nextMatches,
      streak: nextStreak,
      bestStreak: nextBest,
      history: [...this.state.history, entry],
    });

    return entry;
  }

  addBonusHeart(voterKey) {
    if (this.state.openVotes[voterKey]) return false;
    this.setState({
      openVotes: { ...this.state.openVotes, [voterKey]: true },
      score: this.state.score + 40,
    });
    return true;
  }

  injectCustomQuestion(text, authorName) {
    const clean = text.trim().slice(0, 140);
    if (!clean) return null;
    const q = {
      id: `custom-${Date.now()}`,
      pack: 'custom',
      type: 'open',
      text: clean,
      placeholder: 'اكتب ردك الصريح...',
      author: authorName,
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
    this.setState({
      currentIndex: nextIdx,
      phase: 'question',
      localTurn: 'p1',
      answers: { p1: null, p2: null },
      openVotes: { p1: false, p2: false },
      timeLeft: ROUND_TIMES[q.type] || 14,
    });
    return true;
  }

  getCompatibilityPercent() {
    const total = this.state.history.length;
    if (!total) return 0;
    return Math.round((this.state.matches / total) * 100);
  }
}

export const gameStore = new GameStore();
