'use strict';
/* المجد - مدارس المجد الجديد الأهلية - نسخة تجريبية للعرض
   لا توجد قاعدة بيانات: كل البيانات تُحفظ في المتصفح فقط (localStorage) */
const KEY = 'almajd_demo_v4';
const RN = { admin: 'الإدارة', teacher: 'معلم', parent: 'ولي أمر', supervisor: 'مراقب', screen: 'شاشة الفصل' };
const ROLES = [
  { k: 'parent', n: 'ولي أمر', i: 'users', u: 'parent1' },
  { k: 'teacher', n: 'معلم', i: 'book', u: 'teacher1' },
  { k: 'screen', n: 'شاشة الفصل', i: 'screen', u: 'screen1' },
  { k: 'supervisor', n: 'مراقب', i: 'shield', u: 'guard1' },
  { k: 'admin', n: 'الإدارة', i: 'school', u: 'admin' }
];
const IC = {
  dash: '<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>',
  list: '<rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4h6v3H9z"/><path d="M9 12h6M9 16h4"/>',
  cap: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5"/>',
  book: '<path d="M12 6c-2-1.5-5-2-9-2v14c4 0 7 .5 9 2 2-1.5 5-2 9-2V4c-4 0-7 .5-9 2z"/><path d="M12 6v14"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><circle cx="17.5" cy="9" r="2.5"/><path d="M17 14c2.8 0 4.5 1.9 4.5 4.5"/>',
  school: '<path d="M3 21h18"/><path d="M5 21V9l7-5 7 5v12"/><path d="M10 21v-6h4v6"/><path d="M12 9v.01"/>',
  screen: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3M14 9l2 2"/>',
  sliders: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
  folder: '<rect x="3" y="4" width="18" height="5" rx="1.5"/><path d="M5 9v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9"/><path d="M10 13h4"/>',
  logout: '<path d="M9 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4"/><path d="M16 8l4 4-4 4M20 12H9"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  alert: '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.01"/>',
  go: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  userplus: '<circle cx="10" cy="8" r="3.5"/><path d="M3 20c0-3.6 3-6 7-6s7 2.4 7 6M19 8v6M16 11h6"/>',
  eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  download: '<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',
  play: '<path d="M6 4l14 8-14 8z"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.8"/><path d="M21 16l-5-5-8 8"/>',
  upload: '<path d="M12 16V5M7 9l5-5 5 5M5 20h14"/>'
};
const ico = (n, sz) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"${sz ? ` style="width:${sz}px;height:${sz}px"` : ''}>${IC[n]}</svg>`;
const PERMS = [
  ['request', 'إرسال طلب استدعاء'],
  ['addChild', 'إضافة ابن من حساب ولي الأمر'],
  ['view', 'عرض الطلبات'],
  ['send', 'إرسال الطالب للمراقب (أنا قادم)'],
  ['reject', 'رفض طلب الاستدعاء'],
  ['deliver', 'تأكيد تسليم الطالب'],
  ['switchClass', 'تغيير الفصل (للشاشة أو المعلم)']
];
const ST = { sent: 'بانتظار الطالب', onway: 'الطالب في الطريق', delivered: 'تم التسليم', rejected: 'مرفوض', unfinished: 'لم يكتمل' };
const TABS = [['home', 'نظرة عامة', 'dash'], ['reqs', 'الطلبات', 'list'], ['stu', 'الطلاب', 'cap'], ['par', 'أولياء الأمور', 'users'],
  ['tea', 'المعلمون', 'book'], ['scr', 'الشاشات', 'screen'], ['cls', 'الفصول', 'school'], ['acc', 'الحسابات والدخول', 'key'],
  ['photos', 'الصور المتحركة', 'image'], ['perm', 'الصلاحيات', 'sliders'], ['close', 'تقفيل اليوم', 'folder']];

function makeDefault() {
  const A = (id, user, pass, role, name, x = {}) => ({ id, user, pass, role, name, phone: '', cls: '', idNo: '', ...x });
  const on = (...k) => Object.fromEntries(PERMS.map(([p]) => [p, k.includes(p)]));
  return {
    classes: ['الأول أ', 'الأول ب', 'الثاني أ', 'الثالث أ'],
    accounts: [
      A('a0', 'admin', 'admin123', 'admin', 'إدارة المدرسة'),
      A('t1', 'teacher1', '1234', 'teacher', 'أ. سلطان الحربي', { phone: '0500000001', cls: 'الأول أ' }),
      A('t2', 'teacher2', '1234', 'teacher', 'أ. بدر الدوسري', { cls: 'الثاني أ' }),
      A('g1', 'guard1', '1234', 'supervisor', 'مراقب البوابة', { phone: '0500000003' }),
      A('c1', 'screen1', '1234', 'screen', 'شاشة الأول أ', { cls: 'الأول أ' }),
      A('c2', 'screen2', '1234', 'screen', 'شاشة الأول ب', { cls: 'الأول ب' }),
      A('c3', 'screen3', '1234', 'screen', 'شاشة الثاني أ', { cls: 'الثاني أ' }),
      A('c4', 'screen4', '1234', 'screen', 'شاشة الثالث أ', { cls: 'الثالث أ' }),
      A('p1', 'parent1', '1234', 'parent', 'محمد العتيبي', { phone: '0501234567', idNo: '1000000001' }),
      A('p2', 'parent2', '1234', 'parent', 'عبدالله الشمري', { phone: '0557654321', idNo: '1000000002' }),
      A('p3', 'parent3', '1234', 'parent', 'سعد القحطاني', { phone: '0533344455', idNo: '1000000003' })
    ],
    students: [
      { id: 's1', name: 'فهد محمد العتيبي', idNo: '1100000001', cls: 'الأول أ', parent: 'p1' },
      { id: 's2', name: 'ناصر محمد العتيبي', idNo: '1100000002', cls: 'الثالث أ', parent: 'p1' },
      { id: 's3', name: 'يوسف عبدالله الشمري', idNo: '1100000003', cls: 'الأول أ', parent: 'p2' },
      { id: 's4', name: 'خالد عبدالله الشمري', idNo: '1100000004', cls: 'الثاني أ', parent: 'p2' },
      { id: 's5', name: 'عمر سعد القحطاني', idNo: '1100000005', cls: 'الأول ب', parent: 'p3' },
      { id: 's6', name: 'تركي سعد القحطاني', idNo: '1100000006', cls: 'الثاني أ', parent: 'p3' }
    ],
    pending: [], requests: [], history: [],
    photos: [{ id: 'd1', src: 'assets/students.jpg', t: 'الطلاب عند البوابة' }, { id: 'd2', src: 'assets/classroom.jpg', t: 'الفصل والشاشة الذكية' }, { id: 'd3', src: 'assets/gate.jpg', t: 'المراقب عند البوابة' }],
    settings: { delayMin: 5, warnMin: 3, slideSec: 6 },
    perms: {
      parent: on('request', 'addChild'),
      teacher: on('view', 'send', 'switchClass'),
      screen: on('view', 'send', 'switchClass'),
      supervisor: on('view', 'deliver')
    }
  };
}

