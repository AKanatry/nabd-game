// Asks the service worker to keep the app shell (and optionally every question bank) for offline play
import { BANK_PARTS, bankPartUrl } from '../data/categories.js';
import { DATA_VERSION } from '../config/env.js';
import { VIP_ART_MAP } from '../data/qVip.js';

async function precache(urls, current = false) {
  if (!('serviceWorker' in navigator)) return { ok: false, failed: urls.length };
  const reg = await navigator.serviceWorker.ready;
  return new Promise((resolve) => {
    const channel = new MessageChannel();
    const timeout = setTimeout(() => resolve({ ok: false, failed: urls.length }), 120000);
    channel.port1.onmessage = (e) => { clearTimeout(timeout); resolve(e.data); };
    reg.active.postMessage({ type: 'PRECACHE', current, urls: urls.map((u) => new URL(u, location.href).href) }, [channel.port2]);
  });
}

// The build writes the list of its hashed files, including the parts that load only when needed
export async function cacheAppShell() {
  try {
    const res = await fetch('./build-files.json', { cache: 'no-cache' });
    if (!res.ok) return { ok: false, failed: 1 };
    return await precache(['./', './index.html', ...(await res.json())], true);
  } catch {
    return { ok: false, failed: 1 };
  }
}

export function downloadForOffline() {
  return precache([
    ...BANK_PARTS.map(bankPartUrl),
    `./data/english-bank.json?v=${encodeURIComponent(DATA_VERSION)}`,
    ...Object.values(VIP_ART_MAP).map((a) => a.src),
  ]);
}
