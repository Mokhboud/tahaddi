/* RekazEdu «تحدي المعرفة»: keeps the whole app on the device (exams of every year included) so it works without internet.
   Change VERSION each time the files change: the app then offers «تحديث الآن». */
const VERSION = 'rekaz-mobile-v1';
const SOUNDS = ['pre_color', 'pre_count', 'pre_listen_1', 'pre_listen_2', 'pre_listen_3', 'pre_listen_4', 'pre_listen_5', 'pre_listen_6', 'pre_listen_7',
  'pre_listen_8', 'pre_match', 'pre_odd', 'pre_order', 'pre_shape', 'pre_sound', 'result_full', 'result_good', 'result_ok', 'result_try',
  'right_1', 'right_2', 'right_3', 'right_4', 'right_5', 'start', 'subjects', 'welcome', 'wrong_1', 'wrong_2', 'wrong_3'];
const FILES = ['./', 'index.html', 'style.css', 'app.js', 'manifest.json', 'img/owl.svg', 'img/rekaz_logo.png',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png',
  'fonts/Tajawal-Regular.ttf', 'fonts/Tajawal-Bold.ttf', 'fonts/Tajawal-ExtraBold.ttf', 'fonts/BalooBhaijaan2.ttf',
  'data/tashkeel.json', 'data/years.json', ...[0, 1, 2, 3, 4, 5].map(g => `data/bank_${g}.json`), ...SOUNDS.map(s => `sounds/${s}.mp3`)];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request).then(r => {
    if (r.ok && new URL(e.request.url).origin === location.origin) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match('index.html'))));
});
self.addEventListener('message', e => { if (e.data === 'skipWaiting') self.skipWaiting(); });
