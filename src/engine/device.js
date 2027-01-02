// Phone behaviour during a match: the screen stays on, and short vibrations mark the moments that matter
import { STORAGE_PREFIX } from '../config/env.js';
import { gameStore } from './gameStore.js';

const VIBRATION_KEY = `${STORAGE_PREFIX}vibration`;
const PATTERNS = { turn: 25, lock: 15, win: [30, 50, 60], miss: 90 };

export const canVibrate = typeof navigator.vibrate === 'function' && window.matchMedia('(pointer: coarse)').matches;
let vibrationOn = true;
try { vibrationOn = localStorage.getItem(VIBRATION_KEY) !== '0'; } catch {}

export const isVibrationOn = () => vibrationOn;

export function vibrate(kind) {
  if (!canVibrate || !vibrationOn) return;
  try { navigator.vibrate(PATTERNS[kind]); } catch {}
}

export function toggleVibration() {
  vibrationOn = !vibrationOn;
  try { localStorage.setItem(VIBRATION_KEY, vibrationOn ? '1' : '0'); } catch {}
  vibrate('win');
}

// A phone that falls asleep mid-round drops out of the room
let lock = null;
let asking = false;
let wanted = false;

async function updateWakeLock() {
  if (!('wakeLock' in navigator) || asking) return;
  if (!wanted) {
    lock?.release().catch(() => {});
    lock = null;
    return;
  }
  if (lock || document.visibilityState !== 'visible') return;
  asking = true;
  try {
    lock = await navigator.wakeLock.request('screen');
    // The browser drops the lock whenever the page is hidden
    lock.addEventListener('release', () => { lock = null; });
  } catch {
    // Refused, for example on low battery: the match works the same without it
  }
  asking = false;
  if (lock && !wanted) updateWakeLock();
}

export function keepScreenAwake() {
  gameStore.subscribe((s) => {
    const next = s.screen === 'play' || (s.screen === 'lobby' && s.playMode === 'online');
    if (next === wanted) return;
    wanted = next;
    updateWakeLock();
  });
  document.addEventListener('visibilitychange', updateWakeLock);
}
