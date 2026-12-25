import { VIP_VIBES } from '../data/qVip.js';
import { KIDS_CATEGORIES } from '../data/qKids.js';
import { ENG_CATEGORIES } from '../data/qEnglish.js';
import { MOST_LIKELY_CATS } from '../data/qMostLikely.js';
import { sessionMemory } from '../engine/sessionMemory.js';
import { renderCategoryPicker, renderDifficultyPicker, renderGameModePicker, renderTimerPicker } from './screenHome.js';
import { renderSpyLobby } from './screenSpy.js';
import { renderTabooLobby } from './screenTaboo.js';
import { renderVipCustomQuestionsSection, renderVipWheelModal } from './screenVipTools.js';
import { REACTIONS, icon } from './icons.js';
import { escapeHtml, safeColor } from './effects.js';

function renderSpectatorStrip(spectators = []) {
  if (!spectators.length) return '';
  return `
    <div class="row-between" style="padding:8px 12px;border-radius:12px;background:var(--accent-violet-soft);border:1px solid rgba(168,85,247,0.3)">
      <span class="pill is-violet">${icon('eye', 13)} <span>الجمهور (${spectators.length})</span></span>
      <span style="font-size:0.78rem;color:var(--text-secondary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">
        ${spectators.map((sp) => escapeHtml(sp.name)).join(' • ')}
      </span>
    </div>
  `;
}

function renderTeamPill(p, isHost) {
  const isGold = p.team === 'gold';
  const label = isGold ? 'ذهبي' : 'قرمزي';
  if (isHost) {
    return `
      <button
        type="button"
        class="team-badge ${isGold ? 'is-gold-team' : 'is-red-team'}"
        data-action="toggle-player-team"
        data-player="${escapeHtml(p.id)}"
        title="اضغط لتبديل الفريق"
      >${label}</button>
    `;
  }
  return `<span class="team-badge ${isGold ? 'is-gold-team' : 'is-red-team'}">${label}</span>`;
}