/* ---------- state & helpers ---------- */
const $ = s => document.querySelector(s);
const esc = t => String(t == null ? '' : t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
const time = t => t ? new Date(t).toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' }) : '';
const mins = ms => Math.max(0, Math.round(ms / 60000));
let state = load();
function load() {
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.accounts) { const d = makeDefault(); s.settings = Object.assign(d.settings, s.settings); if (!s.photos) s.photos = d.photos; if (!s.history) s.history = []; if (!s.pending) s.pending = []; return s; } } catch (e) {}
  return makeDefault();
}
function save(quiet) {
  try { localStorage.setItem(KEY, JSON.stringify(state)); return true; }
  catch (e) { if (!quiet) alert('تعذر الحفظ: مساحة المتصفح ممتلئة. احذف بعض الصور من قسم الصور.'); return false; }
}
const sess = () => { try { return JSON.parse(sessionStorage.getItem('s')); } catch (e) { return null; } };
const me = () => { const s = sess(); return s && state.accounts.find(a => a.id === s.id); };
const acc = id => state.accounts.find(a => a.id === id);
const par = id => acc(id) || { name: '—' };
const stu = id => state.students.find(s => s.id === id) || { name: 'طالب محذوف', cls: '—', parent: '' };
const can = (role, k) => role === 'admin' || !!(state.perms[role] && state.perms[role][k]);
const isActive = r => r.status === 'sent' || r.status === 'onway';
const late = r => isActive(r) && (Date.now() - r.t) / 60000 >= state.settings.delayMin;
function missing(a) {
  const m = [];
  if (['teacher', 'parent', 'supervisor'].includes(a.role) && !a.phone) m.push('الجوال');
  if (a.role === 'parent' && !a.idNo) m.push('رقم الهوية');
  if ((a.role === 'teacher' || a.role === 'screen') && !a.cls) m.push('الفصل');
  if (a.role === 'parent' && !state.students.some(s => s.parent === a.id)) m.push('الأبناء');
  return m;
}
const norm = t => String(t || '').replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/\D/g, '');
const validId = t => /^[12]\d{9}$/.test(t);
const mask = t => t ? '••••••' + String(t).slice(-4) : '';
const dupId = (d, self, isStu) => (isStu ? state.students : state.accounts.filter(a => a.role === 'parent')).some(x => x.idNo === d && x.id !== self);
const levelOf = ms => { const m = ms / 60000; return m >= state.settings.delayMin ? 'late' : m >= state.settings.warnMin ? 'warn' : 'ok'; };
const typing = () => { const e = document.activeElement; return e && /INPUT|SELECT|TEXTAREA/.test(e.tagName); };
addEventListener('storage', e => { if (e.key === KEY) { state = load(); if (me() && !typing()) render(); } });
setInterval(() => { if (me() && !typing()) render(); }, 20000);

/* ---------- confetti ---------- */
const cv = $('#confetti'), cx = cv.getContext('2d');
let P = [], running = false, cont = false;
const COL = ['#d4af37', '#f6e08f', '#18a8d0', '#8fd6ee', '#ffffff'];
function fit() { cv.width = innerWidth; cv.height = innerHeight; }
addEventListener('resize', fit); fit();
function spawn(n, burst) {
  for (let i = 0; i < n; i++) P.push({
    x: Math.random() * cv.width, y: burst ? -20 - Math.random() * 250 : -10,
    w: 6 + Math.random() * 6, h: 10 + Math.random() * 8, vy: 1.5 + Math.random() * 2.5,
    vx: -1 + Math.random() * 2, r: Math.random() * 6, vr: -.1 + Math.random() * .2, c: COL[Math.random() * COL.length | 0]
  });
}
function loop() {
  cx.clearRect(0, 0, cv.width, cv.height);
  if (cont && P.length < 60) spawn(1);
  P = P.filter(p => p.y < cv.height + 20);
  for (const p of P) {
    p.x += p.vx; p.y += p.vy; p.r += p.vr;
    cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.fillStyle = p.c; cx.globalAlpha = .85; cx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); cx.restore();
  }
  if (cont || P.length) requestAnimationFrame(loop); else running = false;
}
function confetti(mode) {
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  if (mode === 'loop') cont = true; else if (mode === 'stop') { if (cont) P = []; cont = false; } else spawn(130, true);
  if (!running) { running = true; loop(); }
}

/* ---------- moving photos ---------- */
let slideI = 0, slideT = null;
function slides() {
  const L = state.photos || [], n = L.length;
  return L.map((p, i) => `<img class="${i === slideI % n ? 'on' : ''}" src="${esc(p.src)}" alt="" onerror="this.remove()">`).join('');
}
function startSlides() {
  clearInterval(slideT);
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  slideT = setInterval(() => {
    slideI++;
    document.querySelectorAll('.slides').forEach(c => { const k = c.children.length; if (k) [...c.children].forEach((e, i) => e.classList.toggle('on', i === slideI % k)); });
  }, Math.max(3, state.settings.slideSec || 6) * 1000);
}
function shrink(f) {
  return new Promise((ok, no) => {
    const fr = new FileReader(); fr.onerror = no;
    fr.onload = () => { const im = new Image(); im.onerror = no; im.onload = () => {
      const k = Math.min(1, 1400 / im.width), c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
      c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); ok(c.toDataURL('image/jpeg', .82)); }; im.src = fr.result; };
    fr.readAsDataURL(f);
  });
}
async function addPhotos(files) {
  const list = [...files].filter(f => f.type.startsWith('image/'));
  if (!list.length) return;
  const room = 12 - state.photos.length;
  if (room <= 0) return alert('الحد الأقصى 12 صورة. احذف بعض الصور أولاً.');
  const added = [];
  for (const f of list.slice(0, room)) { try { added.push({ id: uid(), src: await shrink(f), t: f.name.replace(/\.[^.]+$/, '') }); } catch (e) {} }
  if (!added.length) return alert('تعذرت قراءة الصور');
  state.photos.push(...added);
  if (!save(true)) { state.photos.splice(-added.length); return alert('مساحة المتصفح ممتلئة. احذف بعض الصور ثم حاول مرة ثانية.'); }
  render();
  if (list.length > room) alert('تمت إضافة ' + room + ' صور فقط (الحد الأقصى 12).');
}

/* ---------- shared pieces ---------- */
const logoImg = `<img src="assets/logo.png" alt="شعار المدرسة" onerror="this.replaceWith('م')">`;
function header(title, sub, a) {
  return `<header class="top"><div class="brand"><span class="tile mini">${logoImg}</span><div><h1>${title}</h1><p>${sub}</p></div></div>
  <div class="who"><span>${esc(a.name)}</span><button class="ghost sm" data-act="logout">${ico('logout')} خروج</button></div></header>`;
}
const banner = (_img, t, sub, cls = '') => `<section class="banner ${cls}"><div class="slides">${slides()}</div><div class="bn-t"><h2>${t}</h2><p>${sub}</p></div></section>`;

