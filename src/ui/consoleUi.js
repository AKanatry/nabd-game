// Unified Broadcast Console & Ticket Reusable UI Primitives + Shared-Layout Spring Segmented Controls
import gsap from 'gsap';
import { icon } from './icons.js';
import { escapeHtml, safeColor } from './effects.js';
import { gameStore } from '../engine/gameStore.js';
import { renderQrSvg } from './qrCode.js';

export function inviteUrlFor(code, isVip, vipInviteKey) {
  const url = new URL(window.location.href);
  ['vip', 'vipRoom', 'room'].forEach((p) => url.searchParams.delete(p));
  if (isVip) url.searchParams.set('vipRoom', vipInviteKey);
  else url.searchParams.set('room', code);
  return url.toString();
}

const segThumbCache = new Map();

export function renderConsoleTopBar({
  modeCode = 'MODE // 00',
  modeLabel = 'غرفة شلتنا',
  modeIcon = 'sparkles',
  pillClass = 'is-live',
  countText = '',
  seenCount = 0,
  isHost = false,
  leaveAction = 'leave-room',
  leaveLabel = 'خروج',
} = {}) {
  return `
    <div class="bc-lobby-head">
      <div class="bc-lobby-head-meta">
        <span class="bc-tech-label">
          <span class="bc-tech-dot" aria-hidden="true"></span>
          <span>${escapeHtml(modeCode)}</span>
        </span>
        <span class="pill ${pillClass}">
          ${icon(modeIcon, 13)}
          <span>${escapeHtml(modeLabel)}</span>
        </span>
        ${countText ? `<span class="pill is-live tabular"><span class="live-dot"></span><span dir="ltr">${escapeHtml(countText)}</span></span>` : ''}
      </div>
      <div class="bc-lobby-head-actions">
        ${isHost && seenCount > 0 ? `
          <button type="button" class="bc-subtle-util-btn" data-action="reset-memory" title="تصفير سجل الأسئلة المستخدمة">
            ${icon('refresh', 13)}
            <span>تصفير السجل</span>
          </button>
        ` : ''}
        <button type="button" class="btn btn-ghost btn-sm" data-action="${escapeHtml(leaveAction)}">
          ${icon('arrowLeft', 14)}
          <span>${escapeHtml(leaveLabel)}</span>
        </button>
      </div>
    </div>
  `;
}

export function renderBoardingPassTicket({
  code = '',
  techLabel = 'LOBBY // ACCESS CODE',
  caption = 'أرسل الكود أو الرابط للشلة',
  isVip = false,
  copyLinkAction = 'copy-link',
  copyLinkLabel = 'نسخ رابط الدعوة',
  copyCodeAction = 'copy-code',
  whatsappAction = 'share-whatsapp',
  whatsappLabel = 'إرسال واتساب',
} = {}) {
  const digits = String(code || '').slice(0, 6).split('');
  const room = gameStore.state;
  const canLock = !isVip && room.playMode === 'online' && room.role === 'host';
  return `
    <div class="bc-boarding-pass">
      <div class="bc-bp-header">
        <span class="bc-tech-label">${escapeHtml(techLabel)}</span>
        <span class="bc-bp-caption">${escapeHtml(caption)}</span>
      </div>

      ${!isVip && digits.length ? `
        <div class="bc-code-tiles" data-code-tiles="1" aria-label="كود الغرفة ${escapeHtml(code)}">
          ${digits.map((d, i) => `<span class="bc-code-tile tabular" style="--digit-i:${i}">${escapeHtml(d)}</span>`).join('')}
        </div>
      ` : ''}

      <button type="button" class="btn btn-gold bc-invite-toggle" data-action="toggle-invite" aria-expanded="${Boolean(room.showInvite)}">
        ${icon('share', 16)}
        <span>${room.showInvite ? 'إخفاء خيارات الدعوة' : 'ادعُ الشلة'}</span>
      </button>

      ${room.showInvite ? `
      <div class="bc-invite-panel">
      ${(isVip ? room.vipInviteKey : digits.length) ? `
        <button type="button" class="btn btn-ghost btn-sm" data-action="toggle-qr" aria-expanded="${Boolean(room.showQr)}">
          <span>${room.showQr ? 'إخفاء رمز QR' : 'عرض رمز QR للمسح بالكاميرا'}</span>
        </button>
        ${room.showQr ? renderQrSvg(inviteUrlFor(code, isVip, room.vipInviteKey)) : ''}
      ` : ''}

      <div class="bc-bp-tear" aria-hidden="true"></div>

      ${canLock ? `
        <button type="button" class="btn btn-ghost btn-sm" data-action="toggle-room-lock" aria-pressed="${Boolean(room.roomLocked)}">
          <span>${room.roomLocked ? '🔒 الغرفة مقفلة — اضغط للفتح' : '🔓 قفل الغرفة أمام لاعبين جدد'}</span>
        </button>
      ` : ''}

      <div class="bc-invite-actions ${isVip ? 'is-two-col' : ''}">
        <button type="button" class="btn btn-secondary btn-sm" data-action="${escapeHtml(copyLinkAction)}">
          ${icon('copy', 14)}
          <span>${escapeHtml(copyLinkLabel)}</span>
        </button>
        ${!isVip ? `
          <button type="button" class="btn btn-ghost btn-sm" data-action="${escapeHtml(copyCodeAction)}">
            ${icon('check', 14)}
            <span>نسخ الكود</span>
          </button>
        ` : ''}
        <button type="button" class="btn bc-btn-whatsapp btn-sm" data-action="${escapeHtml(whatsappAction)}">
          ${icon('share', 14)}
          <span>${escapeHtml(whatsappLabel)}</span>
        </button>
      </div>
      </div>
      ` : ''}
    </div>
  `;
}

