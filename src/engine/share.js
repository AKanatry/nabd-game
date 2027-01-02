// Invitations and copying
import { showToast } from '../ui/effects.js';

export function inviteUrlFor(code, isVip = false, vipInviteKey = '') {
  const url = new URL(window.location.href);
  ['vip', 'vipRoom', 'room'].forEach((p) => url.searchParams.delete(p));
  if (isVip) url.searchParams.set('vipRoom', vipInviteKey);
  else url.searchParams.set('room', code);
  return url.toString();
}

export async function copyText(text, successMsg) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMsg, 'gold');
  } catch {
    showToast(`انسخه يدوياً: ${text}`);
  }
}

export function openWhatsApp(message) {
  window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
}

// Drops ?room / ?vipRoom so a refresh does not repeat an invitation that was already handled
export function clearInviteFromUrl() {
  try { window.history.replaceState({}, '', window.location.pathname); } catch {}
}
