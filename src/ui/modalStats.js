// Unified Settings, Multi-Theme Switcher & Player Stats / Achievements Modal
import { THEMES } from '../engine/themeManager.js';
import { ACHIEVEMENTS, getRankInfo, getStrongestCategory, loadPlayerStats } from '../engine/playerStats.js';
import { loadDailyState } from '../engine/dailyChallenge.js';
import { CAT_MAP } from '../data/categories.js';
import { sessionMemory } from '../engine/sessionMemory.js';
import { canVibrate, isVibrationOn } from '../engine/device.js';
import { icon } from './icons.js';
import { FONT_SIZES, getFontSize } from '../engine/fontSize.js';
import { renderGroupTab, renderPacksTab } from './modalExtras.js';
import { escapeHtml } from './effects.js';

export function renderSettingsModal(state) {
  const tab = ['stats', 'group', 'packs'].includes(state.settingsTab) ? state.settingsTab : 'theme';
  const active = state.activeTheme || 'obsidian';
  const stats = loadPlayerStats();
  const daily = loadDailyState();
  const rank = getRankInfo(stats.xp);
  const accuracy = stats.totalQuestions > 0 ? Math.round((stats.totalCorrect / stats.totalQuestions) * 100) : 0;
  const bestCatId = getStrongestCategory(stats.catCorrect);
  const bestCatTitle = bestCatId ? (CAT_MAP[bestCatId]?.title || bestCatId) : 'لم تتحدد بعد';
  const unlockedSet = new Set(stats.unlocked || []);
  const seenCount = sessionMemory.getSeenCount();

  return `
    <div class="modal-backdrop" data-action="close-settings-modal-bg">
      <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="settings-modal-title">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:10px">
            <span class="bc-icon-btn" style="pointer-events:none">${icon('settings', 18)}</span>
            <div>
              <h3 id="settings-modal-title" style="margin:0;font-family:var(--font-display);font-size:1.12rem">الإعدادات والملف</h3>
              <span style="font-size:0.75rem;color:var(--text-muted)">${escapeHtml(state.myName || 'لاعب شلتنا')}</span>
            </div>
          </div>
          <button type="button" class="icon-btn" data-action="close-settings-modal" aria-label="إغلاق">${icon('close', 18)}</button>
        </div>

        <div class="segmented bc-settings-tabs" role="tablist">
          <button type="button" class="segmented-btn ${tab === 'theme' ? 'is-active' : ''}" data-action="set-settings-tab" data-tab="theme">
            ${icon('palette', 15)} <span>المظهر</span>
          </button>
          <button type="button" class="segmented-btn ${tab === 'stats' ? 'is-active' : ''}" data-action="set-settings-tab" data-tab="stats">
            ${icon('chart', 15)} <span>إحصائياتي</span>
          </button>
          <button type="button" class="segmented-btn ${tab === 'group' ? 'is-active' : ''}" data-action="set-settings-tab" data-tab="group"><span>الشلة</span></button>
          <button type="button" class="segmented-btn ${tab === 'packs' ? 'is-active' : ''}" data-action="set-settings-tab" data-tab="packs"><span>حزمي</span></button>
        </div>

        ${tab === 'group' ? renderGroupTab() : tab === 'packs' ? renderPacksTab(state) : tab === 'theme' ? `
          <div class="stack-sm">
            <div class="row-between" style="gap:8px">
              <span class="field-label">حجم الخط</span>
              <div style="display:flex;gap:6px">
                ${FONT_SIZES.map((f) => `
                  <button type="button" class="btn btn-sm ${getFontSize() === f.id ? 'btn-gold' : 'btn-ghost'}" data-action="set-font-size" data-size="${f.id}" aria-pressed="${getFontSize() === f.id}">${f.label}</button>
                `).join('')}
              </div>
            </div>
            ${canVibrate ? `
              <div class="row-between" style="gap:8px">
                <span class="field-label">الاهتزاز أثناء اللعب</span>
                <button type="button" class="btn btn-sm ${isVibrationOn() ? 'btn-gold' : 'btn-ghost'}" data-action="toggle-vibration" aria-pressed="${isVibrationOn()}">${isVibrationOn() ? 'مفعّل' : 'متوقف'}</button>
              </div>
            ` : ''}
            ${THEMES.map((t) => {
              const selected = active === t.id;
              return `
                <button type="button" class="theme-card ${selected ? 'is-selected' : ''}" data-action="select-theme" data-theme="${t.id}">
                  <span class="theme-swatch" style="background:${t.bg};border-color:${t.swatch}">
                    <span style="width:14px;height:14px;border-radius:50%;background:${t.swatch};display:block"></span>
                  </span>
                  <div style="text-align:right;flex:1">
                    <strong style="display:block;font-size:0.94rem">${escapeHtml(t.name)}</strong>
                    <span style="font-size:0.76rem;color:var(--text-muted)">${escapeHtml(t.desc)}</span>
                  </div>
                  ${selected ? `<span class="pill is-live">${icon('check', 13)} <span>مُفعّل</span></span>` : ''}
                </button>
              `;
            }).join('')}
          </div>

          <div class="row-between" style="padding-top:4px;border-top:1px solid var(--border-subtle)">
            <button type="button" class="btn btn-ghost btn-sm" data-action="offline-download">
              <span>تحميل للعب بدون إنترنت</span>
            </button>
            ${seenCount > 0 ? `
              <button type="button" class="btn btn-ghost btn-sm" data-action="reset-memory">
                ${icon('refresh', 14)} <span>تصفير سجل الأسئلة (${seenCount})</span>
              </button>
            ` : `<span style="font-size:0.76rem;color:var(--text-muted)">سجل منع التكرار جاهز</span>`}
            ${state.canInstallPwa ? `
              <button type="button" class="btn btn-gold btn-sm" data-action="install-pwa">
                ${icon('download', 14)} <span>تثبيت التطبيق</span>
              </button>
            ` : ''}
          </div>
        ` : `
          <div class="rank-banner">
            <div class="row-between">
              <span class="pill is-gold" style="border-color:${rank.current.color}">
                ${icon('crown', 14)} <span>${rank.current.title}</span>
              </span>
              <strong class="tabular" style="font-size:0.86rem;color:var(--accent-gold-bright)">${stats.xp} XP</strong>
            </div>
            <div class="progress-track" style="height:8px;margin-top:8px">
              <div class="progress-fill" style="width:${rank.progress}%"></div>
            </div>
            <span style="font-size:0.73rem;color:var(--text-muted);margin-top:4px;display:block">
              ${rank.next ? `متبقي ${Math.max(0, rank.next.minXp - stats.xp)} XP للترقية إلى «${rank.next.title}»` : 'وصلت لأعلى رتبة في شلتنا!'}
            </span>
          </div>

          <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px">
            <div class="reveal-player-card" style="align-items:center;text-align:center;padding:10px 6px">
              <span class="field-label" style="font-size:0.7rem">الانتصارات</span>
              <strong class="tabular" style="font-size:1.18rem;color:var(--accent-gold-bright)">${stats.wins}</strong>
              <span style="font-size:0.68rem;color:var(--text-muted)">من ${stats.matches}</span>
            </div>
            <div class="reveal-player-card" style="align-items:center;text-align:center;padding:10px 6px">
              <span class="field-label" style="font-size:0.7rem">دقة الإجابة</span>
              <strong class="tabular" style="font-size:1.18rem;color:var(--tint-green)">${accuracy}%</strong>
              <span style="font-size:0.68rem;color:var(--text-muted)">${stats.totalCorrect} صح</span>
            </div>
            <div class="reveal-player-card" style="align-items:center;text-align:center;padding:10px 6px">
              <span class="field-label" style="font-size:0.7rem">أفضل سلسلة</span>
              <strong class="tabular" style="font-size:1.18rem;color:var(--accent-crimson-hover)">${stats.bestStreak}×</strong>
              <span style="font-size:0.68rem;color:var(--text-muted)">يومي: ${daily.currentStreak}</span>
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
        `}
      </div>
    </div>
  `;
}
