// Question packs written by the players themselves: stored on the device, shared as a link
import { STORAGE_PREFIX } from '../config/env.js';

const KEY = `${STORAGE_PREFIX}user_packs_v1`;
export const MAX_PACKS = 10;
export const MAX_PACK_QUESTIONS = 40;
export const MIN_PLAYABLE_QUESTIONS = 3;

const clean = (v, max) => String(v ?? '').replace(/[\u0000-\u001F\u007F]/g, ' ').trim().slice(0, max);

export function sanitizePack(raw) {
  const name = clean(raw?.name, 30);
  if (!name) return null;
  const questions = (Array.isArray(raw.questions) ? raw.questions : [])
    .slice(0, MAX_PACK_QUESTIONS)
    .map((q) => ({
      text: clean(q?.text, 200),
      answer: clean(q?.answer, 80),
      wrong: (Array.isArray(q?.wrong) ? q.wrong : []).map((w) => clean(w, 80)).filter(Boolean).slice(0, 3),
    }))
    .filter((q) => q.text && q.answer && q.wrong.length && !q.wrong.includes(q.answer));
  return { id: clean(raw.id, 24) || `p${Date.now().toString(36)}${Math.floor(Math.random() * 1e4)}`, name, questions };
}

export function loadPacks() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]').map(sanitizePack).filter(Boolean);
  } catch {
    return [];
  }
}

export function savePack(pack) {
  const next = sanitizePack(pack);
  if (!next) return null;
  const others = loadPacks().filter((p) => p.id !== next.id);
  if (others.length >= MAX_PACKS) return null;
  try { localStorage.setItem(KEY, JSON.stringify([next, ...others])); } catch { return null; }
  return next;
}

export function deletePack(id) {
  try { localStorage.setItem(KEY, JSON.stringify(loadPacks().filter((p) => p.id !== id))); } catch {}
}

function shuffle(list) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function getPlayablePack(id) {
  const pack = loadPacks().find((p) => p.id === id);
  return pack && pack.questions.length >= MIN_PLAYABLE_QUESTIONS ? pack : null;
}

export function buildPackDeck(pack, count) {
  return shuffle(pack.questions).slice(0, count).map((q, i) => ({
    id: `pack-${pack.id}-${i}`,
    cat: 'social',
    type: 'trivia',
    diff: 'medium',
    text: q.text,
    answer: q.answer,
    options: shuffle([q.answer, ...q.wrong]),
    wildcard: null,
  }));
}

// The link carries the pack in the URL fragment, which browsers never send to any server
export function encodePack(pack) {
  const bytes = new TextEncoder().encode(JSON.stringify({ name: pack.name, questions: pack.questions }));
  let bin = '';
  bytes.forEach((b) => { bin += String.fromCharCode(b); });
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function decodePack(encoded) {
  try {
    if (!encoded || encoded.length > 60000) return null;
    const bin = atob(encoded.replace(/-/g, '+').replace(/_/g, '/'));
    const json = new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
    return sanitizePack({ ...JSON.parse(json), id: '' });
  } catch {
    return null;
  }
}
