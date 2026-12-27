/* RekazEdu - «تحدي المعرفة» on the phone. The pupil corner of the desktop app as an installable web app that works offline.
   Exams come from data/bank_<year>.json (tools/export_mobile.py). Pupils, best results, stars and mistakes stay on this device (localStorage). */
'use strict';

// ---------------- constants (same as the desktop pupil corner, kids_mode.py) ----------------
const LETTERS = ['أ', 'ب', 'ج', 'د'];
const ANIMALS = ['🦁', '🐯', '🐼', '🐨', '🐸', '🐵', '🦊', '🐰', '🐻', '🐧', '🦄', '🐬', '🐢', '🦋', '🐝', '🐞'];
const PALS = [['#3B82F6', '#E8F1FF'], ['#F472B6', '#FFE6F1'], ['#FB923C', '#FFF1E6'], ['#22C55E', '#E7F9EC'],
  ['#8B5CF6', '#F1EBFF'], ['#14B8A6', '#E6FAF7'], ['#EAB308', '#FFF6D6'], ['#38BDF8', '#E6F6FE']];
const ANSWER_PALS = [['#7FB2FF', '#E8F1FF'], ['#6FD59A', '#E7F9EC'], ['#F7CD4A', '#FFF6D6'], ['#F28BB8', '#FFE6F1']];
const LEVEL_LOOK = { 0: ['🐥', '#EAB308'], 1: ['🐞', '#F472B6'], 2: ['🐟', '#FB923C'], 3: ['🚀', '#22C55E'], 4: ['🪐', '#3B82F6'], 5: ['🏆', '#8B5CF6'] };
const TERM_LOOK = { 1: ['🍂', 'الفصل الأول', '#F59E0B'], 2: ['❄️', 'الفصل الثاني', '#38BDF8'], 3: ['🌸', 'الفصل الثالث', '#F472B6'] };
const EXAM_NAMES = [['🦁', 'الأسد', 0], ['🐘', 'الفيل', 0], ['🐬', 'الدلفين', 0], ['🦅', 'الصقر', 0], ['🐰', 'الأرنب', 0], ['🐴', 'الحصان', 0],
  ['🐻', 'الدبّ', 0], ['🦊', 'الثعلب', 0], ['🏇', 'الفارس', 0], ['🐝', 'النحل', 0], ['🌙', 'القمر', 0], ['🚀', 'الصاروخ', 0],
  ['⛵', 'الشراع', 0], ['🌊', 'البحر', 0], ['⛰️', 'الجبل', 0], ['💎', 'الكنز', 0], ['🌳', 'البستان', 0], ['🐦', 'الطائر', 0],
  ['🚆', 'القطار', 0], ['💡', 'المصباح', 0], ['🦋', 'الفراشة', 1], ['⭐', 'النجمة', 1], ['🦒', 'الزرافة', 1], ['🐢', 'السلحفاة', 1],
  ['🦌', 'الغزالة', 1], ['☁️', 'السحابة', 1], ['🌹', 'الوردة', 1], ['☀️', 'الشمس', 1], ['🚢', 'السفينة', 1], ['✈️', 'الطائرة', 1],
  ['🚲', 'الدرّاجة', 1], ['🏰', 'القلعة', 1], ['🗼', 'المنارة', 1], ['🏝️', 'الجزيرة', 1], ['🌲', 'الغابة', 1], ['🌴', 'الواحة', 1]];
