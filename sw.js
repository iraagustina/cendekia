/* CENDEKIA — Service Worker
 * - Aset aplikasi: cache-first (buka instan, bisa offline). Ganti VERSI tiap rilis frontend.
 * - Font Google: stale-while-revalidate.
 * - Panggilan ke Google Apps Script: TIDAK PERNAH di-cache oleh SW (data dikelola app.js).
 */
const VERSI = 'cendekia-v1.1.0';
const ASET = [
  './', './index.html', './manifest.json', './css/app.css?v=1.1.0', './css/materi.css?v=1.1.0',
  './js/config.js?v=1.1.0', './js/materi-isi.js?v=1.1.0', './js/materi-gambar.js?v=1.1.0', './js/core.js?v=1.1.0', './js/ekspor.js?v=1.1.0', './js/berkas.js?v=1.1.0', './js/materi.js?v=1.1.0', './js/siswa.js?v=1.1.0', './js/guru.js?v=1.1.0', './js/admin.js?v=1.1.0',
  './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png'
];
self.addEventListener('install', ev => {
  ev.waitUntil(caches.open(VERSI).then(c => c.addAll(ASET)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', ev => {
  ev.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSI && k !== 'cendekia-font').map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', ev => {
  const req = ev.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (/script\.google(usercontent)?\.com$/.test(url.hostname)) return; // API: langsung ke jaringan
  if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    ev.respondWith(caches.open('cendekia-font').then(async c => {
      const ada = await c.match(req);
      const baru = fetch(req).then(r => { if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r; }).catch(() => ada);
      return ada || baru;
    }));
    return;
  }
  if (url.origin !== location.origin) return;
  ev.respondWith(caches.match(req, { ignoreSearch: req.mode === 'navigate' }).then(ada => ada || fetch(req).then(r => {
    if (r.ok) { const k = r.clone(); caches.open(VERSI).then(c => c.put(req, k)); }
    return r;
  }).catch(() => (req.mode === 'navigate' ? caches.match('./index.html') : undefined))));
});