function reqCard(r, role) {
  const s = stu(r.sid), p = par(s.parent), act = isActive(r), lv = act ? levelOf(Date.now() - r.t) : null, isLate = lv === 'late';
  let b = '';
  if (r.status === 'sent' && can(role, 'send')) b += `<button class="gold" data-act="send" data-id="${r.id}">${ico('go')} أنا قادم</button>`;
  if (r.status === 'onway' && can(role, 'deliver')) b += `<button class="gold" data-act="deliver" data-id="${r.id}">${ico('check')} تأكيد التسليم</button>`;
  if (act && can(role, 'reject')) b += `<button class="danger" data-act="reject" data-id="${r.id}">${ico('x')} رفض</button>`;
  const wait = act ? ` - منذ ${mins(Date.now() - r.t)} د` : r.tDone ? ` - استغرق ${mins(r.tDone - r.t)} د` : '';
  const idl = (role === 'supervisor' || role === 'admin') && p.idNo ? ` - هوية ولي الأمر: ${mask(p.idNo)}` : '';
  return `<div class="req ${r.status}${isLate ? ' late' : lv === 'warn' ? ' warn' : ''}"><div class="av">${esc(s.name[0])}</div>
  <div><h3>${esc(s.name)}</h3><p>${esc(s.cls)} - ولي الأمر: ${esc(p.name)}${idl} - طُلب ${time(r.t)}${wait}</p></div>
  <div class="tags"><span class="chip ${r.status}">${ST[r.status]}</span>${isLate ? `<span class="chip late">${ico('alert')} متأخر</span>` : lv === 'warn' ? '<span class="chip warn">يقترب من التأخير</span>' : ''}</div><div class="btns">${b}</div></div>`;
}
const noView = `<div class="empty">ليس لديك صلاحية عرض الطلبات. تواصل مع الإدارة.</div>`;

/* ---------- login ---------- */
function loginView() {
  return `<main class="auth"><section class="brandside"><div class="slides">${slides()}</div>
  <div class="bs-top"><div class="tile">${logoImg}</div><small>نظام المجد</small></div>
  <div><h1 class="school">مدارس المجد<br>الجديد الأهلية<em>انصراف آمن، منظّم، وهادئ</em></h1>
  <p class="sys">استدعاء ولي الأمر يصل إلى شاشة الفصل ثم إلى بوابة الانصراف خلال لحظات.</p>
  <div class="award"><div class="medal">★</div><div><b>حائزة على جائزة التميز</b><div class="years"><i>2024</i><i>2025</i><i>2026</i></div></div></div></div></section>
  <section class="formside"><form id="lf" class="card login"><h2>تسجيل الدخول</h2><p class="lead">أدخل اسم المستخدم والرمز السري الخاص بك</p>
  <label class="field">اسم المستخدم<input id="lu" autocomplete="username" autocapitalize="off" dir="ltr"></label>
  <label class="field">الرمز السري<span class="pw"><input id="lp" type="password" autocomplete="current-password" dir="ltr"><button type="button" class="eye" data-act="eye" aria-label="إظهار الرمز السري">${ico('eye')}</button></span></label>
  <p class="err" id="err" role="alert"></p><button class="gold big" type="submit">دخول</button>
  <div class="quick"><span>دخول سريع للعرض التجريبي</span><div>${ROLES.map(r => `<button type="button" class="pill" data-act="quick" data-u="${r.u}">${ico(r.i)} ${r.n}</button>`).join('')}</div></div>
  </form></section></main>`;
}
function doLogin(u, p) {
  const a = state.accounts.find(x => x.user.toLowerCase() === String(u).trim().toLowerCase() && x.pass === p);
  if (!a) { const e = $('#err'); if (e) e.textContent = 'اسم المستخدم أو الرمز السري غير صحيح'; return; }
  sessionStorage.setItem('s', JSON.stringify({ id: a.id }));
  sessionStorage.removeItem('tab');
  render(true);
}

/* ---------- parent ---------- */
function steps(r) {
  if (r.status === 'rejected') return `<div class="chip rejected">تم رفض الطلب، تواصل مع الإدارة</div>`;
  const n = { sent: 1, onway: 2, delivered: 3 }[r.status] || 0;
  return `<div class="track">${['وصل الفصل', 'الطالب في الطريق', 'تم التسليم'].map((t, i) => `<div class="st ${i < n ? 'done' : ''}"><i></i><span>${t}</span></div>`).join('')}</div>`;
}
function parentView(a) {
  const kids = state.students.filter(s => s.parent === a.id), ok = can('parent', 'request');
  const cards = kids.map(k => {
    const r = state.requests.filter(x => x.sid === k.id).sort((x, y) => y.t - x.t)[0];
    const active = r && isActive(r);
    return `<div class="kid"><div class="av big">${esc(k.name[0])}</div><h3>${esc(k.name)}</h3><p>${esc(k.cls)}</p>
    ${r && r.status !== 'delivered' ? steps(r) : ''}
    <button class="gold big" data-act="request" data-id="${k.id}" ${active || !ok ? 'disabled' : ''}>${active ? ico('check') + ' تم إرسال الطلب' : ico('go') + ' أنا قادم'}</button></div>`;
  }).join('');
  const mine = new Set(kids.map(k => k.id));
  const hist = state.requests.filter(r => mine.has(r.sid) && !isActive(r)).sort((x, y) => y.t - x.t).slice(0, 6);
  const pend = state.pending.filter(x => x.parent === a.id);
  const add = can('parent', 'addChild') ? `<h2 class="sec">إضافة ابن</h2><div class="card form"><input id="cn" placeholder="اسم الطالب الكامل"><input id="ci" placeholder="رقم هوية الطالب" inputmode="numeric" maxlength="10" dir="ltr"><select id="cc">${clsOpts()}</select><button class="gold" data-act="addChild">${ico('userplus')} إرسال للإدارة للموافقة</button></div>` : '';
  return header(`أهلاً ${esc(a.name)}`, 'مدارس المجد الجديد الأهلية', a) + `<div class="wrap">
  ${banner('', 'أبناؤنا أمانة', 'اضغط "أنا قادم" عند وصولك إلى بوابة المدرسة، ونجهّز لك ابنك', 'sh')}
  <h2 class="sec" style="margin-top:22px">أبنائي</h2><div class="kids">${cards || '<div class="empty">لا يوجد أبناء مرتبطون بحسابك. أضف ابنك من الأسفل أو تواصل مع الإدارة.</div>'}</div>
  ${pend.length ? `<h2 class="sec">طلبات الإضافة</h2><div class="hist">${pend.map(x => `<div><span>${esc(x.name)} - ${esc(x.cls)}</span><span><span class="chip ${x.status === 'pending' ? 'sent' : 'rejected'}">${x.status === 'pending' ? 'بانتظار موافقة الإدارة' : 'رفضتها الإدارة'}</span> <button class="ghost sm" data-act="delPend" data-id="${x.id}">إخفاء</button></span></div>`).join('')}</div>` : ''}
  ${add}
  <h2 class="sec">آخر العمليات</h2><div class="hist">${hist.map(r => `<div><span>${esc(stu(r.sid).name)}</span><span class="chip ${r.status}">${ST[r.status]} - ${time(r.t)}</span></div>`).join('') || '<div class="empty">لا توجد عمليات سابقة</div>'}</div></div>`;
}