const KIND_LABEL = { fard: 'فرض', term: 'اختبار الفصل', year: 'مراجعة السنة' };
const PRAISE = [['right_1', '🎉 أحسنت!'], ['right_2', '🌟 رائع!'], ['right_3', '👏 ممتاز!'], ['right_4', '💯 إجابة صحيحة!'], ['right_5', '🚀 أنت بطل!']];
const CHEER = [['wrong_1', '💪 لا بأس!'], ['wrong_2', '🙂 انتبه إلى الشرح!'], ['wrong_3', '🌱 نتعلّم من أخطائنا!']];
const ENCOURAGE = ['اختر الإجابة الصحيحة', 'أنت قادر! 💪', 'ركّز جيّدًا 👀', 'فكّر قليلًا ثمّ اختر 🤔'];
const LEVEL_NAMES = { 0: 'التحضيري', 1: 'السنة الأولى', 2: 'السنة الثانية', 3: 'السنة الثالثة', 4: 'السنة الرابعة', 5: 'السنة الخامسة' };
// ---------------- storage on this device (never throws: private windows can refuse it) ----------------
const store = {
  get(k, d) { try { const v = localStorage.getItem('rk_' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('rk_' + k, JSON.stringify(v)); } catch (e) { /* full or blocked: the app still works */ } },
};
const S = { pupils: store.get('pupils', []), pupil: null, grade: store.get('grade', 1), subject: null, term: null, tab: 'all',
  sound: store.get('sound', true), tashkeel: store.get('tashkeel', true), contrast: store.get('contrast', false), size: store.get('size', 1.15), banks: {}, words: null, pendingReload: false };
const applySize = () => document.documentElement.style.setProperty('--k', S.size);

// ---------------- diacritics (tashkeel.py) and maths left to right (curriculum.ltr_math) ----------------
const WORD = /[ء-يً-ْٰ]+/g, VOWELS = /[ً-ِْ]/, MARKS = /[ً-ْٰـ]/g, AR = 'ء-ي';
const PHRASES = [['من هو', 'مَنْ هُوَ'], ['من هي', 'مَنْ هِيَ'], ['من الذي', 'مَنْ الَّذِي'], ['من التي', 'مَنْ الَّتِي']];
const plain = t => String(t).replace(MARKS, '');
function vowel(text) {
  if (!S.tashkeel || !S.words || !text || typeof text !== 'string') return text;
  for (const [a, b] of PHRASES) text = text.replace(new RegExp(`(^|[^${AR}])${a}(?=[^${AR}]|$)`, 'g'), `$1${b}`);
  return text.replace(WORD, w => VOWELS.test(w) ? w : (S.words[plain(w)] || w));
}
function vowelAll(texts) {  // one question's answers: all vowelled or none, so the right one never stands out
  if (!S.tashkeel || !S.words) return texts;
  for (const t of texts) for (const w of String(t).match(WORD) || []) if (plain(w).length > 1 && !VOWELS.test(w) && !(plain(w) in S.words)) return texts;
  return texts.map(t => vowel(String(t)));
}
const LRE = '‪', PDF = '‬';
const MATH = /[0-9٠-٩(_][0-9٠-٩ .,+\-−×÷=<>/%()؟_ ]*[0-9٠-٩)؟_%]/g;
function ltrMath(text) {
  if (!text) return text; text = String(text); if (text.includes(LRE)) return text;
  return text.replace(MATH, (m, off, str) => {
    const t = m.trim(), before = str.slice(0, off).trimEnd();
    if (before && '+-−×÷='.includes(before.slice(-1)) && t.includes('=')) {
      const i = t.indexOf('='), head = t.slice(0, i), rest = t.slice(i + 1).trim();
      if (/[0-9٠-٩]/.test(rest) && /[+\-−×÷=<>/]/.test(rest)) return m.replace(t, `${head}= ${LRE}${rest}${PDF}`);
    }
    if (!/[0-9٠-٩]/.test(t) || !/[+\-−×÷=<>/]/.test(t) || (/^[0-9٠-٩]+\s*-\s*[0-9٠-٩]+(\s*-\s*[0-9٠-٩]+)?$/.test(t) && !t.includes('=') && t.length > 9)) return m;
    const lead = m.slice(0, m.length - m.trimStart().length), trail = m.slice(m.trimEnd().length);
    return lead + LRE + t + PDF + trail;
  });
}
const show = t => ltrMath(vowel(t == null ? '' : String(t)));  // every text a pupil reads

// ---------------- small DOM helper ----------------
function h(tag, attrs, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === 'on') for (const [ev, fn] of Object.entries(v)) e.addEventListener(ev, fn);
    else if (k === 'style' && typeof v === 'object') for (const [p, x] of Object.entries(v)) e.style.setProperty(p, x);
    else if (k === 'class') e.className = v;
    else e.setAttribute(k, v === true ? '' : v);
  }
  for (const c of kids.flat()) if (c != null && c !== false) e.append(c instanceof Node ? c : document.createTextNode(String(c)));
  return e;
}
const T = (tag, attrs, text) => h(tag, attrs, show(text));  // element with a pupil text
const shade = (hex, f) => { const n = parseInt(hex.slice(1), 16); const c = [n >> 16, (n >> 8) & 255, n & 255].map(v => Math.max(0, Math.min(255, Math.round(v * f)))); return '#' + c.map(v => v.toString(16).padStart(2, '0')).join(''); };
const tint = (hex, k) => { const n = parseInt(hex.slice(1), 16); const c = [n >> 16, (n >> 8) & 255, n & 255].map(v => Math.round(255 - (255 - v) * k)); return '#' + c.map(v => v.toString(16).padStart(2, '0')).join(''); };
const colors = (c, filled) => ({ '--c': c, '--cd': shade(c, .8), '--bg': filled ? c : tint(c, .14) });
const pill = (text, c, onclick, on) => T('button', { class: 'pill' + (on ? ' on' : ''), style: { '--c': c, '--cd': shade(c, .7) }, on: { click: onclick } }, text);
const rand = a => a[Math.floor(Math.random() * a.length)];
const app = () => document.getElementById('app');
function page(...kids) { const a = app(); a.replaceChildren(...kids); window.scrollTo(0, 0); }

// ---------------- sound ----------------
const audio = {};
function say(key) {
  if (!S.sound || !key || !/^[a-z0-9_]+$/.test(key)) return;
  try { Object.values(audio).forEach(a => a.pause()); const a = audio[key] || (audio[key] = new Audio(`sounds/${key}.mp3`)); a.currentTime = 0; a.play().catch(() => {}); } catch (e) { /* no sound on this device */ }
}

// ---------------- the owl ----------------
let OWL = '';
function owl(mood = 'normal', size = 74) {
  const d = h('div', { class: 'owl', style: { width: size + 'px' } }); d.innerHTML = OWL;
  for (const m of ['normal', 'joy', 'think']) d.querySelectorAll('.e-' + m).forEach(g => { g.style.display = m === mood ? '' : 'none'; });
  return d;
}
const owlRow = (text, mood) => h('div', { class: 'owlrow' }, owl(mood), T('div', { class: 'say' }, text));

// ---------------- data ----------------
async function bank(g) {
  if (!S.banks[g]) S.banks[g] = await (await fetch(`data/bank_${g}.json`)).json();
  return S.banks[g];
}
const pid = () => (S.pupil ? S.pupil.id : 'guest');
const best = () => store.get('best_' + pid(), {});
const starsFor = p => p >= 90 ? 3 : p >= 70 ? 2 : p >= 50 ? 1 : 0;
const totalStars = () => Object.values(best()).reduce((s, p) => s + starsFor(p), 0);
const mistakes = () => store.get('mistakes_' + pid(), []);

// ---------------- header ----------------
function header(back) {
  const right = [];
  if (back) right.push(pill('➡ رجوع', '#F59E0B', back, true));
  const who = S.pupil ? `${S.pupil.avatar} ${S.pupil.name}  ⭐ ${totalStars()}` : '👤 ضيف';
  return h('div', { class: 'head' }, right, T('span', { class: 'chip' }, who), h('span', { class: 'grow' }),
    pill(S.sound ? '🔊' : '🔇', '#3B82F6', () => { S.sound = !S.sound; store.set('sound', S.sound); rerender(); }),
    h('button', { class: 'pill upd' + (S.updating ? ' busy' : ''), title: 'تحديث التطبيق', style: { '--c': '#22C55E', '--cd': '#15803D' }, on: { click: () => checkUpdate(true) } }, '🔄'),
    pill('⚙', '#8B5CF6', settings));
}
let rerender = () => pupilsPage();

