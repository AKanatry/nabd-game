// Environment-scoped, non-disruptive Service Worker for «شلتنا» PWA
// Scopes cache per path (/nabd-game/ vs /nabd-game/staging/) so Staging never interferes with Production!
// Does NOT forcefully hijack open gameplay tabs on update — players finish active matches cleanly.

const SCOPE_KEY = self.registration.scope.includes('/staging') ? 'staging' : 'prod';
const CACHE_NAME = `shillatna-pwa-${SCOPE_KEY}-v2`;
const STATIC_ASSETS = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS)).catch(() => {})
  );
});

self.addEventListener('activate', (event) => {
  const prefix = `shillatna-pwa-${SCOPE_KEY}-`;
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => (k.startsWith(prefix) || k === 'shillatna-pwa-v1') && k !== CACHE_NAME)
          .map((k) => caches.delete(k))
      )
    )
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Network-first so fresh builds load cleanly; cached fallback if offline
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req))
  );
});
