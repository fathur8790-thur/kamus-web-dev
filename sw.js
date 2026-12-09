// Service worker Kamus Web Dev: app shell tersedia offline.
// Ubah VERSION setiap kali file di PRECACHE berubah agar cache lama diganti.
const VERSION = 'kamus-web-v8-17';
const PRECACHE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-16.png',
  './icons/icon-32.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './css/tokens.css',
  './css/base.css',
  './css/layout.css',
  './css/kamus.css',
  './css/flow.css',
  './css/belajar.css',
  './css/shell.css',
  './css/playground-shell.css',
  './css/playground-store.css',
  './css/responsive.css',
  './js/data/categories.js',
  './js/data/examples.js',
  './js/data/levels.js',
  './js/data/terms/_init.js',
  './js/data/terms/dasar.js',
  './js/data/terms/layout.js',
  './js/data/terms/css.js',
  './js/data/terms/uiux.js',
  './js/data/terms/framework.js',
  './js/data/terms/pwa.js',
  './js/data/terms/backend.js',
  './js/data/terms/deploy.js',
  './js/data/terms/vibe.js',
  './js/data/terms/frontend.js',
  './js/data/terms/security.js',
  './js/data/terms/testing.js',
  './js/data/terms/architecture.js',
  './js/data/terms/github.js',
  './js/data/terms/terminal.js',
  './js/data/terms/a11y.js',
  './js/data/terms/bahasa.js',
  './js/data/terms/banding.js',
  './js/data/terms/workflow.js',
  './js/data/pg-map.js',
  './js/flow.js',
  './js/util.js',
  './js/relasi.js',
  './js/nav.js',
  './js/jalur.js',
  './js/kuis.js',
  './js/kamus.js',
  './js/data/components.js',
  './js/data/catalog.js',
  './js/data/quiz.js',
  './js/playground.js',
  './js/pwa.js',
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches
      .open(VERSION)
      .then(cache => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches
      .keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Stale-while-revalidate untuk berkas milik sendiri; halaman jatuh ke index.html saat offline.
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;
  const isFont = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (!sameOrigin && !isFont) return;

  event.respondWith(
    caches.open(VERSION).then(async cache => {
      const cached = await cache.match(req, { ignoreSearch: true });
      const network = fetch(req)
        .then(res => {
          if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone());
          return res;
        })
        .catch(() => null);
      if (cached) return cached;
      const res = await network;
      if (res) return res;
      if (req.mode === 'navigate') return cache.match('./index.html');
      return new Response('', { status: 504, statusText: 'Offline' });
    })
  );
});
