// Form submissions, keyed by data-form
import { soundFx } from '../engine/soundFx.js';
import { gameStore } from '../engine/gameStore.js';
import { peerRoom } from '../engine/peerRoom.js';
import { pickAnswer } from '../engine/roundFlow.js';
import { enterVip, joinVipAsGuest } from '../engine/vipSession.js';
import { loadPacks, savePack } from '../engine/userPacks.js';
import { parseNumberAnswer } from '../shared/scoring.js';
import { showToast } from '../ui/effects.js';

const MAX_CUSTOM_QUESTIONS = 3;
const MAX_VIP_QUESTIONS = 10;
const read = (form, selector) => (form.querySelector(selector)?.value || '').trim();

export const forms = {
  'open-answer': (form) => {
    const input = form.querySelector('#open-answer-input');
    let value = read(form, '#open-answer-input');
    let problem = value ? '' : 'اكتب إجابتك أولاً';
    if (value && gameStore.currentQuestion?.type === 'number') {
      const number = parseNumberAnswer(value);
      if (number === null) problem = 'اكتب رقماً فقط';
      else value = String(number);
    }
    if (problem) {
      showToast(problem, 'error');
      input?.focus();
      return;
    }
    pickAnswer(value);
  },

  'vip-enter': (form) => enterVip(read(form, '#vip-name-input'), read(form, '#vip-pass-input')),
  'vip-guest-join': (form) => joinVipAsGuest(read(form, '#vip-guest-name-input')),
  'vip-custom-q': (form) => {
    const text = read(form, '#vip-custom-q-input').slice(0, 140);
    const list = gameStore.state.vipCustomQuestions || [];
    if (!text || list.length >= MAX_VIP_QUESTIONS) return;
    form.reset();
    gameStore.setState({
      vipCustomQuestions: [...list, { id: `vip-cust-${Date.now()}`, type: 'open', text, placeholder: 'اكتب إجابتك بصراحة...', art: 'candle' }],
    });
    soundFx.pop();
    showToast(`تمت إضافة سؤالك الخاص للجلسة (${list.length + 1}/${MAX_VIP_QUESTIONS})`, 'gold');
  },

  'new-pack': (form) => {
    const created = savePack({ name: read(form, '#pack-name'), questions: [] });
    if (created) gameStore.setState({ editingPackId: created.id });
    else showToast('وصلت للحد الأقصى من الحزم', 'error');
  },
  'pack-question': (form) => {
    const { editingPackId, editingQuestion } = gameStore.state;
    const pack = loadPacks().find((p) => p.id === editingPackId);
    if (!pack) return;
    const question = {
      text: read(form, '#pack-q-text'),
      answer: read(form, '#pack-q-answer'),
      wrong: ['#pack-q-w1', '#pack-q-w2', '#pack-q-w3'].map((id) => read(form, id)).filter(Boolean),
    };
    const questions = [...pack.questions];
    if (editingQuestion >= 0 && editingQuestion < questions.length) questions[editingQuestion] = question;
    else questions.push(question);
    const saved = savePack({ ...pack, questions });
    if (!saved || saved.questions.length !== questions.length) {
      showToast('تأكد أن الإجابة الصحيحة مختلفة عن الخاطئة، وأن الحزمة غير ممتلئة', 'error');
      return;
    }
    form.reset();
    gameStore.setState({ editingQuestion: -1 });
  },

  'custom-question': (form) => {
    const text = read(form, '#custom-q-input');
    if (!text) return;
    const s = gameStore.state;
    const online = s.playMode === 'online';
    const key = online ? s.myId : 'local-host';
    const used = s.customCountByPlayer[key] || 0;
    if (used >= MAX_CUSTOM_QUESTIONS) {
      showToast('وصلت للحد الأقصى (3 أسئلة مخصصة بالجلسة)', 'error');
      gameStore.setState({ showCustomModal: false });
      return;
    }
    gameStore.setState({
      customCountByPlayer: { ...s.customCountByPlayer, [key]: used + 1 },
      showCustomModal: false,
    });
    if (online) {
      peerRoom.sendToServer('CUSTOM_Q', { text });
      return;
    }
    gameStore.injectCustomQuestion(text, '');
    soundFx.pop();
    showToast('تمت إضافة سؤالك للجولة الجاية!', 'gold');
  },
};
