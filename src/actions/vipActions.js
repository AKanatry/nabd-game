import { soundFx } from '../engine/soundFx.js';
import { gameStore } from '../engine/gameStore.js';
import { clearInviteFromUrl, copyText, inviteUrlFor, openWhatsApp } from '../engine/share.js';
import { closeWheel, turnWheel } from '../engine/vipSession.js';
import { closers, setting } from './shared.js';

export const actions = {
  'open-vip-gate': () => {
    soundFx.tap();
    gameStore.setState({ showVipGate: true, vipGateError: '' });
  },
  ...closers('vip-gate', () => gameStore.setState({ showVipGate: false, vipGateError: '' })),
  ...closers('vip-invite', () => {
    clearInviteFromUrl();
    gameStore.setState({ pendingVipInvite: '', vipGateError: '' });
  }),
  'set-vip-gate-mode': ({ btn }) => {
    soundFx.tap();
    gameStore.setState({ vipGateMode: btn.dataset.mode, vipGateError: '' });
  },
  'select-vip-mode': setting('vipMode', (btn) => (btn.dataset.mode === 'compat' ? 'compat' : 'classic')),
  'select-vip-vibe': setting('vipVibe', (btn) => btn.dataset.vibe),
  'remove-vip-custom-q': ({ btn, s }) => {
    soundFx.tap();
    const index = Number(btn.dataset.index);
    gameStore.setState({ vipCustomQuestions: (s.vipCustomQuestions || []).filter((_, i) => i !== index) });
  },

  'open-vip-wheel': () => {
    soundFx.tap();
    gameStore.setState({ showVipWheel: true });
  },
  ...closers('vip-wheel', closeWheel),
  'spin-vip-wheel': turnWheel,

  'copy-vip-link': ({ s }) => {
    soundFx.stamp();
    return copyText(inviteUrlFor('', true, s.vipInviteKey), 'تم نسخ رابط دعوة الضيف — يدخل غرفتك مباشرة بدون كلمة سر!');
  },
  'share-vip-whatsapp': ({ s }) => {
    soundFx.tap();
    openWhatsApp(`دعوة خاصة لغرفة كبار الشخصيات في شلتنا — اضغط الرابط وادخل معي مباشرة بدون كلمة سر:\n${inviteUrlFor('', true, s.vipInviteKey)}`);
  },
};
