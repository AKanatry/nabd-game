// Question banks are large, so each is fetched only when the room is about to play it
import { loadMegaBank } from '../data/categories.js';
import { loadEnglishBank } from '../data/qEnglish.js';
import { gameStore } from './gameStore.js';

const MAX_WAIT_MS = 5000;

function isPlainTrivia(s) {
  return !(s.isSpy || s.isTaboo || s.isKids || s.isEnglish || s.isMostLikely || s.isVip || s.isDaily);
}

// Never blocks the start button for long on a slow network: the built-in questions still work
export function ensureTriviaBank() {
  return Promise.race([
    loadMegaBank(gameStore.state.selectedCats),
    new Promise((resolve) => setTimeout(resolve, MAX_WAIT_MS)),
  ]);
}

export async function ensureQuestionBank() {
  const s = gameStore.state;
  if (s.isEnglish) await loadEnglishBank();
  else if (isPlainTrivia(s)) await ensureTriviaBank();
}

export function preloadBanksInLobby() {
  gameStore.subscribe((s) => {
    if (s.screen === 'lobby' && s.role === 'host' && isPlainTrivia(s)) loadMegaBank(s.selectedCats);
  });
}
