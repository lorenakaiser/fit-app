/* ============================================================
   sw.js — Service Worker
   Sorgt dafür, dass die App auch ohne Internet startet.

   WICHTIG bei Änderungen am Code: die Zahl in CACHE hochzählen.
   Sonst liefert das Handy weiter die alte Version aus.
   ============================================================ */

const CACHE = 'fit-definiert-v1';

const FILES = [
  './',
  './index.html',
  './manifest.json',
  './css/styles.css',
  './js/data.js',
  './js/foods.js',
  './js/profile.js',
  './js/store.js',
  './js/app.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-64.png'
];

/* Beim Installieren alles in den Cache legen */
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      // einzeln statt addAll: eine fehlende Datei soll nicht die ganze Installation kippen
      .then(cache => Promise.all(
        FILES.map(url => cache.add(url).catch(err => console.warn('[SW] übersprungen:', url, err)))
      ))
      .then(() => self.skipWaiting())
  );
});

/* Alte Cache-Versionen aufräumen */
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/**
 * Stale-while-revalidate:
 * Die App startet sofort aus dem Cache (auch offline), im Hintergrund
 * wird die Datei erneuert. Beim nächsten Start ist die neue Version da.
 */
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(req).then(cached => {
      const network = fetch(req)
        .then(res => {
          if (res && res.status === 200 && res.type === 'basic') {
            const copy = res.clone();
            caches.open(CACHE).then(c => c.put(req, copy));
          }
          return res;
        })
        .catch(() => cached);   // offline: was im Cache liegt

      return cached || network;
    })
  );
});