/* ---------- class screen / teacher / supervisor ---------- */
function classView(a) {
  const role = a.role, cls = a.cls, isScr = role === 'screen', canSw = can(role, 'switchClass');
  const reqs = state.requests.filter(r => stu(r.sid).cls === cls && isActive(r)).sort((x, y) => x.t - y.t);
  const kids = state.students.filter(s => s.cls === cls);
  const body = !cls ? '<div class="empty">لم يتم تحديد فصل لهذا الحساب. اختر الفصل من الأعلى.</div>' : !can(role, 'view') ? noView : reqs.length ? reqs.map(r => reqCard(r, role)).join('') : '<div class="empty">لا توجد طلبات استدعاء حالياً</div>';
  const sw = `<div class="switch card"><span class="sw-i">${ico('school')}</span><div><b>الفصل الحالي${cls ? ': ' + esc(cls) : ''}</b><small>${canSw ? 'يمكنك نقل ' + (isScr ? 'هذه الشاشة' : 'حسابك') + ' إلى فصل آخر' : 'تغيير الفصل من صلاحيات الإدارة'}</small></div>
  <select data-act="myCls" aria-label="الفصل الحالي" ${canSw ? '' : 'disabled'}><option value="">اختر الفصل</option>${clsOpts(cls)}</select></div>`;
  return header(isScr ? 'شاشة الفصل' : 'لوحة المعلم', esc(cls || 'بدون فصل'), a) +
  `<div class="wrap${isScr ? ' xl' : ''}">${isScr ? banner('students.jpg', 'إلى اللقاء، وغداً نلتقي بإذن الله', 'انصراف آمن ومنظّم') : banner('classroom.jpg', 'أهلاً ' + esc(a.name), 'متابعة طلبات الاستدعاء لفصلك لحظة بلحظة', 'sh')}
  ${sw}<h2 class="sec">الطلبات الواردة</h2><div class="list">${body}</div>
  <h2 class="sec">طلاب الفصل (${kids.length})</h2><div class="chips">${kids.map(k => `<span class="pill">${esc(k.name)}</span>`).join('') || '<div class="empty">لا يوجد طلاب في هذا الفصل</div>'}</div></div>`;
}
function supView(a) {
  const reqs = state.requests.filter(r => r.status === 'onway').sort((x, y) => x.t - y.t);
  const waiting = state.requests.filter(r => r.status === 'sent').length;
  return header('بوابة الانصراف', 'تأكد من اسم ولي الأمر ثم سلّم الطالب', a) + `<div class="wrap">
  ${banner('gate.jpg', 'بوابة الخروج', 'تحقق من الاسم، سلّم الطالب، وأكّد التسليم', 'sh')}
  <div class="stats">${statCard('طلاب عند البوابة', reqs.length, 'c', 'go')}${statCard('بانتظار نزول الطالب', waiting, '', 'clock')}</div>
  <h2 class="sec">بانتظار التسليم</h2><div class="list">${!can('supervisor', 'view') ? noView : reqs.length ? reqs.map(r => reqCard(r, 'supervisor')).join('') : '<div class="empty">لا يوجد طلاب عند البوابة الآن</div>'}</div></div>`;
}

