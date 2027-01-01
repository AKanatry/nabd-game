// Environment-scoped, non-disruptive Service Worker for «شلتنا» PWA
// Scopes cache per path (/nabd-game/ vs /nabd-game/staging/) so Staging never interferes with Production!
// Does NOT forcefully hijack open gameplay tabs on update — players finish active matches cleanly.

const SCOPE_KEY = self.registration.scope.includes('/staging') ? 'staging' : 'prod';
const CACHE_NAME = `shillatna-pwa-${SCOPE_KEY}-v16`;
const STATIC_ASSETS = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(STATIC_ASSETS))
      .catch(() => {})
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  const prefix = `shillatna-pwa-${SCOPE_KEY}-`;
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => (k.startsWith(prefix) || k === 'shillatna-pwa-v1') && k !== CACHE_NAME)
            .map((k) => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
  );
});

// The page lists files to keep for offline play
self.addEventListener('message', (event) => {
  if (event.data?.type !== 'PRECACHE' || !Array.isArray(event.data.urls)) return;
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    const results = await Promise.allSettled(
      event.data.urls
        .filter((u) => new URL(u).origin === self.location.origin)
        .map(async (u) => { if (!(await cache.match(u))) await cache.add(u); })
    );
    const failed = results.filter((r) => r.status === 'rejected').length;
    event.ports[0]?.postMessage({ ok: failed === 0, failed });
  })());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Never store sensitive invite tokens (?vipRoom=...) or ephemeral query URLs in Cache Storage
  const hasSensitiveOrEphemeralQuery =
    url.searchParams.has('vipRoom') ||
    url.searchParams.has('room') ||
    url.searchParams.has('cb');

  // Network-first so fresh builds load cleanly; safe cached fallback if offline
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (!hasSensitiveOrEphemeralQuery && res && res.status === 200 && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, copy)).catch(() => {});
        }
        return res;
      })
      .catch(async () => {
        const cached = await caches.match(req);
        if (cached) return cached;
        if (req.mode === 'navigate') {
          const fallback = await caches.match('./index.html');
          if (fallback) return fallback;
        }
        return new Response('Offline', { status: 503, statusText: 'Offline' });
      })
  );
});
