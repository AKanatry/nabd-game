// Dedicated VIP Couples Compatibility (مقياس التوافق) Question Bank
import { sessionMemory } from '../engine/sessionMemory.js';

// Filled from the Worker after VIP authentication — the questions are not part of the public bundle
let compatBank = [];

export function setServerCompatBank(list) {
  compatBank = Array.isArray(list) ? list : [];
}

export function getServerCompatBank() {
  return compatBank;
}

function shuffle(arr) {
  const c = [...arr];
  for (let i = c.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [c[i], c[j]] = [c[j], c[i]];
  }
  return c;
}

export function buildVipCompatDeck(count = 10) {
  const { unseen, previouslySeen } = sessionMemory.getUnseenFirst(compatBank);
  const pool = [...shuffle(unseen), ...shuffle(previouslySeen)];
  const picked = pool.slice(0, count).map((q) => ({
    ...q,
    cat: 'vip',
    vibe: 'vip_compat',
    type: 'poll',
    isCompat: true,
    options: shuffle(q.options),
    wildcard: null,
  }));
  sessionMemory.markSeen(picked.map((q) => q.id));
  return picked;
}
