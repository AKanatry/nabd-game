import { sessionMemory } from '../engine/sessionMemory.js';
import { shuffle } from '../shared/random.js';

// Metadata only — private VIP questions are stored strictly in Cloudflare KV
// and delivered ONLY after server-side passcode authentication!

export const VIP_ART_MAP = {
  candle: { src: './vip-art/candle.webp', mood: 'اعتراف دافئ' },
  key: { src: './vip-art/key.webp', mood: 'سرّ مغلق' },
  rain: { src: './vip-art/rain.webp', mood: 'سهرة منتصف الليل' },
  silhouettes: { src: './vip-art/silhouettes.webp', mood: 'كيمياء وقرب' },
  flame: { src: './vip-art/flame.webp', mood: 'جرأة وتحدي' },
  mask: { src: './vip-art/mask.webp', mood: 'صراحة' },
};

export const VIP_VIBES = [
  { id: 'vip_all', title: 'شامل', icon: 'crown' },
  { id: 'vip_secret', title: 'سرك ب بير', icon: 'lock' },
  { id: 'vip_dare', title: 'جرأة وتحدي', icon: 'flame' },
  { id: 'vip_attraction', title: 'رومانسية', icon: 'sparkles' },
  { id: 'vip_intimate', title: 'صراحة', icon: 'moon' },
  { id: 'vip_edu', title: 'ثقافة', icon: 'brain' },
  { id: 'vip_couples', title: 'للشريكين', icon: 'award' },
];

let serverVipDeck = [];

export function setServerVipDeck(rawQuestions) {
  if (!Array.isArray(rawQuestions)) {
    serverVipDeck = [];
    return;
  }
  serverVipDeck = rawQuestions.map((q) => ({
    ...q,
    cat: 'vip',
    placeholder: q.placeholder || (q.type === 'open' ? 'اكتب إجابتك بصراحة وهدوء...' : undefined),
  }));
}

export function getServerVipDeck() {
  return serverVipDeck;
}

export function clearServerVipDeck() {
  serverVipDeck = [];
}

export function getVipPoolStats(vibeId = 'vip_all') {
  // Keep سرك ب بير (vip_secret) strictly standalone inside its own section!
  const pool = vibeId === 'vip_all'
    ? serverVipDeck.filter((q) => q.vibe !== 'vip_secret')
    : serverVipDeck.filter((q) => q.vibe === vibeId);
  const { unseen } = sessionMemory.getUnseenFirst(pool);
  return { total: pool.length, unseen: unseen.length };
}

export function buildVipDeck(vibeId = 'vip_all', count = 10, playerCount = 2) {
  let pool = vibeId === 'vip_all'
    ? serverVipDeck.filter((q) => q.vibe !== 'vip_secret')
    : serverVipDeck.filter((q) => q.vibe === vibeId);

  if (playerCount < 2) {
    pool = pool.filter((q) => q.type !== 'who');
  }

  const { unseen, previouslySeen } = sessionMemory.getUnseenFirst(pool);
  const ordered = [...shuffle(unseen), ...previouslySeen];

  const picked = [];
  const usedIds = new Set();
  let lastArt = '';

  const candidates = [...ordered];
  while (picked.length < count && candidates.length > 0) {
    let idx = candidates.findIndex((q) => !usedIds.has(q.id) && q.art !== lastArt);
    if (idx === -1) idx = candidates.findIndex((q) => !usedIds.has(q.id));
    if (idx === -1) break;

    const [raw] = candidates.splice(idx, 1);
    usedIds.add(raw.id);
    lastArt = raw.art;

    picked.push({
      ...raw,
      options: raw.options ? shuffle(raw.options) : undefined,
      wildcard: null,
    });
  }

  if (picked.length >= 3) {
    picked[picked.length - 1].wildcard = 'double';
  }

  sessionMemory.markSeen(picked.map((q) => q.id));
  return picked;
}
