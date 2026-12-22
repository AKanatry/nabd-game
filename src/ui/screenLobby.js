import { PACKS } from '../data/questions.js';
import { REACTIONS, icon } from './icons.js';
import { escapeHtml } from './effects.js';

export function renderLobby(state) {
  const isHost = state.role === 'host';
  const partnerConnected = state.connected;

  return `
    <section class="screen" aria-label="غرفة الانتظار">
      <div class="panel stack-md">
        <div class="row-between">
          <span class="pill ${partnerConnected ? 'is-live' : 'is-gold'}">
            <span class="live-dot"></span>
            <span>${partnerConnected ? 'متصلان الآن' : 'بانتظار دخول الشريك'}</span>
          </span>
          <button type="button" class="btn btn-ghost btn-sm" data-action="leave-room">
            ${icon('arrowLeft', 15)}
            <span>خروج</span>
          </button>
        </div>

        <div class="room-code-box">
          <span class="field-label">كود الغرفة الخاص بكم</span>
          <div class="room-code-digits tabular" aria-label="كود الغرفة ${state.roomCode}">${escapeHtml(state.roomCode)}</div>
          <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px;width:100%">
            <button type="button" class="btn btn-secondary btn-sm" data-action="copy-link">
              ${icon('copy', 15)}
              <span>نسخ رابط الدعوة</span>
            </button>
            <button type="button" class="btn btn-ghost btn-sm" data-action="copy-code">
              ${icon('check', 15)}
              <span>نسخ الكود</span>
            </button>
            <button type="button" class="btn btn-gold btn-sm" data-action="share-whatsapp">
              ${icon('share', 15)}
              <span>إرسال واتساب</span>
            </button>
          </div>
        </div>

        <div class="grid-2">
          <div class="player-slot is-connected">
            <div class="avatar-badge">${icon('heart', 22)}</div>
            <strong>${escapeHtml(state.p1Name)}</strong>
            <span class="pill is-rose" style="font-size:0.74rem">المضيف</span>
          </div>
          <div class="player-slot ${partnerConnected ? 'is-connected' : ''}">
            <div class="avatar-badge is-partner">${icon(partnerConnected ? 'sparkles' : 'clock', 22)}</div>
            <strong>${partnerConnected ? escapeHtml(state.p2Name) : 'بانتظار الشريك...'}</strong>
            <span class="pill ${partnerConnected ? 'is-live' : ''}" style="font-size:0.74rem">
              ${partnerConnected ? 'جاهز للعب' : 'أرسل الرابط'}
            </span>
          </div>
        </div>

        <div class="field">
          <span class="field-label">جو الأسئلة ${!isHost ? '(يختاره المضيف)' : ''}</span>
          <div class="pack-grid">
            ${PACKS.map((p) => `
              <button
                type="button"
                class="pack-chip ${state.packId === p.id ? 'is-selected' : ''}"
                data-action="select-pack"
                data-pack="${p.id}"
                ${!isHost ? 'disabled' : ''}
              >
                <span style="color:var(--accent-rose);flex-shrink:0">${icon(p.icon, 18)}</span>
                <span>
                  <span class="pack-chip-title">${p.title}</span>
                  <span class="pack-chip-meta">${p.desc}</span>
                </span>
              </button>
            `).join('')}
          </div>
        </div>

        <div class="row-between">
          <span class="field-label">عدد الأسئلة</span>
          <div style="display:flex;gap:6px">
            ${[6, 10, 14].map((n) => `
              <button
                type="button"
                class="btn btn-sm ${state.roundCount === n ? 'btn-primary' : 'btn-ghost'} tabular"
                data-action="select-rounds"
                data-rounds="${n}"
                ${!isHost ? 'disabled' : ''}
              >${n}</button>
            `).join('')}
          </div>
        </div>

        ${isHost ? `
          <button
            type="button"
            class="btn btn-primary"
            data-action="start-online"
            ${!partnerConnected ? 'disabled' : ''}
          >
            ${icon('flame', 19)}
            <span>${partnerConnected ? 'ابدأ التحدي الآن' : 'بانتظار دخول شريكك...'}</span>
          </button>
        ` : `
          <div class="pill is-gold" style="justify-content:center;padding:13px;border-radius:14px">
            ${icon('sparkles', 16)}
            <span>أنت جاهز! بانتظار ${escapeHtml(state.p1Name)} يضغط ابدأ</span>
          </div>
        `}
      </div>

      ${partnerConnected ? `
        <div class="reaction-bar" aria-label="إرسال تفاعل سريع">
          ${REACTIONS.map((r) => `
            <button
              type="button"
              class="reaction-btn"
              data-action="send-reaction"
              data-reaction="${r.id}"
              aria-label="${r.label}"
              title="${r.label}"
              style="color:${r.color}"
            >${icon(r.icon, 20, 2.2)}</button>
          `).join('')}
        </div>
      ` : ''}
    </section>
  `;
}