/* ---------- admin ---------- */
const clsOpts = sel => state.classes.map(c => `<option${c === sel ? ' selected' : ''}>${esc(c)}</option>`).join('');
const parOpts = sel => state.accounts.filter(a => a.role === 'parent').map(p => `<option value="${p.id}"${p.id === sel ? ' selected' : ''}>${esc(p.name)}</option>`).join('');
const statCard = (n, v, c, i) => `<div class="stat ${c || ''}"><span class="si">${ico(i || 'list')}</span><div><b>${v}</b><span>${n}</span></div></div>`;
function adminView(a) {
  const tab = sessionStorage.getItem('tab') || 'home';
  const badge = { stu: state.pending.filter(x => x.status === 'pending').length, home: state.requests.filter(late).length };
  const cur = TABS.find(t => t[0] === tab) || TABS[0];
  const nav = `<nav class="nav" aria-label="أقسام لوحة الإدارة">${TABS.map(([k, n, i]) => `<button class="${k === cur[0] ? 'on' : ''}" data-act="tab" data-id="${k}">${ico(i)}${n}${badge[k] ? `<em>${badge[k]}</em>` : ''}</button>`).join('')}</nav>`;
  const V = { home: aHome, reqs: aReqs, stu: aStu, par: aPar, tea: aTea, scr: aScr, cls: aCls, acc: aAcc, photos: aPhotos, perm: aPerm, close: aClose }[cur[0]];
  const date = new Date().toLocaleDateString('ar-SA-u-ca-gregory', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  return `<div class="dash"><aside class="side"><div class="side-head"><span class="tile mini">${logoImg}</span><div><b>المجد</b><small>مدارس المجد الجديد الأهلية</small></div></div>${nav}
  <div class="side-foot"><span class="av">${esc(a.name[0])}</span><div><b>${esc(a.name)}</b><small>الإدارة</small></div><button class="ghost sm" data-act="logout" aria-label="خروج" title="خروج">${ico('logout')}</button></div></aside>
  <section class="main"><div class="bar"><h1>${cur[1]}</h1><span>${ico('cal')} ${date}</span></div>${V()}</section></div>`;
}
function aHome() {
  const c = s => state.requests.filter(r => r.status === s).length;
  const lt = state.requests.filter(late).length;
  const act = state.requests.filter(isActive).sort((x, y) => x.t - y.t);
  return `${banner('classroom.jpg', 'مرحباً بك في لوحة المجد', 'متابعة الانصراف، الحسابات، والتقارير في مكان واحد', 'sh')}
  <div class="stats">${statCard('طلبات اليوم', state.requests.length, '', 'list')}${statCard('بانتظار الطالب', c('sent'), '', 'clock')}${statCard('في الطريق', c('onway'), 'c', 'go')}
  ${statCard('تم التسليم', c('delivered'), 'g', 'check')}${statCard('مرفوضة', c('rejected'), 'r', 'x')}${statCard('متأخرة الآن', lt, lt ? 'r' : '', 'alert')}
  ${statCard('إضافات بانتظار القبول', state.pending.filter(x => x.status === 'pending').length, 'c', 'userplus')}</div>
  <h2 class="sec">الطلبات الحالية</h2><div class="btns" style="margin-bottom:12px"><button class="gold" data-act="demo">${ico('play')} إنشاء طلب تجريبي</button></div>
  <div class="list">${act.map(r => reqCard(r, 'admin')).join('') || '<div class="empty">لا توجد طلبات حالية. أنشئ طلباً تجريبياً لتجربة النظام.</div>'}</div>`;
}
function aReqs() {
  const all = [...state.requests].sort((x, y) => y.t - x.t).slice(0, 60);
  return `<div class="list">${all.map(r => reqCard(r, 'admin')).join('') || '<div class="empty">لا توجد طلبات اليوم</div>'}</div>`;
}
function aStu() {
  const pend = state.pending.filter(x => x.status === 'pending');
  return `${pend.length ? `<h2 class="sec" style="margin-top:0">طلبات إضافة من أولياء الأمور</h2><div class="list" style="margin-bottom:18px">${pend.map(x => `<div class="req"><div class="av">${esc(x.name[0])}</div><div><h3>${esc(x.name)}</h3><p>${esc(x.cls)} - هوية الطالب: ${esc(x.idNo) || 'غير مكتوبة'} - ولي الأمر: ${esc(par(x.parent).name)}</p></div><div></div><div class="btns"><button class="gold" data-act="okPend" data-id="${x.id}">قبول</button><button class="danger" data-act="noPend" data-id="${x.id}">رفض</button></div></div>`).join('')}</div>` : ''}
  <h2 class="sec" style="margin-top:0">إضافة طالب</h2>
  <div class="card form"><input id="sn" placeholder="اسم الطالب"><input id="si" placeholder="رقم هوية الطالب (10 أرقام)" inputmode="numeric" maxlength="10" dir="ltr"><select id="sc">${clsOpts()}</select><select id="sp">${parOpts()}</select><button class="gold" data-act="addStu">إضافة طالب</button></div>
  <div class="card scroll"><table><tr><th>الطالب</th><th>رقم الهوية</th><th>الفصل</th><th>ولي الأمر (الربط)</th><th class="c">حذف</th></tr>
  ${state.students.map(s => `<tr><td>${esc(s.name)}</td><td dir="ltr" style="text-align:right">${esc(s.idNo) || '<span class="chip rejected">ناقص</span>'} <button class="ghost sm" data-act="editId" data-id="${s.id}">تعديل</button></td><td><select data-act="reclass" data-id="${s.id}">${clsOpts(s.cls)}</select></td><td><select data-act="relink" data-id="${s.id}"><option value="">بدون ولي أمر</option>${parOpts(s.parent)}</select></td><td class="c"><button class="danger sm" data-act="delStu" data-id="${s.id}">حذف</button></td></tr>`).join('')}</table></div>
  <p class="note">غيّر الفصل أو ولي الأمر من القوائم مباشرة، ويُحفظ التغيير فوراً. رقم الهوية 10 أرقام ويبدأ بـ 1 أو 2.</p>`;
}
function accForm(role) {
  const sel = role ? '' : `<select id="ar">${['parent', 'teacher', 'supervisor', 'screen'].map(r => `<option value="${r}">${RN[r]}</option>`).join('')}</select>`;
  const needCls = !role || role === 'teacher' || role === 'screen', needId = !role || role === 'parent';
  return `<div class="card form">${sel}<input id="an" placeholder="الاسم"><input id="ap" placeholder="الجوال" inputmode="tel">
  ${needId ? `<input id="ai" placeholder="رقم الهوية${role ? ' (10 أرقام)' : ' (لولي الأمر)'}" inputmode="numeric" maxlength="10" dir="ltr">` : ''}
  ${needCls ? `<select id="ac"><option value="">${role ? 'الفصل' : 'الفصل (للمعلم والشاشة)'}</option>${clsOpts()}</select>` : ''}
  <input id="au" placeholder="اسم المستخدم" dir="ltr" autocapitalize="off"><input id="aw" placeholder="الرمز السري" dir="ltr"><button class="gold" data-act="addAcc" data-role="${role || ''}">إضافة</button></div>`;
}
function aPar() {
  const L = state.accounts.filter(a => a.role === 'parent');
  return `<h2 class="sec" style="margin-top:0">إضافة ولي أمر</h2>${accForm('parent')}
  <div class="card scroll"><table><tr><th>الاسم</th><th>رقم الهوية</th><th>الجوال</th><th>اسم المستخدم</th><th class="c">الأبناء</th><th class="c">إجراءات</th></tr>
  ${L.map(p => `<tr><td>${esc(p.name)}</td><td dir="ltr" style="text-align:right">${esc(p.idNo) || '<span class="chip rejected">ناقص</span>'}</td><td>${esc(p.phone) || '<span class="chip rejected">ناقص</span>'}</td><td dir="ltr">${esc(p.user)}</td><td class="c">${state.students.filter(s => s.parent === p.id).length}</td><td class="c"><button class="ghost sm" data-act="editId" data-id="${p.id}">الهوية</button> <button class="ghost sm" data-act="editPhone" data-id="${p.id}">الجوال</button> <button class="danger sm" data-act="delAcc" data-id="${p.id}">حذف</button></td></tr>`).join('')}</table></div>`;
}
function aPhotos() {
  const L = state.photos, kb = Math.round(JSON.stringify(L).length / 1024);
  return `${banner('', 'معاينة الشريط المتحرك', 'هكذا تظهر الصور في شاشة الدخول وأعلى كل واجهة', 'sh')}
  <div class="card setting" style="margin:16px 0"><label class="gold upl">${ico('upload')} إضافة صور<input type="file" accept="image/*" multiple data-act="photoFile"></label>
  <span>مدة بقاء كل صورة</span><input id="ss" type="number" min="3" max="30" value="${state.settings.slideSec}" aria-label="مدة بقاء الصورة بالثواني"><span>ثانية</span><button class="ghost" data-act="saveSlide">حفظ</button></div>
  <div class="pgrid">${L.map((p, i) => `<figure class="ph"><img src="${esc(p.src)}" alt=""><figcaption>${i + 1}. ${esc(p.t || '')}</figcaption><button class="danger sm" data-act="delPhoto" data-id="${p.id}">${ico('x')} حذف</button></figure>`).join('') || '<div class="empty">لا توجد صور. أضف صوراً لتظهر متحركة في الواجهات.</div>'}</div>
  <p class="note">عدد الصور ${L.length} من 12. تُصغَّر الصور تلقائياً عند الرفع (المحفوظ الآن حوالي ${kb} كيلوبايت). يمكنك رفع عدة صور دفعة واحدة.</p>
  <button class="danger" data-act="resetPhotos">إرجاع الصور الأصلية</button>`;
}
function aTea() {
  const L = state.accounts.filter(a => a.role === 'teacher');
  return `<h2 class="sec" style="margin-top:0">إضافة معلم</h2>${accForm('teacher')}
  <div class="card scroll"><table><tr><th>الاسم</th><th>الجوال</th><th>الفصل (الربط)</th><th>اسم المستخدم</th><th class="c">إجراءات</th></tr>
  ${L.map(t => `<tr><td>${esc(t.name)}</td><td>${esc(t.phone) || '<span class="chip rejected">ناقص</span>'}</td><td><select data-act="accCls" data-id="${t.id}"><option value="">بدون فصل</option>${clsOpts(t.cls)}</select></td><td dir="ltr">${esc(t.user)}</td><td class="c"><button class="ghost sm" data-act="editPhone" data-id="${t.id}">الجوال</button> <button class="danger sm" data-act="delAcc" data-id="${t.id}">حذف</button></td></tr>`).join('')}</table></div>`;
}
function aScr() {
  const L = state.accounts.filter(a => a.role === 'screen');
  return `<h2 class="sec" style="margin-top:0">إضافة شاشة</h2>${accForm('screen')}
  <div class="card scroll"><table><tr><th>الشاشة</th><th>موجودة في الفصل (غيّره من هنا)</th><th>اسم المستخدم</th><th class="c">حذف</th></tr>
  ${L.map(t => `<tr><td>${esc(t.name)}</td><td><select data-act="accCls" data-id="${t.id}"><option value="">بدون فصل</option>${clsOpts(t.cls)}</select></td><td dir="ltr">${esc(t.user)}</td><td class="c"><button class="danger sm" data-act="delAcc" data-id="${t.id}">حذف</button></td></tr>`).join('')}</table></div>
  <p class="note">الشاشة نفسها تقدر تغيّر فصلها من واجهتها إذا فعّلت لها صلاحية "تغيير الفصل" من قسم الصلاحيات.</p>`;
}
function aCls() {
  return `<h2 class="sec" style="margin-top:0">إضافة فصل</h2><div class="card form"><input id="cname" placeholder="اسم الفصل"><button class="gold" data-act="addCls">إضافة فصل</button></div>
  <div class="card scroll"><table><tr><th>الفصل</th><th class="c">الطلاب</th><th>المعلم</th><th class="c">حذف</th></tr>
  ${state.classes.map((c, i) => `<tr><td>${esc(c)}</td><td class="c">${state.students.filter(s => s.cls === c).length}</td><td>${state.accounts.filter(a => a.role === 'teacher' && a.cls === c).map(a => esc(a.name)).join('، ') || '<span class="chip rejected">بدون معلم</span>'}</td><td class="c"><button class="danger sm" data-act="delCls" data-id="${i}">حذف</button></td></tr>`).join('')}</table></div>`;
}
function aAcc() {
  return `<h2 class="sec" style="margin-top:0">إضافة حساب</h2>${accForm('')}
  <div class="card scroll"><table><tr><th>الاسم</th><th>الدور</th><th>الفصل</th><th>اسم المستخدم</th><th>الرمز السري</th><th>اكتمال البيانات</th><th class="c">إجراءات</th></tr>
  ${state.accounts.map(a => { const m = missing(a); return `<tr><td>${esc(a.name)}</td><td>${RN[a.role]}</td><td>${esc(a.cls) || '—'}</td><td dir="ltr">${esc(a.user)}</td><td dir="ltr">${esc(a.pass)}</td>
  <td>${m.length ? `<span class="chip rejected">ناقص: ${m.join('، ')}</span>` : '<span class="chip delivered">مكتمل</span>'}</td>
  <td class="c"><button class="ghost sm" data-act="editAcc" data-id="${a.id}">تعديل الدخول</button>${a.role === 'admin' ? '' : ` <button class="danger sm" data-act="delAcc" data-id="${a.id}">حذف</button>`}</td></tr>`; }).join('')}</table></div>
  <p class="note">هذه نسخة تجريبية تعرض الرموز السرية للإدارة. في النسخة الحقيقية تُحفظ مشفّرة ولا تظهر.</p>`;
}
function aPerm() {
  return `<div class="card scroll"><table><tr><th>الصلاحية</th>${ROLES.map(r => `<th class="c">${r.n}</th>`).join('')}</tr>
  ${PERMS.map(([k, n]) => `<tr><td>${n}</td>${ROLES.map(r => `<td class="c"><input type="checkbox" aria-label="${n} - ${r.n}" data-act="perm" data-role="${r.k}" data-key="${k}" ${can(r.k, k) ? 'checked' : ''} ${r.k === 'admin' ? 'disabled' : ''}></td>`).join('')}</tr>`).join('')}</table></div>
  <p class="note">التغييرات تُطبّق فوراً على كل الشاشات. صلاحيات الإدارة ثابتة.</p>
  <button class="danger" data-act="reset">إعادة البيانات التجريبية</button>`;
}

/* ---------- end of day + excel ---------- */
const dStr = t => new Date(t).toLocaleDateString('en-CA');
const tStr = t => t ? new Date(t).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' }) : '';
const fmt = ms => { const x = Math.round(ms / 1000); return String(Math.floor(x / 60)).padStart(2, '0') + ':' + String(x % 60).padStart(2, '0'); };
const maskX = t => t ? '******' + String(t).slice(-4) : '';
const LS = { ok: 'green', warn: 'yellow', late: 'red' }, LBL = { ok: 'ممتاز', warn: 'متوسط', late: 'متأخر' };
function rowsOf(reqs) {
  const now = Date.now();
  return [...reqs].sort((a, b) => a.t - b.t).map(r => {
    const s = stu(r.sid), p = par(s.parent);
    const tot = r.status === 'rejected' ? null : r.tDone ? r.tDone - r.t : (r.tEnd || now) - r.t;
    return { r, n: r.n || s.name, c: r.c || s.cls, p: r.p || p.name, pi: r.pi != null ? r.pi : maskX(p.idNo),
      s1: r.tOn ? r.tOn - r.t : null, s2: r.tOn && r.tDone ? r.tDone - r.tOn : null, tot, lv: tot == null ? null : levelOf(tot) };
  });
}
function statsOf(reqs) {
  const R = rowsOf(reqs), d = R.filter(x => x.r.tDone), w = d.map(x => x.tot), n = l => R.filter(x => x.lv === l).length;
  return { total: R.length, done: d.length, rej: R.filter(x => x.r.status === 'rejected').length, open: R.filter(x => !x.r.tDone && x.r.status !== 'rejected').length,
    ok: n('ok'), warn: n('warn'), late: n('late'), avg: w.length ? w.reduce((a, b) => a + b, 0) / w.length : 0, max: w.length ? Math.max(...w) : 0 };
}
function sheetsOf(reqs, label) {
  const R = rowsOf(reqs), S = statsOf(reqs), st = state.settings, c = (v, k) => ({ v, s: k });
  const H = ['م', 'التاريخ', 'اسم الطالب', 'الفصل', 'ولي الأمر', 'هوية ولي الأمر', 'بداية الطلب', 'وقت نزول الطالب', 'نهاية الطلب (التسليم)',
    'المرحلة 1: من الطلب حتى نزول الطالب (د:ث)', 'المرحلة 2: من النزول حتى التسليم (د:ث)', 'الإجمالي (د:ث)', 'التقييم', 'الحالة'].map(h => c(h, 'head'));
  const line = (x, i) => {
    const k = x.lv ? LS[x.lv] : 'mid';
    return [c(i + 1, 'mid'), c(dStr(x.r.t), 'mid'), c(x.n, k), c(x.c, 'mid'), c(x.p, 'mid'), c(x.pi, 'mid'), c(tStr(x.r.t), 'mid'), c(tStr(x.r.tOn), 'mid'),
      c(tStr(x.r.tDone || x.r.tRej || x.r.tEnd), 'mid'), c(x.s1 == null ? '' : fmt(x.s1), 'mid'), c(x.s2 == null ? '' : fmt(x.s2), 'mid'),
      c(x.tot == null ? '' : fmt(x.tot), k), c(x.lv ? LBL[x.lv] : '—', k), c(ST[x.r.status], 'mid')];
  };
  const W = [6, 12, 26, 12, 22, 16, 14, 16, 20, 26, 26, 16, 12, 14];
  const lateRows = R.filter(x => x.lv === 'late').map(line);
  const classes = [...new Set([...state.classes, ...R.map(x => x.c)])];
  return [
    { name: 'ملخص', widths: [30, 52], rows: [[c('البند', 'head'), c('القيمة', 'head')], [c('التقرير', 'label'), c(label, 'mid')], [c('إجمالي الطلبات', 'label'), c(S.total, 'mid')],
      [c('تم التسليم', 'label'), c(S.done, 'mid')], [c('مرفوضة', 'label'), c(S.rej, 'mid')], [c('لم تكتمل', 'label'), c(S.open, 'mid')],
      [c('متوسط الإجمالي (د:ث)', 'label'), c(fmt(S.avg), 'mid')], [c('أطول وقت (د:ث)', 'label'), c(fmt(S.max), 'mid')],
      [c('ممتاز (أخضر)', 'green'), c(`${S.ok} طالب: أقل من ${st.warnMin} د`, 'mid')],
      [c('متوسط (أصفر)', 'yellow'), c(`${S.warn} طالب: من ${st.warnMin} إلى أقل من ${st.delayMin} د`, 'mid')],
      [c('متأخر (أحمر)', 'red'), c(`${S.late} طالب: ${st.delayMin} د فأكثر`, 'mid')]] },
    { name: 'الطلبات', freeze: true, widths: W, rows: [H, ...R.map(line)] },
    { name: 'المتأخرون', freeze: true, widths: W, rows: [H, ...(lateRows.length ? lateRows : [[c('لا يوجد متأخرون', 'mid')]])] },
    { name: 'حسب الفصل', freeze: true, widths: [18, 12, 12, 22, 10, 10, 10], rows: [['الفصل', 'الطلبات', 'تم التسليم', 'متوسط الإجمالي (د:ث)', 'ممتاز', 'متوسط', 'متأخر'].map(h => c(h, 'head')), ...classes.map(k => {
      const x = R.filter(y => y.c === k), d = x.filter(y => y.r.tDone), w = d.map(y => y.tot);
      return [c(k, 'label'), c(x.length, 'mid'), c(d.length, 'mid'), c(w.length ? fmt(w.reduce((a, b) => a + b, 0) / w.length) : '', 'mid'),
        c(x.filter(y => y.lv === 'ok').length, 'green'), c(x.filter(y => y.lv === 'warn').length, 'yellow'), c(x.filter(y => y.lv === 'late').length, 'red')];
    })] }
  ];
}
const download = (name, sheets) => XL.save(name, sheets);
function aClose() {
  const S = statsOf(state.requests), open = state.requests.filter(isActive), st = state.settings;
  return `<div class="stats" style="margin-top:0">${statCard('إجمالي الطلبات', S.total, '', 'list')}${statCard('تم التسليم', S.done, 'g', 'check')}${statCard('ممتاز (أخضر)', S.ok, 'g', 'check')}
  ${statCard('متوسط (أصفر)', S.warn, 'y', 'clock')}${statCard('متأخر (أحمر)', S.late, S.late ? 'r' : '', 'alert')}${statCard('متوسط الإجمالي (د:ث)', fmt(S.avg), 'c', 'clock')}</div>
  <h2 class="sec">ألوان التقييم في Excel</h2><div class="card setting"><span>أخضر (ممتاز): أقل من</span><input id="wn" type="number" min="1" max="59" value="${st.warnMin}" aria-label="حد الأخضر بالدقائق"><span>دقيقة. أصفر (متوسط) حتى</span><input id="dl" type="number" min="2" max="60" value="${st.delayMin}" aria-label="حد الأحمر بالدقائق"><span>دقيقة. وبعدها أحمر (متأخر).</span><button class="ghost" data-act="saveDelay">حفظ</button></div>
  ${open.length ? `<h2 class="sec">طلبات لم تكتمل (${open.length})</h2><div class="list">${open.map(r => reqCard(r, 'admin')).join('')}</div>` : ''}
  <h2 class="sec">التقفيل والتقرير</h2><div class="btns"><button class="ghost" data-act="dl">${ico('download')} تنزيل تقرير اليوم دون تقفيل</button><button class="gold" data-act="close">${ico('folder')} تقفيل اليوم وتنزيل Excel</button></div>
  <p class="note">عند التقفيل تُحفظ طلبات اليوم في السجل، وما لم يكتمل يُسجَّل "لم يكتمل"، ثم يبدأ يوم جديد فارغ. الملف يحتوي كل الأسماء مع بداية الطلب ووقت نزول الطالب ووقت التسليم ومدة كل مرحلة والإجمالي، واسم الطالب ملوّن: أخضر للممتاز، أصفر للمتوسط، أحمر للمتأخر. وفيه أيضاً ورقة للمتأخرين وتقرير حسب الفصل.</p>
  <h2 class="sec">سجل الأيام السابقة</h2><div class="hist">${[...state.history].reverse().map(h => `<div><span>${h.date} - ${h.reqs.length} طلب</span><button class="ghost sm" data-act="dlDay" data-id="${h.id}">${ico('download')} تنزيل Excel</button></div>`).join('') || '<div class="empty">لا توجد أيام مقفلة بعد</div>'}</div>`;
}

/* ---------- render ---------- */
function render(top) {
  const a = me(), app = $('#app');
  if (!a) { sessionStorage.removeItem('s'); app.innerHTML = loginView(); confetti('loop'); if (top) scrollTo(0, 0); return; }
  confetti('stop');
  app.innerHTML = a.role === 'parent' ? parentView(a) : a.role === 'admin' ? adminView(a) : a.role === 'supervisor' ? supView(a) : classView(a);
  if (top) scrollTo(0, 0);
}

/* ---------- actions ---------- */
function setStatus(id, st) {
  const r = state.requests.find(x => x.id === id); if (!r) return;
  const now = Date.now(); r.status = st;
  if (st === 'onway') r.tOn = now; else if (st === 'delivered') r.tDone = now; else if (st === 'rejected') r.tRej = now;
}
document.addEventListener('submit', e => {
  if (e.target.id !== 'lf') return;
  e.preventDefault(); doLogin($('#lu').value, $('#lp').value);
});
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]');
  if (!b || b.type === 'checkbox' || b.tagName === 'SELECT' || b.disabled) return;
  const a = b.dataset.act, id = b.dataset.id, v = x => ($('#' + x) || { value: '' }).value.trim();
  const user = me();
  if (a === 'eye') { const p = $('#lp'); p.type = p.type === 'password' ? 'text' : 'password'; return; }
  if (a === 'quick') { const x = state.accounts.find(y => y.user === b.dataset.u); return x ? doLogin(x.user, x.pass) : undefined; }
  if (a === 'logout') { sessionStorage.removeItem('s'); return render(true); }
  if (a === 'tab') { sessionStorage.setItem('tab', id); return render(true); }
  if (!user) return;
  const admin = user.role === 'admin';
  if (a === 'request') {
    if (user.role !== 'parent' || !can('parent', 'request')) return;
    const k = stu(id); if (k.parent !== user.id) return;
    if (!state.requests.some(r => r.sid === id && isActive(r))) state.requests.push({ id: uid(), sid: id, status: 'sent', t: Date.now() });
  } else if (a === 'addChild') {
    if (user.role !== 'parent' || !can('parent', 'addChild')) return;
    if (!v('cn') || !v('cc')) return alert('اكتب اسم الطالب واختر الفصل');
    const d = norm(v('ci'));
    if (!validId(d)) return alert('رقم هوية الطالب يجب أن يكون 10 أرقام ويبدأ بـ 1 أو 2');
    if (dupId(d, '', true) || state.pending.some(x => x.idNo === d && x.status === 'pending')) return alert('رقم الهوية مسجل من قبل أو بانتظار الموافقة');
    state.pending.push({ id: uid(), name: v('cn'), idNo: d, cls: v('cc'), parent: user.id, status: 'pending', t: Date.now() });
  } else if (a === 'delPend') {
    state.pending = state.pending.filter(x => x.id !== id || (x.parent !== user.id && !admin));
  } else if (a === 'send') { if (can(user.role, 'send')) setStatus(id, 'onway'); }
  else if (a === 'deliver') { if (can(user.role, 'deliver')) setStatus(id, 'delivered'); }
  else if (a === 'reject') { if (can(user.role, 'reject')) setStatus(id, 'rejected'); }
  else if (!admin) return;
  else if (a === 'demo') {
    const free = state.students.filter(s => !state.requests.some(r => r.sid === s.id && isActive(r)));
    if (!free.length) return alert('كل الطلاب لديهم طلبات حالية');
    state.requests.push({ id: uid(), sid: free[Math.random() * free.length | 0].id, status: 'sent', t: Date.now() });
  } else if (a === 'okPend') {
    const x = state.pending.find(p => p.id === id); if (!x) return;
    if (x.idNo && dupId(x.idNo, '', true)) return alert('رقم هوية هذا الطالب مسجل من قبل');
    state.students.push({ id: uid(), name: x.name, idNo: x.idNo || '', cls: x.cls, parent: x.parent }); state.pending = state.pending.filter(p => p.id !== id);
  } else if (a === 'noPend') {
    const x = state.pending.find(p => p.id === id); if (x) x.status = 'rejected';
  } else if (a === 'addStu') {
    if (!v('sn') || !v('sc')) return alert('اكتب اسم الطالب واختر الفصل');
    const d = norm(v('si'));
    if (!validId(d)) return alert('رقم هوية الطالب يجب أن يكون 10 أرقام ويبدأ بـ 1 أو 2');
    if (dupId(d, '', true)) return alert('رقم الهوية مسجل من قبل');
    state.students.push({ id: uid(), name: v('sn'), idNo: d, cls: v('sc'), parent: v('sp') });
  } else if (a === 'delStu') {
    state.students = state.students.filter(s => s.id !== id); state.requests = state.requests.filter(r => r.sid !== id);
  } else if (a === 'addAcc') {
    const role = b.dataset.role || v('ar'), u = v('au'), pw = v('aw');
    if (!v('an') || !u || !pw) return alert('اكتب الاسم واسم المستخدم والرمز السري');
    if (state.accounts.some(x => x.user.toLowerCase() === u.toLowerCase())) return alert('اسم المستخدم مستخدم من قبل');
    if ((role === 'teacher' || role === 'screen') && !v('ac')) return alert('اختر الفصل لهذا الحساب');
    let idNo = '';
    if (role === 'parent') {
      idNo = norm(v('ai'));
      if (!validId(idNo)) return alert('رقم هوية ولي الأمر يجب أن يكون 10 أرقام ويبدأ بـ 1 أو 2');
      if (dupId(idNo, '', false)) return alert('رقم الهوية مسجل من قبل');
    }
    state.accounts.push({ id: uid(), user: u, pass: pw, role, name: v('an'), phone: v('ap'), idNo, cls: (role === 'teacher' || role === 'screen') ? v('ac') : '' });
  } else if (a === 'editPhone') {
    const x = acc(id); if (!x) return; const n = prompt('رقم الجوال', x.phone || ''); if (n === null) return; x.phone = n.trim();
  } else if (a === 'editAcc') {
    const x = acc(id); if (!x) return;
    const u = prompt('اسم المستخدم', x.user); if (u === null) return;
    if (!u.trim() || state.accounts.some(y => y.id !== id && y.user.toLowerCase() === u.trim().toLowerCase())) return alert('اسم المستخدم فارغ أو مستخدم من قبل');
    const p = prompt('الرمز السري', x.pass); if (p === null || !p.trim()) return;
    x.user = u.trim(); x.pass = p.trim();
  } else if (a === 'delAcc') {
    const x = acc(id); if (!x || x.role === 'admin') return;
    if (x.role === 'parent' && state.students.some(s => s.parent === id)) return alert('انقل أبناء ولي الأمر أو احذفهم أولاً');
    if (!confirm('حذف الحساب "' + x.name + '"؟')) return;
    state.accounts = state.accounts.filter(y => y.id !== id);
  } else if (a === 'addCls') {
    const n = v('cname'); if (!n) return alert('اكتب اسم الفصل');
    if (!state.classes.includes(n)) state.classes.push(n);
  } else if (a === 'delCls') {
    const c = state.classes[+id];
    if (state.students.some(s => s.cls === c) || state.accounts.some(x => x.cls === c)) return alert('انقل طلاب وحسابات هذا الفصل أولاً');
    state.classes.splice(+id, 1);
  } else if (a === 'editId') {
    const isStu = !acc(id), x = acc(id) || state.students.find(q => q.id === id); if (!x) return;
    const n = prompt('رقم الهوية (10 أرقام)', x.idNo || ''); if (n === null) return;
    const d = norm(n);
    if (!validId(d)) return alert('رقم الهوية يجب أن يكون 10 أرقام ويبدأ بـ 1 أو 2');
    if (dupId(d, id, isStu)) return alert('رقم الهوية مسجل من قبل');
    x.idNo = d;
  } else if (a === 'delPhoto') {
    state.photos = state.photos.filter(q => q.id !== id);
  } else if (a === 'resetPhotos') {
    if (!confirm('إرجاع الصور الأصلية وحذف الصور التي أضفتها؟')) return;
    state.photos = makeDefault().photos;
  } else if (a === 'saveSlide') {
    const n = parseInt(v('ss'), 10); if (!(n >= 3 && n <= 30)) return alert('اكتب رقماً من 3 إلى 30');
    state.settings.slideSec = n; startSlides();
  } else if (a === 'saveDelay') {
    const w = parseInt(v('wn'), 10), n = parseInt(v('dl'), 10);
    if (!(w >= 1 && n <= 60 && w < n)) return alert('حد الأخضر لازم يكون أقل من حد الأحمر (من 1 إلى 60 دقيقة)');
    state.settings.warnMin = w; state.settings.delayMin = n;
  } else if (a === 'dl') {
    download('almajd-' + dStr(Date.now()), sheetsOf(state.requests, 'تقرير اليوم ' + dStr(Date.now())));
    return;
  } else if (a === 'close') {
    if (!confirm('تقفيل اليوم؟ سيتم حفظ الطلبات في السجل وبدء يوم جديد.')) return;
    const now = Date.now();
    const reqs = state.requests.map(r => ({ ...r, ...(isActive(r) ? { status: 'unfinished', tEnd: now } : {}), n: stu(r.sid).name, c: stu(r.sid).cls, p: par(stu(r.sid).parent).name, pi: maskX(par(stu(r.sid).parent).idNo) }));
    const day = { id: uid(), date: dStr(now), closedAt: now, reqs };
    state.history.push(day); state.requests = []; save(); render();
    return download('almajd-' + day.date + '-closed', sheetsOf(reqs, 'تقفيل ' + day.date));
  } else if (a === 'dlDay') {
    const h = state.history.find(x => x.id === id); if (h) download('almajd-' + h.date, sheetsOf(h.reqs, 'يوم ' + h.date));
    return;
  } else if (a === 'reset') {
    if (!confirm('سيتم حذف كل التغييرات وإعادة البيانات التجريبية. متأكد؟')) return;
    state = makeDefault(); sessionStorage.removeItem('s'); save(); return render(true);
  } else return;
  save(); render();
  if (a === 'deliver') confetti();
});
document.addEventListener('change', e => {
  const c = e.target, a = c.dataset && c.dataset.act, u = me();
  if (a === 'photoFile') {
    if (u && u.role === 'admin' && c.files.length) addPhotos(c.files).then(() => { c.value = ''; });
    return;
  }
  if (a === 'myCls') {
    if (u && (u.role === 'teacher' || u.role === 'screen') && can(u.role, 'switchClass')) { u.cls = c.value; save(); render(); }
    return;
  }
  if (!a || !u || u.role !== 'admin') return;
  if (a === 'perm') (state.perms[c.dataset.role] = state.perms[c.dataset.role] || {})[c.dataset.key] = c.checked;
  else if (a === 'reclass') { const s = state.students.find(x => x.id === c.dataset.id); if (s) s.cls = c.value; }
  else if (a === 'relink') { const s = state.students.find(x => x.id === c.dataset.id); if (s) s.parent = c.value; }
  else if (a === 'accCls') { const x = acc(c.dataset.id); if (x) x.cls = c.value; }
  else return;
  save(); render();
});
render(true);
startSlides();
