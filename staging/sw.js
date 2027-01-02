// Environment-scoped, non-disruptive Service Worker for «شلتنا» PWA
// Scopes cache per path (/nabd-game/ vs /nabd-game/staging/) so Staging never interferes with Production!
// Does NOT forcefully hijack open gameplay tabs on update — players finish active matches cleanly.

const SCOPE_KEY = self.registration.scope.includes('/staging') ? 'staging' : 'prod';
const CACHE_NAME = `shillatna-pwa-${SCOPE_KEY}-v18`;
const STATIC_ASSETS = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];

// Some hosts answer with "Vary: Origin", and then a stored script never matches the page's own request for it
const findCopy = (req) => caches.match(req, { ignoreVary: true });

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

// Built files carry a hash in their name and banks carry ?v=: the same address never changes content
const isImmutable = (url) => /\/assets\/[^/]+-[\w-]{8}\.\w+$/.test(url.pathname) || (url.pathname.includes('/data/') && url.searchParams.has('v'));

// The page lists the files of its own version. `current` is the complete list of built files,
// so whatever is left from older versions can go.
self.addEventListener('message', (event) => {
  if (event.data?.type !== 'PRECACHE' || !Array.isArray(event.data.urls)) return;
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    const urls = event.data.urls.filter((u) => new URL(u).origin === self.location.origin);
    const results = await Promise.allSettled(urls.map(async (u) => { if (!(await cache.match(u, { ignoreVary: true }))) await cache.add(u); }));
    const failed = results.filter((r) => r.status === 'rejected').length;
    if (event.data.current && !failed) {
      const keep = new Set(urls);
      const stale = (await cache.keys()).filter((r) => new URL(r.url).pathname.includes('/assets/') && !keep.has(r.url));
      await Promise.all(stale.map((r) => cache.delete(r)));
    }
    event.ports[0]?.postMessage({ ok: failed === 0, failed });
  })());
});

async function offlineCopy(req) {
  const cached = await findCopy(req);
  if (cached) return cached;
  if (req.mode === 'navigate') {
    const shell = await findCopy('./index.html');
    if (shell) return shell;
  }
  return new Response('Offline', { status: 503, statusText: 'Offline' });
}

async function fetchAndKeep(event, cacheable) {
  const res = await fetch(event.request);
  if (cacheable && res.status === 200 && res.type === 'basic') {
    const copy = res.clone();
    event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy)).catch(() => {}));
  }
  return res;
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;

  if (isImmutable(url)) {
    event.respondWith(
      findCopy(req).then((cached) => cached || fetchAndKeep(event, true)).catch(() => offlineCopy(req))
    );
    return;
  }
  // Never store invitation addresses (?vipRoom=, ?room=) in Cache Storage
  const isPrivate = ['vipRoom', 'room', 'cb'].some((key) => url.searchParams.has(key));
  // Everything else is network-first, so a new release shows up on the next visit
  event.respondWith(fetchAndKeep(event, !isPrivate).catch(() => offlineCopy(req)));
});