function settings() {
  const box = (label, key, fn) => h('label', {}, h('input', { type: 'checkbox', ...(S[key] ? { checked: true } : {}), on: { change: e => { S[key] = e.target.checked; store.set(key, S[key]); fn && fn(); } } }), show(label));
  const sh = h('div', { class: 'sheet', on: { click: e => { if (e.target === sh) { sh.remove(); rerender(); } } } },
    h('div', { class: 'in' },
      T('h3', { class: 'center' }, '⚙ الإعدادات'),
      box('🔊 الصوت', 'sound'),
      box('✏️ تشكيل الكلمات (الحركات)', 'tashkeel'),
      box('🌓 تباين عالٍ', 'contrast', () => document.body.classList.toggle('contrast', S.contrast)),
      T('div', { class: 'step' }, '🔠 حجم الحروف'),
      h('div', { class: 'row' }, [[1, 'عادي'], [1.15, 'كبير'], [1.3, 'كبير جدًّا']].map(([k, n]) => pill(n, '#3B82F6', () => { S.size = k; store.set('size', k); applySize(); sh.remove(); settings(); }, S.size === k))),
      h('p', {}),
      S.pupil ? pill('👋 تلميذ آخر', '#14B8A6', () => { sh.remove(); S.pupil = null; pupilsPage(); }) : null, ' ',
      pill('✔ تمّ', '#22C55E', () => { sh.remove(); rerender(); }, true), offlineLine()));
  document.body.append(sh);
}

function brand() {
  return h('div', { class: 'brand' }, h('img', { src: 'img/rekaz_logo.png', alt: 'شعار REKAZ SOLUTIONS' }),
    h('div', { class: 'col' }, T('h1', {}, 'تحدي المعرفة'), T('div', { class: 'min' }, 'وفق منهاج وزارة التربية الوطنية'),
      h('div', { class: 'tags' }, T('span', { class: 'dz' }, '🇩🇿 الجزائر'), T('span', {}, 'الجيل الثاني'))));
}

// ---------------- 1. who is playing ----------------
function pupilsPage() {
  rerender = pupilsPage; S.pupil = null;
  const cards = S.pupils.map((p, i) => {
    const c = h('button', { class: 'pick', style: colors(PALS[i % PALS.length][0]), on: { click: () => pick(p) } },
      h('div', { class: 'emo' }, p.avatar), T('div', { class: 't' }, p.name), T('div', { class: 's' }, LEVEL_NAMES[p.grade]));
    return c;
  });
  cards.push(h('button', { class: 'pick', style: colors('#22C55E'), on: { click: newPupil } }, h('div', { class: 'emo' }, '➕'), T('div', { class: 't' }, 'تلميذ جديد')));
  cards.push(h('button', { class: 'pick', style: colors('#94A3B8'), on: { click: () => pick(null) } }, h('div', { class: 'emo' }, '👤'), T('div', { class: 't' }, 'ضيف'), T('div', { class: 's' }, 'تدرّب بدون اسم')));
  page(header(null), brand(), owlRow(S.pupils.length ? 'مرحبًا! من سيتعلّم اليوم؟ 👋' : 'مرحبًا! أضف اسمك لنبدأ 👋', 'normal'),
    T('div', { class: 'step' }, '👤 اختر اسمك'), h('div', { class: 'grid' }, cards),
    S.pupils.length ? h('p', { class: 'center' }, pill('🗑 حذف تلميذ', '#94A3B8', removePupil)) : null,
    T('p', { class: 'privacy' }, '🔒 الأسماء والنتائج محفوظة على هذا الجهاز فقط، ولا تُرسَل إلى أيّ مكان.'), offlineLine());
}
function pick(p) { S.pupil = p; if (p) { S.grade = p.grade; } say('subjects'); homePage(); }
function newPupil() {
  let avatar = ANIMALS[S.pupils.length % ANIMALS.length], grade = S.grade;
  const name = h('input', { class: 'name', placeholder: 'الاسم', maxlength: 20 });
  const av = h('div', { class: 'grid small' }), gr = h('div', { class: 'grid small' });
  const draw = () => {
    av.replaceChildren(...ANIMALS.map((a, i) => h('button', { class: 'pick' + (a === avatar ? ' on' : ''), style: { ...colors(PALS[i % 8][0], a === avatar), 'min-height': '64px' }, on: { click: () => { avatar = a; draw(); } } }, h('div', { class: 'emo' }, a))));
    gr.replaceChildren(...Object.keys(LEVEL_NAMES).map(g => { const [e, c] = LEVEL_LOOK[g]; return h('button', { class: 'pick' + (+g === grade ? ' on' : ''), style: colors(c, +g === grade), on: { click: () => { grade = +g; draw(); } } }, h('div', { class: 'emo' }, e), T('div', { class: 't' }, LEVEL_NAMES[g])); }));
  };
  draw();
  rerender = () => {};
  page(header(pupilsPage), owlRow('ما اسمك؟ اختر صورتك وسنتك الدراسية', 'think'),
    h('div', { class: 'card' }, T('div', { class: 'step' }, '1 الاسم'), name, T('div', { class: 'step' }, '2 الصورة'), av, T('div', { class: 'step' }, '3 السنة الدراسية'), gr),
    T('button', { class: 'cta', on: { click: () => {
      const n = name.value.trim(); if (!n) { name.focus(); return; }
      const p = { id: 'p' + Date.now(), name: n, avatar, grade }; S.pupils.push(p); store.set('pupils', S.pupils); pick(p);
    } } }, '✔ حفظ'));
  name.focus();
}
function removePupil() {
  const sh = h('div', { class: 'sheet', on: { click: e => { if (e.target === sh) sh.remove(); } } }, h('div', { class: 'in' }, T('h3', { class: 'center' }, '🗑 حذف تلميذ ونتائجه من هذا الجهاز'),
    ...S.pupils.map(p => h('p', {}, pill(`${p.avatar} ${p.name}`, '#F43F5E', () => {
      if (!confirm(`حذف ${p.name} ونتائجه؟`)) return;
      S.pupils = S.pupils.filter(x => x.id !== p.id); store.set('pupils', S.pupils);
      try { localStorage.removeItem('rk_best_' + p.id); localStorage.removeItem('rk_mistakes_' + p.id); localStorage.removeItem('rk_last_' + p.id); } catch (e) { /* ignore */ }
      sh.remove(); pupilsPage();
    })))));
  document.body.append(sh);
}

