import { ENV_BADGE_LABEL, IS_NON_PROD } from '../config/env.js';
import { soundFx } from '../engine/soundFx.js';
import { icon } from './icons.js';

// First match wins: [is it this mode, pill style, icon, label with a room code, label without one]
const MODE_PILLS = [
  ['isSpy', 'is-crimson', 'eye', (s) => `الجاسوس #${s.roomCode}`, 'لعبة الجاسوس'],
  ['isVip', 'is-gold', 'crown', (s) => `VIP • ${s.players.length}/8`, 'VIP'],
  ['isKids', 'is-kids', 'smile', (s) => `أطفال #${s.roomCode}`, 'قسم الأطفال'],
  ['isEnglish', 'is-eng', 'globe', (s) => `EN #${s.roomCode}`, 'English Trivia'],
];

const pill = (style, iconName, label) => `
  <span class="pill ${style} tabular">${icon(iconName, 13)}<span>${label}</span></span>`;

function renderModePill(s) {
  if (s.screen === 'home') return '';
  const inRoom = s.playMode === 'online' && s.roomCode;
  const mode = MODE_PILLS.find(([flag]) => s[flag]);
  if (mode) return pill(mode[1], mode[2], inRoom ? mode[3](s) : mode[4]);
  if (!inRoom) return '';
  return pill(s.connected ? 'is-live' : '', s.connected ? 'wifi' : 'wifiOff', `#${s.roomCode} • ${s.players.length}/${s.maxPlayers}`);
}

export function renderTopbar(s) {
  const { muted } = soundFx;
  const soundLabel = muted ? 'تشغيل الصوت' : 'كتم الصوت';
  return `
    <header class="bc-topbar">
      <button type="button" class="bc-brand" data-action="brand-home" aria-label="سهرة الشلة — الرئيسية">
        <span class="bc-live-pip" aria-hidden="true"></span>
        <span>سهرة الشلة</span>
      </button>
      <div class="bc-topbar-controls">
        ${IS_NON_PROD ? `<span class="pill is-violet" title="هذه النسخة معزولة تماماً عن بيئة اللاعبين المباشرة"><span>${ENV_BADGE_LABEL}</span></span>` : ''}
        ${renderModePill(s)}
        <button type="button" class="bc-icon-btn" data-action="toggle-mute" aria-label="${soundLabel}" title="${soundLabel}">
          <svg class="soundwave-svg ${muted ? 'is-muted' : ''}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <rect class="sw-bar sw-1" x="3" y="8" width="2.6" height="8" rx="1.3" />
            <rect class="sw-bar sw-2" x="8.2" y="4" width="2.6" height="16" rx="1.3" />
            <rect class="sw-bar sw-3" x="13.4" y="6" width="2.6" height="12" rx="1.3" />
            <rect class="sw-bar sw-4" x="18.6" y="9" width="2.6" height="6" rx="1.3" />
            ${muted ? '<line x1="3.5" y1="3.5" x2="20.5" y2="20.5" stroke="var(--accent-crimson-hover)" stroke-width="2.4" stroke-linecap="round" />' : ''}
          </svg>
        </button>
        <button type="button" class="bc-icon-btn" data-action="open-settings-modal" aria-label="الإعدادات والملف" title="الإعدادات والملف">${icon('settings', 19)}</button>
      </div>
    </header>
    ${s.reconnecting && s.playMode === 'online' && s.screen !== 'home' ? `
      <div class="bc-reconnect-banner" role="alert">
        ${icon('wifiOff', 16)}
        <span>انقطع الاتصال — جارٍ إعادة الاتصال...</span>
      </div>
    ` : ''}`;
}
