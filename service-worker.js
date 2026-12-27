/* RekazEdu «تحدي المعرفة»: keeps the whole app on the device (exams of every year included) so it works without internet,
   and updates by itself: tools/export_mobile.py writes VERSION (made from the files' content) and FILES at each publish.
   The browser sees the changed file, installs the new version in the background and the app reloads when no exam is open. */
const VERSION = 'rekaz-71f494484dfa';
const FILES = ["./", "app.js", "data/bank_0.json", "data/bank_1.json", "data/bank_2.json", "data/bank_3.json", "data/bank_4.json", "data/bank_5.json", "data/tashkeel.json", "data/years.json", "fonts/BalooBhaijaan2.ttf", "fonts/Tajawal-Bold.ttf", "fonts/Tajawal-ExtraBold.ttf", "fonts/Tajawal-Regular.ttf", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "img/owl.svg", "img/rekaz_logo.png", "index.html", "manifest.json", "sounds/pre_color.mp3", "sounds/pre_count.mp3", "sounds/pre_listen_1.mp3", "sounds/pre_listen_2.mp3", "sounds/pre_listen_3.mp3", "sounds/pre_listen_4.mp3", "sounds/pre_listen_5.mp3", "sounds/pre_listen_6.mp3", "sounds/pre_listen_7.mp3", "sounds/pre_listen_8.mp3", "sounds/pre_match.mp3", "sounds/pre_odd.mp3", "sounds/pre_order.mp3", "sounds/pre_shape.mp3", "sounds/pre_sound.mp3", "sounds/q_08ffd99b20.mp3", "sounds/q_0b84ec31c9.mp3", "sounds/q_1943509ca5.mp3", "sounds/q_1c09e00752.mp3", "sounds/q_1c48a84353.mp3", "sounds/q_1cb04c3fe4.mp3", "sounds/q_200ab730c2.mp3", "sounds/q_24e4146985.mp3", "sounds/q_260286d271.mp3", "sounds/q_2623a45fe3.mp3", "sounds/q_27b86fc52d.mp3", "sounds/q_2b0810506f.mp3", "sounds/q_2b8a4c3a0e.mp3", "sounds/q_2f47f6cb22.mp3", "sounds/q_2f8eff7f9a.mp3", "sounds/q_31d4472cde.mp3", "sounds/q_31dd622c56.mp3", "sounds/q_3669a79cb7.mp3", "sounds/q_393598f01d.mp3", "sounds/q_3e85656cc1.mp3", "sounds/q_4431a66c2d.mp3", "sounds/q_4acd8e1d08.mp3", "sounds/q_59b5d3f1f8.mp3", "sounds/q_5f28134eac.mp3", "sounds/q_5ff69bd2c7.mp3", "sounds/q_675beb2e3f.mp3", "sounds/q_696af3d2ef.mp3", "sounds/q_6d5be5ac9f.mp3", "sounds/q_70383a4494.mp3", "sounds/q_7cc6300a05.mp3", "sounds/q_7f2887c6fb.mp3", "sounds/q_84a2bb0bca.mp3", "sounds/q_8780cba638.mp3", "sounds/q_8ce4957113.mp3", "sounds/q_916c0f2f30.mp3", "sounds/q_92554588ff.mp3", "sounds/q_96b428d7c2.mp3", "sounds/q_9be5d19372.mp3", "sounds/q_a0271239c2.mp3", "sounds/q_a4007bef5f.mp3", "sounds/q_a5ecc33e9e.mp3", "sounds/q_a9b8f5641d.mp3", "sounds/q_b0fe9ebd9b.mp3", "sounds/q_b736d8675a.mp3", "sounds/q_c634ec39cf.mp3", "sounds/q_ca34aa104a.mp3", "sounds/q_d382284636.mp3", "sounds/q_d56491a534.mp3", "sounds/q_dfa6bffdb8.mp3", "sounds/q_e14eb42269.mp3", "sounds/q_e168ee642f.mp3", "sounds/q_e4f57207d8.mp3", "sounds/q_e7c0d37bbf.mp3", "sounds/q_e8d690a2b0.mp3", "sounds/q_e9e01f88bd.mp3", "sounds/q_f20cd4c853.mp3", "sounds/q_f678f5f7b5.mp3", "sounds/result_full.mp3", "sounds/result_good.mp3", "sounds/result_ok.mp3", "sounds/result_try.mp3", "sounds/right_1.mp3", "sounds/right_2.mp3", "sounds/right_3.mp3", "sounds/right_4.mp3", "sounds/right_5.mp3", "sounds/start.mp3", "sounds/subjects.mp3", "sounds/welcome.mp3", "sounds/wrong_1.mp3", "sounds/wrong_2.mp3", "sounds/wrong_3.mp3", "style.css"];

self.addEventListener('install', e => {
  // cache: 'reload' skips the browser's HTTP cache, so a new version never keeps an old file
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin || url.pathname.endsWith('/data/version.json')) return;  // the version is always asked to the server
  e.respondWith(caches.open(VERSION).then(c => c.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request).then(r => {
    if (r.ok) c.put(e.request, r.clone());
    return r;
  }).catch(() => c.match('./')))));
});
self.addEventListener('message', e => { if (e.data === 'version' && e.ports[0]) e.ports[0].postMessage({ version: VERSION }); });