// ---------------- 2. home: subject, year, term ----------------
async function homePage() {
  rerender = homePage;
  page(header(pupilsPage), h('div', { class: 'loading' }, '⏳'));
  const data = await bank(S.grade);
  const subs = data.subjects;
  if (!S.subject || !subs.some(s => s.name === S.subject)) S.subject = (subs.find(s => !s.extra) || subs[0] || {}).name;
  if (!S.term) S.term = currentTerm();
  const last = store.get('last_' + pid(), null);
  const left = [brand()];
  if (last && last.grade === S.grade) {
    const nxt = nextExam(data, last.subject);
    if (nxt) left.push(h('div', { class: 'start' }, T('h3', {}, '☀️ ابدأ من هنا:'), T('p', { class: 'muted' }, `${last.subject} • ${nxt.l || nxt.title}`),
      T('button', { class: 'pill on', style: { '--c': '#FF8A00', '--cd': '#C2570C' }, on: { click: () => startExam(nxt) } }, '▶ ابدأ')));
  }
  if (S.pupil) left.push(h('div', { class: 'row', style: { 'justify-content': 'center', margin: '6px 0' } }, T('span', { class: 'chip' }, `⭐ ${totalStars()}`), T('span', { class: 'chip', style: { 'border-color': '#C4B5FD', color: '#6D28D9' } }, `🔁 ${mistakes().length}`)));
  left.push(owlRow(S.pupil ? `مرحبًا يا ${S.pupil.name}! هيا نتعلّم 👋` : 'مرحبًا! هيا نتعلّم 👋', 'joy'));
  left.push(h('div', { class: 'card' }, T('div', { class: 'step' }, '📈 متابعة تعلّمي'),
    h('div', { class: 'row' }, pill('📈 تقدّمي', '#3B82F6', progressPage), pill(`🔁 راجع أخطائي (${mistakes().filter(m => m.g === S.grade).length})`, '#14B8A6', startReview))));
  const subjCards = subs.map(s => h('button', { class: 'pick' + (s.name === S.subject ? ' on' : ''), style: colors(s.extra ? '#9AA3B2' : s.color, s.name === S.subject), on: { click: () => { S.subject = s.name; homePage(); } } },
    h('div', { class: 'emo' }, s.emoji), T('div', { class: 't' }, s.name), T('div', { class: 's' }, s.extra ? '➕ تدريب إضافي' : `${s.count} اختبار`)));
  const yearCards = Object.keys(LEVEL_NAMES).map(g => { const [e, c] = LEVEL_LOOK[g]; return h('button', { class: 'pick' + (+g === S.grade ? ' on' : ''), style: colors(c, +g === S.grade), on: { click: () => { S.grade = +g; store.set('grade', S.grade); S.subject = null; homePage(); } } }, h('div', { class: 'emo' }, e), T('div', { class: 't' }, LEVEL_NAMES[g])); });
  const termCards = [1, 2, 3].map(t => { const [e, n, c] = TERM_LOOK[t]; return h('button', { class: 'pick' + (t === S.term ? ' on' : ''), style: colors(c, t === S.term), on: { click: () => { S.term = t; homePage(); } } }, h('div', { class: 'emo' }, e), T('div', { class: 't' }, n)); });
  const step = (n, text) => h('div', { class: 'step' }, h('b', {}, n), show(text));
  const right = [step('1', 'اختر المادة'), h('div', { class: 'grid' }, subjCards),
    step('2', 'اختر السنة'), h('div', { class: 'grid small' }, yearCards),
    step('3', 'اختر الفصل'), h('div', { class: 'grid small' }, termCards),
    T('button', { class: 'cta', on: { click: () => pathPage() } }, '🎯 هيا نختار الاختبار')];
  page(header(pupilsPage), h('div', { class: 'two' }, h('div', {}, left), h('div', {}, right)));
}
function currentTerm() { const m = new Date().getMonth() + 1; return m >= 9 || m <= 1 ? (m >= 12 || m === 1 ? 2 : 1) : m <= 3 ? 2 : 3; }
function nextExam(data, subject) {
  const si = data.subjects.findIndex(s => s.name === subject), b = best();
  return data.exams.find(e => e.s === si && !(b[e.id] >= 50)) || null;
}