export function renderLobby(state) {
  if (state.isSpy) return renderSpyLobby(state);
  if (state.isTaboo) return renderTabooLobby(state);
  if (state.isVip) return renderVipLobby(state);
  if (state.isKids) return renderKidsLobby(state);
  if (state.isEnglish) return renderEnglishLobby(state);
  const isHost = state.role === 'host';
  const count = state.players.length;
  const seenCount = sessionMemory.getSeenCount();

  return `
    <section class="screen" aria-label="غرفة شلتنا">
      <div class="panel stack-md">
        <div class="row-between">
          <span class="pill ${count >= 2 ? 'is-live' : 'is-gold'} tabular">
            <span class="live-dot"></span>
            <span>الأجهزة المتصلة: ${count} / ${state.maxPlayers}</span>
          </span>
          <button type="button" class="btn btn-ghost btn-sm" data-action="leave-room">
            ${icon('arrowLeft', 15)}
            <span>خروج</span>
          </button>
        </div>

        <div class="room-code-box">
          <span class="field-label">كود غرفة شلتنا — أرسله لكل أصحابك</span>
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

        <div class="field">
          <div class="row-between">
            <span class="field-label">الشلة الموجودة الآن (${count})</span>
            ${isHost ? `
              <div class="count-pills">
                ${[2, 4, 6, 8, 10].map((n) => `
                  <button
                    type="button"
                    class="btn btn-sm ${state.maxPlayers === n ? 'btn-secondary' : 'btn-ghost'} tabular"
                    style="min-height:32px;padding:4px 9px;font-size:0.76rem"
                    data-action="select-max-players"
                    data-count="${n}"
                    title="الحد الأقصى للأجهزة"
                  >${n}</button>
                `).join('')}
              </div>
            ` : ''}
          </div>

          <div class="roster-grid">
            ${state.players.map((p, idx) => `
              <div class="roster-card ${p.isHost ? 'is-host' : ''}">
                <span class="player-dot" style="background:${safeColor(p.color)}">${idx + 1}</span>
                <div style="min-width:0;flex:1">
                  <div style="font-weight:700;font-size:0.9rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">
                    ${escapeHtml(p.name)}
                  </div>
                  <div style="font-size:0.72rem;color:${p.isHost ? 'var(--accent-gold-bright)' : 'var(--status-success)'}">
                    ${p.isHost ? 'قائد الغرفة' : (p.id === state.myId ? 'أنت — متصل' : 'متصل')}
                  </div>
                </div>
                ${state.gameMode === 'teams' ? renderTeamPill(p, isHost) : ''}
                ${isHost && !p.isHost ? `
                  <button
                    type="button"
                    class="icon-btn"
                    style="width:30px;height:30px"
                    data-action="transfer-host"
                    data-player="${escapeHtml(p.id)}"
                    title="نقل القيادة إلى ${escapeHtml(p.name)}"
                    aria-label="نقل القيادة"
                  >${icon('crown', 14)}</button>
                ` : ''}
              </div>
            `).join('')}
          </div>
          ${renderSpectatorStrip(state.spectators)}
          ${state.gameMode === 'teams' && isHost ? `<span style="font-size:0.72rem;color:var(--text-muted)">اضغط على شارة الفريق بجانب أي لاعب لنقله بين الفريق القرمزي والذهبي.</span>` : ''}
        </div>

        ${state.isMostLikely ? `
          <div class="field">
            <span class="field-label">تصنيف «مين فينا؟»</span>
            <div class="grid-2">
              ${MOST_LIKELY_CATS.map((c) => {
                const active = state.mostLikelyCat === c.id;
                return `
                  <button type="button" class="cat-chip ${active ? 'is-selected' : ''}" data-action="select-ml-cat" data-cat="${c.id}" ${!isHost ? 'disabled' : ''}>
                    <span style="color:${active ? '#d8b4fe' : 'var(--text-muted)'}">${icon(c.icon, 16)}</span>
                    <span class="cat-title">${c.title}</span>
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        ` : `
          ${renderCategoryPicker(state.selectedCats, isHost)}
          ${renderGameModePicker(state.gameMode, isHost, 'btn-primary')}
          ${renderDifficultyPicker(state.difficulty, isHost, 'btn-primary')}
        `}
        ${renderTimerPicker(state.customTimerSec, isHost, 'btn-primary')}

        <div class="row-between">
          <span class="field-label">عدد الأسئلة</span>
          <div class="count-pills">
            ${[8, 10, 15, 20].map((n) => `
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
          ${seenCount > 0 ? `
            <div style="display:flex;justify-content:flex-end">
              <button type="button" class="btn btn-ghost btn-sm" data-action="reset-memory">
                ${icon('refresh', 13)}
                <span>تصفير السجل</span>
              </button>
            </div>
          ` : ''}
          <button type="button" class="btn btn-primary" data-action="start-online">
            ${icon('flame', 19)}
            <span>${count >= 2 ? `ابدأ التحدي الآن (${count} أجهزة)` : 'ابدأ وحدك للتجربة (أو انتظر الشلة)'}</span>
          </button>
        ` : `
          <div class="pill ${state.isSpectator ? 'is-violet' : 'is-gold'}" style="justify-content:center;padding:13px;border-radius:14px">
            ${icon(state.isSpectator ? 'eye' : 'sparkles', 16)}
            <span>${state.isSpectator ? 'أنت في وضع الجمهور (مشاهدة وتفاعل حي)' : 'أنت جاهز! بانتظار قائد الغرفة يضغط ابدأ'}</span>
          </div>
        `}
      </div>

      ${count >= 2 ? `
        <div class="reaction-bar" aria-label="إرسال تفاعل للشلة">
          ${REACTIONS.map((r) => `
            <button
              type="button"
              class="reaction-btn"
              data-action="send-reaction"
              data-reaction="${r.id}"
              aria-label="${r.label}"
              title="${r.label}"
              style="color:${r.color}"
            >${icon(r.icon, 19, 2.2)}</button>
          `).join('')}
        </div>
      ` : ''}
      ${state.showVipWheel ? renderVipWheelModal(state) : ''}
    </section>
  `;
}

function renderEnglishLobby(state) {
  const isHost = state.role === 'host';
  const count = state.players.length;
  const seenCount = sessionMemory.getSeenCount();

  return `
    <section class="screen" aria-label="غرفة الأسئلة الأجنبية">
      <div class="panel is-eng stack-md">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:7px">
            <span class="pill is-eng">
              ${icon('globe', 14)}
              <span>English Trivia</span>
            </span>
            <span class="pill is-live tabular">
              <span class="live-dot"></span>
              <span>${count} / ${state.maxPlayers}</span>
            </span>
          </div>
          <button type="button" class="btn btn-ghost btn-sm" data-action="leave-room">
            ${icon('arrowLeft', 15)}
            <span>خروج</span>
          </button>
        </div>

        <div class="room-code-box" style="border-color:rgba(129, 140, 248, 0.35)">
          <span class="field-label">Room Code — كود غرفة English Trivia</span>
          <div class="room-code-digits tabular" style="color:#a5b4fc" aria-label="كود الغرفة ${state.roomCode}">${escapeHtml(state.roomCode)}</div>
          <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px;width:100%">
            <button type="button" class="btn btn-secondary btn-sm" data-action="copy-link">
              ${icon('copy', 15)}
              <span>نسخ الرابط</span>
            </button>
            <button type="button" class="btn btn-ghost btn-sm" data-action="copy-code">
              ${icon('check', 15)}
              <span>نسخ الكود</span>
            </button>
            <button type="button" class="btn btn-eng btn-sm" data-action="share-whatsapp">
              ${icon('share', 15)}
              <span>إرسال واتساب</span>
            </button>
          </div>
        </div>

        <div class="field">
          <span class="field-label">اللاعبون المتصلون (${count})</span>
          <div class="roster-grid">
            ${state.players.map((p, idx) => `
              <div class="roster-card ${p.isHost ? 'is-host' : ''}">
                <span class="player-dot" style="background:${safeColor(p.color)}">${idx + 1}</span>
                <div style="min-width:0;flex:1">
                  <div style="font-weight:700;font-size:0.9rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">
                    ${escapeHtml(p.name)}
                  </div>
                  <div style="font-size:0.72rem;color:${p.isHost ? '#a5b4fc' : 'var(--status-success)'}">
                    ${p.isHost ? 'Host' : (p.id === state.myId ? 'You — Ready' : 'Ready')}
                  </div>
                </div>
                ${state.gameMode === 'teams' ? renderTeamPill(p, isHost) : ''}
                ${isHost && !p.isHost ? `
                  <button type="button" class="icon-btn" style="width:30px;height:30px" data-action="transfer-host" data-player="${escapeHtml(p.id)}" title="نقل القيادة إلى ${escapeHtml(p.name)}" aria-label="نقل القيادة">${icon('crown', 14)}</button>
                ` : ''}
              </div>
            `).join('')}
          </div>
          ${renderSpectatorStrip(state.spectators)}
          ${state.gameMode === 'teams' && isHost ? `<span style="font-size:0.72rem;color:var(--text-muted)">اضغط على شارة الفريق بجانب أي لاعب لتبديل فريقه.</span>` : ''}
        </div>

        <div class="field">
          <span class="field-label">Categories — التصنيفات ${!isHost ? '— يتحكم بها القائد' : ''}</span>
          <div class="grid-2">
            ${ENG_CATEGORIES.map((c) => {
              const active = state.engCat === c.id;
              return `
                <button
                  type="button"
                  class="cat-chip ${active ? 'is-selected is-eng-chip' : ''}"
                  data-action="select-eng-cat"
                  data-cat="${c.id}"
                  ${!isHost ? 'disabled' : ''}
                >
                  <span style="color:${active ? '#a5b4fc' : 'var(--text-muted)'}">${icon(c.icon, 16)}</span>
                  <span class="cat-title">${c.title}</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>

        ${renderGameModePicker(state.gameMode, isHost, 'btn-eng')}
        ${renderDifficultyPicker(state.difficulty, isHost, 'btn-eng')}
        ${renderTimerPicker(state.customTimerSec, isHost, 'btn-eng')}

        <div class="row-between">
          <span class="field-label">عدد الأسئلة</span>
          <div class="count-pills">
            ${[8, 10, 15, 20].map((n) => `
              <button
                type="button"
                class="btn btn-sm ${state.roundCount === n ? 'btn-eng' : 'btn-ghost'} tabular"
                data-action="select-rounds"
                data-rounds="${n}"
                ${!isHost ? 'disabled' : ''}
              >${n}</button>
            `).join('')}
          </div>
        </div>

        ${isHost ? `
          ${seenCount > 0 ? `
            <div style="display:flex;justify-content:flex-end">
              <button type="button" class="btn btn-ghost btn-sm" data-action="reset-memory">
                ${icon('refresh', 13)}
                <span>تصفير السجل</span>
              </button>
            </div>
          ` : ''}
          <button type="button" class="btn btn-eng" data-action="start-online">
            ${icon('zap', 19)}
            <span>${count >= 2 ? `Start Match (${count} devices)` : 'Start English Trivia'}</span>
          </button>
        ` : `
          <div class="pill ${state.isSpectator ? 'is-violet' : 'is-eng'}" style="justify-content:center;padding:13px;border-radius:14px">
            ${icon(state.isSpectator ? 'eye' : 'globe', 16)}
            <span>${state.isSpectator ? 'أنت في وضع الجمهور (مشاهدة وتفاعل حي)' : 'جاهز! بانتظار قائد الغرفة يضغط ابدأ'}</span>
          </div>
        `}
      </div>
    </section>
  `;
}

function renderKidsLobby(state) {
  const isHost = state.role === 'host';
  const count = state.players.length;
  const seenCount = sessionMemory.getSeenCount();

  return `
    <section class="screen" aria-label="غرفة الأطفال التعليمية">
      <div class="panel is-kids stack-md">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:7px">
            <span class="pill is-kids">
              ${icon('smile', 14)}
              <span>قسم الأطفال</span>
            </span>
            <span class="pill is-live tabular">
              <span class="live-dot"></span>
              <span>${count} / ${state.maxPlayers} أبطال</span>
            </span>
          </div>
          <button type="button" class="btn btn-ghost btn-sm" data-action="leave-room">
            ${icon('arrowLeft', 15)}
            <span>خروج</span>
          </button>
        </div>

        <div class="room-code-box" style="border-color:rgba(45, 212, 191, 0.35)">
          <span class="field-label">كود غرفة الأطفال — شاركه مع الإخوة والأصدقاء</span>
          <div class="room-code-digits tabular" style="color:#5eead4" aria-label="كود الغرفة ${state.roomCode}">${escapeHtml(state.roomCode)}</div>
          <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px;width:100%">
            <button type="button" class="btn btn-secondary btn-sm" data-action="copy-link">
              ${icon('copy', 15)}
              <span>نسخ الرابط</span>
            </button>
            <button type="button" class="btn btn-ghost btn-sm" data-action="copy-code">
              ${icon('check', 15)}
              <span>نسخ الكود</span>
            </button>
            <button type="button" class="btn btn-kids btn-sm" data-action="share-whatsapp">
              ${icon('share', 15)}
              <span>إرسال واتساب</span>
            </button>
          </div>
        </div>

        <div class="field">
          <span class="field-label">الأبطال المتواجدون الآن (${count})</span>
          <div class="roster-grid">
            ${state.players.map((p, idx) => `
              <div class="roster-card ${p.isHost ? 'is-host' : ''}">
                <span class="player-dot" style="background:${safeColor(p.color)}">${idx + 1}</span>
                <div style="min-width:0;flex:1">
                  <div style="font-weight:700;font-size:0.9rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">
                    ${escapeHtml(p.name)}
                  </div>
                  <div style="font-size:0.72rem;color:${p.isHost ? '#5eead4' : 'var(--status-success)'}">
                    ${p.isHost ? 'قائد المغامرة' : (p.id === state.myId ? 'أنت — جاهز' : 'جاهز')}
                  </div>
                </div>
                ${state.gameMode === 'teams' ? renderTeamPill(p, isHost) : ''}
                ${isHost && !p.isHost ? `
                  <button type="button" class="icon-btn" style="width:30px;height:30px" data-action="transfer-host" data-player="${escapeHtml(p.id)}" title="نقل القيادة إلى ${escapeHtml(p.name)}" aria-label="نقل القيادة">${icon('crown', 14)}</button>
                ` : ''}
              </div>
            `).join('')}
          </div>
          ${renderSpectatorStrip(state.spectators)}
          ${state.gameMode === 'teams' && isHost ? `<span style="font-size:0.72rem;color:var(--text-muted)">اضغط على شارة الفريق بجانب أي بطل لتبديل فريقه.</span>` : ''}
        </div>

        <div class="field">
          <span class="field-label">أقسام الأطفال التعليمية والألغاز ${!isHost ? '— يتحكم بها القائد' : ''}</span>
          <div class="grid-2">
            ${KIDS_CATEGORIES.map((c) => {
              const active = state.kidsCat === c.id;
              return `
                <button
                  type="button"
                  class="cat-chip ${active ? 'is-selected is-kids-chip' : ''}"
                  data-action="select-kids-cat"
                  data-cat="${c.id}"
                  ${!isHost ? 'disabled' : ''}
                >
                  <span style="color:${active ? '#5eead4' : 'var(--text-muted)'}">${icon(c.icon, 17)}</span>
                  <span class="cat-title">${c.title}</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>

        ${renderGameModePicker(state.gameMode, isHost, 'btn-kids')}
        ${renderDifficultyPicker(state.difficulty, isHost, 'btn-kids')}
        ${renderTimerPicker(state.customTimerSec, isHost, 'btn-kids')}

        <div class="row-between">
          <span class="field-label">عدد الأسئلة</span>
          <div class="count-pills">
            ${[8, 10, 15].map((n) => `
              <button
                type="button"
                class="btn btn-sm ${state.roundCount === n ? 'btn-kids' : 'btn-ghost'} tabular"
                data-action="select-rounds"
                data-rounds="${n}"
                ${!isHost ? 'disabled' : ''}
              >${n}</button>
            `).join('')}
          </div>
        </div>

        ${isHost ? `
          ${seenCount > 0 ? `
            <div style="display:flex;justify-content:flex-end">
              <button type="button" class="btn btn-ghost btn-sm" data-action="reset-memory">
                ${icon('refresh', 13)}
                <span>تصفير السجل</span>
              </button>
            </div>
          ` : ''}
          <button type="button" class="btn btn-kids" data-action="start-online">
            ${icon('sparkles', 19)}
            <span>${count >= 2 ? `ابدأ تحدي الأطفال الآن (${count} أجهزة)` : 'ابدأ المغامرة الآن'}</span>
          </button>
        ` : `
          <div class="pill ${state.isSpectator ? 'is-violet' : 'is-kids'}" style="justify-content:center;padding:13px;border-radius:14px">
            ${icon(state.isSpectator ? 'eye' : 'sparkles', 16)}
            <span>${state.isSpectator ? 'أنت في وضع الجمهور (مشاهدة وتفاعل حي)' : 'أنت جاهز! بانتظار قائد المغامرة يضغط ابدأ'}</span>
          </div>
        `}
      </div>
    </section>
  `;
}

function renderVipLobby(state) {
  const isHost = state.role === 'host';
  const count = state.players.length;
  const seenCount = sessionMemory.getSeenCount();

  return `
    <section class="screen" aria-label="غرفة VIP الخاصة">
      <div class="panel is-vip stack-md">
        <div class="row-between">
          <div style="display:flex;align-items:center;gap:7px">
            <span class="pill is-gold">
              ${icon('crown', 14)}
              <span>غرفة كبار الشخصيات</span>
            </span>
            <span class="pill is-live tabular">
              <span class="live-dot"></span>
              <span>${count} / 8 داخل الغرفة</span>
            </span>
          </div>
          <button type="button" class="btn btn-ghost btn-sm" data-action="leave-room">
            ${icon('arrowLeft', 15)}
            <span>مغادرة</span>
          </button>
        </div>

        ${isHost ? `
          <div class="room-code-box" style="border-color:var(--accent-crimson-border)">
            <span class="field-label">ادعُ أي شخص لغرفتك (يدخل مباشرة بدون الحاجة لكلمة مرور VIP)</span>
            <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px;width:100%">
              <button type="button" class="btn btn-secondary btn-sm" data-action="copy-vip-link">
                ${icon('copy', 15)}
                <span>نسخ رابط دعوة الضيف</span>
              </button>
              <button type="button" class="btn btn-gold btn-sm" data-action="share-vip-whatsapp">
                ${icon('share', 15)}
                <span>إرسال الدعوة واتساب</span>
              </button>
            </div>
          </div>
        ` : ''}

        <div class="field">
          <span class="field-label">أعضاء VIP المتواجدون الآن (${count})</span>
          <div class="roster-grid">
            ${state.players.map((p, idx) => `
              <div class="roster-card ${p.isHost ? 'is-host' : ''}">
                <span class="player-dot" style="background:${safeColor(p.color)}">${idx + 1}</span>
                <div style="min-width:0;flex:1">
                  <div style="font-weight:700;font-size:0.9rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">
                    ${escapeHtml(p.name)}
                  </div>
                  <div style="font-size:0.72rem;color:var(--accent-gold-bright)">
                    ${escapeHtml(p.vipLabel || 'عضو VIP')}
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="segmented" role="tablist" aria-label="نمط جلسة VIP">
          <button
            type="button"
            class="segmented-btn ${state.vipMode !== 'compat' ? 'is-active' : ''}"
            data-action="select-vip-mode"
            data-mode="classic"
            ${!isHost ? 'disabled' : ''}
          >
            ${icon('flame', 15)}
            <span>أسئلة كبار الشخصيات</span>
          </button>
          <button
            type="button"
            class="segmented-btn ${state.vipMode === 'compat' ? 'is-active' : ''}"
            data-action="select-vip-mode"
            data-mode="compat"
            ${!isHost ? 'disabled' : ''}
          >
            ${icon('heart', 15)}
            <span>مقياس توافق الشريكين %</span>
          </button>
        </div>

        ${state.vipMode !== 'compat' ? `
          <div class="field">
            <span class="field-label">أقسام غرفة كبار الشخصيات</span>
            <div class="grid-2">
              ${VIP_VIBES.map((v) => {
                const active = state.vipVibe === v.id;
                return `
                  <button
                    type="button"
                    class="cat-chip ${active ? 'is-selected' : ''}"
                    data-action="select-vip-vibe"
                    data-vibe="${v.id}"
                    ${!isHost ? 'disabled' : ''}
                  >
                    <span style="color:${active ? 'var(--accent-gold-bright)' : 'var(--text-muted)'}">${icon(v.icon, 18)}</span>
                    <span class="cat-title">${v.title}</span>
                  </button>
                `;
              }).join('')}
            </div>
          </div>
          ${isHost ? renderVipCustomQuestionsSection(state) : ''}
        ` : `
          <div class="panel" style="padding:12px;border-color:var(--accent-crimson-border);background:var(--accent-crimson-soft);text-align:center">
            <strong style="color:var(--accent-gold-bright);font-size:0.92rem">مقياس توافق الشريكين 💘</strong>
            <p style="margin:4px 0 0;font-size:0.78rem;color:var(--text-secondary)">يجيب كل شريك بسرّية عن نفس الأسئلة وتنكشف نسبة التوافق الحقيقية بينكما في النهاية!</p>
          </div>
        `}

        <button type="button" class="btn btn-secondary" data-action="open-vip-wheel">
          ${icon('wheel', 18)}
          <span>عجلة الجرأة والأحكام السوداوية (VIP)</span>
        </button>

        ${renderTimerPicker(state.customTimerSec, isHost, 'btn-gold')}

        <div class="row-between">
          <span class="field-label">عدد الأسئلة</span>
          <div class="count-pills">
            ${[8, 10, 15, 20].map((n) => `
              <button
                type="button"
                class="btn btn-sm ${state.roundCount === n ? 'btn-gold' : 'btn-ghost'} tabular"
                data-action="select-rounds"
                data-rounds="${n}"
                ${!isHost ? 'disabled' : ''}
              >${n}</button>
            `).join('')}
          </div>
        </div>

        ${isHost ? `
          ${seenCount > 0 ? `
            <div style="display:flex;justify-content:flex-end">
              <button type="button" class="btn btn-ghost btn-sm" data-action="reset-memory">
                ${icon('refresh', 13)}
                <span>تصفير السجل</span>
              </button>
            </div>
          ` : ''}
          <button type="button" class="btn btn-gold" data-action="start-online">
            ${icon('flame', 19)}
            <span>${count >= 2 ? `ابدأ جلسة VIP الآن (${count} أعضاء)` : 'ابدأ وحدك للتجربة (أو انتظر دخول VIP آخر)'}</span>
          </button>
        ` : `
          <div class="pill ${state.isSpectator ? 'is-violet' : 'is-gold'}" style="justify-content:center;padding:13px;border-radius:14px">
            ${icon(state.isSpectator ? 'eye' : 'crown', 16)}
            <span>${state.isSpectator ? 'أنت في وضع الجمهور (مشاهدة وتفاعل حي)' : 'أنت داخل غرفة VIP — بانتظار بدء الجلسة'}</span>
          </div>
        `}
      </div>

      ${count >= 2 ? `
        <div class="reaction-bar" aria-label="تفاعلات غرفة VIP">
          ${REACTIONS.map((r) => `
            <button
              type="button"
              class="reaction-btn"
              data-action="send-reaction"
              data-reaction="${r.id}"
              aria-label="${r.label}"
              title="${r.label}"
              style="color:${r.color}"
            >${icon(r.icon, 19, 2.2)}</button>
          `).join('')}
        </div>
      ` : ''}
      ${state.showVipWheel ? renderVipWheelModal(state) : ''}
    </section>
  `;
}
