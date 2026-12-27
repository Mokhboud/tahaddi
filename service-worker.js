/* RekazEdu «تحدي المعرفة»: keeps the whole app on the device (exams of every year included) so it works without internet,
   and updates by itself. tools/export_mobile.py writes VERSION and FILES ([file, fingerprint of its content]) at each publish.
   - each file is saved on its own: a broken connection never loses the others, and what is missing is fetched later
   - an update downloads only the files whose fingerprint changed (the others are copied from the saved version) */
const VERSION = 'rekaz-6c4000ea25dd';
const FILES = [["./", "21801f407bbc"], ["app.js", "cdb7586a0db2"], ["data/bank_0.json", "8e28432b1ac0"], ["data/bank_1.json", "1b18620260e3"], ["data/bank_2.json", "0819b3d4c37f"], ["data/bank_3.json", "d38a65172fa4"], ["data/bank_4.json", "02823dd9fdfc"], ["data/bank_5.json", "31bea2efe605"], ["data/tashkeel.json", "51001f511f9d"], ["data/years.json", "fd7db15d214d"], ["fonts/BalooBhaijaan2.ttf", "3e9f07fbc796"], ["fonts/Tajawal-Bold.ttf", "0342ab6b74b6"], ["fonts/Tajawal-ExtraBold.ttf", "3d1298b747c2"], ["fonts/Tajawal-Regular.ttf", "6882892da3e0"], ["icons/apple-touch-icon.png", "6876ee37f0ba"], ["icons/icon-192.png", "86dec692d868"], ["icons/icon-512.png", "a64fe6234861"], ["icons/icon-maskable-512.png", "795ef33c60fe"], ["img/owl.svg", "a0d5befaaf6a"], ["img/rekaz_logo.png", "bbca51db1223"], ["index.html", "21801f407bbc"], ["manifest.json", "709119650e95"], ["sounds/pre_color.mp3", "d5f37750080d"], ["sounds/pre_count.mp3", "1127b3df6756"], ["sounds/pre_listen_1.mp3", "ca2645e59e95"], ["sounds/pre_listen_2.mp3", "00b0b7d08231"], ["sounds/pre_listen_3.mp3", "7f6e0259f02a"], ["sounds/pre_listen_4.mp3", "ceaa249ea749"], ["sounds/pre_listen_5.mp3", "db0dc534fbf2"], ["sounds/pre_listen_6.mp3", "3a1c8a027865"], ["sounds/pre_listen_7.mp3", "51ef1586e0d3"], ["sounds/pre_listen_8.mp3", "c1a0810d06a9"], ["sounds/pre_match.mp3", "92e001d45a13"], ["sounds/pre_odd.mp3", "2f2547e9a208"], ["sounds/pre_order.mp3", "c267e700e27c"], ["sounds/pre_shape.mp3", "a60bc6dc04ba"], ["sounds/pre_sound.mp3", "5e06d8449ca4"], ["sounds/q_08ffd99b20.mp3", "9fffd29e5afc"], ["sounds/q_0b84ec31c9.mp3", "aaa33df119a9"], ["sounds/q_1943509ca5.mp3", "95087c053805"], ["sounds/q_1c09e00752.mp3", "2719d7ede4fb"], ["sounds/q_1c48a84353.mp3", "ee872aec096b"], ["sounds/q_1cb04c3fe4.mp3", "9d9dad16d3e6"], ["sounds/q_200ab730c2.mp3", "dae7e0b3dbb2"], ["sounds/q_24e4146985.mp3", "ddb0f9d4e670"], ["sounds/q_260286d271.mp3", "14d010d13eea"], ["sounds/q_2623a45fe3.mp3", "397c6b5ee25c"], ["sounds/q_27b86fc52d.mp3", "bab83521f155"], ["sounds/q_2b0810506f.mp3", "3afdff63b1cc"], ["sounds/q_2b8a4c3a0e.mp3", "ad08a5ec275f"], ["sounds/q_2f47f6cb22.mp3", "a086fa01c38c"], ["sounds/q_2f8eff7f9a.mp3", "b3a76b5f510f"], ["sounds/q_31d4472cde.mp3", "a5f2e4600d65"], ["sounds/q_31dd622c56.mp3", "d99a0e8a699f"], ["sounds/q_3669a79cb7.mp3", "c9cba3c17d7c"], ["sounds/q_393598f01d.mp3", "d311a988c314"], ["sounds/q_3e85656cc1.mp3", "4903a15be421"], ["sounds/q_4431a66c2d.mp3", "af664ee18f2c"], ["sounds/q_4acd8e1d08.mp3", "a4eb612a1c52"], ["sounds/q_59b5d3f1f8.mp3", "6c9ff3b8b2ae"], ["sounds/q_5f28134eac.mp3", "223e9033eca6"], ["sounds/q_5ff69bd2c7.mp3", "99151f591d1f"], ["sounds/q_675beb2e3f.mp3", "83cc07fdbadb"], ["sounds/q_696af3d2ef.mp3", "c9c3b7914a82"], ["sounds/q_6d5be5ac9f.mp3", "44f9f0c9ac9e"], ["sounds/q_70383a4494.mp3", "c1bdc24f1223"], ["sounds/q_7cc6300a05.mp3", "123722cb4c78"], ["sounds/q_7f2887c6fb.mp3", "de9593c7490c"], ["sounds/q_84a2bb0bca.mp3", "0c6bfca0b9f5"], ["sounds/q_8780cba638.mp3", "0d43694e6630"], ["sounds/q_8ce4957113.mp3", "655a38a1be6c"], ["sounds/q_916c0f2f30.mp3", "f56ed50526b8"], ["sounds/q_92554588ff.mp3", "cc9f2eb9033c"], ["sounds/q_96b428d7c2.mp3", "199831f1ecb1"], ["sounds/q_9be5d19372.mp3", "05a5b308ad75"], ["sounds/q_a0271239c2.mp3", "89c6e88f27ce"], ["sounds/q_a4007bef5f.mp3", "14748afc5d08"], ["sounds/q_a5ecc33e9e.mp3", "e15d03a20a63"], ["sounds/q_a9b8f5641d.mp3", "23459c816bce"], ["sounds/q_b0fe9ebd9b.mp3", "bd8147ff9172"], ["sounds/q_b736d8675a.mp3", "790032d109f9"], ["sounds/q_c634ec39cf.mp3", "cc4afcbdff55"], ["sounds/q_ca34aa104a.mp3", "89aaf6c49856"], ["sounds/q_d382284636.mp3", "d6130601697c"], ["sounds/q_d56491a534.mp3", "ba4431e8227a"], ["sounds/q_dfa6bffdb8.mp3", "0248175bb572"], ["sounds/q_e14eb42269.mp3", "edfdc0414f80"], ["sounds/q_e168ee642f.mp3", "2e2b16764915"], ["sounds/q_e4f57207d8.mp3", "4d42d69e3faa"], ["sounds/q_e7c0d37bbf.mp3", "afd63cf6106d"], ["sounds/q_e8d690a2b0.mp3", "654c0ffa6777"], ["sounds/q_e9e01f88bd.mp3", "7797235701fa"], ["sounds/q_f20cd4c853.mp3", "68159e57b2c2"], ["sounds/q_f678f5f7b5.mp3", "4eca03918eca"], ["sounds/result_full.mp3", "8032b91eb719"], ["sounds/result_good.mp3", "be9c9df8d7de"], ["sounds/result_ok.mp3", "96d47f88b5c2"], ["sounds/result_try.mp3", "19401e49ed26"], ["sounds/right_1.mp3", "9333344fc0fd"], ["sounds/right_2.mp3", "262c0d59e58b"], ["sounds/right_3.mp3", "ab4d42ca939f"], ["sounds/right_4.mp3", "a9651a0d750f"], ["sounds/right_5.mp3", "4d211d763005"], ["sounds/start.mp3", "d67c6ec56a67"], ["sounds/subjects.mp3", "071f6a5028f4"], ["sounds/welcome.mp3", "ce0430fa8ec6"], ["sounds/wrong_1.mp3", "f1c971a86008"], ["sounds/wrong_2.mp3", "294bc817a993"], ["sounds/wrong_3.mp3", "ea492ca99364"], ["style.css", "ad30949e4c22"], ["tahaddi-audit-fix-list.xlsx", "b4acb7d050f3"]];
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