// ---------------- 3. the exams of a subject and term ----------------
async function pathPage(tab) {
  rerender = () => pathPage(); if (tab) S.tab = tab;
  const data = await bank(S.grade), si = data.subjects.findIndex(s => s.name === S.subject), subj = data.subjects[si];
  if (!subj) return homePage();
  const all = data.exams.filter(e => e.s === si);
  const terms = [...new Set(all.map(e => e.t))].sort();
  if (!terms.includes(S.term)) S.term = terms[0];
  const inTerm = all.filter(e => e.t === S.term), b = best(), cnt = {};
  const steps = inTerm.map(e => { const k = KIND_LABEL[e.k] ? e.k : 'p'; cnt[k] = (cnt[k] || 0) + 1; return { e, k, n: cnt[k], pct: b[e.id] }; });
  const official = steps.filter(s => s.k !== 'p'), shown = S.tab === 'official' ? official : steps;
  const nxt = shown.find(s => !(s.pct >= 50)), done = steps.filter(s => s.pct >= 50).length;
  const cards = shown.map((s, i) => {
    const [emo, name, fem] = EXAM_NAMES[(s.n - 1) % EXAM_NAMES.length];
    const [icon, top, sub] = s.k === 'p' ? [emo, `اختبار ${s.n}`, `${name} ${fem ? 'الشجاعة' : 'الشجاع'}`] : ['📝', `${KIND_LABEL[s.k]} ${s.n}`, 'على نمط الاختبار الرسمي'];
    const st = s.pct != null ? starsFor(s.pct) : null;
    return h('button', { class: 'pick', title: s.e.l || s.e.title, style: colors(PALS[i % PALS.length][0]), on: { click: () => startExam(s.e) } },
      s === nxt ? T('span', { class: 'badge' }, 'التالي') : null, h('div', { class: 'emo' }, icon),
      T('div', { class: 't', style: { color: '#F97316' } }, top), T('div', { class: 's' }, sub),
      st != null ? h('div', {}, '⭐'.repeat(st) + '☆'.repeat(3 - st)) : null);
  });
  page(header(homePage),
    h('div', { class: 'card' }, T('h2', { style: { margin: 0, 'font-family': 'var(--title)' } }, S.pupil ? `${S.pupil.avatar} اختبارات ${S.pupil.name}` : `${subj.emoji} اختبارات ${subj.name}`),
      T('div', { class: 'muted' }, `${subj.emoji} ${subj.name} • ${LEVEL_NAMES[S.grade]} • ${TERM_LOOK[S.term][1]} • ` + (S.pupil ? `أنجزت ${done} / ${steps.length}` : 'تقدّم الضيف لا يُحفظ'))),
    h('div', { class: 'row' }, terms.map(t => pill(`${TERM_LOOK[t][0]} ${TERM_LOOK[t][1]}`, TERM_LOOK[t][2], () => { S.term = t; pathPage(); }, t === S.term))),
    h('div', { class: 'row', style: { margin: '8px 0' } }, pill('كل الاختبارات', '#8B5CF6', () => pathPage('all'), S.tab === 'all'),
      pill(`📝 الرسمية (${official.length})`, '#8B5CF6', () => pathPage('official'), S.tab === 'official')),
    shown.length ? h('div', { class: 'grid' }, cards) : T('p', { class: 'loading' }, '📭 لا توجد اختبارات بعد'));
}

