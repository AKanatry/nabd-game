// Settings tabs for the group leaderboard and user question packs
import { getLeaderboard } from '../engine/groupHistory.js';
import { loadPacks, MIN_PLAYABLE_QUESTIONS, MAX_PACK_QUESTIONS } from '../engine/userPacks.js';
import { icon } from './icons.js';
import { escapeHtml } from './effects.js';

export function renderGroupTab() {
  const rows = getLeaderboard();
  if (!rows.length) {
    return '<p class="hero-sub" style="text-align:center;margin:0">العبوا جولة بلاعبين أو أكثر ليظهر ترتيب الشلة هنا.</p>';
  }
  return `
    <div class="stack-xs">
      ${rows.slice(0, 15).map((r, i) => `
        <div class="row-between" style="padding:8px 12px;border-radius:12px;background:var(--bg-surface);border:1px solid var(--border-subtle)">
          <strong>${i + 1}. ${escapeHtml(r.name)}</strong>
          <span class="tabular" style="font-size:0.8rem;color:var(--text-muted)">فاز ${r.wins} من ${r.played} • ${r.points} نقطة</span>
        </div>
      `).join('')}
      <button type="button" class="btn btn-ghost btn-sm" data-action="clear-group-history">تصفير سجل الشلة</button>
    </div>
  `;
}

export function renderPacksTab(state) {
  const packs = loadPacks();
  const editing = packs.find((p) => p.id === state.editingPackId);
  if (editing) {
    return `
      <div class="stack-sm">
        <div class="row-between">
          <strong>${escapeHtml(editing.name)} (${editing.questions.length}/${MAX_PACK_QUESTIONS})</strong>
          <button type="button" class="btn btn-ghost btn-sm" data-action="edit-pack" data-id="">رجوع</button>
        </div>
        ${editing.questions.map((q, i) => `
          <div class="row-between" style="gap:8px">
            <span style="font-size:0.82rem;flex:1">${escapeHtml(q.text)} — <b>${escapeHtml(q.answer)}</b></span>
            <button type="button" class="btn btn-ghost btn-sm" data-action="edit-pack-question" data-index="${i}">تعديل</button>
            <button type="button" class="icon-btn" data-action="remove-pack-question" data-index="${i}" aria-label="حذف السؤال">${icon('close', 14)}</button>
          </div>
        `).join('')}
        <form class="stack-xs" data-form="pack-question">
          <span class="field-label">${state.editingQuestion >= 0 ? `تعديل السؤال ${state.editingQuestion + 1}` : 'سؤال جديد'}</span>
          <input id="pack-q-text" class="input" maxlength="200" placeholder="السؤال" required />
          <input id="pack-q-answer" class="input" maxlength="80" placeholder="الإجابة الصحيحة" required />
          <div class="bc-pack-wrongs">
          <input id="pack-q-w1" class="input" maxlength="80" placeholder="إجابة خاطئة" required />
          <input id="pack-q-w2" class="input" maxlength="80" placeholder="خاطئة 2 (اختياري)" />
          <input id="pack-q-w3" class="input" maxlength="80" placeholder="خاطئة 3 (اختياري)" />
          </div>
          <button type="submit" class="btn btn-primary btn-sm">${state.editingQuestion >= 0 ? 'احفظ التعديل' : 'أضف السؤال'}</button>
        </form>
      </div>
    `;
  }
  return `
    <div class="stack-sm">
      <p class="hero-sub" style="margin:0">اكتبوا أسئلة عن أصحابكم. تظهر الحزمة تحت التصنيفات عندما يكون فيها ${MIN_PLAYABLE_QUESTIONS} أسئلة على الأقل.</p>
      ${packs.map((p) => `
        <div class="row-between" style="gap:6px">
          <strong style="flex:1;font-size:0.9rem">${escapeHtml(p.name)} <span class="tabular" style="color:var(--text-muted)">(${p.questions.length})</span></strong>
          <button type="button" class="btn btn-secondary btn-sm" data-action="edit-pack" data-id="${escapeHtml(p.id)}">تعديل</button>
          <button type="button" class="btn btn-ghost btn-sm" data-action="share-pack" data-id="${escapeHtml(p.id)}">مشاركة</button>
          <button type="button" class="icon-btn" data-action="delete-pack" data-id="${escapeHtml(p.id)}" aria-label="حذف الحزمة">${icon('close', 14)}</button>
        </div>
      `).join('')}
      <form style="display:flex;gap:8px" data-form="new-pack">
        <input id="pack-name" class="input" style="flex:1" maxlength="30" placeholder="اسم حزمة جديدة" required />
        <button type="submit" class="btn btn-gold btn-sm">إنشاء</button>
      </form>
    </div>
  `;
}
