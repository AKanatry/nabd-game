// Keeps an online seat across page refreshes (per tab, via sessionStorage)
import { STORAGE_PREFIX } from '../config/env.js';

const KEY = `${STORAGE_PREFIX}room_session_v1`;
const MAX_AGE_MS = 3 * 60 * 60 * 1000; // same as the server room lifetime

export function saveRoomSession(payload) {
  try { sessionStorage.setItem(KEY, JSON.stringify({ ...payload, savedAt: Date.now() })); } catch {}
}

export function loadRoomSession() {
  try {
    const data = JSON.parse(sessionStorage.getItem(KEY) || 'null');
    if (data?.peer && data?.state && Date.now() - data.savedAt < MAX_AGE_MS) return data;
  } catch {}
  return null;
}

export function clearRoomSession() {
  try { sessionStorage.removeItem(KEY); } catch {}
}