// ---------------- 4. the quiz ----------------
let Q = null;
async function startExam(e) {
  const data = await bank(S.grade);
  const qs = e.q.map(i => ({ ...data.pool[i], _i: i }));
  runQuiz({ title: e.l || e.title, exam: e, qs, data });
}
async function startReview() {
  const data = await bank(S.grade);
  const list = mistakes().filter(m => m.g === S.grade).slice(-10);
  if (!list.length) { toast('👍 لا توجد أخطاء تنتظر المراجعة. أحسنت!'); return; }
  runQuiz({ title: '🔁 مراجعة أخطائي', exam: null, review: true, qs: list.map(m => ({ ...data.pool[m.i], _i: m.i })), data });
}
function runQuiz(o) {
  Q = { ...o, i: 0, res: {}, orig: o.qs.slice(), correct: 0, done: 0, total: o.qs.length, hearts: 3, streak: 0, bestStreak: 0, xp: 0, timer: null };
  rerender = () => {}; say('start'); drawQuiz();
}
function drawQuiz() {
  const q = Q.qs[Q.i]; Q.answered = false; Q.hint = false; clearTimeout(Q.timer);
  const kind = q.type || 'choice', pct = Math.round(100 * Q.done / Math.max(1, Q.total));
  const top = h('div', { class: 'qtop' }, h('button', { class: 'x', title: 'ترك الاختبار', on: { click: () => { if (confirm(plain(vowel('هل تريد ترك الاختبار؟')))) { clearTimeout(Q.timer); Q = null; if (S.pendingReload) updated(); else pathPage(); } } } }, '✕'),
    h('span', { style: { color: '#E11D48' } }, '❤️'.repeat(Q.hearts) + '🤍'.repeat(3 - Q.hearts)), h('span', { class: 'sp' }),
    h('span', { style: { color: '#EA580C' } }, `🔥 ${Q.streak}`), h('span', { style: { color: '#D97706' } }, `⭐ ${Q.xp}`));
  const info = h('div', { class: 'qinfo' }, T('span', {}, q.check ? '🔍 سؤال مشابه للتأكّد من الفهم' : `السؤال ${Q.done + 1} / ${Q.total}`), h('span', {}, pct + '%'));
  const bar = h('div', { class: 'bar' }, h('i', { style: { width: pct + '%' } }));
  Q.say = T('div', { class: 'say' }, Q.done === 0 && !q.check ? (S.pupil ? `بالتوفيق يا ${S.pupil.name}! 🍀` : 'بالتوفيق! 🍀') : rand(ENCOURAGE));
  Q.owl = h('div', {}, owl('normal', 60));
  const hintB = h('button', { title: 'تلميح: إخفاء إجابة خاطئة', on: { click: hint } }, '💡'); if (kind !== 'choice') hintB.disabled = true;
  const tools = h('div', { class: 'owlrow tools' }, Q.owl, Q.say, hintB, h('button', { title: 'الصوت', on: { click: () => { S.sound = !S.sound; store.set('sound', S.sound); drawQuiz(); } } }, S.sound ? '🔊' : '🔇'));
  const tagText = [Q.review ? Q.title : (Q.exam && Q.exam.l), q.exercise].filter(Boolean).join(' • ');
  const card = h('div', { class: 'qcard' }, tagText ? T('span', { class: 'tag' }, tagText) : null,
    q.passage ? T('div', { class: 'passage' }, q.passage) : null, T('div', { class: 'qtext' }, q.q || ''));
  Q.body = h('div', {}); Q.fb = h('div', { class: 'feedback hidden' });
  page(top, info, bar, tools, card, Q.body, Q.fb);
  if (kind === 'order') buildOrder(q); else if (kind === 'match') buildMatch(q); else if (kind === 'short') buildShort(q); else buildChoice(q);
  if (q.voice && Q.i) say(q.voice);
}
function buildChoice(q) {
  const raw = ['a', 'b', 'c', 'd'].map(k => q[k] == null ? '' : String(q[k]));
  const texts = vowelAll(raw), disp = /[؀-ۿ]/.test(String(q.q || '')) ? LETTERS : ['A', 'B', 'C', 'D'];
  const big = raw.every(v => v.length <= 3 && !/[؀-ۿA-Za-z0-9]/.test(v));
  const long = raw.some(v => plain(v).length > (big ? 99 : 12));
  Q.btns = raw.map((v, k) => {
    if (!v.trim()) return null;
    const [c, bg] = ANSWER_PALS[k];
    return h('button', { class: 'ans' + (big ? ' big' : ''), style: { '--c': c, '--cd': shade(c, .75), '--bg': bg }, on: { click: () => answer(k) } },
      big ? null : h('span', { class: 'l' }, disp[k]), h('span', { class: 'v' }, ltrMath(texts[k])));
  });
  Q.body.append(h('div', { class: 'answers' + (long ? ' one' : '') }, Q.btns.filter(Boolean)));
}
function hint() {
  const q = Q.qs[Q.i]; if (Q.answered || Q.hint || (q.type || 'choice') !== 'choice') return;
  const right = LETTERS.indexOf(q.ans), wrong = Q.btns.map((b, k) => b && k !== right && !b.disabled ? k : -1).filter(k => k >= 0);
  if (!wrong.length) return; const k = rand(wrong); Q.btns[k].disabled = true; Q.btns[k].classList.add('dim'); Q.hint = true;
  Q.say.textContent = show('💡 أخفيتُ إجابة خاطئة، فكّر في الباقي'); Q.owl.replaceChildren(owl('think', 60));
}
function answer(k) {
  if (Q.answered) return;
  const q = Q.qs[Q.i], right = LETTERS.indexOf(q.ans);
  Q.btns.forEach((b, j) => { if (!b) return; b.disabled = true; b.classList.add(j === right ? 'ok' : j === k ? 'bad' : 'dim'); });
  finish(k === right, q.x || q.explain ? `الجواب الصحيح بالأخضر\n💡 ${q.x || q.explain}` : 'الجواب الصحيح بالأخضر');
}
function buildShort(q) {
  const inp = h('input', { inputmode: /\d/.test((q.answers || [''])[0]) ? 'decimal' : 'text', on: { keydown: e => { if (e.key === 'Enter') go(); } } });
  const go = () => {
    if (Q.answered || !inp.value.trim()) return; inp.disabled = true;
    const norm = t => plain(t).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[\s ]/g, '').replace('،', ',').replace(',', '.').replace(/\.$/, '');
    const ok = (q.answers || []).some(a => norm(a) === norm(inp.value));
    const x = q.x || q.explain;
    finish(ok, `الجواب الصحيح: ${(q.answers || ['?'])[0]}` + (x ? `\n💡 ${x}` : ''));
  };
  Q.body.append(h('div', { class: 'short center' }, inp, ' ', T('button', { class: 'pill on', style: { '--c': '#22C55E', '--cd': '#15803D' }, on: { click: go } }, '✔ تحقّق')));
  setTimeout(() => inp.focus(), 50);
}
function buildOrder(q) {
  const items = (q.items || []).map(String); let shown = items.slice();
  for (let n = 0; n < 9 && items.length > 1 && shown.join('|') === items.join('|'); n++) shown.sort(() => Math.random() - .5);
  const pickd = [], line = h('div', { class: 'orderline center' }, '…');
  const row = h('div', { class: 'alt' }, shown.map(it => {
    const b = T('button', { style: { '--c': '#3B82F6' }, on: { click: () => {
      if (Q.answered) return; b.disabled = true; pickd.push(it); line.textContent = show('‏' + pickd.join('  ←  '));
      if (pickd.length === items.length) finish(pickd.join('|') === items.join('|'), 'الترتيب الصحيح: ‏' + items.join('  ←  '));
    } } }, it); return b;
  }));
  Q.body.append(line, row, h('p', { class: 'center' }, pill('↩ امسح وأعد', '#7A8CA5', () => { if (!Q.answered) { Q.body.replaceChildren(); buildOrder(q); } })));
}
function buildMatch(q) {
  const pairs = (q.pairs || []).map(p => [String(p[0]), String(p[1])]), lefts = pairs.map(p => p[1]).sort(() => Math.random() - .5);
  let sel = null, ok = 0, err = 0; const A = {}, B = {};
  pairs.forEach(([a], i) => {
    const b = lefts[i];
    A[a] = T('button', { style: { '--c': '#3B82F6' }, on: { click: () => { if (Q.answered || A[a].disabled) return; Object.values(A).forEach(x => x.classList.remove('sel')); sel = a; A[a].classList.add('sel'); } } }, a);
    B[b] = T('button', { style: { '--c': '#14B8A6' }, on: { click: () => {
      if (Q.answered || !sel || B[b].disabled) return;
      if (pairs.find(p => p[0] === sel)[1] === b) {
        A[sel].disabled = B[b].disabled = true; A[sel].classList.remove('sel'); A[sel].style.setProperty('--c', '#22C55E'); B[b].style.setProperty('--c', '#22C55E'); sel = null; ok++;
        if (ok === pairs.length) finish(err === 0, 'صل كلّ عنصر بزوجه: ' + pairs.map(p => `${p[0]} ⟷ ${p[1]}`).join('، '));
      } else { err++; Q.say.textContent = show('🤔 ليس هذا زوجه، جرّب غيره'); }
    } } }, b);
    Q.body.append(h('div', { class: 'match alt' }, A[a], h('span', {}, '⟷'), B[b]));
  });
}
function finish(right, wrongText) {
  Q.answered = true; const q = Q.qs[Q.i];
  if (!q.check) { Q.res[Q.done] = right; Q.done++; }
  if (right) { Q.streak++; Q.bestStreak = Math.max(Q.bestStreak, Q.streak); Q.xp += q.check ? 5 : 10; if (!q.check) Q.correct++; }
  else { Q.streak = 0; if (!q.check) Q.hearts = Math.max(0, Q.hearts - 1); }
  recordMistake(q, right);
  Q.owl.replaceChildren(owl(right ? 'joy' : 'normal', 60));
  const name = S.pupil ? ` يا ${S.pupil.name}` : '';
  Q.say.textContent = show(right ? `${rand(['ممتاز', 'أحسنت', 'رائع'])}${name}! 🌟` : `لا بأس${name}، انتبه للشرح 👇`);
  const [key, text] = right ? rand(PRAISE) : rand(CHEER);
  const msg = right ? text + (q.check ? '  فهمتَ الدرس 👍' : '\n⭐ +10') : `${text} ${wrongText}`;
  Q.fb.className = 'feedback ' + (right ? 'ok' : 'bad');
  Q.fb.replaceChildren(h('div', {}, show(msg)), T('button', { class: 'pill on next', style: { '--c': '#FF8A00', '--cd': '#C2570C' }, on: { click: next } }, Q.i < Q.qs.length - 1 ? 'التالي ⬅' : 'النتيجة 🏁'));
  if (!right && !q.check && !Q.review) { const sim = similar(q); if (sim) Q.qs.splice(Q.i + 1, 0, sim); }
  say(key); Q.fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  Q.timer = setTimeout(next, right ? 1600 : Math.min(12000, 3500 + 50 * wrongText.length));
}
function similar(q) {  // a question of the same skill from the bank, to check that the explanation was understood
  const pool = Q.data.pool, same = [];
  for (let i = 0; i < pool.length && same.length < 40; i++) { const x = pool[i]; if (i !== q._i && x.skill && x.skill === q.skill && (x.type || 'choice') === 'choice' && x.q !== q.q) same.push(i); }
  if (!same.length) return null; const i = rand(same); return { ...pool[i], _i: i, check: true };
}
function recordMistake(q, right) {
  if (!S.pupil || q._i == null) return;
  let m = mistakes().filter(x => !(x.g === S.grade && x.i === q._i));
  if (!right) m.push({ g: S.grade, i: q._i });
  store.set('mistakes_' + pid(), m.slice(-200));
}
function next() {
  if (!Q) return; clearTimeout(Q.timer);
  if (Q.i < Q.qs.length - 1) { Q.i++; drawQuiz(); } else resultPage();
}

