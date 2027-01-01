// Text size preference; the styles use rem, so scaling the root scales everything
import { STORAGE_PREFIX } from '../config/env.js';

const KEY = `${STORAGE_PREFIX}font_size`;
export const FONT_SIZES = [
  { id: 'normal', label: 'عادي', scale: '100%' },
  { id: 'large', label: 'كبير', scale: '112.5%' },
  { id: 'xlarge', label: 'أكبر', scale: '125%' },
];

export function getFontSize() {
  try {
    const saved = localStorage.getItem(KEY);
    return FONT_SIZES.some((f) => f.id === saved) ? saved : 'normal';
  } catch {
    return 'normal';
  }
}

export function applyFontSize(id = getFontSize()) {
  const size = FONT_SIZES.find((f) => f.id === id) || FONT_SIZES[0];
  document.documentElement.style.fontSize = size.scale;
  try { localStorage.setItem(KEY, size.id); } catch {}
}
