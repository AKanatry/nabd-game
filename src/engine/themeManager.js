// Multi-Theme Manager (Obsidian Noir, Royal Emerald, Midnight Neon, Soft Daylight)
import { STORAGE_PREFIX } from '../config/env.js';

export const THEMES = [
  { id: 'obsidian', name: 'أوبسيديان سوداوي', swatch: '#E11D48', bg: '#08080B', desc: 'الطابع الليلي القرمزي الفاخر' },
  { id: 'emerald', name: 'الزمردي الملكي', swatch: '#10B981', bg: '#06110E', desc: 'أخضر زمردي عميق مع لمسات ذهبية' },
  { id: 'neon', name: 'النيون الليلي', swatch: '#38BDF8', bg: '#070917', desc: 'إضاءة سايبر سماوية وبنفسجية' },
  { id: 'daylight', name: 'النهاري الهادئ', swatch: '#D97706', bg: '#F6F4EF', desc: 'وضع فاتح مريح للأطفال والنهار' },
];

const THEME_KEY = `${STORAGE_PREFIX}theme`;

export function getActiveTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (THEMES.some((t) => t.id === saved)) return saved;
  } catch {}
  return 'obsidian';
}

export function applyTheme(themeId) {
  const valid = THEMES.some((t) => t.id === themeId) ? themeId : 'obsidian';
  document.documentElement.dataset.theme = valid;
  try {
    localStorage.setItem(THEME_KEY, valid);
    const meta = document.querySelector('meta[name="theme-color"]');
    const info = THEMES.find((t) => t.id === valid);
    if (meta && info) meta.setAttribute('content', info.bg);
  } catch {}
  return valid;
}

export function initTheme() {
  return applyTheme(getActiveTheme());
}