// ---------------- 5. the result ----------------
function resultPage() {
  if (S.pendingReload) setTimeout(updated, 8000);  // the child sees the result first
  rerender = () => {};
  let got = 0, mx = 0; Q.orig.forEach((q, i) => { const m = +q.marks || 1; mx += m; if (Q.res[i]) got += m; });
  const pct = mx ? got / mx * 100 : 0, st = starsFor(pct), o = Q;
  if (o.exam && S.pupil) {
    const b = best(); b[o.exam.id] = Math.max(b[o.exam.id] || 0, pct); store.set('best_' + pid(), b);
    store.set('last_' + pid(), { grade: S.grade, subject: S.subject, id: o.exam.id });
  }
  say(pct >= 100 ? 'result_full' : pct >= 70 ? 'result_good' : pct >= 50 ? 'result_ok' : 'result_try');
  const msg = pct >= 90 ? 'ممتاز! أنت بطل 🏆' : pct >= 70 ? 'عمل جيّد! واصل 🌟' : pct >= 50 ? 'أحسنت، تحتاج قليلًا من التدريب 💪' : 'لا بأس، حاول مرّة أخرى 🌱';
  const weak = [...new Set(o.orig.filter((q, i) => !o.res[i]).map(q => q.skill || q.lesson).filter(Boolean))].slice(0, 4);
  const btns = [];
  if (S.pupil && o.correct < o.total && !o.review) btns.push(pill('📖 راجع أخطائي', '#8B5CF6', startReview, true));
  if (o.exam) btns.push(pill('🔄 إعادة المحاولة', '#FF8A00', () => startExam(o.exam), true));
  btns.push(pill('📋 الاختبارات', '#3B82F6', () => pathPage(), true));
  if (S.pupil) btns.push(pill('📈 تقدّمي', '#14B8A6', progressPage, true));
  btns.push(pill('🏠 الرئيسية', '#22C55E', homePage, true));
  Q = null;
  page(header(null), h('div', { class: 'res' }, h('div', { class: 'center', style: { display: 'flex', 'justify-content': 'center' } }, owl(pct >= 50 ? 'joy' : 'normal', 110)),
    h('div', { class: 'stars' }, '⭐'.repeat(st) + '☆'.repeat(3 - st)), T('h2', { style: { margin: 0, 'font-family': 'var(--title)' } }, msg),
    h('div', { class: 'score' }, `${o.correct} / ${o.total}`),
    h('div', { class: 'stats' }, [[o.correct, 'إجابات صحيحة', '#16A34A'], [Math.max(0, o.total - o.correct), 'إجابات خاطئة', '#EF4444'], [o.bestStreak, 'أفضل تتابع 🔥', '#F97316'], [o.xp, 'نقاط الخبرة ⭐', '#D97706']]
      .map(([n, c, col]) => h('div', {}, h('b', { style: { color: col } }, n), show(c)))),
    weak.length ? h('div', { class: 'weak' }, T('b', { style: { color: '#9A3412' } }, '📌 تدرّب أكثر على:'), T('div', {}, weak.join(' • '))) : null,
    !S.pupil ? T('p', { class: 'muted' }, 'تقدّم الضيف لا يُحفظ: أضف اسمك لحفظ النجوم') : null,
    h('div', { class: 'btns' }, btns)));
}

