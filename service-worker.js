/* RekazEdu «تحدي المعرفة»: keeps the whole app on the device (exams of every year included) so it works without internet,
   and updates by itself. tools/export_mobile.py writes VERSION and FILES ([file, fingerprint of its content]) at each publish.
   - each file is saved on its own: a broken connection never loses the others, and what is missing is fetched later
   - an update downloads only the files whose fingerprint changed (the others are copied from the saved version) */
const VERSION = 'rekaz-d4d459971a32';
const FILES = [["./", "21801f407bbc"], ["app.js", "cdb7586a0db2"], ["data/bank_0.json", "8e28432b1ac0"], ["data/bank_1.json", "1b18620260e3"], ["data/bank_2.json", "0819b3d4c37f"], ["data/bank_3.json", "d38a65172fa4"], ["data/bank_4.json", "02823dd9fdfc"], ["data/bank_5.json", "31bea2efe605"], ["data/tashkeel.json", "51001f511f9d"], ["data/years.json", "fd7db15d214d"], ["fonts/BalooBhaijaan2.ttf", "3e9f07fbc796"], ["fonts/Tajawal-Bold.ttf", "0342ab6b74b6"], ["fonts/Tajawal-ExtraBold.ttf", "3d1298b747c2"], ["fonts/Tajawal-Regular.ttf", "6882892da3e0"], ["icons/apple-touch-icon.png", "6876ee37f0ba"], ["icons/icon-192.png", "86dec692d868"], ["icons/icon-512.png", "a64fe6234861"], ["icons/icon-maskable-512.png", "795ef33c60fe"], ["img/owl.svg", "a0d5befaaf6a"], ["img/rekaz_logo.png", "bbca51db1223"], ["index.html", "21801f407bbc"], ["manifest.json", "709119650e95"], ["sounds/pre_color.mp3", "60e8307d9cfc"], ["sounds/pre_count.mp3", "620f5d724289"], ["sounds/pre_listen_1.mp3", "86e0ac29cacb"], ["sounds/pre_listen_2.mp3", "ec5a5bfc61fd"], ["sounds/pre_listen_3.mp3", "aea653f2c944"], ["sounds/pre_listen_4.mp3", "6f4b59d6e9e2"], ["sounds/pre_listen_5.mp3", "e8869cde0a06"], ["sounds/pre_listen_6.mp3", "79a8420be322"], ["sounds/pre_listen_7.mp3", "03d6ab8ef7a1"], ["sounds/pre_listen_8.mp3", "aa8734994582"], ["sounds/pre_match.mp3", "4f18f223bf1d"], ["sounds/pre_odd.mp3", "b528b79b8804"], ["sounds/pre_order.mp3", "97de588fb198"], ["sounds/pre_shape.mp3", "a2f61314f754"], ["sounds/pre_sound.mp3", "d947345487f6"], ["sounds/q_08ffd99b20.mp3", "f244c25964dc"], ["sounds/q_0b84ec31c9.mp3", "30c1ed4acce0"], ["sounds/q_1943509ca5.mp3", "14e4ec7ded13"], ["sounds/q_1c09e00752.mp3", "60caf948978c"], ["sounds/q_1c48a84353.mp3", "324c620e50ec"], ["sounds/q_1cb04c3fe4.mp3", "876d71f52a83"], ["sounds/q_200ab730c2.mp3", "4e80a0c0c9f0"], ["sounds/q_24e4146985.mp3", "6908c886799d"], ["sounds/q_260286d271.mp3", "8f195540ab15"], ["sounds/q_2623a45fe3.mp3", "9c29b9227c43"], ["sounds/q_27b86fc52d.mp3", "433dee93c969"], ["sounds/q_2b0810506f.mp3", "8adf0f1c26b2"], ["sounds/q_2b8a4c3a0e.mp3", "c897b8176033"], ["sounds/q_2f47f6cb22.mp3", "fa66edfd32ac"], ["sounds/q_2f8eff7f9a.mp3", "dd073caeafcd"], ["sounds/q_31d4472cde.mp3", "d63fbc8ff663"], ["sounds/q_31dd622c56.mp3", "c38c02bf4327"], ["sounds/q_3669a79cb7.mp3", "06a196f9da2d"], ["sounds/q_393598f01d.mp3", "174949241204"], ["sounds/q_3e85656cc1.mp3", "0a24d8467237"], ["sounds/q_4431a66c2d.mp3", "eccaff5e2ef3"], ["sounds/q_4acd8e1d08.mp3", "4782bce0e00d"], ["sounds/q_59b5d3f1f8.mp3", "dbac62fc9f44"], ["sounds/q_5f28134eac.mp3", "6eae500891bd"], ["sounds/q_5ff69bd2c7.mp3", "c9b9dc6c2551"], ["sounds/q_675beb2e3f.mp3", "8d12069b624e"], ["sounds/q_696af3d2ef.mp3", "c45e479ad1be"], ["sounds/q_6d5be5ac9f.mp3", "cc11d22260d4"], ["sounds/q_70383a4494.mp3", "6722f2fe6882"], ["sounds/q_7cc6300a05.mp3", "0a89d3f3efcb"], ["sounds/q_7f2887c6fb.mp3", "ae1c77595742"], ["sounds/q_84a2bb0bca.mp3", "1084fcc2ff29"], ["sounds/q_8780cba638.mp3", "48ffc45ae689"], ["sounds/q_8ce4957113.mp3", "14c391730ab9"], ["sounds/q_916c0f2f30.mp3", "5c9e869cd637"], ["sounds/q_92554588ff.mp3", "214dd2ef6f85"], ["sounds/q_96b428d7c2.mp3", "0c9abdc28cf5"], ["sounds/q_9be5d19372.mp3", "13fb5fb6d5be"], ["sounds/q_a0271239c2.mp3", "138a665bcb30"], ["sounds/q_a4007bef5f.mp3", "9128379fabd5"], ["sounds/q_a5ecc33e9e.mp3", "a01c5d95f25f"], ["sounds/q_a9b8f5641d.mp3", "e968ec9e03f3"], ["sounds/q_b0fe9ebd9b.mp3", "1f80d6404493"], ["sounds/q_b736d8675a.mp3", "753d8a6aae43"], ["sounds/q_c634ec39cf.mp3", "9cf50d80b1f2"], ["sounds/q_ca34aa104a.mp3", "25ff336d5783"], ["sounds/q_d382284636.mp3", "b181f859bba7"], ["sounds/q_d56491a534.mp3", "e85c95fdb187"], ["sounds/q_dfa6bffdb8.mp3", "da0fc55c5cfe"], ["sounds/q_e14eb42269.mp3", "84e00b4be1aa"], ["sounds/q_e168ee642f.mp3", "01f41e9f3dd6"], ["sounds/q_e4f57207d8.mp3", "fe720613b309"], ["sounds/q_e7c0d37bbf.mp3", "0d0fbdd09ecf"], ["sounds/q_e8d690a2b0.mp3", "a4eb5ff45460"], ["sounds/q_e9e01f88bd.mp3", "48f3b302c633"], ["sounds/q_f20cd4c853.mp3", "9f9399ec9035"], ["sounds/q_f678f5f7b5.mp3", "461333de4f77"], ["sounds/result_full.mp3", "d188c683a63f"], ["sounds/result_good.mp3", "aa4d4f9d40a3"], ["sounds/result_ok.mp3", "775b6401dac4"], ["sounds/result_try.mp3", "11a2251a325e"], ["sounds/right_1.mp3", "08cfd74aba1c"], ["sounds/right_2.mp3", "8573face2ba6"], ["sounds/right_3.mp3", "9a6ed2bd3aee"], ["sounds/right_4.mp3", "d50ac8767a83"], ["sounds/right_5.mp3", "916695660a09"], ["sounds/start.mp3", "6aaad7631816"], ["sounds/subjects.mp3", "04dd4a9ae9c5"], ["sounds/welcome.mp3", "f3fd387a5620"], ["sounds/wrong_1.mp3", "8a9d553f4adc"], ["sounds/wrong_2.mp3", "974d3d87fba2"], ["sounds/wrong_3.mp3", "01e9743c2530"], ["style.css", "ad30949e4c22"]];
const CORE = ['./', 'index.html', 'style.css', 'app.js', 'manifest.json', 'img/owl.svg', 'data/tashkeel.json'];  // the app cannot start without them
const META = '__files__';

