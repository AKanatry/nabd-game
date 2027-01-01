// Click actions for settings screens, dispatched from main.js
import { soundFx } from '../engine/soundFx.js';
import { gameStore } from '../engine/gameStore.js';
import { applyTheme } from '../engine/themeManager.js';
import { showToast } from '../ui/effects.js';
import { deletePack, encodePack, loadPacks, savePack } from '../engine/userPacks.js';
import { clearGroupHistory } from '../engine/groupHistory.js';
import { reportQuestionServer } from '../engine/vipClient.js';
import { cacheAppShell, downloadForOffline } from '../engine/offline.js';
import { sessionMemory } from '../engine/sessionMemory.js';

import { applyFontSize } from '../engine/fontSize.js';

export const actions = new Set(['toggle-mute', 'open-settings-modal', 'close-settings-modal', 'close-settings-modal-bg', 'set-settings-tab', 'open-theme-modal', 'close-theme-modal', 'close-theme-modal-bg', 'select-theme', 'open-stats-modal', 'close-stats-modal', 'close-stats-modal-bg', 'select-pack', 'edit-pack', 'edit-pack-question', 'set-font-size', 'delete-pack', 'remove-pack-question', 'share-pack', 'clear-group-history', 'report-question', 'offline-download', 'reset-memory']);

export async function handle({ action, btn, e, s }, ctx) {
  const { copyText, render } = ctx;
  if (action === 'toggle-mute') {
    soundFx.toggleMute();
    render();
  } else if (action === 'open-settings-modal') {
    soundFx.tap();
    gameStore.setState({ showSettingsModal: true, settingsTab: 'theme' });
  } else if (action === 'close-settings-modal' || (action === 'close-settings-modal-bg' && e.target === btn)) {
    gameStore.setState({ showSettingsModal: false, showThemeModal: false, showStatsModal: false });
  } else if (action === 'set-settings-tab') {
    soundFx.tap();
    gameStore.setState({ settingsTab: ['stats', 'group', 'packs'].includes(btn.dataset.tab) ? btn.dataset.tab : 'theme' });
  } else if (action === 'open-theme-modal') {
    soundFx.tap();
    gameStore.setState({ showSettingsModal: true, settingsTab: 'theme' });
  } else if (action === 'close-theme-modal' || (action === 'close-theme-modal-bg' && e.target === btn)) {
    gameStore.setState({ showSettingsModal: false, showThemeModal: false });
  } else if (action === 'select-theme') {
    soundFx.pop();
    const chosen = applyTheme(btn.dataset.theme);
    gameStore.setState({ activeTheme: chosen });
    showToast('تم تغيير مظهر شلتنا بنجاح', 'gold');
  } else if (action === 'open-stats-modal') {
    soundFx.tap();
    gameStore.setState({ showSettingsModal: true, settingsTab: 'stats' });
  } else if (action === 'close-stats-modal' || (action === 'close-stats-modal-bg' && e.target === btn)) {
    gameStore.setState({ showSettingsModal: false, showStatsModal: false });
  } else if (action === 'select-pack') {
    soundFx.tap();
    gameStore.setState({ activePackId: s.activePackId === btn.dataset.id ? '' : btn.dataset.id });
  } else if (action === 'edit-pack') {
    soundFx.tap();
    gameStore.setState({ editingPackId: btn.dataset.id || '', editingQuestion: -1 });
  } else if (action === 'delete-pack') {
    if (!window.confirm('حذف هذه الحزمة نهائياً؟')) return;
    deletePack(btn.dataset.id);
    gameStore.setState({ activePackId: '', editingPackId: '' });
  } else if (action === 'edit-pack-question') {
    soundFx.tap();
    const index = Number(btn.dataset.index);
    const q = loadPacks().find((p) => p.id === s.editingPackId)?.questions[index];
    if (!q) return;
    gameStore.setState({ editingQuestion: index });
    // Fill after the render so the draft preservation does not put the old text back
    const values = { 'pack-q-text': q.text, 'pack-q-answer': q.answer, 'pack-q-w1': q.wrong[0], 'pack-q-w2': q.wrong[1], 'pack-q-w3': q.wrong[2] };
    for (const [id, value] of Object.entries(values)) {
      const field = document.getElementById(id);
      if (field) field.value = value || '';
    }
    document.getElementById('pack-q-text')?.focus();
  } else if (action === 'set-font-size') {
    soundFx.tap();
    applyFontSize(btn.dataset.size);
    render();
  } else if (action === 'remove-pack-question') {
    const pack = loadPacks().find((p) => p.id === s.editingPackId);
    if (!pack) return;
    pack.questions.splice(Number(btn.dataset.index), 1);
    gameStore.state.editingQuestion = -1;
    savePack(pack);
    gameStore.setState({});
  } else if (action === 'share-pack') {
    const pack = loadPacks().find((p) => p.id === btn.dataset.id);
    if (!pack) return;
    const url = new URL(window.location.pathname, window.location.origin);
    url.hash = `pack=${encodePack(pack)}`;
    await copyText(url.toString(), 'تم نسخ رابط الحزمة — أرسله للشلة');
  } else if (action === 'clear-group-history') {
    if (!window.confirm('تصفير سجل الشلة على هذا الجهاز؟')) return;
    clearGroupHistory();
    gameStore.setState({});
  } else if (action === 'report-question') {
    const q = gameStore.currentQuestion;
    if (!q || s.reportedQuestions.includes(q.id)) return;
    soundFx.tap();
    try {
      await reportQuestionServer({ id: q.id, text: q.text, answer: q.answer || '' });
      gameStore.setState({ reportedQuestions: [...s.reportedQuestions, q.id] });
      showToast('شكراً، وصلنا بلاغك عن السؤال', 'gold');
    } catch (err) {
      showToast(err.message, 'error');
    }
  } else if (action === 'offline-download') {
    soundFx.tap();
    showToast('جارٍ تحميل الأسئلة للعب بدون إنترنت...', 'gold');
    const res = await downloadForOffline();
    await cacheAppShell();
    showToast(res.ok ? 'جاهز! اللعب على نفس الجهاز يعمل بدون إنترنت' : 'تعذر تحميل بعض الملفات — حاول مجدداً', res.ok ? 'gold' : 'error');
  } else if (action === 'reset-memory') {
    soundFx.tap();
    sessionMemory.reset();
    showToast('تم تصفير سجل الأسئلة — كل البنوك مفتوحة من جديد!', 'gold');
    render();
  }
}
