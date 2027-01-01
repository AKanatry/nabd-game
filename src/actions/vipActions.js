// Click actions for vip screens, dispatched from main.js
import { soundFx } from '../engine/soundFx.js';
import { gameStore } from '../engine/gameStore.js';
import { syncLobbyToAllGuests } from '../engine/roomHandlers.js';

export const actions = new Set(['select-vip-mode', 'remove-vip-custom-q', 'open-vip-wheel', 'close-vip-wheel', 'close-vip-wheel-bg', 'spin-vip-wheel', 'open-vip-gate', 'close-vip-gate', 'close-vip-gate-bg', 'close-vip-invite', 'close-vip-invite-bg', 'set-vip-gate-mode', 'select-vip-vibe', 'copy-vip-link', 'share-vip-whatsapp']);

export async function handle({ action, btn, e, s }, ctx) {
  const { clearVipWheelTimers, copyText, getVipGuestInviteUrl, handleSpinVipWheel } = ctx;
  if (action === 'select-vip-mode') {
    soundFx.tap();
    const mode = btn.dataset.mode === 'compat' ? 'compat' : 'classic';
    gameStore.setState({ vipMode: mode });
    if (s.screen === 'lobby' && s.role === 'host') syncLobbyToAllGuests();
  } else if (action === 'remove-vip-custom-q') {
    const idx = Number(btn.dataset.index);
    const next = (s.vipCustomQuestions || []).filter((_, i) => i !== idx);
    gameStore.setState({ vipCustomQuestions: next });
    soundFx.tap();
  } else if (action === 'open-vip-wheel') {
    soundFx.tap();
    gameStore.setState({ showVipWheel: true });
  } else if (action === 'close-vip-wheel' || (action === 'close-vip-wheel-bg' && e.target === btn)) {
    clearVipWheelTimers();
    gameStore.setState({
      showVipWheel: false,
      vipWheelState: { ...(s.vipWheelState || {}), spinning: false },
    });
  } else if (action === 'spin-vip-wheel') {
    handleSpinVipWheel();
  } else if (action === 'open-vip-gate') {
    soundFx.tap();
    gameStore.setState({ showVipGate: true, vipGateError: '' });
  } else if (action === 'close-vip-gate' || (action === 'close-vip-gate-bg' && e.target === btn)) {
    gameStore.setState({ showVipGate: false, vipGateError: '' });
  } else if (action === 'close-vip-invite' || (action === 'close-vip-invite-bg' && e.target === btn)) {
    try { window.history.replaceState({}, '', window.location.pathname); } catch {}
    gameStore.setState({ pendingVipInvite: '', vipGateError: '' });
  } else if (action === 'set-vip-gate-mode') {
    soundFx.tap();
    gameStore.setState({ vipGateMode: btn.dataset.mode, vipGateError: '' });
  } else if (action === 'select-vip-vibe') {
    soundFx.tap();
    gameStore.setState({ vipVibe: btn.dataset.vibe });
    if (s.screen === 'lobby' && s.role === 'host') syncLobbyToAllGuests();
  } else if (action === 'copy-vip-link') {
    soundFx.stamp();
    await copyText(getVipGuestInviteUrl(s.vipInviteKey), 'تم نسخ رابط دعوة الضيف — يدخل غرفتك مباشرة بدون كلمة سر!');
  } else if (action === 'share-vip-whatsapp') {
    soundFx.tap();
    const msg = `دعوة خاصة لغرفة كبار الشخصيات في شلتنا — اضغط الرابط وادخل معي مباشرة بدون كلمة سر:\n${getVipGuestInviteUrl(s.vipInviteKey)}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  }
}