async function oldCopies() {  // {file: saved cache} from the versions saved before, when the file did not change
  const found = {};
  for (const k of await caches.keys()) {
    if (k === VERSION) continue;
    const c = await caches.open(k), m = await c.match(META);
    const prints = m ? await m.json() : {};
    for (const [f, h] of FILES) if (!found[f] && h && prints[f] === h) found[f] = c;
  }
  return found;
}
async function save(cache, [f], old) {
  if (await cache.match(f)) return;
  if (old[f]) { const r = await old[f].match(f); if (r) { await cache.put(f, r); return; } }
  const r = await fetch(new Request(f, { cache: 'reload' }));  // skips the browser's HTTP cache: never an old file
  if (!r.ok) throw new Error(f + ' ' + r.status);
  await cache.put(f, r);
}
async function fill(cache, old) {  // every file, six at a time
  const queue = FILES.slice();
  await Promise.all(Array.from({ length: 6 }, async () => {
    for (let x; (x = queue.shift());) { try { await save(cache, x, old); } catch (e) { /* tried again later */ } }
  }));
  await cache.put(META, new Response(JSON.stringify(Object.fromEntries(FILES)), { headers: { 'Content-Type': 'application/json' } }));
}

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const cache = await caches.open(VERSION);
    await fill(cache, await oldCopies());
    for (const f of CORE) if (!(await cache.match(f))) throw new Error('missing ' + f);  // keep the working version until the new one can start
    await self.skipWaiting();
  })());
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
  }).catch(() => e.request.mode === 'navigate' ? c.match('./') : Response.error()))));
});
self.addEventListener('message', e => {
  const reply = x => e.ports[0] && e.ports[0].postMessage(x);
  if (e.data === 'version') reply({ version: VERSION });
  else if (e.data === 'status' || e.data === 'fill') e.waitUntil((async () => {
    const cache = await caches.open(VERSION);
    if (e.data === 'fill') await fill(cache, {});
    let done = 0; for (const [f] of FILES) if (await cache.match(f)) done++;
    reply({ done, total: FILES.length, ready: done === FILES.length, version: VERSION });
  })());
});
