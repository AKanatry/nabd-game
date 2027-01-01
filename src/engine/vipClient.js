// Client bridge to hardened Cloudflare Worker API (shillatna-api)
// Zero passcodes and zero VIP questions exist in client bundle!

import { API_BASE } from '../config/env.js';

async function postJson(path, payload) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.error || 'تعذر التحقق من الخادم');
    }
    return data;
  } catch (err) {
    if (err?.name === 'AbortError') {
      throw new Error('انتهى وقت الاتصال بالخادم — تحقق من الإنترنت وحاول مجدداً');
    }
    throw err;
  } finally {
    clearTimeout(timeout);
  }
}

export async function authenticateVipServer(passcode) {
  return postJson('/api/vip/auth', { passcode });
}

export async function verifyVipGuestInviteServer(inviteKey) {
  return postJson('/api/vip/guest-verify', { inviteKey });
}

export async function rotateVipTokenServer(token) {
  return postJson('/api/vip/rotate', { token });
}

export async function reportQuestionServer(report) {
  return postJson('/api/report', report);
}

export async function fetchAuditLogServer(hostToken, limit = 50) {
  return postJson('/api/admin/audit', { hostToken, limit });
}

export function revokeVipInviteServer(hostToken) {
  if (!hostToken) return;
  const payload = JSON.stringify({ hostToken });
  // Use keepalive fetch with credentials: 'omit' (sendBeacon forces credentials: 'include' which breaks strict CORS preflight)
  fetch(`${API_BASE}/api/vip/revoke`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: payload,
    keepalive: true,
    credentials: 'omit',
  }).catch(() => {});
}
