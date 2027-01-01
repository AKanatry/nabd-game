// Asks the service worker to keep the app shell (and optionally every question bank) for offline play
import { BANK_PARTS, bankPartUrl } from '../data/categories.js';
import { DATA_VERSION } from '../config/env.js';
import { VIP_ART_MAP } from '../data/qVip.js';

async function precache(urls) {
  if (!('serviceWorker' in navigator)) return { ok: false, failed: urls.length };
  const reg = await navigator.serviceWorker.ready;
  return new Promise((resolve) => {
    const channel = new MessageChannel();
    const timeout = setTimeout(() => resolve({ ok: false, failed: urls.length }), 120000);
    channel.port1.onmessage = (e) => { clearTimeout(timeout); resolve(e.data); };
    reg.active.postMessage({ type: 'PRECACHE', urls: urls.map((u) => new URL(u, location.href).href) }, [channel.port2]);
  });
}

// Hashed build files are not known to the static service worker, so the page reports what it loaded
export function cacheAppShell() {
  const loaded = performance.getEntriesByType('resource')
    .map((e) => e.name)
    .filter((name) => name.startsWith(location.origin) && /\.(js|css)$/.test(new URL(name).pathname));
  return precache(['./', './index.html', ...loaded]);
}

export function downloadForOffline() {
  return precache([
    ...BANK_PARTS.map(bankPartUrl),
    `./data/english-bank.json?v=${encodeURIComponent(DATA_VERSION)}`,
    ...Object.values(VIP_ART_MAP).map((a) => a.src),
  ]);
}
