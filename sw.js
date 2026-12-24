/* Offline support: network first, cached copy when offline. Bump VERSION on every publish.
   Cache names MUST start with this app's PREFIX: all isaymotion apps share one origin and one cache storage. */
const PREFIX = 'canmat-';
const VERSION = PREFIX + '2.7.0';
const CORE = ['./data/howto.js', './js/tour.js', './', './index.html', './js/offline.js', './offline-files.json', './css/app.css', './js/app.js', './data/app-meta.js', './data/changelog.js', './data/hospital.js', './data/strings.js', './data/guidelines.js', './data/bd-s1.js', './data/bd-s2.js', './data/bd-s3.js', './data/bd-s4.js', './data/bd-s5.js', './data/bd-s6.js', './data/bd-s7.js', './data/bd-s8.js', './data/mdd-1.js', './data/mdd-2.js', './data/per-1.js', './data/per-2.js', './data/ocd-1.js', './data/ocd-2.js', './data/bd-learn.js', './data/bd-extras.js', './data/bd-tables.js', './data/bd-tools.js', './data/bd-s7-tools.js', './data/ph.js', './data/mdd-tools.js', './data/per-tools.js', './data/ocd-tools.js', './js/screens.js', './js/qr.js', './js/learn.js', './js/pdf.js', './js/extras.js', './js/dx.js', './js/teach.js', './js/skins.js', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png'];
self.addEventListener('install', (event) => {
  // add() one by one so a not-yet-uploaded icon cannot make the whole install fail
  event.waitUntil(caches.open(VERSION).then((c) => Promise.all(CORE.map((u) => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      // Only delete this app's own old caches: other study apps on isaymotion.github.io share this cache storage.
      .then((keys) => Promise.all(keys.filter((k) => k.indexOf(PREFIX) === 0 && k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && (res.ok || res.type === 'opaque')) {
          const copy = res.clone();
          caches.open(VERSION).then((c) => c.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req).then((hit) => hit || caches.match('./index.html')))
  );
});