// ---------------- progress ----------------
async function progressPage() {
  rerender = progressPage;
  const data = await bank(S.grade), b = best();
  const rows = data.subjects.map((s, si) => {
    const ex = data.exams.filter(e => e.s === si), done = ex.filter(e => b[e.id] >= 50).length, tried = ex.filter(e => b[e.id] != null);
    const avg = tried.length ? Math.round(tried.reduce((t, e) => t + b[e.id], 0) / tried.length) : null;
    return h('div', { class: 'card' }, T('b', {}, `${s.emoji} ${s.name}`),
      h('div', { class: 'bar', style: { margin: '6px 0' } }, h('i', { style: { width: Math.round(100 * done / Math.max(1, ex.length)) + '%' } })),
      T('div', { class: 'muted' }, `أنجزت ${done} / ${ex.length}` + (avg != null ? ` • المعدّل ${avg}%` : '')));
  });
  page(header(homePage), owlRow(`⭐ ${totalStars()} نجمة • ${LEVEL_NAMES[S.grade]}`, 'joy'), rows);
}

// ---------------- messages and updates ----------------
function toast(text, action, label) {
  document.querySelectorAll('.toast').forEach(t => t.remove());
  const t = h('div', { class: 'toast' }, show(text), action ? h('button', { on: { click: action } }, show(label)) : null);
  document.body.append(t); if (!action) setTimeout(() => t.remove(), 3500);
}

async function boot() {
  document.body.classList.toggle('contrast', S.contrast); applySize();
  try { OWL = await (await fetch('img/owl.svg')).text(); } catch (e) { OWL = '🦉'; }
  try { S.words = await (await fetch('data/tashkeel.json')).json(); } catch (e) { S.words = {}; }
  pupilsPage();
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    const had = !!navigator.serviceWorker.controller;  // the first install also changes the controller: no reload then
    navigator.serviceWorker.register('service-worker.js').catch(() => {});
    const check = () => checkUpdate(false);
    setTimeout(check, 3000); setInterval(check, 2 * 60 * 1000);
    document.addEventListener('visibilitychange', check); window.addEventListener('online', check);
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (had) { if (Q) S.pendingReload = true; else updated(); } else offlineCheck(false); });
    navigator.serviceWorker.ready.then(() => offlineCheck(true));
    const watch = setInterval(() => { if (OFF && OFF.ready) clearInterval(watch); else offlineCheck(false); }, 3000);
    window.addEventListener('online', () => { if (!OFF || !OFF.ready) offlineCheck(true); });
  }
  try { if (sessionStorage.getItem('rk_updated')) { sessionStorage.removeItem('rk_updated'); toast('✅ تمّ تحديث التطبيق إلى آخر نسخة'); } } catch (e) { /* ignore */ }
}
// a new version on GitHub is seen within 2 minutes (or at once with 🔄): data/version.json is read fresh each time (the server keeps
// the other files up to 10 minutes), and the new version is installed from its own address, so no old copy can stand in the way
async function checkUpdate(manual) {
  if (!('serviceWorker' in navigator) || location.protocol === 'file:') { if (manual) toast('التحديث يعمل من رابط التطبيق على الإنترنت'); return; }
  if (S.updating) { if (manual) toast('⏳ يتمّ تحديث التطبيق…'); return; }
  if (!navigator.onLine) { if (manual) toast('📴 لا يوجد اتصال بالإنترنت: جرّب لاحقًا'); return; }
  if (!manual && document.visibilityState !== 'visible') return;
  if (manual) toast('🔄 البحث عن تحديث…');
  try {
    const live = (await (await fetch(`data/version.json?t=${Date.now()}`, { cache: 'no-store' })).json()).v;
    const cur = await swVersion();
    if (live && cur && live !== cur) {
      S.updating = true; document.querySelectorAll('.upd').forEach(b => b.classList.add('busy'));
      toast('⏳ يتمّ تحديث التطبيق…'); await navigator.serviceWorker.register(`service-worker.js?v=${live}`);
    } else if (manual) toast('✅ لديك آخر نسخة من التطبيق');
  } catch (e) { S.updating = false; if (manual) toast('📴 تعذّر الاتصال بالخادم: جرّب لاحقًا'); }
}
function swAsk(msg, wait = 5000) {  // a question to the service worker (null when there is none yet)
  return new Promise(res => {
    const c = navigator.serviceWorker && navigator.serviceWorker.controller; if (!c) return res(null);
    const ch = new MessageChannel(); ch.port1.onmessage = e => res(e.data); c.postMessage(msg, [ch.port2]); setTimeout(() => res(null), wait);
  });
}
const swVersion = () => swAsk('version').then(r => r && r.version);  // the version the app runs now

// ---------------- ready without internet ----------------
let OFF = null;  // {done, total, ready}: how many of the app's files are saved on this device
window.offlineState = () => OFF;
function offlineText() {
  if (!OFF) return show('⏳ يُحفَظ التطبيق للعمل بدون إنترنت…');
  if (OFF.ready) return show('✅ جاهز للعمل بدون إنترنت');
  return show(`⏳ يُحفَظ للعمل بدون إنترنت: ${Math.round(100 * OFF.done / OFF.total)}%` + (navigator.onLine ? '' : ' (اتّصل بالإنترنت لإكماله)'));
}
const offlineLine = () => h('p', { class: 'privacy offline' }, offlineText());
async function offlineCheck(fillMissing) {  // fillMissing: fetch what is not saved yet (a connection lost during the first download)
  const st = await swAsk(fillMissing && navigator.onLine ? 'fill' : 'status', fillMissing ? 180000 : 5000);
  if (st) { OFF = st; document.querySelectorAll('.offline').forEach(e => { e.textContent = offlineText(); }); }
  return st;
}
function updated() { try { sessionStorage.setItem('rk_updated', '1'); } catch (e) { /* ignore */ } location.reload(); }
boot();