export function renderRosterCapacityCard({
  players = [],
  maxPlayers = 6,
  myId = '',
  isHost = false,
  showCapacity = true,
  capacityValues = [2, 4, 6, 8, 10],
  gameMode = 'classic',
  spectators = [],
  title = 'الشلة المتصلة',
  emptyText = 'بانتظار لاعب...',
  roleLabelFn = null,
  teamPillFn = null,
  allowTransferHost = true,
} = {}) {
  const count = players.length;
  const totalSlots = Math.max(count, Math.min(10, Number(maxPlayers) || 4));
  const emptyCount = Math.max(0, totalSlots - count);

  return `
    <div class="bc-roster-card">
      <div class="bc-roster-head">
        <div style="display:flex;align-items:center;gap:8px">
          <span class="field-label" style="color:var(--text-primary)">${escapeHtml(title)} (${count}/${maxPlayers})</span>
          <span class="bc-tech-label" style="font-size:0.6rem">ROSTER</span>
        </div>
        ${isHost && showCapacity ? `
          <div class="bc-capacity-bar">
            <span class="bc-capacity-label">السعة:</span>
            <div class="bc-seg-track is-sand-thumb" data-seg-id="room-capacity" style="min-width:152px">
              <span class="bc-seg-thumb" aria-hidden="true"></span>
              ${capacityValues.map((n) => `
                <button
                  type="button"
                  class="bc-seg-opt tabular ${maxPlayers === n ? 'is-active' : ''}"
                 
                  data-action="select-max-players"
                  data-count="${n}"
                  title="الحد الأقصى للأجهزة"
                >${n}</button>
              `).join('')}
            </div>
          </div>
        ` : ''}
      </div>

      <div class="roster-grid">
        ${players.map((p, idx) => {
          const roleMeta = typeof roleLabelFn === 'function'
            ? roleLabelFn(p)
            : {
                text: p.isHost ? 'قائد الغرفة' : (p.id === myId ? 'أنت — متصل' : 'متصل'),
                color: p.isHost ? 'var(--accent-gold-bright)' : 'var(--status-success)',
              };
          return `
            <div class="roster-card ${p.isHost ? 'is-host' : ''}">
              <span class="player-dot" style="background:${safeColor(p.color)}">${idx + 1}</span>
              <div style="min-width:0;flex:1">
                <div style="font-weight:700;font-size:0.88rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">
                  ${escapeHtml(p.name)}
                </div>
                <div style="font-size:0.71rem;color:${roleMeta.color}">
                  ${escapeHtml(roleMeta.text)}
                </div>
              </div>
              ${typeof teamPillFn === 'function' ? teamPillFn(p) : ''}
              ${allowTransferHost && isHost && !p.isHost ? `
                <button
                  type="button"
                  class="icon-btn"
                 
                  data-action="transfer-host"
                  data-player="${escapeHtml(p.id)}"
                  title="نقل القيادة إلى ${escapeHtml(p.name)}"
                  aria-label="نقل القيادة"
                >${icon('crown', 13)}</button>
              ` : ''}
            </div>
          `;
        }).join('')}

        ${Array.from({ length: emptyCount }, (_, i) => {
          const slotNum = String(count + i + 1).padStart(2, '0');
          return `
            <div class="roster-slot-empty" aria-hidden="true">
              <span class="roster-slot-idx">${slotNum}</span>
              <span class="roster-slot-label">${escapeHtml(emptyText)}</span>
            </div>
          `;
        }).join('')}
      </div>

      ${spectators.length ? `
        <div class="row-between" style="padding:7px 10px;border-radius:10px;background:var(--accent-violet-soft);border:1px solid rgba(168,85,247,0.3)">
          <span class="pill is-violet" style="padding:2px 8px;font-size:0.72rem">${icon('eye', 12)} <span>الجمهور (${spectators.length})</span></span>
          <span style="font-size:0.75rem;color:var(--text-secondary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">
            ${spectators.map((sp) => escapeHtml(sp.name)).join(' • ')}
          </span>
        </div>
      ` : ''}
      ${gameMode === 'teams' && isHost ? `<span style="font-size:0.71rem;color:var(--text-muted)">اضغط شارة الفريق بجانب أي لاعب لتبديل فريقه.</span>` : ''}
    </div>
  `;
}

