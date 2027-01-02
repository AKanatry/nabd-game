import { VIP_VIBES } from '../data/qVip.js';
import { KIDS_CATEGORIES } from '../data/qKids.js';
import { ENG_CATEGORIES } from '../data/qEnglish.js';
import { MOST_LIKELY_CATS } from '../data/qMostLikely.js';
import { sessionMemory } from '../engine/sessionMemory.js';
import {
  renderCategoryPicker,
  renderDifficultyPicker,
  renderGameModePicker,
  renderRoundsPicker,
  renderTimerPicker,
} from './screenHome.js';
import {
  renderBoardingPassTicket,
  renderConsoleTopBar,
  renderRosterCapacityCard,
  renderStickyFooter,
} from './consoleUi.js';
import { renderSpyLobby } from './screenSpy.js';
import { renderTabooLobby } from './screenTaboo.js';
import { renderVipCustomQuestionsSection, renderVipWheelModal } from './screenVipTools.js';
import { REACTIONS, icon } from './icons.js';
import { escapeHtml } from './effects.js';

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

function renderLobbyReactionBar(count, label = 'إرسال تفاعل للشلة') {
  if (count < 2) return '';
  return `
    <div class="reaction-bar" aria-label="${escapeHtml(label)}">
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
  `;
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
  const isMl = Boolean(state.isMostLikely);
  const modeClass = isMl ? 'mode-ml' : 'mode-main';

  return `
    <section class="screen ${modeClass}" aria-label="غرفة شلتنا">
      <div class="panel bc-console-panel stack-md">
        ${renderConsoleTopBar({
          modeLabel: isMl ? 'مين فينا؟' : 'غرفة شلتنا',
          modeIcon: isMl ? 'users' : 'flame',
          pillClass: isMl ? 'is-violet' : 'is-crimson',
          countText: `${count} / ${state.maxPlayers}`,
          seenCount,
          isHost,
        })}

        ${renderBoardingPassTicket({
          code: state.roomCode,
          techLabel: 'كود الغرفة',
          caption: 'شارك الكود أو رابط الدعوة مع الشلة',
        })}

        ${renderRosterCapacityCard({
          players: state.players,
          maxPlayers: state.maxPlayers,
          myId: state.myId,
          isHost,
          showCapacity: true,
          gameMode: state.gameMode,
          spectators: state.spectators,
          teamPillFn: state.gameMode === 'teams' ? (p) => renderTeamPill(p, isHost) : null,
        })}

        ${isMl ? `
          <div class="field">
            <div class="bc-cat-head">
              <span class="field-label">تصنيف «مين فينا؟»</span>
            </div>
            <div class="bc-cat-grid is-compact-3">
              ${MOST_LIKELY_CATS.map((c) => {
                const active = state.mostLikelyCat === c.id;
                return `
                  <button type="button" class="cat-chip ${active ? 'is-selected' : ''}" data-action="select-ml-cat" data-cat="${c.id}" ${!isHost ? 'disabled' : ''}>
                    <span class="bc-cat-check" aria-hidden="true"></span>
                    <span style="color:${active ? 'var(--tint-violet)' : 'var(--text-muted)'}">${icon(c.icon, 15)}</span>
                    <span class="cat-title">${c.title}</span>
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        ` : `
          ${renderCategoryPicker(state.selectedCats, isHost)}
          ${renderGameModePicker(state.gameMode, isHost)}
          ${renderDifficultyPicker(state.difficulty, isHost)}
        `}

        <div class="bc-settings-pair">
          ${renderTimerPicker(state.customTimerSec, isHost)}
          ${renderRoundsPicker(state.roundCount, isHost, [8, 10, 15, 20])}
        </div>

        ${isHost ? renderStickyFooter({
          ctaHtml: `
            <button type="button" class="btn btn-primary bc-sticky-cta" data-action="start-online">
              ${icon('flame', 18)}
              <span>${count >= 2 ? `ابدأ التحدي (${count} أجهزة) ←` : 'ابدأ التحدي ←'}</span>
            </button>
          `,
          helperText: count < 2 ? 'أو انتظر انضمام الشلة عبر الكود أعلاه' : '',
        }) : renderStickyFooter({
          ctaHtml: `
            <div class="pill ${state.isSpectator ? 'is-violet' : 'is-gold'}" style="width:100%;justify-content:center;padding:12px;border-radius:12px">
              ${icon(state.isSpectator ? 'eye' : 'sparkles', 16)}
              <span>${state.isSpectator ? 'أنت في وضع الجمهور (مشاهدة وتفاعل حي)' : 'أنت جاهز! بانتظار قائد الغرفة يضغط ابدأ'}</span>
            </div>
          `,
        })}
      </div>

      ${renderLobbyReactionBar(count, 'إرسال تفاعل للشلة')}
      ${state.showVipWheel ? renderVipWheelModal(state) : ''}
    </section>
  `;
}

function renderEnglishLobby(state) {
  const isHost = state.role === 'host';
  const count = state.players.length;
  const seenCount = sessionMemory.getSeenCount();

  return `
    <section class="screen mode-eng" aria-label="غرفة الأسئلة الأجنبية">
      <div class="panel bc-console-panel is-eng stack-md">
        ${renderConsoleTopBar({
          modeLabel: 'English Trivia',
          modeIcon: 'globe',
          pillClass: 'is-eng',
          countText: `${count} / ${state.maxPlayers}`,
          seenCount,
          isHost,
        })}

        ${renderBoardingPassTicket({
          code: state.roomCode,
          techLabel: 'كود الغرفة',
          caption: 'Share code or invite link',
        })}

        ${renderRosterCapacityCard({
          players: state.players,
          maxPlayers: state.maxPlayers,
          myId: state.myId,
          isHost,
          showCapacity: true,
          gameMode: state.gameMode,
          spectators: state.spectators,
          title: 'اللاعبون المتصلون',
          emptyText: 'Waiting for player...',
          roleLabelFn: (p) => ({
            text: p.isHost ? 'Host' : (p.id === state.myId ? 'You — Ready' : 'Ready'),
            color: p.isHost ? 'var(--tint-blue)' : 'var(--tint-green)',
          }),
          teamPillFn: state.gameMode === 'teams' ? (p) => renderTeamPill(p, isHost) : null,
        })}

        <div class="field">
          <div class="bc-cat-head">
            <span class="field-label">Categories — التصنيفات ${!isHost ? '— يتحكم بها القائد' : ''}</span>
          </div>
          <div class="bc-cat-grid is-compact-3">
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
                  <span class="bc-cat-check" aria-hidden="true"></span>
                  <span style="color:${active ? 'var(--tint-blue)' : 'var(--text-muted)'}">${icon(c.icon, 14)}</span>
                  <span class="cat-title">${c.title}</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>

        ${renderGameModePicker(state.gameMode, isHost)}
        ${renderDifficultyPicker(state.difficulty, isHost)}

        <div class="bc-settings-pair">
          ${renderTimerPicker(state.customTimerSec, isHost)}
          ${renderRoundsPicker(state.roundCount, isHost, [8, 10, 15, 20])}
        </div>

        ${isHost ? renderStickyFooter({
          ctaHtml: `
            <button type="button" class="btn btn-eng bc-sticky-cta" data-action="start-online">
              ${icon('zap', 18)}
              <span>${count >= 2 ? `Start Match (${count}) ←` : 'ابدأ التحدي ←'}</span>
            </button>
          `,
          helperText: count < 2 ? 'أو انتظر انضمام بقية اللاعبين' : '',
        }) : renderStickyFooter({
          ctaHtml: `
            <div class="pill ${state.isSpectator ? 'is-violet' : 'is-eng'}" style="width:100%;justify-content:center;padding:12px;border-radius:12px">
              ${icon(state.isSpectator ? 'eye' : 'globe', 16)}
              <span>${state.isSpectator ? 'أنت في وضع الجمهور (مشاهدة وتفاعل حي)' : 'جاهز! بانتظار قائد الغرفة يضغط ابدأ'}</span>
            </div>
          `,
        })}
      </div>
    </section>
  `;
}

function renderKidsLobby(state) {
  const isHost = state.role === 'host';
  const count = state.players.length;
  const seenCount = sessionMemory.getSeenCount();

  return `
    <section class="screen mode-kids" aria-label="غرفة الأطفال التعليمية">
      <div class="panel bc-console-panel is-kids stack-md">
        ${renderConsoleTopBar({
          modeLabel: 'قسم الأطفال',
          modeIcon: 'smile',
          pillClass: 'is-kids',
          countText: `${count} / ${state.maxPlayers}`,
          seenCount,
          isHost,
        })}

        ${renderBoardingPassTicket({
          code: state.roomCode,
          techLabel: 'كود الغرفة',
          caption: 'شارك الكود مع الإخوة والأصدقاء',
        })}

        ${renderRosterCapacityCard({
          players: state.players,
          maxPlayers: state.maxPlayers,
          myId: state.myId,
          isHost,
          showCapacity: true,
          gameMode: state.gameMode,
          spectators: state.spectators,
          title: 'الأبطال المتصلون',
          emptyText: 'بانتظار بطل...',
          roleLabelFn: (p) => ({
            text: p.isHost ? 'قائد المغامرة' : (p.id === state.myId ? 'أنت — جاهز' : 'جاهز'),
            color: p.isHost ? 'var(--tint-yellow)' : 'var(--tint-green)',
          }),
          teamPillFn: state.gameMode === 'teams' ? (p) => renderTeamPill(p, isHost) : null,
        })}

        <div class="field">
          <div class="bc-cat-head">
            <span class="field-label">أقسام الأطفال التعليمية ${!isHost ? '— يتحكم بها القائد' : ''}</span>
          </div>
          <div class="bc-cat-grid is-compact-3">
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
                  <span class="bc-cat-check" aria-hidden="true"></span>
                  <span style="color:${active ? 'var(--tint-yellow)' : 'var(--text-muted)'}">${icon(c.icon, 15)}</span>
                  <span class="cat-title">${c.title}</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>

        ${renderGameModePicker(state.gameMode, isHost)}
        ${renderDifficultyPicker(state.difficulty, isHost)}

        <div class="bc-settings-pair">
          ${renderTimerPicker(state.customTimerSec, isHost)}
          ${renderRoundsPicker(state.roundCount, isHost, [8, 10, 15])}
        </div>

        ${isHost ? renderStickyFooter({
          ctaHtml: `
            <button type="button" class="btn btn-kids bc-sticky-cta" data-action="start-online">
              ${icon('sparkles', 18)}
              <span>${count >= 2 ? `ابدأ المغامرة (${count} أبطال) ←` : 'ابدأ التحدي ←'}</span>
            </button>
          `,
          helperText: count < 2 ? 'أو انتظر انضمام بقية الأبطال' : '',
        }) : renderStickyFooter({
          ctaHtml: `
            <div class="pill ${state.isSpectator ? 'is-violet' : 'is-kids'}" style="width:100%;justify-content:center;padding:12px;border-radius:12px">
              ${icon(state.isSpectator ? 'eye' : 'sparkles', 16)}
              <span>${state.isSpectator ? 'أنت في وضع الجمهور (مشاهدة وتفاعل حي)' : 'أنت جاهز! بانتظار قائد المغامرة يضغط ابدأ'}</span>
            </div>
          `,
        })}
      </div>
    </section>
  `;
}

function renderVipLobby(state) {
  const isHost = state.role === 'host';
  const count = state.players.length;
  const seenCount = sessionMemory.getSeenCount();

  return `
    <section class="screen mode-vip" aria-label="غرفة VIP الخاصة">
      <div class="panel bc-console-panel is-vip stack-md">
        ${renderConsoleTopBar({
          modeLabel: 'غرفة كبار الشخصيات',
          modeIcon: 'crown',
          pillClass: 'is-gold',
          countText: `${count} / 8`,
          seenCount,
          isHost,
          leaveLabel: 'مغادرة',
        })}

        ${isHost ? renderBoardingPassTicket({
          isVip: true,
          techLabel: 'دعوة خاصة',
          caption: 'يدخل ضيفك مباشرة بدون كلمة مرور VIP',
          copyLinkAction: 'copy-vip-link',
          copyLinkLabel: 'نسخ رابط دعوة الضيف',
          whatsappAction: 'share-vip-whatsapp',
          whatsappLabel: 'إرسال الدعوة واتساب',
        }) : ''}

        ${renderRosterCapacityCard({
          players: state.players,
          maxPlayers: 8,
          myId: state.myId,
          isHost,
          showCapacity: false,
          spectators: state.spectators,
          title: 'أعضاء VIP المتواجدون',
          emptyText: 'بانتظار ضيف VIP...',
          allowTransferHost: false,
          roleLabelFn: (p) => ({
            text: p.vipLabel || 'عضو VIP',
            color: 'var(--accent-gold-bright)',
          }),
        })}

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
            <div class="bc-cat-head">
              <span class="field-label">أقسام غرفة كبار الشخصيات</span>
            </div>
            <div class="bc-cat-grid is-compact-3">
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
                    <span class="bc-cat-check" aria-hidden="true"></span>
                    <span style="color:${active ? 'var(--accent-gold-bright)' : 'var(--text-muted)'}">${icon(v.icon, 16)}</span>
                    <span class="cat-title">${v.title}</span>
                  </button>
                `;
              }).join('')}
            </div>
          </div>
          ${isHost ? renderVipCustomQuestionsSection(state) : ''}
        ` : `
          <div class="bc-ticket-card" style="text-align:center">
            <span class="bc-tech-label" style="margin-bottom:4px">وضع التوافق</span>
            <div style="color:var(--accent-gold-bright);font-weight:800;font-size:0.94rem">مقياس توافق الشريكين 💘</div>
            <p style="margin:4px 0 0;font-size:0.78rem;color:var(--text-secondary)">يجيب كل شريك بسرّية عن نفس الأسئلة وتنكشف نسبة التوافق الحقيقية بينكما في النهاية!</p>
          </div>
        `}

        <button type="button" class="btn btn-secondary btn-sm" style="width:100%" data-action="open-vip-wheel">
          ${icon('wheel', 17)}
          <span>عجلة الجرأة والأحكام (VIP)</span>
        </button>

        <div class="bc-settings-pair">
          ${renderTimerPicker(state.customTimerSec, isHost)}
          ${renderRoundsPicker(state.roundCount, isHost, [8, 10, 15, 20])}
        </div>

        ${isHost ? renderStickyFooter({
          ctaHtml: `
            <button type="button" class="btn btn-gold bc-sticky-cta" data-action="start-online">
              ${icon('flame', 18)}
              <span>${count >= 2 ? `ابدأ جلسة VIP (${count}) ←` : 'ابدأ التحدي ←'}</span>
            </button>
          `,
          helperText: count < 2 ? 'أو أرسل رابط الضيف ليدخل مباشرة' : '',
        }) : renderStickyFooter({
          ctaHtml: `
            <div class="pill ${state.isSpectator ? 'is-violet' : 'is-gold'}" style="width:100%;justify-content:center;padding:12px;border-radius:12px">
              ${icon(state.isSpectator ? 'eye' : 'crown', 16)}
              <span>${state.isSpectator ? 'أنت في وضع الجمهور (مشاهدة وتفاعل حي)' : 'أنت داخل غرفة VIP — بانتظار بدء الجلسة'}</span>
            </div>
          `,
        })}
      </div>

      ${renderLobbyReactionBar(count, 'تفاعلات غرفة VIP')}
      ${state.showVipWheel ? renderVipWheelModal(state) : ''}
    </section>
  `;
}
