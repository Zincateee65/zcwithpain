/* ==========================================================================
   Zincate Service Worker (Offline Support for Previously Loaded Subjects)
   Relative-path safe for GitHub Pages subdirectory hosting.
   Strategy: Network-first with Cache fallback for app shell, assets, JSON
   banks, and KaTeX CDN so fresh updates arrive immediately when online while
   previously opened subjects keep working when offline.
   ========================================================================== */
const CACHE_NAME = 'zincate-runtime-v1';

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => (
      cache.addAll(['./', './index.html']).catch(() => undefined)
    )).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((k) => k !== CACHE_NAME && k !== 'zincate-data-v1')
          .map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  let url;
  try {
    url = new URL(req.url);
  } catch {
    return;
  }

  const isSameOrigin = url.origin === self.location.origin;
  const isKatexCdn = url.hostname === 'cdn.jsdelivr.net' && url.pathname.includes('/katex');
  if (!isSameOrigin && !isKatexCdn) return;

  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && (res.status === 200 || res.type === 'opaque')) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone)).catch(() => undefined);
        }
        return res;
      })
      .catch(async () => {
        const cached = await caches.match(req, { ignoreSearch: false });
        if (cached) return cached;
        if (req.mode === 'navigate') {
          const shell = (await caches.match('./index.html')) || (await caches.match('./'));
          if (shell) return shell;
        }
        throw new Error('Offline and resource not cached');
      })
  );
});
