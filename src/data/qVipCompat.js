// Dedicated VIP Couples Compatibility (مقياس التوافق) Question Bank
import { sessionMemory } from '../engine/sessionMemory.js';
import { shuffle } from '../shared/random.js';

// Filled from the Worker after VIP authentication — the questions are not part of the public bundle
let compatBank = [];

export function setServerCompatBank(list) {
  compatBank = Array.isArray(list) ? list : [];
}

export function getServerCompatBank() {
  return compatBank;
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