export function renderSegmentedControl({
  id = 'seg',
  label = '',
  options = [],
  activeValue,
  action = '',
  dataAttr = 'value',
  editable = true,
  sandThumb = false,
} = {}) {
  return `
    <div class="bc-seg-block">
      ${label ? `<span class="field-label">${escapeHtml(label)}</span>` : ''}
      <div class="bc-seg-track ${sandThumb ? 'is-sand-thumb' : ''}" data-seg-id="${escapeHtml(id)}" role="radiogroup" aria-label="${escapeHtml(label)}">
        <span class="bc-seg-thumb" aria-hidden="true"></span>
        ${options.map((opt) => {
          const isActive = String(opt.value) === String(activeValue);
          return `
            <button
              type="button"
              role="radio"
              aria-checked="${isActive}"
              class="bc-seg-opt tabular ${isActive ? 'is-active' : ''}"
              data-action="${escapeHtml(action)}"
              data-${escapeHtml(dataAttr)}="${escapeHtml(opt.value)}"
              ${!editable ? 'disabled' : ''}
            >
              ${opt.icon ? icon(opt.icon, 13) : ''}
              <span>${escapeHtml(opt.label)}</span>
            </button>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

export function renderStickyFooter({ ctaHtml = '', helperText = '', screenLevel = false } = {}) {
  return `
    <div class="bc-sticky-footer ${screenLevel ? 'is-screen-level' : ''}">
      <div class="bc-sticky-cta-row">
        ${ctaHtml}
      </div>
      ${helperText ? `<p class="bc-sticky-helper">${escapeHtml(helperText)}</p>` : ''}
    </div>
  `;
}

// Smooth Shared-Layout Spring Animation for Sliding Active Pill in ALL Segmented Controls
export function animateSegmentedThumbs(root = document) {
  const reduced = document.documentElement.dataset.reducedMotion === 'true';
  const tracks = root.querySelectorAll('.bc-seg-track');
  tracks.forEach((track) => {
    const thumb = track.querySelector('.bc-seg-thumb');
    const activeBtn = track.querySelector('.bc-seg-opt.is-active');
    if (!thumb || !activeBtn) {
      if (thumb) thumb.style.opacity = '0';
      return;
    }
    const segId = track.dataset.segId || '';
    const targetX = activeBtn.offsetLeft;
    const targetW = activeBtn.offsetWidth;
    if (!targetW) return;

    const prev = segId ? segThumbCache.get(segId) : null;
    if (segId) segThumbCache.set(segId, { x: targetX, w: targetW });

    thumb.style.opacity = '1';
    if (!prev || reduced || (Math.abs(prev.x - targetX) < 1 && Math.abs(prev.w - targetW) < 1)) {
      gsap.set(thumb, { x: targetX, width: targetW });
      return;
    }

    gsap.killTweensOf(thumb);
    gsap.fromTo(
      thumb,
      { x: prev.x, width: prev.w },
      { x: targetX, width: targetW, duration: 0.38, ease: 'back.out(1.45)', overwrite: 'auto' }
    );
  });
}

export function popBoardingPassCodeTiles() {
  const wrap = document.querySelector('[data-code-tiles="1"]');
  if (!wrap) return;
  wrap.classList.remove('is-copied');
  void wrap.offsetWidth;
  wrap.classList.add('is-copied');
}

if (typeof window !== 'undefined') {
  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => animateSegmentedThumbs(document), 90);
  }, { passive: true });
}
