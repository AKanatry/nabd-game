import { soundFx } from '../engine/soundFx.js';
import { gameStore } from '../engine/gameStore.js';
import { applyTheme } from '../engine/themeManager.js';
import { applyFontSize } from '../engine/fontSize.js';
import { deletePack, encodePack, loadPacks, savePack } from '../engine/userPacks.js';
import { clearGroupHistory } from '../engine/groupHistory.js';
import { reportQuestionServer } from '../engine/vipClient.js';
import { cacheAppShell, downloadForOffline } from '../engine/offline.js';
import { toggleVibration } from '../engine/device.js';
import { promptInstall } from '../engine/install.js';
import { sessionMemory } from '../engine/sessionMemory.js';
import { copyText } from '../engine/share.js';
import { showToast } from '../ui/effects.js';
import { closers } from './shared.js';

const TABS = ['theme', 'stats', 'group', 'packs'];
// Settings kept outside the store (sound, text size, packs) still need the screen to be redrawn
const redraw = () => gameStore.setState({});

function openSettings(tab) {
  soundFx.tap();
  gameStore.setState({ showSettingsModal: true, settingsTab: tab });
}

export const actions = {
  'toggle-mute': () => {
    soundFx.toggleMute();
    redraw();
  },
  'open-settings-modal': () => openSettings('theme'),
  'open-stats-modal': () => openSettings('stats'),
  ...closers('settings-modal', () => gameStore.setState({ showSettingsModal: false })),
  'set-settings-tab': ({ btn }) => openSettings(TABS.includes(btn.dataset.tab) ? btn.dataset.tab : 'theme'),
  'install-pwa': promptInstall,

  'select-theme': ({ btn }) => {
    soundFx.pop();
    gameStore.setState({ activeTheme: applyTheme(btn.dataset.theme) });
    showToast('تم تغيير مظهر شلتنا بنجاح', 'gold');
  },
  'toggle-vibration': () => {
    toggleVibration();
    redraw();
  },
  'set-font-size': ({ btn }) => {
    soundFx.tap();
    applyFontSize(btn.dataset.size);
    redraw();
  },

  'select-pack': ({ btn, s }) => {
    soundFx.tap();
    gameStore.setState({ activePackId: s.activePackId === btn.dataset.id ? '' : btn.dataset.id });
  },
  'edit-pack': ({ btn }) => {
    soundFx.tap();
    gameStore.setState({ editingPackId: btn.dataset.id || '', editingQuestion: -1 });
  },
  'delete-pack': ({ btn }) => {
    if (!window.confirm('حذف هذه الحزمة نهائياً؟')) return;
    deletePack(btn.dataset.id);
    gameStore.setState({ activePackId: '', editingPackId: '' });
  },
  'edit-pack-question': ({ btn, s }) => {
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
  },
  'remove-pack-question': ({ btn, s }) => {
    const pack = loadPacks().find((p) => p.id === s.editingPackId);
    if (!pack) return;
    pack.questions.splice(Number(btn.dataset.index), 1);
    savePack(pack);
    gameStore.setState({ editingQuestion: -1 });
  },
  'share-pack': ({ btn }) => {
    const pack = loadPacks().find((p) => p.id === btn.dataset.id);
    if (!pack) return undefined;
    const url = new URL(window.location.pathname, window.location.origin);
    url.hash = `pack=${encodePack(pack)}`;
    return copyText(url.toString(), 'تم نسخ رابط الحزمة — أرسله للشلة');
  },

  'clear-group-history': () => {
    if (!window.confirm('تصفير سجل الشلة على هذا الجهاز؟')) return;
    clearGroupHistory();
    redraw();
  },
  'reset-memory': () => {
    soundFx.tap();
    sessionMemory.reset();
    showToast('تم تصفير سجل الأسئلة — كل البنوك مفتوحة من جديد!', 'gold');
    redraw();
  },
  'report-question': async ({ s }) => {
    const q = gameStore.currentQuestion;
    if (!q || s.reportedQuestions.includes(q.id)) return;
    soundFx.tap();
    sessionMemory.markReported(q.id);
    try {
      await reportQuestionServer({ id: q.id, text: q.text, answer: q.answer || '' });
      gameStore.setState({ reportedQuestions: [...gameStore.state.reportedQuestions, q.id] });
      showToast('شكراً، وصلنا بلاغك ولن يظهر السؤال لك مجدداً', 'gold');
    } catch (err) {
      showToast(err.message, 'error');
    }
  },
  'offline-download': async () => {
    soundFx.tap();
    showToast('جارٍ تحميل الأسئلة للعب بدون إنترنت...', 'gold');
    const res = await downloadForOffline();
    await cacheAppShell();
    showToast(res.ok ? 'جاهز! اللعب على نفس الجهاز يعمل بدون إنترنت' : 'تعذر تحميل بعض الملفات — حاول مجدداً', res.ok ? 'gold' : 'error');
  },
};
