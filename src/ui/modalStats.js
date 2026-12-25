// Player Profile Stats / Achievements Modal & Multi-Theme Picker Modal
import { THEMES } from '../engine/themeManager.js';
import { ACHIEVEMENTS, getRankInfo, getStrongestCategory, loadPlayerStats } from '../engine/playerStats.js';
import { loadDailyState } from '../engine/dailyChallenge.js';
import { CAT_MAP } from '../data/categories.js';
import { icon } from './icons.js';
import { escapeHtml } from './effects.js';

export function renderThemeModal(state) {
  const active = state.activeTheme || 'obsidian';
  return `
    <div class="modal-backdrop" data-action="close-theme-modal-bg">
      <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="theme-modal-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="brand-emblem" style="width:36px;height:36px">${icon('palette', 18)}</span>
            <div>
              <h3 id="theme-modal-title" style="margin:0;font-family:var(--font-display);font-size:1.1rem">ثيم ومظهر شلتنا</h3>
              <span style="font-size:0.75rem;color:var(--text-muted)">بدّل المظهر فوراً حسب جو جلستك</span>
            </div>
          </div>
          <button type="button" class="icon-btn" data-action="close-theme-modal" aria-label="إغلاق">${icon('close', 18)}</button>
        </div>

        <div class="stack-sm">
          ${THEMES.map((t) => {
            const selected = active === t.id;
            return `
              <button type="button" class="theme-card ${selected ? 'is-selected' : ''}" data-action="select-theme" data-theme="${t.id}">
                <span class="theme-swatch" style="background:${t.bg};border-color:${t.swatch}">
                  <span style="width:14px;height:14px;border-radius:50%;background:${t.swatch};display:block"></span>
                </span>
                <div style="text-align:right;flex:1">
                  <strong style="display:block;font-size:0.95rem">${escapeHtml(t.name)}</strong>
                  <span style="font-size:0.76rem;color:var(--text-muted)">${escapeHtml(t.desc)}</span>
                </div>
                ${selected ? `<span class="pill is-live">${icon('check', 13)} <span>مُفعّل</span></span>` : ''}
              </button>
            `;
          }).join('')}
        </div>
      </div>
    </div>
  `;
}

export function renderStatsModal(state) {
  const stats = loadPlayerStats();
  const daily = loadDailyState();
  const rank = getRankInfo(stats.xp);
  const accuracy = stats.totalQuestions > 0 ? Math.round((stats.totalCorrect / stats.totalQuestions) * 100) : 0;
  const bestCatId = getStrongestCategory(stats.catCorrect);
  const bestCatTitle = bestCatId ? (CAT_MAP[bestCatId]?.title || bestCatId) : 'لم تتحدد بعد';
  const unlockedSet = new Set(stats.unlocked || []);

  return `
    <div class="modal-backdrop" data-action="close-stats-modal-bg">
      <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="stats-modal-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="vip-crown-box" style="width:38px;height:38px;border-radius:12px">${icon('chart', 19)}</span>
            <div>
              <h3 id="stats-modal-title" style="margin:0;font-family:var(--font-display);font-size:1.12rem">ملفك وإنجازاتك</h3>
              <span style="font-size:0.75rem;color:var(--text-muted)">${escapeHtml(state.myName || 'لاعب شلتنا')}</span>
            </div>
          </div>
          <button type="button" class="icon-btn" data-action="close-stats-modal" aria-label="إغلاق">${icon('close', 18)}</button>
        </div>

        <div class="rank-banner">
          <div class="row-between">
            <span class="pill is-gold" style="border-color:${rank.current.color};color:${rank.current.color}">
              ${icon('crown', 14)} <span>${rank.current.title}</span>
            </span>
            <strong class="tabular" style="font-size:0.86rem;color:var(--accent-gold-bright)">${stats.xp} XP</strong>
          </div>
          <div class="progress-track" style="height:8px;margin-top:8px">
            <div class="progress-fill" style="width:${rank.progress}%"></div>
          </div>
          <span style="font-size:0.73rem;color:var(--text-muted);margin-top:4px;display:block">
            ${rank.next ? `متبقي ${Math.max(0, rank.next.minXp - stats.xp)} XP للترقية إلى «${rank.next.title}»` : 'وصلت لأعلى رتبة في شلتنا! 👑'}
          </span>
        </div>

        <div class="grid-3">
          <div class="reveal-player-card" style="align-items:center;text-align:center">
            <span class="field-label" style="font-size:0.72rem">الانتصارات</span>
            <strong class="tabular" style="font-size:1.25rem;color:var(--accent-gold-bright)">${stats.wins}</strong>
            <span style="font-size:0.7rem;color:var(--text-muted)">من ${stats.matches} جلسة</span>
          </div>
          <div class="reveal-player-card" style="align-items:center;text-align:center">
            <span class="field-label" style="font-size:0.72rem">دقة الإجابة</span>
            <strong class="tabular" style="font-size:1.25rem;color:var(--status-success)">${accuracy}%</strong>
            <span style="font-size:0.7rem;color:var(--text-muted)">${stats.totalCorrect} صح</span>
          </div>
          <div class="reveal-player-card" style="align-items:center;text-align:center">
            <span class="field-label" style="font-size:0.72rem">أفضل سلسلة</span>
            <strong class="tabular" style="font-size:1.25rem;color:var(--accent-crimson-hover)">${stats.bestStreak}×</strong>
            <span style="font-size:0.7rem;color:var(--text-muted)">يومي: ${daily.currentStreak} 🔥</span>
          </div>
        </div>

        <div class="row-between" style="padding:8px 12px;border-radius:12px;background:var(--bg-surface);border:1px solid var(--border-subtle)">
          <span class="field-label">أقوى مجال لديك</span>
          <strong style="font-size:0.88rem;color:var(--accent-gold-bright)">${escapeHtml(bestCatTitle)}</strong>
        </div>

        <div class="field">
          <span class="field-label">الأوسمة والإنجازات (${unlockedSet.size} / ${ACHIEVEMENTS.length})</span>
          <div class="grid-2">
            ${ACHIEVEMENTS.map((a) => {
              const ok = unlockedSet.has(a.id);
              return `
                <div class="badge-tile ${ok ? 'is-unlocked' : 'is-locked'}">
                  <span style="color:${ok ? 'var(--accent-gold-bright)' : 'var(--text-muted)'}">${icon(a.icon, 18)}</span>
                  <div style="min-width:0">
                    <strong style="display:block;font-size:0.82rem">${escapeHtml(a.title)}</strong>
                    <span style="font-size:0.7rem;color:var(--text-muted);display:block">${escapeHtml(a.desc)}</span>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    </div>
  `;
}
