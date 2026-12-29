{
/* ---------- أدوات ---------- */
const $ = id => document.getElementById(id);
const E = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const AR = 'ar-SA-u-ca-gregory-nu-arab';
const n = (v, d = 1) => (Number(v) || 0).toLocaleString('ar-SA-u-nu-arab', { maximumFractionDigits: d });
const pct = v => n(v, 0) + '٪';
const latin = s => String(s ?? '').replace(/[٠-٩]/g, d => d.charCodeAt(0) - 1632).replace(/[۰-۹]/g, d => d.charCodeAt(0) - 1776).replace(/٫/g, '.').replace(/٬/g, '');
const parse = s => { const v = parseFloat(latin(s).replace(/[,،\s]/g, '')); return isFinite(v) ? v : NaN; };
const pad = v => String(v).padStart(2, '0');
const K = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const D = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d || 1, 12); };
const add = (k, x) => { const d = D(k); d.setDate(d.getDate() + x); return K(d); };
const addM = (mk, x) => { const d = D(mk + '-01'); d.setMonth(d.getMonth() + x); return K(d).slice(0, 7); };
const today = () => K(new Date());
const weekOf = k => add(k, -D(k).getDay());            // الأسبوع يبدأ الأحد
const fmt = (k, o) => new Intl.DateTimeFormat(AR, o).format(D(k));
const hijri = k => { try { return new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura-nu-arab', { day: 'numeric', month: 'long', year: 'numeric' }).format(D(k)); } catch (e) { return ''; } };
const uid = p => p + '-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const cnt = (v, one, two, few, many) => v === 0 ? 'ولا ' + one : v === 1 ? one + ' واحد' : v === 2 ? two : v <= 10 ? n(v) + ' ' + few : n(v) + ' ' + many;

const ICON = {
  today: '<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.500 10.500z"/>',
  grid: '<rect x="4" y="4" width="6.500" height="6.500" rx="2"/><rect x="13.500" y="4" width="6.500" height="6.500" rx="2"/><rect x="4" y="13.500" width="6.500" height="6.500" rx="2"/><rect x="13.500" y="13.500" width="6.500" height="6.500" rx="2"/>',
  deen: '<path d="M12 6.500C10 5 7 4.500 4 5v13c3-.5 6 0 8 1.500 2-1.500 5-2 8-1.500V5c-3-.5-6 0-8 1.500zM12 6.500v13"/>',
  health: '<path d="M12 20s-7.500-4.500-7.500-10A4.300 4.300 0 0 1 12 7.300 4.300 4.300 0 0 1 19.500 10c0 5.500-7.500 10-7.500 10z"/>',
  care: '<path d="M12 20c-5 0-8-3-8-8 3 0 6 1 8 4 2-3 5-4 8-4 0 5-3 8-8 8zM12 16c-3-3-3-8 0-12 3 4 3 9 0 12z"/>',
  work: '<rect x="4" y="8" width="16" height="11" rx="2.500"/><path d="M9 8V6.500A1.500 1.500 0 0 1 10.500 5h3A1.500 1.500 0 0 1 15 6.500V8M4 13h16"/>',
  money: '<path d="M4 8.500A2.500 2.500 0 0 1 6.500 6H18v3M4 8.500V17a2 2 0 0 0 2 2h14V9H6.500"/><circle cx="16.200" cy="14" r=".8"/>',
  journal: '<path d="M5 19l1-4L16.500 4.500l3 3L9 18z M14 7l3 3"/>',
  goals: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.500"/>',
  rewards: '<path d="M12 4.500l2.300 4.700 5.200.7-3.800 3.600.9 5.100L12 16.200l-4.600 2.400.9-5.100L4.500 9.900l5.200-.7z"/>',
  review: '<path d="M5 19V11M10 19V5M15 19v-6M20 19V8"/>',
  next: '<path d="M14.500 6l-6 6 6 6"/>', check: '<path d="M5 12.500l4.500 4.500L19 7.500"/>', plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>',
  gear: '<path d="M5 7h8M17 7h2M5 12h2M11 12h8M5 17h8M17 17h2"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="15" cy="17" r="2"/>',
  mic: '<rect x="9" y="3.500" width="6" height="11" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"/>', stop: '<rect x="7" y="7" width="10" height="10" rx="2"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>', edit: '<path d="M6 12h.01M12 12h.01M18 12h.01" stroke-width="3"/>',
  walk: '<circle cx="13" cy="4.500" r="1.700"/><path d="M8 21l2.500-6 3 2.500V21M10.500 15l1-6 3.500 3 3 .5M11.500 9L8 11v3"/>', drop: '<path d="M12 4s-6 6.500-6 10.500a6 6 0 0 0 12 0C18 10.500 12 4 12 4z"/>', cloud: '<path d="M7 18a4 4 0 0 1-.5-8A6 6 0 0 1 18 11a3.500 3.500 0 0 1 0 7z"/>'
};
const I = (name, cls = '') => `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICON[name]}</svg>`;

/* ---------- البيانات ---------- */
const STD = [
  { id: 'fajr', n: 'الفجر', sec: 'deen', pray: 1 }, { id: 'dhuhr', n: 'الظهر', sec: 'deen', pray: 1 }, { id: 'asr', n: 'العصر', sec: 'deen', pray: 1 },
  { id: 'maghrib', n: 'المغرب', sec: 'deen', pray: 1 }, { id: 'isha', n: 'العشاء', sec: 'deen', pray: 1 },
  { id: 'adhkar_am', n: 'أذكار الصباح', sec: 'deen' }, { id: 'adhkar_pm', n: 'أذكار المساء', sec: 'deen' }, { id: 'quran', n: 'ورد القرآن', sec: 'deen' },
  { id: 'walk', n: 'المشي', sec: 'health' },
].map((h, i) => ({ ...h, std: 1, o: i }));
const SEC = { deen: 'ديني', health: 'صحتي', care: 'العناية', work: 'شغلي', life: 'يومي' };
const AREAS = { work: ['الشغل', 'work'], money: ['المالية', 'money'], deen: ['الدينية', 'deen'], life: ['الصحية والشخصية', 'health'] };
const WD = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
const MOODS = [['رائع', 'M8 13.500q4 5 8 0'], ['حلو', 'M8 14q4 3 8 0'], ['عادي', 'M8.500 15h7'], ['متعب', 'M8.500 16q3.500-2 7 0'], ['صعب', 'M8 17q4-4 8 0']];
const CATS = ['أكل', 'تسوق', 'مواصلات', 'فواتير', 'صحة', 'هدايا', 'ترفيه', 'أخرى'];
const IDEAS = { deen: ['صلاة الضحى', 'الوتر', 'استغفار'], health: ['تمارين', 'نوم بدري', 'فيتاميناتي'], care: ['غسول ومرطب', 'واقي شمس', 'ماسك للوجه', 'زيت للشعر', 'عناية بالأظافر'], work: ['ترتيب مهام اليوم', 'ساعة تعلّم'], life: ['قراءة', 'ترتيب الغرفة', 'وقت بدون جوال'] };
const P = { habit: 10, water: 10, task: 5, goal: 100 };

const set = () => Store.get('settings');
/* secs في الإعدادات: القسم شغال أو موقوف، والقيمة هنا البداية. off في الهدف: موقوف، ومعه خطواته المتكررة */
const SW = { deen: true, health: true, care: true, work: false, money: false, clean: true };
const secOn = v => v === 'learn' ? secOn('deen') : !(v in SW) || ((set().secs || {})[v] ?? SW[v]);
const goalOn = g => !g.off && secOn(g.area);
const firstSec = () => ['deen', 'health', 'care', 'work', 'money'].find(secOn);
/* الموية: ml هو المحفوظ. الأيام القديمة كانت بالأكواب (water × ٢٥٠ مل) وتنقرأ عادي */
const bottle = () => set().bottle || 330;
const goalMl = d => d.wg || Math.round((set().liters || 1.54) * 1000);   // wg هدف ذاك اليوم، عشان الأيام اللي راحت ما تتغير لو تغير الهدف
const goalOf = d => Math.max(1, Math.ceil(goalMl(d) / bottle()));
const ml = d => d.ml ?? (d.water || 0) * 250;
const drunk = d => Math.round(ml(d) / bottle() * 10) / 10;
const waterF = d => Math.min(1, ml(d) / goalMl(d));
const cur = () => set().cur || 'ريال';
const money = v => n(v, 2) + ' ' + E(cur());
const day = k => Store.get('d-' + k);
const habits = () => {
  const m = {};
  STD.forEach(h => m[h.id] = { ...h, ...Store.get('h-' + h.id) });
  Store.list('h-').forEach(h => { const id = h.id.slice(2); if (!m[id]) m[id] = { ...h, id }; });
  return Object.values(m).filter(h => h.n && secOn(h.sec) && (!h.g || goalOn(Store.get(h.g)))).flatMap(h => h.sec === 'care' && h.mix && h.lead ? [{ id: h.id + '_p', of: h.id, p: h, n: 'تحضير ' + h.n, sec: 'care', ck: h.ck, from: h.from, off: h.off, o: h.o }, h] : [h]).sort((a, b) => (a.o ?? 1e15) - (b.o ?? 1e15));
};
const evOk = (h, k) => h.ev === 2 && h.wk ? Math.round((D(weekOf(k)) - D(h.wk)) / 6048e5) % 2 === 0 : h.ev === 4 && h.nth ? Math.ceil(D(k).getDate() / 7) === h.nth : true;
const active = (k, all = habits()) => all.filter(h => (!h.p || active(add(k, h.p.lead), [h.p]).length) && evOk(h, k) && (!h.from || h.from <= k) && (!h.off || k < h.off) && (!h.days || !h.days.length || h.days.includes(D(k).getDay())));
const cycDay = (c, k) => Math.round((D(k) - D(c.s)) / 864e5) + 1;
/* الدورة: s أول يوم، n عدد الأيام. بدون n يعني للحين مستمرة، وتوقف لحالها بعد ١٥ يوم لو انتست */
const CYMAX = 15, cycEndDay = c => c.n ? add(c.s, c.n - 1) : null;
const cycIn = (c, k) => { const x = cycDay(c, k); return x >= 1 && (c.n ? x <= c.n : x <= CYMAX && k <= today()); };
const cycleAt = k => Object.entries(Store.get('cycle').items || {}).filter(([, c]) => c && cycIn(c, k)).map(([id, c]) => ({ id, ...c }))[0];
const noPray = k => !!(day(k).noPray || cycleAt(k));
const tasksOf = d => [0, 1, 2].map(i => ({ i, ...((d.t || {})[i] || {}) }));
const logged = d => !!(ml(d) || d.mood != null || d.sleep || Object.values(d.h || {}).some(Boolean) || Object.values(d.t || {}).some(t => t && t.d));
const score = (k, all) => {
  const d = day(k), hs = active(k, all).filter(h => !(h.pray && noPray(k))), ts = tasksOf(d).filter(t => (t.t || '').trim());
  const water = secOn('health'), total = hs.length + ts.length + (water ? 1 : 0);
  const done = hs.filter(h => (d.h || {})[h.id]).length + ts.filter(t => t.d).length + (water ? waterF(d) : 0);
  return total ? done / total : 0;
};
const dayPoints = d => {
  let p = (Object.values(d.h || {}).filter(Boolean).length + zSaid(d) + (d.bq ? 1 : 0)) * P.habit;
  if (waterF(d) >= 1) p += P.water;
  return p + Object.values(d.t || {}).filter(t => t && t.d && (t.t || '').trim()).length * P.task;
};
const goals = () => Store.list('g-').filter(g => !g.del);
const steps = g => Object.entries(g.steps || {}).filter(([, s]) => s).map(([id, s]) => ({ id, ...s })).sort((a, b) => a.o - b.o);
const goalPct = g => { const s = steps(g); return s.length ? Math.round(s.filter(x => x.d).length / s.length * 100) : Math.min(100, g.p || 0); };
const points = () => {
  const got = Store.list('d-').reduce((a, d) => a + dayPoints(d), 0) + goals().filter(g => goalPct(g) >= 100).length * P.goal;
  const spent = Store.list('x-').filter(x => !x.del).reduce((a, x) => a + x.cost, 0);
  return { got, left: Math.max(0, got - spent) };
};
const txs = mk => Object.entries(Store.get('m-' + mk).tx || {}).filter(([, t]) => t).map(([id, t]) => ({ id, mk, ...t })).sort((a, b) => b.date.localeCompare(a.date) || b.o - a.o);
const sum = (list, ty) => list.filter(t => t.ty === ty).reduce((a, t) => a + t.a, 0);
const saved = () => (set().goal?.start || 0) + Store.list('m-').reduce((a, m) => a + sum(txs(m.id.slice(2)), 'save'), 0);
const workTasks = () => Object.entries(Store.get('work').items || {}).filter(([, t]) => t).map(([id, t]) => ({ id, ...t })).sort((a, b) => a.o - b.o);

/* ---------- حالة الشاشة ---------- */
const VIEWS = { today: 'اليوم', deen: 'ديني', learn: 'طلب العلم', health: 'صحتي', care: 'العناية', work: 'شغلي', money: 'فلوسي', journal: 'يومياتي', goals: 'أهدافي', clean: 'تنظيف البيت', rewards: 'المكافآت', review: 'المراجعة' };
const S = { v: 'today', day: null, month: null, rv: 'week', rk: null, sheet: null, mic: null, micMsg: '', live: '' };
const cd = () => S.day || today();
const cm = () => S.month || today().slice(0, 7);

/* تحديث الشاشة بدون إعادة بنائها، عشان ما تضيع الكتابة ولا الضغطات */
const morph = (a, b) => {
  const same = (x, y) => x.nodeType === y.nodeType && x.nodeName === y.nodeName && (x.nodeType !== 1 || (x.id === y.id && x.getAttribute('data-k') === y.getAttribute('data-k')));
  if (a.nodeType === 3) { if (a.data !== b.data) a.data = b.data; return; }
  if (a.nodeType !== 1) return;
  for (const { name } of [...a.attributes]) if (!b.hasAttribute(name) && !(name === 'open')) a.removeAttribute(name);
  for (const { name, value } of [...b.attributes]) if (a.getAttribute(name) !== value) a.setAttribute(name, value);
  if (/^(INPUT|TEXTAREA|SELECT)$/.test(a.nodeName)) {
    if (a.nodeName === 'SELECT') { kids(); }
    if (a !== document.activeElement && !a.hasAttribute('data-free')) { const v = b.nodeName === 'TEXTAREA' ? b.textContent : b.nodeName === 'SELECT' ? b.value : b.getAttribute('value') ?? ''; if (a.value !== v) a.value = v; }
    return;
  }
  kids();
  function kids() {
    const want = [...b.childNodes]; let i = 0;
    for (; i < want.length; i++) {
      let c = a.childNodes[i];
      if (c && !same(c, want[i]) && a.childNodes[i + 1] && same(a.childNodes[i + 1], want[i])) { c.remove(); c = a.childNodes[i]; }
      if (!c) a.append(want[i]); else if (same(c, want[i])) morph(c, want[i]);
      else if (want[i + 1] && same(c, want[i + 1])) a.insertBefore(want[i], c);
      else c.replaceWith(want[i]);
    }
    while (a.childNodes.length > want.length) a.lastChild.remove();
  }
};
const paint = (el, html) => { const t = el.cloneNode(false); t.innerHTML = html; morph(el, t); };

/* ---------- قطع مشتركة ---------- */
const moon = (f, size) => {
  f = Math.max(0, Math.min(1, f || 0)); const r = 20, rx = (r * Math.abs(1 - 2 * f)).toFixed(2);
  const lit = f <= 0.01 ? '' : f >= .995 ? `<circle class="lit" r="${r}"/>` : `<path class="lit" d="M0 -${r}A${r} ${r} 0 0 1 0 ${r}A${rx} ${r} 0 0 ${f < .5 ? 0 : 1} 0 -${r}z"/>`;
  return `<svg class="moon${f >= .995 ? ' full' : ''}" width="${size}" height="${size}" viewBox="-21 -21 42 42" aria-hidden="true"><circle class="dark" r="${r}"/>${lit}${size > 60 ? '<g class="cr"><circle cx="7" cy="-7" r="3.500"/><circle cx="10" cy="5" r="2.200"/><circle cx="-5" cy="9" r="3"/><circle cx="-8" cy="-5" r="2"/></g>' : ''}</svg>`;
};
const head = (t, sub = '', end = '') => `<header class="head"><div><h1>${t}</h1>${sub ? `<p class="mut">${sub}</p>` : ''}</div>${end}</header>`;
const seg = (opts, val, act) => `<div class="seg" role="group">${opts.map(([v, l]) => `<button data-a="${act}|${v}" aria-pressed="${v === val}">${l}</button>`).join('')}</div>`;
const segLife = () => `<div class="phoneseg">${seg(['deen', 'health', 'care', 'work', 'money'].filter(secOn).map(v => [v, VIEWS[v]]), S.v, 'go')}</div>`;
const segGoals = () => `<div class="phoneseg">${seg([['goals', 'أهدافي'], ['clean', 'التنظيف'], ['rewards', 'المكافآت']].filter(x => secOn(x[0])), S.v, 'go')}</div>`;
const strip = () => {
  const k = cd(), w = weekOf(k), all = habits(), t = today();
  return `<div class="days"><button class="ib" data-a="day|${add(k, -7)}" aria-label="الأسبوع اللي قبل">${I('next', 'flip')}</button>${[0, 1, 2, 3, 4, 5, 6].map(i => { const x = add(w, i); return `<button class="d${x === t ? ' now' : ''}" data-a="day|${x}"${x === k ? ' aria-current="date"' : ''} aria-label="${fmt(x, { weekday: 'long', day: 'numeric', month: 'long' })}، ${pct(score(x, all) * 100)}"><span>${fmt(x, { weekday: 'long' }).replace('ال', '').slice(0, 5)}</span>${moon(score(x, all), 22)}<span>${fmt(x, { day: 'numeric' })}</span></button>`; }).join('')}<button class="ib" data-a="day|${add(k, 7)}" aria-label="الأسبوع اللي بعد">${I('next')}</button></div>`;
};
const dayName = () => { const k = cd(), t = today(); return k === t ? 'اليوم' : k === add(t, -1) ? 'أمس' : k === add(t, 1) ? 'بكرة' : fmt(k, { weekday: 'long', day: 'numeric', month: 'long' }); };
const backToday = () => cd() === today() ? '' : `<button class="btn link" data-a="day|${today()}">ارجعي لليوم</button>`;
const habBtn = (h, d, edit) => `<div class="hrow" data-k="${h.id}"><button class="hab" style="--c:var(--${h.sec === 'life' ? 'moon' : h.sec})" data-a="hab|${h.id}" aria-pressed="${!!(d.h || {})[h.id]}"${lockA(h.id, cd(), !!(d.h || {})[h.id])}><span class="box">${lockI(h.id, cd(), !!(d.h || {})[h.id])}</span><span>${E(h.n)}</span></button>${edit ? `<button class="ib flat" data-a="sheet|habit|${h.id}" aria-label="تعديل ${E(h.n)}">${I('edit')}</button>` : ''}</div>`;
const prayers = d => { const ps = active(cd()).filter(h => h.pray); return ps.length && !noPray(cd()) ? `<div class="pray">${ps.map(h => `<button class="hab" data-k="${h.id}" style="--c:var(--deen)" data-a="hab|${h.id}" aria-pressed="${!!(d.h || {})[h.id]}"${lockA(h.id, cd(), !!(d.h || {})[h.id])}><span class="box">${lockI(h.id, cd(), !!(d.h || {})[h.id])}</span><span>${E(h.n)}</span></button>`).join('')}</div>` : ''; };
const bot = f => `<svg viewBox="0 0 34 84" aria-hidden="true"><path class="bb" d="M12 11h10v5c0 5 7 6 7 14v44a6 6 0 0 1-6 6H11a6 6 0 0 1-6-6V30c0-8 7-9 7-14z"/><g clip-path="url(#bt)"><rect class="bw" x="0" y="16" width="34" height="66" style="transform:translateY(${((1 - f) * 66).toFixed(1)}px)"/></g><path class="bl" d="M12 11h10v5c0 5 7 6 7 14v44a6 6 0 0 1-6 6H11a6 6 0 0 1-6-6V30c0-8 7-9 7-14zM5 38h24M5 58h24"/><rect class="bc" x="11" y="4" width="12" height="6" rx="2"/></svg>`;
const waterCard = d => { const c = drunk(d), g = goalOf(d); return `<section class="card"><div class="top"><h2>الموية</h2><span class="mut num">${n(c)} من ${n(g)}</span></div><svg width="0" height="0" style="position:absolute" aria-hidden="true"><clipPath id="bt"><path d="M12 11h10v5c0 5 7 6 7 14v44a6 6 0 0 1-6 6H11a6 6 0 0 1-6-6V30c0-8 7-9 7-14z"/></clipPath></svg><div class="bots">${Array.from({ length: Math.max(g, Math.ceil(c)) }, (_, i) => `<button data-a="fill|${i < c ? i : i + 1}" aria-pressed="${i < c}" aria-label="القارورة ${n(i + 1)}">${bot(Math.max(0, Math.min(1, c - i)))}</button>`).join('')}</div><div class="hline"><p class="mut sm grow">${waterF(d) >= 1 ? `وصلتي هدفك، ${n(goalMl(d) / 1000, 2)} لتر` : `هدفك ${n(goalMl(d) / 1000, 2)} لتر، اضغطي القارورة لما تخلصينها`}</p>${waterF(d) >= 1 ? '<button class="btn link" data-a="cup">زيدي وحدة</button>' : ''}</div></section>`; };
const GLYPH = { 0: [7, 5, 5, 5, 7], 1: [2, 6, 2, 2, 7], 2: [7, 1, 7, 4, 7], 3: [7, 1, 7, 1, 7], 4: [5, 5, 7, 1, 1], 5: [7, 4, 7, 1, 7], 6: [7, 4, 7, 5, 7], 7: [7, 1, 1, 1, 1], 8: [7, 5, 7, 5, 7], 9: [7, 5, 7, 1, 7], ':': [0, 1, 0, 1, 0] };
const dots = (v, h = 60) => {
  let x = 0, o = '';
  for (const ch of String(v)) { const g = GLYPH[ch]; if (!g) continue; const w = ch === ':' ? 1 : 3; for (let r = 0; r < 5; r++) for (let c = 0; c < w; c++) { const on = g[r] >> (w - 1 - c) & 1; if (on) o += `<circle cx="${x + c * 10 + 5}" cy="${r * 10 + 5}" r="4.300"/>`; } x += w * 10 + 5; }
  return `<svg class="dots" height="${h}" width="${(h / 50 * (x - 5)).toFixed(0)}" viewBox="0 0 ${x - 5} 50" fill="currentColor" aria-hidden="true">${o}</svg>`;
};
/* مؤشر النوم: التقييم مكتوب على القوس، واللي وصلتيه ينور وانتِ تسحبين */
const ZONES = [[3, 5, 'سيء', 'var(--bad)'], [5, 7, 'مقبول', 'var(--moon)'], [7, 9.5, 'ممتاز', 'var(--money)'], [9.5, 11, 'كثير', 'var(--moon)']];
const gauge = v => {
  const at = h => Math.max(0, Math.min(1, (h - 3) / 8)), f = at(v || 3), pt = (a, r) => { const t = Math.PI * (1 - a); return [(130 + Math.cos(t) * r).toFixed(1), (104 - Math.sin(t) * r).toFixed(1)]; };
  const z = v ? ZONES.find(x => v < x[1]) || ZONES[3] : null, c = z ? z[3] : 'var(--mut)', hh = Math.floor(v || 0), mm = Math.round(((v || 0) - hh) * 60), k = pt(f, 78);
  return `<div class="gauge" data-gauge role="img" aria-label="${v ? 'نمتي ' + n(v) + ' ساعات، ' + z[2] : 'ما سجلتي نومك، اسحبي المؤشر'}"><svg viewBox="0 0 260 112" style="color:${c}">${Array.from({ length: 33 }, (_, i) => { const on = v && i / 32 <= f + .001; return `<path d="M${pt(i / 32, 73).join(' ')}L${pt(i / 32, 83).join(' ')}" stroke="${on ? 'currentColor' : 'var(--mut)'}" stroke-width="2.200" stroke-linecap="round" opacity="${on ? 1 : .4}"/>`; }).join('')}${v ? `<path d="M${pt(f, 52).join(' ')}L${pt(f, 70).join(' ')}" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/><circle cx="${k[0]}" cy="${k[1]}" r="7" fill="var(--card)" stroke="currentColor" stroke-width="4"/>` : ''}${ZONES.map(x => { const p = pt((at(x[0]) + at(x[1])) / 2, 93); return `<text x="${p[0]}" y="${+p[1] + 3}" direction="rtl" text-anchor="${p[0] < 130 ? 'start' : 'end'}" class="${x === z ? 'on' : ''}">${x[2]}</text>`; }).join('')}</svg><div class="gt"><span dir="ltr">${dots(hh + ':' + pad(mm), 20)}</span><b style="color:${c}">${z ? z[2] : ''}</b></div></div>${v ? '' : '<p class="q">اسحبي المؤشر على ساعات نومك</p>'}`;
};
const micBtn = bind => `<button class="ib mic${S.mic === bind ? ' on' : ''}" data-a="mic|${bind}" aria-label="${S.mic === bind ? 'إيقاف التسجيل' : 'سجّلي بصوتك'}" aria-pressed="${S.mic === bind}">${I(S.mic === bind ? 'stop' : 'mic')}</button>`;
/* bind = مستند~حقل */
const area = (bind, val, ph, label) => `<textarea id="a-${bind}" data-b="${bind}" placeholder="${ph}" aria-label="${label}">${E(val)}</textarea>${S.mic === bind && S.live ? `<p class="note">${E(S.live)}…</p>` : ''}${S.micFor === bind && S.micMsg ? `<p class="note">${S.micMsg}</p>` : ''}`;
const bar = (p, c) => `<div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(p)}"><i style="width:${Math.max(0, Math.min(100, p))}%${c ? `;--c:var(--${c})` : ''}"></i></div>`;

/* ---------- الصفحات ---------- */
const page = {
  today() {
    const k = cd(), d = day(k), all = active(k), f = score(k), st = set(), pt = points().left;
    
    const ts = tasksOf(d);
    const fresh = k === today() ? planFresh() : [], shown = ts.filter(t => (t.t || '').trim() || document.activeElement?.id === 't' + t.i);
    return `<header class="head hday"><div><button class="year" data-a="sheet|year">${st.year ? E(st.year) : 'بلانر ٢٠٢٧'}</button><h1>${dayName()}</h1><p class="mut">${fmt(k, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}<br>${hijri(k)}</p></div>${secOn('health') ? sleepBtn() : ''}${mindBtn()}<button class="pts" data-a="go|rewards" aria-label="نقاطي ${n(pt)}">${I('rewards')}<span class="num">${n(pt)}</span></button><button class="ib" data-a="sheet|settings" aria-label="الإعدادات">${I('gear')}</button></header>
    <section class="hero" aria-label="إنجاز اليوم">${moon(f, 84)}<div><p class="big num">${pct(f * 100)}</p><p class="mut sm">${f >= .995 ? 'اكتمل قمرك اليوم' : f > 0 ? 'قمرك يكتمل مع كل شي تعلّمينه' : 'علّمي أول شي ويبدأ قمرك ينوّر'}</p></div>${backToday()}</section>
${dueNow(k).replace('{{TASKS}}', () => fresh.length || shown.length ? `<section class="card"><div class="top"><h2>مهامي</h2></div>
      ${fresh.length ? `<div class="chips" style="margin-bottom:8px">${fresh.map((p, i) => `<button class="chip" data-a="planIn|${i}">${I('plus')}${E(p)}</button>`).join('')}</div><p class="note" style="margin:0 0 8px">من خطتك أمس، اضغطي اللي تبين تنقلينه.</p>` : ''}
      ${shown.map(t => `<div class="task${t.d ? ' done' : ''}"><button class="box" data-a="task|${t.i}" aria-pressed="${!!t.d}" aria-label="تم: المهمة ${n(t.i + 1)}"><span>${I('check')}</span></button><input id="t${t.i}" data-t="${t.i}" value="${E(t.t)}" placeholder="المهمة ${n(t.i + 1)}" aria-label="المهمة ${n(t.i + 1)}" enterkeyhint="done"></div>`).join('')}</section>` : '')}`;
  },
  deen() {
    const d = day(cd()), cyc = cycleAt(cd()), hs = active(cd()).filter(h => h.sec === 'deen'), dn = hs.filter(h => (d.h || {})[h.id] && !(h.pray && noPray(cd()))).length;
    return head('ديني', dayName(), backToday()) + segLife() + strip() + `<div class="stack two"><section class="card"><div class="top"><h2>الصلوات</h2>${d.noPray && !cyc ? '<button class="btn link" data-a="noPray">رجّعيها</button>' : `<button class="btn link" data-a="sheet|cycle|${cyc ? cyc.id : 'new'}">${cyc ? 'التقويم' : 'الدورة'}</button>`}</div>${cyc ? `<p>${n(cycDay(cyc, cd()))} من أيام الدورة. الصلوات ما تنحسب.</p>${cyc.n || cd() !== today() || cycDay(cyc, today()) < 2 ? '' : `<button class="btn link" data-a="cycEnd|${cyc.id}">خلصت</button>`}` : d.noPray ? '<p>الصلوات ما تنحسب هاليوم.</p>' : prayers(d)}</section>
    <section class="card"><div class="top"><h2>الأذكار والورد</h2><span class="mut num">${n(dn)} من ${n(hs.filter(h => !(h.pray && noPray(cd()))).length)}</span></div><div class="habs">${hs.filter(h => !h.pray).map(h => habBtn(h, d, 1)).join('')}</div><button class="btn link" data-a="sheet|habit|new|deen">${I('plus')}أضيفي خطوة</button></section>${bCard()}${zCard()}${cd() === today() ? lessonCard() : ''}</div>`;
  },
  health() {
    const d = day(cd()), hs = active(cd()).filter(h => h.sec === 'health'), w = hs.find(h => h.id === 'walk');
    return head('صحتي', dayName(), backToday()) + segLife() + strip() + `<div class="stack two">${waterCard(d)}
    <div class="col">${w ? walkCard(w, d) : ''}
    <section class="card"><div class="top"><h2>ساعات نومي</h2><span class="mut sm">الهدف ٧ إلى ٩</span>${sleepBtn()}</div>${gauge(d.sleep)}<div class="step"><button class="ib" data-a="sleep|-0.5" aria-label="أقل نص ساعة">${I('minus')}</button><input id="sleep" data-sleep inputmode="decimal" value="${d.sleep ? n(d.sleep) : ''}" placeholder="٠" aria-label="ساعات النوم"><button class="ib" data-a="sleep|0.5" aria-label="أكثر نص ساعة">${I('plus')}</button></div></section>
    <section class="card"><div class="top"><h2>خطواتي اليومية</h2></div>${hs.length > (w ? 1 : 0) ? `<div class="habs">${hs.filter(h => h !== w).map(h => habBtn(h, d, 1)).join('')}</div>` : '<p class="empty">ما أضفتي خطوات هنا.</p>'}<button class="btn link" data-a="sheet|habit|new|health">${I('plus')}أضيفي خطوة</button></section></div></div>`;
  },
  care() {
    const d = day(cd()), all = habits().filter(h => h.sec === 'care' && !h.off), hs = active(cd()).filter(h => h.sec === 'care'), rest = all.filter(h => !hs.some(x => x.id === h.id));
    return head('العناية', dayName(), backToday()) + segLife() + strip() + `<div class="stack two"><section class="card"><div class="top"><h2>عنايتي</h2>${hs.length ? `<span class="mut num">${n(hs.filter(h => (d.h || {})[h.id]).length)} من ${n(hs.length)}</span>` : ''}</div>${hs.length ? `<div class="habs">${hs.map(h => habBtn(h, d, 1)).join('')}</div>` : `<p class="empty">${all.length ? 'ما عندك عناية هاليوم.' : 'أضيفي عنايتك، وحددي أيامها لو مو كل يوم.'}</p>`}<button class="btn link" data-a="sheet|habit|new|care">${I('plus')}أضيفي عناية</button></section>
    ${rest.length ? `<section class="card"><div class="top"><h2>في أيام ثانية</h2></div>${rest.map(h => `<button class="tx" data-k="${h.id}" data-a="sheet|habit|${h.id}"><span>${E(h.n)}</span><span class="mut sm" style="margin-inline-start:auto">${(h.days || []).map(x => WD[x]).join('، ')}</span></button>`).join('')}</section>` : ''}</div>`;
  },
  work() {
    const d = day(cd()), hs = active(cd()).filter(h => h.sec === 'work'), it = workTasks(), open = it.filter(t => !t.d), dn = it.filter(t => t.d).slice(-8).reverse();
    const row = t => `<div class="task${t.d ? ' done' : ''}" data-k="${t.id}"><button class="box" data-a="wdone|${t.id}" aria-pressed="${!!t.d}" aria-label="تم: ${E(t.t)}"><span>${I('check')}</span></button><span class="t">${E(t.t)}</span>${t.d ? '' : `<button class="btn link" data-a="wday|${t.id}">لليوم</button>`}<button class="ib flat" data-a="wdel|${t.id}" aria-label="حذف ${E(t.t)}">${I('x')}</button></div>`;
    return head('شغلي', dayName(), backToday()) + segLife() + strip() + `<div class="stack two"><section class="card"><div class="top"><h2>مهام الشغل</h2></div><form class="row" data-f="work"><input id="wnew" data-free class="grow" style="width:auto" placeholder="وش عندك في الشغل؟" aria-label="مهمة جديدة" enterkeyhint="done"><button class="ib" aria-label="إضافة">${I('plus')}</button></form>${open.map(row).join('') || '<p class="empty" style="padding-top:12px">ما عندك مهام مفتوحة.</p>'}${dn.length ? `<h3 class="mut" style="margin-top:12px">خلصت</h3>${dn.map(row).join('')}` : ''}</section>
    <section class="card"><div class="top"><h2>خطواتي اليومية</h2></div>${hs.length ? `<div class="habs">${hs.map(h => habBtn(h, d, 1)).join('')}</div>` : '<p class="empty">أضيفي شي تبين تلتزمين فيه كل يوم في شغلك.</p>'}<button class="btn link" data-a="sheet|habit|new|work">${I('plus')}أضيفي خطوة</button></section></div>`;
  },
  money() {
    const mk = cm(), list = txs(mk), inc = sum(list, 'in'), out = sum(list, 'out'), sv = sum(list, 'save'), g = set().goal || {}, tot = saved(), left = Math.max(0, (g.target || 0) - tot);
    const now = D(today().slice(0, 7) + '-01'), yr = Math.max(2027, now.getFullYear()), months = Math.max(1, (yr - now.getFullYear()) * 12 + 12 - now.getMonth());
    const cats = {}; list.filter(t => t.ty === 'out').forEach(t => cats[t.c || 'أخرى'] = (cats[t.c || 'أخرى'] || 0) + t.a);
    return head('فلوسي') + segLife() + `<div class="head" style="margin-bottom:12px"><button class="ib" data-a="month|-1" aria-label="الشهر اللي قبل">${I('next', 'flip')}</button><div style="text-align:center"><h2>${fmt(mk + '-01', { month: 'long', year: 'numeric' })}</h2></div><button class="ib" data-a="month|1" aria-label="الشهر اللي بعد">${I('next')}</button></div>
    <div class="stack two"><div class="tiles span"><div class="tile"><span>الدخل</span><b class="num">${n(inc, 2)}</b></div><div class="tile"><span>المصروفات</span><b class="num">${n(out, 2)}</b></div><div class="tile"><span>الادخار</span><b class="num">${n(sv, 2)}</b></div><div class="tile"><span>الباقي معي</span><b class="num">${n(inc - out - sv, 2)}</b></div></div>
    <button class="btn main full span" data-a="sheet|tx|new">${I('plus')}سجّلي حركة</button>
    <section class="card"><div class="top"><h2>${g.target ? E(g.name || 'هدفي المالي') : 'هدفي المالي'}</h2><button class="btn link" data-a="sheet|savegoal">${g.target ? 'تعديل' : 'حددي هدفك'}</button></div>${g.target ? `<p style="margin-bottom:8px">${left ? `باقي لك <b>${money(left)}</b>` : '<b>وصلتي هدفك</b>'}</p>${bar(tot / g.target * 100, 'money')}<p class="note">جمّعتي ${money(tot)} من ${money(g.target)}.${left && months > 0 ? ` لو ادخرتي ${money(Math.ceil(left / months))} بالشهر توصلين له نهاية ${String(yr).replace(/\d/g, x => n(+x))}.` : ''}</p>` : '<p class="empty">حددي المبلغ، وكل ادخار تسجلينه يقرّبك له.</p>'}</section>
    ${Object.keys(cats).length ? `<section class="card"><div class="top"><h2>وين راحت؟</h2></div>${Object.entries(cats).sort((a, b) => b[1] - a[1]).map(([c, a]) => `<div class="kv"><span>${E(c)}</span>${bar(a / out * 100, 'money')}<b class="num">${n(a, 2)}</b></div>`).join('')}</section>` : ''}
    <section class="card"><div class="top"><h2>حركات الشهر</h2></div>${list.map(t => `<button class="tx" data-k="${t.id}" data-a="sheet|tx|${t.id}|${mk}"><span><span>${E(t.note || t.c || { in: 'دخل', out: 'مصروف', save: 'ادخار' }[t.ty])}</span><br><span class="mut sm">${{ in: 'دخل', out: 'مصروف', save: 'ادخار' }[t.ty]}، ${fmt(t.date, { day: 'numeric', month: 'long' })}</span></span><b class="num"${t.ty === 'out' ? '' : ' style="color:var(--money)"'}>${money(t.a)}</b></button>`).join('') || '<p class="empty">ما سجلتي شي هالشهر.</p>'}</section></div>`;
  },
  journal() {
    const k = cd(), d = day(k), id = 'd-' + k;
    return head('يومياتي', dayName(), backToday()) + strip() + `<div class="stack two"><section class="card"><div class="top"><h2>مزاجي</h2></div><div class="moods">${MOODS.map((m, i) => `<button data-a="mood|${i}" aria-pressed="${d.mood === i}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9 9.500v.6M15 9.500v.6" stroke-width="2.300"/><path d="${m[1]}"/></svg>${m[0]}</button>`).join('')}</div></section>
    <section class="card"><div class="top"><h2>خطة بكرة</h2>${micBtn(id + '~plan')}</div>${area(id + '~plan', d.plan, 'كل سطر مهمة، وبكرة تلقينها جاهزة', 'خطة بكرة')}</section></div>`;
  },
  goals() {
    const gs = goals(), st = set();
    return head('أهدافي', 'لسنة ٢٠٢٧', `<button class="ib" data-a="sheet|onoff" aria-label="تشغيل الأقسام والأهداف وإيقافها">${I('gear')}</button>`) + segGoals() + `<div class="stack two"><button class="card span walk" data-a="sheet|year"><span><span class="mut">عنوان سنتي</span><h2 style="color:var(--moon)">${st.year ? E(st.year) : 'اختاري عنوان لسنتك'}</h2></span></button>
    ${Object.entries(AREAS).filter(([a]) => secOn(a)).map(([a, [t, c]]) => `<section class="card goal" style="--c:var(--${c})"><div class="top"><h2 style="color:var(--c)">${t}</h2><button class="ib flat" data-a="sheet|goal|new|${a}" aria-label="هدف جديد في ${t}">${I('plus')}</button></div>${gs.filter(g => g.area === a && !g.off).map(g => { const p = goalPct(g), ss = steps(g); return `<article data-k="${g.id}" style="padding-bottom:16px"><div class="hline"><h3 class="grow">${E(g.t)}</h3><span class="pc num">${pct(p)}</span><button class="ib flat" data-a="sheet|goal|${g.id}" aria-label="تعديل ${E(g.t)}">${I('edit')}</button></div>${bar(p, c)}${ss.length ? ss.map(s => `<div class="task${s.d ? ' done' : ''}" data-k="${s.id}"><button class="box" data-a="step|${g.id}|${s.id}" aria-pressed="${!!s.d}" aria-label="تم: ${E(s.t)}"><span>${I('check')}</span></button><span class="t">${E(s.t)}</span>${stepDay(g, s)}</div>`).join('') : `<input type="range" min="0" max="100" step="5" value="${g.p || 0}" data-g="${g.id}" id="r-${g.id}" aria-label="تقدم ${E(g.t)}">`}${goalMore(g, c)}</article>`; }).join('') || ''}${a === 'life' ? loose() : ''}</section>`).join('')}</div>`;
  },
  rewards() {
    const p = points(), rs = Store.list('r-').filter(r => !r.del).sort((a, b) => a.cost - b.cost), xs = Store.list('x-').filter(x => !x.del).sort((a, b) => b.o - a.o), lv = Math.floor(p.got / 500) + 1, into = p.got % 500;
    return head('المكافآت') + segGoals() + `<div class="stack two"><section class="card span"><p class="mut">نقاطك</p><p class="num" style="line-height:1.3;font-weight:600;color:var(--moon);font-size:24px">${n(p.left)}</p><p style="margin:8px 0">المستوى ${n(lv)}، باقي ${n(500 - into)} نقطة على اللي بعده</p>${bar(into / 5)}<p class="note">كل خطوة ${n(P.habit)}، كل مهمة ${n(P.task)}، هدف الموية ${n(P.water)}، وهدف كامل ${n(P.goal)}. النقاط ما تنقص لو فاتك يوم.</p></section>${streaks().length ? streakCard() : ''}
    <section class="card"><div class="top"><h2>أكافئ نفسي بـ</h2><button class="ib flat" data-a="sheet|reward|new" aria-label="مكافأة جديدة">${I('plus')}</button></div>${rs.map(r => `<div data-k="${r.id}" style="padding-bottom:16px"><div class="hline"><h3 class="grow">${E(r.n)}</h3><button class="ib flat" data-a="sheet|reward|${r.id}" aria-label="تعديل ${E(r.n)}">${I('edit')}</button><button class="btn${p.left >= r.cost ? ' main' : ''}" data-a="redeem|${r.id}"${p.left >= r.cost ? '' : ' disabled'}>${p.left >= r.cost ? 'خذيها' : 'باقي ' + n(r.cost - p.left)}</button></div>${bar(p.left / r.cost * 100)}<p class="mut sm">${n(r.cost)} نقطة</p></div>`).join('') || `<p class="empty">أضيفي شي تحبينه وحددي كم نقطة يستاهل، مثل:</p><div class="chips">${[['طلعة قهوة', 300], ['كتاب جديد', 800], ['هدية لنفسي', 2000]].map(x => `<button class="chip" data-a="quickReward|${x[0]}|${x[1]}">${I('plus')}${x[0]}، ${n(x[1])}</button>`).join('')}</div>`}</section>
    ${xs.length ? `<section class="card"><div class="top"><h2>أخذتها</h2></div>${xs.map(x => `<div class="hline" data-k="${x.id}"><span class="grow">${E(x.n)}<br><span class="mut sm">${fmt(x.date, { day: 'numeric', month: 'long' })}، ${n(x.cost)} نقطة</span></span><button class="btn link" data-a="unredeem|${x.id}">إرجاع</button></div>`).join('')}</section>` : ''}</div>`;
  },
  review() {
    const wk = S.rv === 'week', base = S.rk || today(), all = habits(), t = today();
    const from = wk ? weekOf(base) : base.slice(0, 7) + '-01', len = wk ? 7 : new Date(+base.slice(0, 4), +base.slice(5, 7), 0).getDate();
    const ks = Array.from({ length: len }, (_, i) => add(from, i)), past = ks.filter(k => k <= t), ls = past.filter(k => logged(day(k)));
    const avg = (f, l = ls) => l.length ? l.reduce((a, k) => a + f(k), 0) / l.length : 0;
    const sl = ls.filter(k => day(k).sleep), tk = past.reduce((a, k) => a + tasksOf(day(k)).filter(x => x.d && x.t).length, 0), ws = past.filter(k => waterF(day(k)) >= 1).length;
    const allTx = [...new Set(ks.map(k => k.slice(0, 7)))].flatMap(txs).filter(x => x.date >= from && x.date <= ks[len - 1]);
    const moods = MOODS.map((m, i) => [m[0], ls.filter(k => day(k).mood === i).length]).filter(m => m[1]);
    const hs = all.filter(h => !h.pray && (!h.from || h.from <= ks[len - 1]) && (!h.off || h.off > from)), pr = all.filter(h => h.pray && (!h.off || h.off > from));
    const c = h => `--c:var(--${h.sec === 'life' ? 'moon' : h.sec})`, prs = k => pr.filter(h => (day(k).h || {})[h.id]).length;
    const title = wk ? `${fmt(from, { day: 'numeric', month: 'long' })} إلى ${fmt(ks[6], { day: 'numeric', month: 'long' })}` : fmt(from, { month: 'long', year: 'numeric' });
    const DN = ['أحد', 'اثن', 'ثلا', 'أرب', 'خمي', 'جمع', 'سبت'];
    const cal = wk ? `<div class="wk">${ks.map((k, i) => `<button data-a="open|${k}" aria-label="${fmt(k, { weekday: 'long', day: 'numeric' })}، ${pct(score(k, all) * 100)}">${DN[i]}${moon(score(k, all), 34)}<b class="num">${pct(score(k, all) * 100)}</b></button>`).join('')}</div>`
      : `<div class="wk cal">${DN.map(x => `<span>${x}</span>`).join('')}${'<span></span>'.repeat(D(from).getDay())}${ks.map(k => `<button${k === t ? ' class="now"' : ''} data-a="open|${k}" aria-label="${fmt(k, { day: 'numeric', month: 'long' })}، ${pct(score(k, all) * 100)}">${moon(score(k, all), 28)}<span>${fmt(k, { day: 'numeric' })}</span></button>`).join('')}</div>`;
    const table = wk ? `<div class="grid7"><span></span>${DN.map(x => `<span class="h">${x}</span>`).join('')}${pr.length ? `<span>الصلوات</span>${ks.map(k => noPray(k) ? '<span class="c off" aria-label="ما تنحسب"></span>' : `<span class="c${prs(k) === pr.length ? ' y' : ''}" style="--c:var(--deen)">${prs(k) ? n(prs(k)) : ''}</span>`).join('')}` : ''}${hs.map(h => `<span>${E(h.n)}</span>${ks.map(k => `<span class="c${(day(k).h || {})[h.id] ? ' y' : active(k, [h]).length ? '' : ' off'}" style="${c(h)}">${(day(k).h || {})[h.id] ? I('check') : ''}</span>`).join('')}`).join('')}${secOn('health') ? '<span>الموية</span>' + ks.map(k => `<span class="c${waterF(day(k)) >= 1 ? ' y' : ''}" style="--c:var(--health)">${ml(day(k)) ? n(drunk(day(k))) : ''}</span>`).join('') : ''}</div>`
      : [...(pr.length ? [['الصلوات', past.reduce((a, k) => a + (noPray(k) ? 0 : prs(k)), 0), past.filter(k => !noPray(k)).length * pr.length, 'deen', 1]] : []), ...hs.map(h => [h.n, past.filter(k => (day(k).h || {})[h.id]).length, past.filter(k => active(k, [h]).length).length, h.sec === 'life' ? 'moon' : h.sec]), ...(secOn('health') ? [['هدف الموية', ws, past.length, 'health']] : [])].map(x => `<div class="kv"><span>${E(x[0])}</span>${bar(x[2] ? x[1] / x[2] * 100 : 0, x[3])}<b class="num">${x[4] ? n(x[1]) + ' صلاة' : cnt(x[1], 'يوم', 'يومين', 'أيام', 'يوم')}</b></div>`).join('');
    return head('المراجعة') + seg([['week', 'أسبوعية'], ['month', 'شهرية']], S.rv, 'rv') + `<div class="head" style="margin-bottom:12px"><button class="ib" data-a="rmove|-1" aria-label="السابق">${I('next', 'flip')}</button><div style="text-align:center"><h2>${title}</h2></div><button class="ib" data-a="rmove|1" aria-label="التالي">${I('next')}</button></div>
    <div class="stack two"><section class="card span">${cal}</section>
    <div class="tiles span"${secOn('health') ? '' : ' style="grid-template-columns:repeat(3,minmax(0,1fr))"'}><div class="tile"><span>متوسط الإنجاز</span><b class="num">${pct(avg(k => score(k, all)) * 100)}</b></div><div class="tile"><span>مهام خلصتيها</span><b class="num">${n(tk)}</b></div>${secOn('health') ? `<div class="tile"><span>متوسط النوم</span><b class="num">${sl.length ? n(avg(k => day(k).sleep, sl)) + ' ساعة' : '—'}</b></div>` : ''}<div class="tile"><span>النقاط</span><b class="num">${n(past.reduce((a, k) => a + dayPoints(day(k)), 0))}</b></div></div>
    <section class="card"><div class="top"><h2>خطواتي اليومية</h2></div>${table}</section>
    <section class="card"><div class="top"><h2>${secOn('money') ? 'مزاجي وفلوسي' : 'مزاجي'}</h2></div><p>${moods.length ? moods.map(m => m[0] + ' ' + n(m[1])).join('، ') : '<span class="mut">ما سجلتي مزاجك هالفترة.</span>'}</p>${secOn('money') ? `<p class="note">صرفتي ${money(sum(allTx, 'out'))} وادخرتي ${money(sum(allTx, 'save'))}.</p>` : ''}</section>${secOn('deen') ? zReview(ks) : ''}${lifeReview(ks)}</div>`;
  },
};

/* ---------- طلب العلم وتنظيف البيت: من بيانات التطبيق نفسها (life.js) ---------- */
Object.assign(ICON, {
  learn: '<path d="M3 9l9-4.500L21 9l-9 4.500zM7 11.200V16c1.500 1.300 3.200 2 5 2s3.500-.7 5-2v-4.800M21 9v5"/>',
  clean: '<path d="M12 4l1.700 4.800L18.500 10.500l-4.800 1.700L12 17l-1.700-4.800L5.500 10.500l4.800-1.700zM18.500 15.500l.8 2.200 2.200.8-2.200.8-.8 2.200-.8-2.200-2.200-.8 2.200-.8z"/>',
  dish: '<circle cx="10.500" cy="13.500" r="7.500"/><circle cx="10.500" cy="13.500" r="3.800"/><circle cx="19.500" cy="5" r="1.500"/><circle cx="15.800" cy="3.600" r=".6"/>',
  shirt: '<path d="M8.500 4L3 7l2 4.500 2.500-1V20h9v-9.500l2.500 1L21 7l-5.500-3a3.500 3.500 0 0 1-7 0z"/>',
  shirts: '<path d="M10.500 7L6.500 9.200l1.400 3.300 1.900-.8V20h7.400v-8.300l1.900.8 1.400-3.300L16.500 7a3 3 0 0 1-6 0z"/><path d="M6.300 16.500H4.800V9.300l-1.600.7L2 7.200 5.700 5a2.800 2.800 0 0 0 4.300.9"/>',
  iron: '<path d="M3 18h18v-4.500a5 5 0 0 0-5-5H11c-4.500 0-7.300 3.500-8 9.500zM9 8.500V6h8.500a2 2 0 0 1 2 2v3M8.500 14.500h.01M12 14.500h.01M15.500 14.500h.01"/>',
  play: '<path d="M8 5.500l11 6.500-11 6.500z"/>', heart: '<path d="M12 20s-7.500-4.500-7.500-10A4.300 4.300 0 0 1 12 7.300 4.300 4.300 0 0 1 19.500 10c0 5.500-7.500 10-7.500 10z"/>',
});
const EMOJI = /[\u2713\u2728\u{1F90D}\u{1F389}\u{1F4A1}]/gu;
/* المساء يبدأ ٥ العصر */
const slot = () => new Date().getHours() >= 17 || new Date().getHours() < 3 ? 'e' : 'm';
const cstep = () => { const c = Life.clean(), s = c.steps[0] || c.did[c.did.length - 1]; return s ? { ...s, on: !c.steps[0] } : null; };
const playBtn = (u, main) => `<a class="btn${main ? ' main' : ''} grow" href="${E(u.url)}" target="_blank" rel="noopener">${I('play')}شغّلي</a>`;
const tick = (a, on, label, c) => `<button class="hab" style="--c:var(--${c})" data-a="${E(a)}" aria-pressed="${!!on}"><span class="box">${I('check')}</span><span>${label}</span></button>`;
const old = h => h ? `<div class="lg" data-lg>${h.replace(EMOJI, '')}</div>` : '';
const lsub = u => [u.of > 1 ? `حلقة ${n(u.i)} من ${n(u.of)}` : '', u.time].filter(Boolean).join('، ');
const clock = s => { const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = Math.floor(s % 60); return ((h ? h + ':' + pad(m) : m) + ':' + pad(x)).replace(/\d/g, d => n(d)); };
const partLine = u => u.part ? `<p class="sm" style="margin-top:6px">الجزء ${n(u.part.i)} من ${n(u.part.of)}، من <b dir="ltr">${clock(u.part.from)}</b> إلى <b dir="ltr">${clock(u.part.to)}</b>${u.part.title ? `<br><span class="mut">${E(u.part.title)}</span>` : ''}</p>` : '';
const emptyLes = k => `<p class="empty">${k === 'm' ? 'ما عندك شي لدرس اليوم.' : 'ما عندك مقاطع للمساء.'}</p><button class="btn link" data-a="lv|add">${I('plus')}أضيفي مقطع</button>`;
const lbody = (u, k, main) => !u ? emptyLes(k) : `${u.title ? `<h3 class="lt">${E(u.title)}</h3><p class="mut sm">${E([u.channel, lsub(u)].filter(Boolean).join('، '))}</p>` : ''}${partLine(u)}${u.note ? `<p class="mut sm" style="margin-top:4px">وقفتي عند: ${E(u.note)}</p>` : ''}${u.of > 1 ? `<div style="margin:10px 0 0">${bar(u.pct, 'deen')}</div>` : ''}<div class="row lact">${u.on || !u.url ? '' : playBtn(u, main)}<div class="habs one grow">${tick('les|' + u.key, u.on, 'خلصت', 'deen')}</div>${u.on || !u.ref ? '' : `<button class="ib flat" data-a="lf|note|${u.ref}" aria-label="وين وقفتي؟">${I('journal')}</button>`}</div>${u.on ? `<div class="row lmore"><button class="btn link" data-a="lf|more|${u.key}">${I('plus')}زيدي حلقة</button>${u.ref ? `<button class="btn link" data-a="lf|faida|${u.ref}">${I('heart')}اكتبي فائدة</button>` : ''}</div>` : ''}`;
const lifeReview = ks => { const a = D(ks[0]).setHours(0, 0, 0, 0), b = D(add(ks[ks.length - 1], 1)).setHours(0, 0, 0, 0), s = Life.stats(a, b);
  return !secOn('deen') && !secOn('clean') ? '' : `<section class="card"><div class="top"><h2>أهداف الحياة</h2></div>${secOn('deen') ? `<div class="kv"><span>دروس</span>${bar(s.lessons / ks.length * 100, 'deen')}<b class="num">${n(s.lessons)}</b></div>` : ''}${secOn('clean') ? `<div class="kv"><span>خطوات تنظيف</span>${bar(s.clean / ks.length * 100, 'work')}<b class="num">${n(s.clean)}</b></div>` : ''}</section>`; };
const lessonCard = () => { const k = S.slot || slot(), u = Life.lesson(k); return `<section class="card"><div class="top"><h2>طلب العلم</h2><button class="btn link" data-a="go|learn">كل الدروس</button></div>${seg([['m', 'الصباح'], ['e', 'المساء']], k, 'lslot')}${u ? `${u.title ? `<h3 class="lt">${E(u.title)}</h3><p class="mut sm">${E([u.topic, lsub(u), k === 'e' ? 'اختياري' : ''].filter(Boolean).join('، '))}</p>` : ''}${partLine(u)}<div class="row lact">${u.on || !u.url ? '' : playBtn(u, 1)}<div class="habs one grow">${tick('les|' + k, u.on, 'خلصت', 'deen')}</div></div>` : emptyLes(k)}</section>`; };
const LV = { topics: 'المواضيع', week: 'الجدول', add: 'أضيفي مقطع', settings: 'يوتيوب والنسخة' };
Object.assign(page, {
  learn() {
    if (S.lv) return head(LV[S.lv], '', `<button class="btn link" data-a="lv|">${S.lv === 'settings' ? 'رجوع' : 'ارجعي للدروس'}</button>`) + `<div id="lgv" data-v="${S.lv}">${old(Life.view(S.lv))}</div>`;
    const card = (k, label, main) => { const u = Life.lesson(k); return `<section class="card" data-k="${k}"><div class="top"><h2>${label}</h2>${u ? `<span class="mut sm">${E(u.topic)}</span>` : ''}</div>${lbody(u, k, main)}</section>`; };
    const rv = Life.toReview(), li = Life.listen(), pk = li.find(x => x.on), fu = pk && Life.lesson('f:' + pk.id), se = Life.series();
    return head('طلب العلم', WD[new Date().getDay()], `<button class="btn link phoneback" data-a="go|deen">ارجعي لديني</button>`) + `<div class="stack two">${rv ? `<button class="card tx" data-a="lf|review|1"><span>رتبت لك مقاطع جديدة</span><span class="mut sm" style="margin-inline-start:auto">${n(rv)}</span>${I('next')}</button>` : ''}${old(Life.weekLearn())}${card('m', 'درس الصباح', 1)}${Life.daily() ? card('d', 'سلسلتك اليومية') : ''}${card('e', 'المساء، اختياري')}
    ${li.length ? `<section class="card"><div class="top"><h2>وقت الفراغ</h2></div><div class="chips">${li.map(x => `<button class="chip" data-a="lf|listen|${x.id}" aria-pressed="${x.on}">${E(x.name)}</button>`).join('')}</div>${fu ? `<div style="margin-top:12px">${lbody(fu, 'f')}</div>` : ''}</section>` : ''}
    <section class="card"><div class="top"><h2>سلاسلي</h2><button class="btn link" data-a="lv|week">الجدول</button></div>${se.map(x => `<button class="kv kb" data-a="lf|item|${x.id}"><span>${E(x.topic)}</span>${bar(x.pct, 'deen')}<b class="num">${n(x.dn)} من ${n(x.of)}</b></button>`).join('') || '<p class="empty">ما فيه سلاسل للحين.</p>'}<div class="row lnk"><button class="btn link" data-a="lv|add">${I('plus')}أضيفي مقطع</button><button class="btn link" data-a="lv|topics">المواضيع</button><button class="btn link" data-a="lf|fawaid|">فوائدي</button></div></section></div>`;
  },
  clean() {
    const c = Life.clean(), T = x => c.ticks.includes(x), en = c.energy.find(x => x.id === c.pick), fr = c.rooms;
    const main = c.steps.length ? c.steps : c.did, how = x => x.how.length && !x.on ? `<p class="mut sm" style="margin:8px 0 2px">الطريقة</p>${x.how.map((h, j) => `<div class="task${h.on ? ' done' : ''}"><button class="box" data-a="lf|chow|${x.ref}|${j}" aria-pressed="${h.on}" aria-label="${E(h.t)}"><span>${I('check')}</span></button><span class="t">${E(h.t)}</span></div>`).join('')}` : '';
    const ex = c.extra.length ? `<div class="habs${c.fri ? '' : ' one'}">${c.extra.map(x => tick('lf|ctick|' + x.id, x.on, E(x.t), 'work')).join('')}</div>` : '';
    return head('تنظيف البيت', WD[new Date().getDay()]) + segGoals() + `<div class="stack two"><section class="card">${c.fri ? `<div class="top"><h2>الجمعة</h2></div>${ex}${old(Life.chips(c.extra.map(x => x.t).join(' ')))}` : ''}${main.length ? `<div class="top"${c.fri ? ' style="margin-top:8px"' : ''}><h2>خطوة اليوم</h2><span class="mut sm">${E(main[0].name)}</span></div>${main.map(x => `<div class="habs one">${tick('cst|' + x.ref, x.on, E(x.t), 'work')}</div>${old(Life.chips(x.t))}${how(x)}`).join('')}` : c.over ? '<h2>خلصتي كل الأماكن</h2>' : ''}${c.fri ? '' : ex}${!c.steps.length && !c.over ? `<button class="btn link" data-a="lf|cmore|1">${I('plus')}زيدي خطوة</button>` : ''}${c.proj ? `<div class="kv"><button class="btn link" style="padding:0;justify-content:start" data-a="lf|cproj|${c.proj.id}">${E(c.proj.name)}</button>${bar(c.proj.dn / c.proj.of * 100, 'work')}<b class="num">${n(c.proj.dn)} من ${n(c.proj.of)}</b></div>` : ''}<button class="btn link" data-a="projs">كل الأماكن</button></section>
    <section class="card"><div class="top"><h2>إذا عندك طاقة</h2></div><div class="chips en4">${c.energy.map(x => `<button class="chip" data-a="lf|cpick|${x.id}" aria-pressed="${c.pick === x.id}">${x.name}</button>`).join('')}</div>${en ? en.learn ? old(Life.parts(en.id)) + old(Life.chips(en.name)) : `<div class="habs one" style="margin-top:6px">${tick('lf|ctick|small:' + en.id, T('small:' + en.id), E(en.t), 'work')}</div>${old(Life.chips(en.name + ' ' + en.t))}` : ''}</section>
    <section class="card"><div class="top"><h2>إذا فيه</h2></div><div class="habs if4">${[['dish', 'صحون', 'dish'], ['wash:me', 'غسلت ملابسي', 'shirt'], ['wash:fam', 'غسلت ملابس أهلي', 'shirts'], ['iron', 'الكوي', 'iron']].map(x => `<button class="hab" style="--c:var(--work)" data-a="lf|ctick|${x[0]}" aria-pressed="${T(x[0])}" aria-label="${x[1]}">${I(x[2], 'ironi')}<span class="box">${I('check')}</span></button>`).join('')}</div></section>
    <section class="card"><div class="top"><h2>حالة البيت</h2></div>${fr.map(h => `<button class="kv kb" data-a="cfresh|${h.id}" aria-label="نظفت ${h.name}"><span>${h.name}</span>${bar(Math.max(4, h.p), h.p > 60 ? 'money' : h.p > 30 ? 'moon' : 'bad')}<span class="mut sm">${h.p > 60 ? 'نظيفة' : h.p > 30 ? 'قربت' : 'تحتاج'}</span></button>`).join('')}<p class="note">نظفتي مكان؟ اضغطي عليه ويتعبى شريطه.</p></section>
    <section class="card"><div class="top"><h2>هاكاتي</h2><button class="ib flat" data-a="lf|hadd|1" aria-label="هاك جديد">${I('plus')}</button></div>${c.hacks.map(h => `<button class="tx" data-k="${h.id}" data-a="lf|hview|${h.id}"><span><b>${E(h.title)}</b>${h.items ? `<br><span class="mut sm">${E(h.items)}</span>` : ''}</span></button>`).join('')}</section>${old(Life.weekClean())}</div>`;
  },
});
/* ---------- اللي عليك اليوم ---------- */
/* كل خطوة لها مكانها (قسم أو هدف)، وهنا يطلع المستحق في يومه بس. اللي تعلّمينه يروح تحت «خلصتيها» */
const goalSteps = k => goals().filter(goalOn).flatMap(g => steps(g).filter(s => s.on && (s.d ? s.dd === k : k === today() ? s.on <= k : s.on === k)).map(s => ({ ...s, g })));
const goalHabits = g => habits().filter(h => h.g === g.id && !h.off);
/* أوقات الصلاة تقريبية (الرياض) وتستخدم بس لاختيار الصلاة الحالية، ما تنعرض */
const prayAt = (d = new Date()) => {
  const R = Math.PI / 180, lat = 24.7 * R, tz = -d.getTimezoneOffset() / 60;
  if (tz !== 3) return [4.5, 12, 15.25, 17.75, 19.25];
  const N = Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 864e5), B = 2 * Math.PI * (N - 81) / 364;
  const dec = 23.45 * R * Math.sin(2 * Math.PI * (284 + N) / 365), eq = 9.87 * Math.sin(2 * B) - 7.53 * Math.cos(B) - 1.5 * Math.sin(B), noon = 12 + tz - 46.7 / 15 - eq / 60;
  const ha = alt => Math.acos((Math.sin(alt) - Math.sin(lat) * Math.sin(dec)) / (Math.cos(lat) * Math.cos(dec))) / R / 15;
  const mg = noon + ha(-.833 * R);
  return [noon - ha(-18.5 * R), noon, noon + ha(Math.atan(1 / (1 + Math.tan(Math.abs(lat - dec))))), mg, mg + 1.5];
};
const PR = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
/* الساعة اللي ينفتح فيها الشي، أو null إذا مفتوح. برا توقيت السعودية ما نقفل لأن الأوقات محسوبة للرياض */
ICON.lock = '<rect x="5" y="11" width="14" height="9.500" rx="2"/><path d="M8 11V7.500a4 4 0 0 1 8 0V11"/>';
const openAt = id => { const at = prayAt(), i = PR.indexOf(id), z = i < 0 && (Store.get('zikr').items || {})[id]; return i >= 0 ? at[i] : id === 'adhkar_am' ? at[0] : id === 'adhkar_pm' ? at[2] : z ? { r: at[0], g: at[2], n: at[0] - (at[0] + 24 - at[3]) / 3 }[z.w] ?? null : null; };
const lockT = (id, k, on) => { if (on || k < today()) return null; const t = openAt(id); return t == null || (k === today() && (new Date().getTimezoneOffset() !== -180 || nowH() >= t)) ? null : t; };
const lockA = (id, k, on) => lockT(id, k, on) ? ' data-lk aria-disabled="true"' : '', lockI = (id, k, on) => I(lockT(id, k, on) ? 'lock' : 'check');
const lockSay = (id, k) => { const m = Math.ceil(openAt(id) * 60), h = Math.floor(m / 60); toast(k > today() ? 'هاليوم ما جا للحين' : id === 'isha' && nowH() < prayAt()[0] ? 'عشاء الليلة اللي راحت سجليها بيوم أمس' : `تنفتح الساعة ${n(h % 12 || 12)}:${pad(m % 60).replace(/\d/g, x => n(+x))} ${h < 12 ? 'ص' : 'م'}`); };
const nowH = () => { const d = new Date(); return d.getHours() + d.getMinutes() / 60; };
/* كل المستحق في اليوم. o ترتيبه الحين، و null يعني مو وقته */
const dueAll = k => {
  const d = day(k), now = k === today(), h = nowH(), at = prayAt(), cp = now ? PR[at.filter(t => t <= h).length - 1] : null, am = h < at[2], rise = 2 * at[1] - at[3], out = [];
  const col = x => x.sec === 'life' ? 'moon' : x.sec;
  [...active(k), ...careLate(k)].forEach(x => {
    if (x.pray && noPray(k)) return;
    const o = x.pray ? (x.id === cp ? 0 : null) : x.id === 'adhkar_am' ? (h >= at[0] && h < rise ? 1 : null) : x.id === 'adhkar_pm' ? (am ? null : 1) : 6;
    out.push({ id: x.id, c: col(x), n: E(x.n), on: !!(d.h || {})[x.id], a: 'hab|' + x.id, o, icon: { walk: 'walk', health: 'health', care: 'care', work: 'work', deen: 'deen', life: 'today' }[x.id === 'walk' ? 'walk' : x.sec], pray: x.pray, keep: x.sec === 'life', ...(x.mix || x.of ? { icon: 'mix', open: 'sheet|mix|' + x.id, sub: E(((x.p || x).mix.ing || []).join('، ')) } : {}) });
  });
  tasksOf(d).filter(t => (t.t || '').trim()).forEach(t => out.push({ id: 't' + t.i, c: 'moon', n: E(t.t), on: !!t.d, a: 'task|' + t.i, o: 3, icon: 'check', task: 1 }));
  if (now) minds().filter(x => x.on === k && !x.d).forEach(x => out.push({ id: x.id, c: 'moon', n: E(x.t), on: false, a: 'mind|' + x.id, o: 1.5, icon: 'bulb' }));
  if (secOn('deen')) zikrs().forEach(z => { const g = zGot(z.id, k); out.push({ id: z.id, c: 'deen', n: E(z.n), sub: g ? n(g) : ZW[z.w], on: zOn(z.id, k), a: 'ztick|' + z.id, o: z.w === zNow() ? (z.w === 'a' ? 5.5 : 1.2) : null, icon: 'beads', open: 'sheet|zikr|' + z.id }); });
  if (secOn('deen') && bq().ok) out.push({ id: 'baq', c: 'deen', n: 'سورة البقرة', sub: `صفحة ${n(bAt() + 1)}`, on: bDay(k) >= bW(), a: 'btick', o: 5.2, icon: 'deen', open: 'bopen' });
  goalSteps(k).forEach(s => out.push({ id: s.id, c: (AREAS[s.g.area] || AREAS.life)[1], n: E(s.t), sub: E(s.g.t), on: !!s.d, a: `step|${s.g.id}|${s.id}`, o: 4, icon: 'goals' }));
  if (now) {
    const sl = slot(), m = Life.lesson(sl), cl = Life.clean(), c = cstep(), f = cl.extra.filter(x => x.on).length;
    if (secOn('deen') && m && (m.title || m.on)) out.push({ id: 'les', c: 'deen', n: sl === 'm' ? 'درس الصباح' : 'مقطع المساء', sub: E([m.title, sl === 'e' ? 'اختياري' : ''].filter(Boolean).join('، ')), on: m.on, a: 'les|' + sl, o: sl === 'm' ? 2 : 8, icon: 'learn', go: 'learn' });
    if (!secOn('clean')) ; else if (cl.fri) out.push({ id: 'cln', c: 'work', n: 'تنظيف الجمعة', sub: `${n(f)} من ${n(cl.extra.length)} أماكن`, on: f === cl.extra.length, a: '', o: 5, icon: 'clean', go: 'clean' });
    else {
      if (c) out.push({ id: 'cln', c: 'work', n: 'تنظيف البيت', sub: E(c.t), on: c.on, a: 'cst|' + c.ref, o: 5, icon: 'clean', go: 'clean' });
      cl.extra.forEach(x => out.push({ id: x.id, c: 'work', n: E(x.t), on: x.on, a: 'lf|ctick|' + x.id, o: 5, icon: 'clean', go: 'clean' }));
    }
  }
  const w = waterF(d);   // الموية تطلع إذا تأخرتي عن معدل اليوم بس (من ٨ الصبح إلى ١٠ الليل)
  if (secOn('health')) out.push({ id: 'water', c: 'health', n: 'قارورة موية', sub: `${n(drunk(d))} من ${n(goalOf(d))}`, on: w >= 1, a: w >= 1 ? 'uncup' : 'cup', o: w < Math.min(1, (h - 8) / 14) ? 7 : null, icon: 'drop' });
  return out;
};
const dueRow = (x, big) => {
  const body = `<span class="ic" style="color:var(--${x.c})">${I(x.icon)}</span><span class="dt"><b>${x.n}</b>${x.sub ? `<span class="mut sm">${x.sub}</span>` : ''}</span>`, box = `<span class="lb"><span>${lockI(x.id, today(), x.on)}</span></span>`, lk = lockA(x.id, today(), x.on);
  return `<div class="due${big ? ' big' : ''}" data-k="${x.id}" style="--c:var(--${x.c})">${x.go || x.open ? `<button class="dgo" data-a="${x.open || 'go|' + x.go}">${body}</button>${x.a ? `<button class="dbx" data-a="tk|${x.a}" aria-pressed="${x.on}"${lk} aria-label="${x.n}">${box}</button>` : ''}` : `<button class="dgo" data-a="tk|${x.a}" aria-pressed="${x.on}"${lk}>${body}${box}</button>`}</div>`;
};
const dueTile = x => `<button class="hab" data-k="${x.id}" style="--c:var(--${x.c})" data-a="tk|${x.a}" aria-pressed="${x.on}"${lockA(x.id, today(), x.on)}><span class="box">${lockI(x.id, today(), x.on)}</span><span>${x.id === 'water' ? 'موية' : x.n}</span></button>`;
const prayRow = l => l.length ? `<div class="pray">${l.map(dueTile).join('')}</div>` : '';
const dueNow = k => {
  const all = dueAll(k), now = k === today(), top3 = now ? all.filter(x => !x.on && x.o != null).sort((a, b) => a.o - b.o).slice(0, 3) : [];
  /* المخلَّص يختفي من القائمة. تبقى الصلوات في صفها، والخطوات اليومية اللي ما لها قسم ثاني تنلغى منه */
  const rest = all.filter(x => !top3.includes(x) && !x.task && (!x.on || x.keep || x.pray)), pr = rest.filter(x => x.pray), open = !now || S.rest;
  return `<div id="due">${now ? top3.length ? top3.map(x => dueRow(x, 1)).join('') : '<p class="empty" style="text-align:center;padding:12px 0">ما عليك شي الحين.</p>' : ''}</div>
  ${now ? `<button class="btn link dn" data-a="showRest" aria-expanded="${!!S.rest}">كل مهام اليوم<span class="${S.rest ? 'up' : ''}">${I('next')}</span></button>` : ''}
  ${open ? `<div class="stack two" id="rest">${rest.some(x => !x.pray || !x.on) ? `<section class="card">${pr.some(x => !x.on) ? prayRow(pr) : ''}${rest.filter(x => !x.pray).map(x => dueRow(x)).join('')}</section>` : ''}{{TASKS}}</div>` : ''}`;
};
const daysText = h => !h.days || !h.days.length ? 'كل يوم' : h.days.map(x => WD[x]).join('، ');
const goalMore = (g, c) => `${goalHabits(g).map(h => `<button class="tx" data-k="${h.id}" data-a="sheet|habit|${h.id}"><span>${E(h.n)}</span><span class="mut sm" style="margin-inline-start:auto">${daysText(h)}</span></button>`).join('')}<button class="btn link" data-a="sheet|habit|new|${{ work: 'work', deen: 'deen' }[g.area] || 'life'}|${g.id}">${I('plus')}خطوة تتكرر</button>`;
const stepDay = (g, s) => s.d ? '' : `<button class="btn link sm" data-a="sheet|sday|${g.id}|${s.id}">${s.on ? fmt(s.on, { day: 'numeric', month: 'long' }) : 'حددي يوم'}</button>`;
const loose = () => { const hs = habits().filter(h => h.sec === 'life' && !h.off && !goals().some(g => g.id === h.g)); return hs.map(h => `<button class="tx" data-k="${h.id}" data-a="sheet|habit|${h.id}"><span>${E(h.n)}</span><span class="mut sm" style="margin-inline-start:auto">${daysText(h)}</span></button>`).join(''); };
/* ---------- في بالي: أفكار بدون قسم ولا يوم. on يوم ما اخترتيها، فلو ما خلصت ترجع لحالها بكرة. d يوم ما خلصت ---------- */
ICON.bulb = '<path d="M9 17.500h6M10 20.500h4M12 3.500a6 6 0 0 0-3.700 10.700c.6.500.9 1.100.9 1.800v1.500h5.600V16c0-.7.3-1.300.9-1.800A6 6 0 0 0 12 3.500z"/>';
const minds = () => Object.entries(Store.get('mind').items || {}).filter(([, x]) => x).map(([id, x]) => ({ id, ...x })).sort((a, b) => b.o - a.o);
const mindBtn = () => `<button class="ib" data-a="sheet|mind" aria-label="في بالي">${I('bulb')}</button>`;
/* خطة أمس اللي ما نقلتيها لليوم */
const planFresh = () => { const k = today(), have = [...tasksOf(day(k)).map(t => (t.t || '').trim()), ...minds().filter(x => x.on === k || x.d === k).map(x => x.t)]; return (day(add(k, -1)).plan || '').split('\n').map(s => s.trim()).filter(p => p && !have.includes(p)); };
/* ---------- السلاسل: كم يوم ورا بعض، تنحسب من الأيام المحفوظة بدون ما نحفظ شي جديد ---------- */
const MEDALS = [3, 7, 14, 30];
const daysN = v => v === 1 ? 'يوم واحد' : v === 2 ? 'يومين' : `${n(v)} ${v % 100 >= 3 && v % 100 <= 10 || !v ? 'أيام' : 'يوم'}`;
/* ids الخطوات اللي لازم تكمل كلها باليوم. rest توقف السلسلة أيام الدورة وما تقطعها */
const STREAKS = [
  { n: 'الصلاة', ids: ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'], rest: 1 }, { n: 'القرآن', ids: ['quran'], rest: 1 },
  { n: 'الأذكار', ids: ['adhkar_am', 'adhkar_pm'] }, { n: 'الموية' }, { n: 'المشي', ids: ['walk'] },
];
const streaks = () => {
  const all = habits(), t = today(), rows = STREAKS.filter(s => !s.ids ? secOn('health') : active(t, all).some(h => s.ids.includes(h.id))).map(s => ({ ...s, run: 0, best: 0 }));
  const ks = Store.list('d-').filter(logged).map(d => d.id.slice(2)).filter(k => k <= t).sort();
  for (let k = ks[0] || t; k <= t; k = add(k, 1)) {
    const d = day(k), on = active(k, all).map(h => h.id), off = noPray(k);
    for (const s of rows) {
      const ids = s.ids && s.ids.filter(id => on.includes(id));
      if (ids && !ids.length || s.rest && off) continue;
      if (ids ? ids.every(id => (d.h || {})[id]) : waterF(d) >= 1) s.best = Math.max(s.best, ++s.run);
      else if (k !== t) s.run = 0;
    }
  }
  return rows;
};
/* الميدالية اللي وصلتيها تبقى لك لو انقطعتي، والشريط يمشي مع أيامك للي بعدها */
const streakCard = () => `<section class="card span" id="streaks"><div class="top"><h2>سلاسلك</h2><span class="mut sm">كل يوم يقربك من ميدالية</span></div><div class="stks">${streaks().map(s => {
  const next = MEDALS.find(m => m > s.best);
  return `<article class="stk"><h3>${s.n}</h3><div class="sn"><span role="img" aria-label="${n(s.run)}">${dots(s.run, 24)}</span><b>${s.run === 1 || s.run > 10 ? 'يوم متتالي' : 'أيام متتالية'}</b></div><p>${next ? `الميدالية بعد ${daysN(next - s.run)}` : 'أخذتي كل الميداليات'}</p>${bar(next ? s.run / next * 100 : 100)}<div class="mds">${MEDALS.map(m => `<i class="${s.best >= m ? 'won' : ''}" role="img" aria-label="ميدالية ${daysN(m)}${s.best >= m ? '، أخذتيها' : ''}">${n(m)}</i>`).join('')}</div></article>`;
}).join('')}</div></section>`;

/* ---------- النوافذ ---------- */
const top = t => `<div class="hline"><h2 class="grow" id="sheetTitle">${t}</h2><button type="button" class="ib flat" data-a="close" aria-label="إغلاق">${I('x')}</button></div>`;
const fld = (id, label, val, o = '') => `<label>${label}<input id="${id}" data-free value="${E(val ?? '')}" ${o}></label>`;
const SYNC = {
  phone: 'بياناتك محفوظة في هالجوال.',
};
const syncText = () => { const s = Store.status(); return !s.lsOk && s.mode !== 'synced' ? 'انتبهي: الحفظ متوقف في هالجهاز، والتعديلات ممكن تضيع لو قفلتي الصفحة.' : s.mode === 'synced' && s.waiting ? 'أحفظ…' : SYNC[s.mode]; };
const sheets = {
  year: () => `<form class="sh" data-f="year">${top('عنوان سنتي')}${fld('f-year', 'كلمة أو جملة تمشين عليها في ٢٠٢٧', set().year, 'maxlength="60" placeholder="مثل: سنة الهدوء"')}<button class="btn main">حفظ</button></form>`,
  settings: () => `<form class="sh" data-f="settings">${top('الإعدادات')}<p class="hline">${I('cloud')}<span id="syncline">${syncText()}</span></p>${fld('f-liters', 'هدف الموية باليوم (لتر)', n(goalMl({}) / 1000, 2), 'inputmode="decimal"')}${fld('f-bottle', 'حجم قارورتك (مل)', n(bottle()), 'inputmode="numeric"')}${fld('f-cur', 'العملة', cur(), 'maxlength="12"')}<button class="btn main">حفظ</button><button type="button" class="btn" data-a="sheet|year">عنوان سنتي</button><button type="button" class="btn" data-a="sheet|habits">كل خطواتي اليومية</button><button type="button" class="btn" data-a="ytset">يوتيوب والنسخة الاحتياطية</button></form>`,
  habits: () => { const hs = habits().filter(h => !h.off && !h.of); return `<div class="sh">${top('خطواتي اليومية')}${Object.entries(SEC).filter(([s]) => secOn(s)).map(([s, t]) => { const mine = hs.filter(h => h.sec === s); return `<div><div class="hline"><h3 class="grow">${t}</h3><button class="ib flat" data-a="sheet|habit|new|${s}" aria-label="خطوة جديدة في ${t}">${I('plus')}</button></div><div class="chips">${mine.map(h => `<button class="chip" data-k="${h.id}" data-a="sheet|habit|${h.id}">${E(h.n)}</button>`).join('')}</div>${(l => l.length ? `<p class="mut sm" style="margin:8px 0 4px">أفكار، اضغطي وتنضاف</p><div class="chips">${l.map(x => `<button class="chip" style="background:none;border:1px dashed var(--mut)" data-a="quickHabit|${x}|${s}">${I('plus')}${x}</button>`).join('')}</div>` : '')(IDEAS[s].filter(x => !hs.some(h => h.n === x)))}</div>`; }).join('')}</div>`; },
  habit: (id, s, gid) => { const h = id === 'new' ? { sec: s || 'life', g: gid } : habits().find(x => x.id === id) || {}, d = S.sheet.d ||= { days: [...(h.days || [])] }; return `<form class="sh" data-f="habit">${top(id === 'new' ? (h.sec === 'care' ? 'عناية جديدة' : 'خطوة جديدة') : 'تعديل الخطوة')}${fld('f-n', 'الاسم', h.n, 'maxlength="40"')}<label>القسم<select id="f-sec" data-free>${Object.entries(SEC).filter(([v]) => secOn(v)).map(([v, t]) => `<option value="${v}"${v === h.sec ? ' selected' : ''}>${t}</option>`).join('')}</select></label>${h.pray || !goals().some(goalOn) ? '' : `<label>تابعة لهدف (اختياري)<select id="f-hg" data-free><option value="">بدون هدف</option>${goals().filter(goalOn).map(g => `<option value="${g.id}"${g.id === h.g ? ' selected' : ''}>${E(g.t)}</option>`).join('')}</select></label>`}${h.pray ? '' : `<div><p class="mut sm" style="margin-bottom:6px">أيامها (بدون اختيار يعني كل يوم)</p><div class="wdays">${WD.map((w, i) => `<button type="button" class="chip" data-a="wd|${i}" aria-pressed="${d.days.includes(i)}">${w.replace('ال', '')}</button>`).join('')}</div></div>`}<button class="btn main">حفظ</button>${id === 'new' ? '' : '<button type="button" class="btn" data-a="offHabit">إيقاف الخطوة</button><p class="mut sm">الإيقاف من اليوم، والأيام اللي قبل تبقى محفوظة.</p>'}</form>`; },
  tx: (id, mk) => { const t = id === 'new' ? { ty: 'out', date: today() } : txs(mk).find(x => x.id === id) || { ty: 'out', date: today() }, d = S.sheet.d ||= { ty: t.ty, c: t.c || '' }; return `<form class="sh" data-f="tx">${top(id === 'new' ? 'حركة جديدة' : 'تعديل الحركة')}${seg([['out', 'مصروف'], ['in', 'دخل'], ['save', 'ادخار']], d.ty, 'txty').replace(/<button /g, '<button type="button" ')}${fld('f-a', `المبلغ (${E(cur())})`, t.a ? n(t.a, 2) : '', 'inputmode="decimal" placeholder="٠"')}${d.ty === 'out' ? `<div class="chips">${CATS.map(c => `<button type="button" class="chip" data-a="txc|${c}" aria-pressed="${d.c === c}">${c}</button>`).join('')}</div>` : ''}${fld('f-note', 'ملاحظة (اختياري)', t.note, 'maxlength="80"')}<label>التاريخ<input id="f-date" data-free type="date" value="${t.date}"></label><button class="btn main">حفظ</button>${id === 'new' ? '' : '<button type="button" class="btn" data-a="delTx">حذف الحركة</button>'}</form>`; },
  savegoal: () => { const g = set().goal || {}; return `<form class="sh" data-f="savegoal">${top('هدفي المالي')}${fld('f-gn', 'وش تجمعين له؟', g.name, 'maxlength="50" placeholder="مثل: سفرة، طوارئ"')}${fld('f-gt', `المبلغ (${E(cur())})`, g.target ? n(g.target, 2) : '', 'inputmode="decimal"')}${fld('f-gs', 'كم عندك منه من قبل؟', g.start ? n(g.start, 2) : '', 'inputmode="decimal" placeholder="٠"')}<button class="btn main">حفظ</button></form>`; },
  goal: (id, a) => { const g = id === 'new' ? { area: a } : Store.get(id); return `<form class="sh" data-f="goal">${top(id === 'new' ? 'هدف جديد' : 'تعديل الهدف')}${fld('f-gt', 'الهدف', g.t, 'maxlength="90"')}<label>النوع<select id="f-ga" data-free>${Object.entries(AREAS).filter(([v]) => secOn(v)).map(([v, t]) => `<option value="${v}"${v === g.area ? ' selected' : ''}>${t[0]}</option>`).join('')}</select></label><label>الخطوات، كل سطر خطوة (اختياري)<textarea id="f-gs" data-free placeholder="بدون خطوات تحركين نسبة التقدم بنفسك">${E(steps(g).map(s => s.t).join('\n'))}</textarea></label><button class="btn main">حفظ</button>${id === 'new' ? '' : '<button type="button" class="btn" data-a="delGoal">حذف الهدف</button>'}</form>`; },
  reward: id => { const r = id === 'new' ? {} : Store.get(id); return `<form class="sh" data-f="reward">${top(id === 'new' ? 'مكافأة جديدة' : 'تعديل المكافأة')}${fld('f-rn', 'المكافأة', r.n, 'maxlength="50"')}${fld('f-rc', 'كم نقطة؟', r.cost ? n(r.cost) : '', 'inputmode="numeric" placeholder="٣٠٠"')}<button class="btn main">حفظ</button>${id === 'new' ? '' : '<button type="button" class="btn" data-a="delReward">حذف المكافأة</button>'}</form>`; },
};
const openSheet = a => { S.sheet = { a }; const el = $('sheet'); el.innerHTML = sheets[a[0]](...a.slice(1)); if (!el.open) el.showModal(); el.scrollTop = 0; };
const closeSheet = () => { if ($('sheet').open) $('sheet').close(); };
$('sheet').addEventListener('close', () => { S.sheet = null; $('sheet').innerHTML = ''; });
$('sheet').addEventListener('click', e => { if (e.target === $('sheet')) closeSheet(); });
const fail = (id, msg) => { const el = $(id); el.closest('form').querySelector('.err')?.remove(); el.closest('label').insertAdjacentHTML('afterend', `<p class="err" role="alert">${msg}</p>`); el.focus(); };

/* ---------- رسائل واحتفال ---------- */
let toastT;
const toast = (msg, undo) => {
  clearTimeout(toastT); $('toast').innerHTML = `<div><span>${E(msg)}</span>${undo ? '<button>تراجع</button>' : ''}</div>`;
  if (undo) $('toast').querySelector('button').onclick = () => { $('toast').innerHTML = ''; undo(); };
  toastT = setTimeout(() => $('toast').innerHTML = '', undo ? 6000 : 2600);
};
let partyT;
const party = msg => {
  const cols = ['#f1d79a', '#6fb4ee', '#84cfa7', '#e8a2ba', '#b3abea'];
  $('party').innerHTML = Array.from({ length: 36 }, (_, i) => { const a = i / 36 * 6.283, r = 130 + Math.random() * 190; return `<i style="background:${cols[i % 5]};--x:${(Math.cos(a) * r).toFixed()}px;--y:${(Math.sin(a) * r + 60).toFixed()}px;animation-delay:${(Math.random() * .15).toFixed(2)}s"></i>`; }).join('') + `<div class="msg">${E(msg)}</div>`;
  clearTimeout(partyT); partyT = setTimeout(() => $('party').innerHTML = '', 2500);
};
const withParty = (k, fn) => { const b = score(k); fn(); if (b < .995 && score(k) >= .995) party('اكتمل قمرك اليوم!'); };

/* ---------- الأفعال ---------- */
const dset = (k, patch) => Store.edit('d-' + k, patch);
const freeTask = k => tasksOf(day(k)).find(t => !(t.t || '').trim());
const act = {
  go(v) { S.v = v; S.lv = null; if (v === 'journal' || v === 'today') S.micMsg = ''; if (location.hash !== '#' + v) try { history.replaceState(null, '', '#' + v); } catch (e) {} remember(); render(); scrollTo(0, 0); },
  day(k) { S.day = k === today() ? null : k; },
  open(k) { act.day(k); act.go('today'); },
  month(x) { S.month = addM(cm(), +x); },
  rv(v) { S.rv = v; },
  rmove(x) { const b = S.rk || today(); S.rk = S.rv === 'week' ? add(weekOf(b), x * 7) : addM(b.slice(0, 7), +x) + '-01'; },
  hab(id) { const k = cd(), on = !(day(k).h || {})[id]; if (lockT(id, k, !on)) return lockSay(id, k); withParty(k, () => dset(k, { h: { [id]: on } })); if (on && id === 'walk') party('كفو، مشيتي اليوم!'); },
  cup() { const k = cd(), a = drunk(day(k)); act.fill(Math.floor(a) + 1); },
  uncup() { const k = cd(); act.fill(Math.max(0, Math.ceil(drunk(day(k))) - 1)); },
  fill(c) { const k = cd(), was = waterF(day(k)); if (+c > 30) return; withParty(k, () => dset(k, { ml: +c * bottle(), wg: goalMl(day(k)) })); if (was < 1 && waterF(day(k)) >= 1 && !$('party').innerHTML) party('كملتي مويتك!'); },
  sleep(x) { const k = cd(), v = Math.max(0, Math.min(24, (day(k).sleep ?? (x > 0 ? 6.5 : 7.5)) + +x)); dset(k, { sleep: v }); },
  noPray() { const k = cd(); dset(k, { noPray: !day(k).noPray }); },
  task(i) { const k = cd(), t = tasksOf(day(k))[i]; if (!(t.t || '').trim()) { $('t' + i).focus(); return; } withParty(k, () => dset(k, { t: { [i]: { d: !t.d } } })); },
  planIn(i) { mindSet(uid('i'), { t: planFresh()[i], o: Date.now(), on: today() }); },
  wd(i) { const x = S.sheet.d.days, k = x.indexOf(+i); k < 0 ? x.push(+i) : x.splice(k, 1); redrawSheet(); },
  cycDel() { const id = S.sheet.a[1], c = Store.get('cycle').items[id]; Store.edit('cycle', { items: { [id]: null } }); closeSheet(); toast('انحذفت', () => { Store.edit('cycle', { items: { [id]: c } }); render(); }); },
  mood(i) { const k = cd(); dset(k, { mood: day(k).mood === +i ? null : +i }); },
  wdone(id) { const t = Store.get('work').items[id]; Store.edit('work', { items: { [id]: { d: t.d ? '' : today() } } }); },
  wday(id) { const k = today(), f = freeTask(k), t = Store.get('work').items[id]; if (tasksOf(day(k)).some(x => x.t === t.t)) return toast('موجودة في مهام اليوم'); if (!f) return toast('مهام اليوم الثلاث مليانة'); dset(k, { t: { [f.i]: { t: t.t, d: false } } }); toast('صارت من أهم مهام اليوم'); },
  wdel(id) { const t = Store.get('work').items[id]; Store.edit('work', { items: { [id]: null } }); toast('انحذفت', () => { Store.edit('work', { items: { [id]: t } }); render(); }); },
  step(g, s) { const b = goalPct(Store.get(g)); Store.edit(g, { steps: { [s]: { d: !Store.get(g).steps[s].d, dd: Store.get(g).steps[s].d ? null : today() } } }); if (b < 100 && goalPct(Store.get(g)) === 100) party('حققتي هدفك!'); },
  redeem(id) { const r = Store.get(id); if (points().left < r.cost) return; const x = uid('x'); Store.edit(x, { n: r.n, cost: r.cost, date: today(), o: Date.now() }); party('تستاهلين: ' + r.n); },
  unredeem(id) { Store.edit(id, { del: true }); toast('رجعت نقاطك'); },
  quickReward(t, c) { Store.edit(uid('r'), { n: t, cost: +c }); },
  quickHabit(t, s) { Store.edit(uid('h'), { n: t, sec: s, from: today(), o: Date.now() }); },
  sheet(...a) { openSheet(a); }, close: closeSheet,
  txty(v) { S.sheet.d.ty = v; redrawSheet(); }, txc(c) { S.sheet.d.c = S.sheet.d.c === c ? '' : c; redrawSheet(); },
  delTx() { const [, id, mk] = S.sheet.a, { mk: _, id: __, ...t } = txs(mk).find(x => x.id === id); Store.edit('m-' + mk, { tx: { [id]: null } }); closeSheet(); toast('انحذفت الحركة', () => { Store.edit('m-' + mk, { tx: { [id]: t } }); render(); }); },
  offHabit() { const id = S.sheet.a[1]; Store.edit('h-' + id, { off: today() }); closeSheet(); toast('وقفت الخطوة', () => { Store.edit('h-' + id, { off: null }); render(); }); },
  delGoal() { const id = S.sheet.a[1]; Store.edit(id, { del: true }); closeSheet(); toast('انحذف الهدف', () => { Store.edit(id, { del: false }); render(); }); },
  delReward() { const id = S.sheet.a[1]; Store.edit(id, { del: true }); closeSheet(); toast('انحذفت المكافأة', () => { Store.edit(id, { del: false }); render(); }); },
  mic(b) { Mic.toggle(b); },
};
const redrawSheet = () => paint($('sheet'), sheets[S.sheet.a[0]](...S.sheet.a.slice(1)));
const val = id => $(id).value.trim();
const forms = {
  year() { Store.edit('settings', { year: val('f-year') }); closeSheet(); },
  settings() { const c = parse(val('f-liters')); if (!(c >= .3 && c <= 6)) return fail('f-liters', 'اكتبي الهدف باللتر، مثل ١٫٥'); const b = parse(val('f-bottle')); if (!(b >= 100 && b <= 3000)) return fail('f-bottle', 'اكتبي الحجم بالمل، من ١٠٠ إلى ٣٠٠٠'); Store.edit('settings', { liters: Math.round(c * 100) / 100, bottle: Math.round(b), cur: val('f-cur') || 'ريال' }); if (day(today()).wg) dset(today(), { wg: Math.round(c * 1000) }); closeSheet(); toast('انحفظ'); },
  habit() { const id = S.sheet.a[1], nm = val('f-n'); if (!nm) return fail('f-n', 'اكتبي الاسم'); Store.edit(id === 'new' ? uid('h') : 'h-' + id, { n: nm, sec: $('f-sec').value, ...($('f-hg') ? { g: $('f-hg').value || null } : {}), days: S.sheet.d.days.length === 7 ? [] : [...S.sheet.d.days].sort(), ...(id === 'new' ? { from: today(), o: Date.now() } : {}) }); closeSheet(); toast('انحفظت الخطوة'); },
  tx() {
    const a = parse(val('f-a')), date = $('f-date').value || today(), [, id, mk] = S.sheet.a, d = S.sheet.d; if (!(a > 0)) return fail('f-a', 'اكتبي المبلغ بالأرقام');
    const nk = date.slice(0, 7), t = { ty: d.ty, a: Math.round(a * 100) / 100, c: d.ty === 'out' ? d.c : '', note: val('f-note'), date, o: Date.now() }, tid = id === 'new' ? uid('t') : id;
    if (id !== 'new' && mk !== nk) Store.edit('m-' + mk, { tx: { [id]: null } });
    const g = set().goal, before = saved(); Store.edit('m-' + nk, { tx: { [tid]: t } }); S.month = nk; closeSheet();
    if (g?.target && before < g.target && saved() >= g.target) party('وصلتي هدفك المالي!'); else toast('انحفظت الحركة');
  },
  savegoal() { const t = parse(val('f-gt')), s = val('f-gs') ? parse(val('f-gs')) : 0; if (!(t > 0)) return fail('f-gt', 'اكتبي المبلغ بالأرقام'); if (!(s >= 0)) return fail('f-gs', 'اكتبي المبلغ بالأرقام'); Store.edit('settings', { goal: { name: val('f-gn'), target: t, start: s } }); closeSheet(); toast('انحفظ هدفك'); },
  goal() {
    const id = S.sheet.a[1], t = val('f-gt'); if (!t) return fail('f-gt', 'اكتبي الهدف');
    const old = id === 'new' ? [] : steps(Store.get(id)), used = new Set(), st = {};
    val('f-gs').split('\n').map(s => s.trim()).filter(Boolean).forEach((s, i) => { const m = old.find(o => o.t === s && !used.has(o.id)) || old.find((o, j) => j === i && !used.has(o.id) && !val('f-gs').split('\n').some(l => l.trim() === o.t)); const sid = m ? m.id : uid('s'); used.add(sid); st[sid] = { t: s, d: m ? !!m.d : false, o: i }; });
    old.forEach(o => { if (!used.has(o.id)) st[o.id] = null; });
    Store.edit(id === 'new' ? uid('g') : id, { t, area: $('f-ga').value, steps: st, ...(id === 'new' ? { p: 0 } : {}) }); closeSheet(); toast('انحفظ الهدف');
  },
  reward() { const id = S.sheet.a[1], nm = val('f-rn'), c = parse(val('f-rc')); if (!nm) return fail('f-rn', 'اكتبي المكافأة'); if (!(c >= 1)) return fail('f-rc', 'اكتبي عدد النقاط'); Store.edit(id === 'new' ? uid('r') : id, { n: nm, cost: Math.round(c) }); closeSheet(); },
  work() { const t = val('wnew'); if (!t) return $('wnew').focus(); Store.edit('work', { items: { [uid('k')]: { t, d: '', o: Date.now() } } }); $('wnew').value = ''; },
};

Object.assign(act, {
  lf(k, ...v) { Life.do({ [k]: v.join('|') }); },
  les(...k) { Life.toggle(k.join('|')); },
  lslot(k) { S.slot = k; },
  lv(v) { S.lv = v || null; if (S.v !== 'learn') { const x = S.lv; act.go('learn'); S.lv = x; } if (!v && S.lvFrom) { const f = S.lvFrom; S.lvFrom = null; act.go(f); } render(); scrollTo(0, 0); },
  ytset() { closeSheet(); S.lvFrom = S.v; act.lv('settings'); },
  cst(...a) { const [p, i] = a; Life.do({ cstep: p + '|' + i }); },
  projs() { Life.projects(); },
  cfresh(id) { const was = Life.fresh(id); toast('تعبّى الشريط', () => { Life.fresh(id, was); render(); }); },
});
Life.hook.render = () => render();
Life.hook.toast = m => { m = m.replace(EMOJI, '').trim(); if (/^ما شاء الله! خلصتي/.test(m)) party(m); else toast(m); };
Life.hook.view = v => act.lv(v);
let lastSlot = slot(); setInterval(() => { if (slot() !== lastSlot) { lastSlot = slot(); S.slot = null; render(); } }, 30000);
Object.assign(act, {
  tk(f, ...a) {
    const back = { cup: 'uncup', uncup: 'cup' }[f] || f, k = cd(), was = document.querySelector(`#rest [aria-pressed=true][data-a="${['tk', f, ...a].join('|')}"]`);
    const id = a[0], on = f === 'hab' ? !!(day(k).h || {})[id] : f === 'ztick' && zOn(id, k); if ((f === 'hab' || f === 'ztick') && lockT(id, k, on)) return lockSay(id, k);
    act[f](...a);
    if (was || f === 'uncup') return toast('رجعت للقائمة');
    toast('حلو، اللي بعده', () => { const at = S.day; S.day = k === today() ? null : k; act[back](...a); S.day = at; render(); });
  },
  showRest() { S.rest = !S.rest; },
});
sheets.sday = (g, s) => { const x = Store.get(g).steps[s]; return `<form class="sh" data-f="sday">${top(E(x.t))}<label>أي يوم؟<input id="f-sd" data-free type="date" value="${x.on || today()}"></label><p class="mut sm">تطلع لك في «اليوم» بيومها، وتبقى لين تخلصينها.</p><button class="btn main">حفظ</button>${x.on ? '<button type="button" class="btn" data-a="sdOff">بدون يوم</button>' : ''}</form>`; };
act.sdOff = () => { const [, g, s] = S.sheet.a; Store.edit(g, { steps: { [s]: { on: null } } }); closeSheet(); };
forms.sday = () => { const [, g, s] = S.sheet.a, v = $('f-sd').value; if (!v) return fail('f-sd', 'اختاري يوم'); Store.edit(g, { steps: { [s]: { on: v } } }); closeSheet(); toast('بتطلع لك في يومها'); };

/* الوقت يمشي والصفحة مفتوحة: نحدّث اللي عليك الحين */
setInterval(() => { if ((S.v === 'today' || S.v === 'deen') && !S.sheet && !document.activeElement?.matches('input,textarea')) render(); }, 60000);
sheets.cycle = id => {
  const c = id === 'new' ? { s: cd() } : Store.get('cycle').items[id], d = S.sheet.d ||= { s: c.s, e: cycEndDay(c), m: c.s.slice(0, 7) };
  const f = d.m + '-01', len = new Date(+d.m.slice(0, 4), +d.m.slice(5), 0).getDate(), old = Object.entries(Store.get('cycle').items || {}).filter(([i, x]) => x && i !== id).map(([, x]) => x);
  const cell = k => { const a = k === d.s, z = k === (d.e || d.s), inn = k >= d.s && k <= (d.e || d.s), was = old.find(x => cycIn(x, k)); return `<button type="button" data-a="cyd|${k}" aria-pressed="${inn}" aria-label="${fmt(k, { day: 'numeric', month: 'long' })}" class="${[inn || was ? 'in' : '', a ? 'a' : '', z ? 'z' : '', was && !inn ? 'old' : '', k === today() ? 'now' : ''].join(' ')}"><i>${fmt(k, { day: 'numeric' })}</i></button>`; };
  return `<form class="sh" data-f="cycle">${top('الدورة')}<div class="ends"><div><span>البداية</span><b>${fmt(d.s, { day: 'numeric', month: 'long' })}</b></div><div><span>النهاية</span><b class="${d.e ? '' : 'mut'}">${d.e ? fmt(d.e, { day: 'numeric', month: 'long' }) : 'بعدين'}</b></div></div>
  <div><div class="hline"><button type="button" class="ib flat" data-a="cym|-1" aria-label="الشهر اللي قبل">${I('next', 'flip')}</button><h3 class="grow" style="text-align:center">${fmt(f, { month: 'long', year: 'numeric' })}</h3><button type="button" class="ib flat" data-a="cym|1" aria-label="الشهر اللي بعد">${I('next')}</button></div><div class="pc7">${['أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'].map(x => `<span>${x}</span>`).join('')}${D(f).getDay() ? `<span style="grid-column:span ${D(f).getDay()}"></span>` : ''}${Array.from({ length: len }, (_, i) => cell(add(f, i))).join('')}</div></div>
  <p class="mut sm">اضغطي يوم البداية ثم يوم النهاية. تقدرين تحفظين البداية بس، وترجعين تحددين النهاية لما تخلص.</p><button class="btn main">حفظ</button>${id === 'new' ? '' : '<button type="button" class="btn" data-a="cycDel">حذف</button>'}</form>`;
};
Object.assign(act, {
  cycEnd(id) { const c = Store.get('cycle').items[id]; Store.edit('cycle', { items: { [id]: { n: cycDay(c, today()) - 1 } } }); toast('رجعت الصلوات تنحسب من اليوم', () => { Store.edit('cycle', { items: { [id]: { n: null } } }); render(); }); },
  cym(x) { S.sheet.d.m = addM(S.sheet.d.m, +x); redrawSheet(); },
  cyd(k) { const d = S.sheet.d; $('sheet').querySelector('.err')?.remove(); if (d.set && !d.e && k >= d.s) d.e = k; else if (!d.set && !d.e && k > d.s && S.sheet.a[1] !== 'new') d.e = k; else { d.s = k; d.e = null; } d.set = true; redrawSheet(); },
});
forms.cycle = () => {
  const id = S.sheet.a[1], d = S.sheet.d, n0 = d.e ? cycDay({ s: d.s }, d.e) : null, bad = m => { $('sheet').querySelector('.err')?.remove(); $('sheet').querySelector('.pc7').insertAdjacentHTML('afterend', `<p class="err" role="alert">${m}</p>`); };
  if (d.s > today()) return bad('البداية بعد اليوم، اختاري يوم وصل');
  if (n0 > CYMAX) return bad('المدة أكثر من ١٥ يوم، تأكدي من البداية والنهاية');
  const end = d.e || (add(d.s, CYMAX - 1) < today() ? add(d.s, CYMAX - 1) : today());
  if (Object.entries(Store.get('cycle').items || {}).some(([i, x]) => x && i !== id && x.s <= end && (cycEndDay(x) || add(x.s, CYMAX - 1)) >= d.s)) return bad('هالأيام فيها دورة مسجلة من قبل');
  Store.edit('cycle', { items: { [id === 'new' ? uid('c') : id]: { s: d.s, n: n0 } } }); closeSheet(); toast('الصلوات ما تنحسب هالأيام');
};
/* نمت وقمت: نحفظ وقت النوم في المستند sleep، وعند «قمت» تنضاف الساعات ليوم الاستيقاظ */
ICON.sun = '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600L7 7M17 17l1.400 1.400M5.600 18.400L7 17M17 7l1.400-1.400"/>';
const sleepBtn = () => { if (cd() !== today()) return ''; const at = Store.get('sleep').at; return `<button class="ib zz" data-a="${at ? 'woke' : 'slept'}" aria-label="${at ? 'قمت' : 'نمت'}">${I(at ? 'sun' : 'today')}</button>`; };
/* النوم اللي يبدأ من ٧ الليل ينحسب لليلة، يعني ليوم بكرة، حتى لو قمتي قبل ١٢ ورجعتي نمتي */
const sleepDay = at => { const d = new Date(at), k = K(d), e = d.getHours() >= 19 ? add(k, 1) : k; return e > today() || today() === k ? e : today(); };
Object.assign(act, {
  slept() { Store.edit('sleep', { at: Date.now() }); toast('نوم العافية، واضغطي الشمس إذا قمتي', () => { Store.edit('sleep', { at: null }); render(); }); },
  woke() {
    const at = Store.get('sleep').at, k = sleepDay(at), was = day(k).sleep || null, h = (Date.now() - at) / 36e5;
    Store.edit('sleep', { at: null });
    const back = () => { Store.edit('sleep', { at }); dset(k, { sleep: was }); render(); };
    if (h < 1 / 6) return toast('ما انحسبت، أقل من ١٠ دقايق', back);
    if (h > 16) return toast('شكلك نسيتي تضغطين الشمس، حددي ساعاتك بالمؤشر', back);
    dset(k, { sleep: Math.min(24, Math.round(((was || 0) + h) * 60) / 60) });
    toast(was ? 'انضافت لنومك' : 'انحسب نومك', back);
  },
});
/* المشي بالدقايق: wm دقايق اليوم، وh.walk علامة «مشيتي». العلامة لحالها بدون دقايق تنحسب الهدف كامل، فالأيام القديمة تبقى محسوبة */
const WALK = 30, WSTEP = 5;
const walkMin = d => (d.h || {}).walk ? Math.max(d.wm || 0, WALK) : Math.min(d.wm || 0, WALK - WSTEP);
const walkCard = (w, d) => { const m = walkMin(d); return `<section class="card wlk"><div class="top"><h2>${E(w.n)}</h2><span class="stp"><button class="ib" data-a="walk|-1" aria-label="أقل ${n(WSTEP)} دقايق"${m ? '' : ' disabled'}>${I('minus')}</button><b class="num" aria-live="polite">${n(m)}</b><button class="ib" data-a="walk|1" aria-label="أكثر ${n(WSTEP)} دقايق">${I('plus')}</button><span class="mut sm">دقيقة</span></span></div>${bar(m / WALK * 100, 'health')}<p class="mut sm">الهدف ${n(WALK)} دقيقة</p></section>`; };
Object.assign(act, {
  walk(x) {
    const k = cd(), d = day(k), m = Math.max(0, Math.min(600, walkMin(d) + x * WSTEP)), was = !!(d.h || {}).walk, on = m >= WALK;
    withParty(k, () => dset(k, on === was ? { wm: m } : { wm: m, h: { walk: on } }));
    if (on && !was && !$('party').innerHTML) party('كفو، مشيتي اليوم!');
  },
});
/* اللي ينعلّم عليه يبقى قدامك لين تسكرين النافذة، عشان لو كان بالغلط */
sheets.mind = () => {
  const d = S.sheet.d ||= { done: [], e: null }, l = minds().filter(x => !x.d || d.done.includes(x.id));
  return `<div class="sh mind">${top('في بالي')}<form class="row" data-f="mind"><input id="f-mind" data-free class="grow" style="width:auto" maxlength="160" placeholder="وش في بالك؟" aria-label="وش في بالك؟" enterkeyhint="done"><button class="ib" aria-label="إضافة">${I('plus')}</button></form>${l.length ? `<div>${l.map(x => d.e === x.id
    ? `<form class="mrow" data-k="${x.id}-e" data-f="mindEdit"><input id="f-me" data-free class="grow" maxlength="160" value="${E(x.t)}" aria-label="تعديل" enterkeyhint="done"><button class="btn link">حفظ</button></form>`
    : `<div class="mrow${x.d ? ' off' : ''}" data-k="${x.id}" style="--c:var(--moon)"><button class="dbx" data-a="mindDone|${x.id}" aria-pressed="${!!x.d}" aria-label="${E(x.t)}"><span class="lb"><span>${I('check')}</span></span></button><button class="mt" data-a="mindText|${x.id}">${E(x.t)}</button>${x.d ? '' : `<button class="chip" data-a="mindDay|${x.id}" aria-pressed="${x.on === today()}">اليوم</button>`}</div>`).join('')}</div>` : ''}</div>`;
};
const mindSet = (id, p) => Store.edit('mind', { items: { [id]: p } });
Object.assign(act, {
  mind(id) { mindSet(id, { d: Store.get('mind').items[id].d ? null : today() }); },
  mindDone(id) { act.mind(id); const l = S.sheet.d.done; if (!l.includes(id)) l.push(id); redrawSheet(); },
  mindDay(id) { mindSet(id, { on: Store.get('mind').items[id].on === today() ? null : today() }); redrawSheet(); },
  mindText(id) { S.sheet.d.e = id; redrawSheet(); $('f-me').focus(); },
});
forms.mind = () => { const t = val('f-mind'); if (t) { mindSet(uid('i'), { t, o: Date.now() }); $('f-mind').value = ''; redrawSheet(); } $('f-mind').focus(); };
forms.mindEdit = () => { const t = val('f-me'), id = S.sheet.d.e; if (t) mindSet(id, { t }); S.sheet.d.e = null; redrawSheet(); };

/* مفاتيح الأقسام والأهداف. أهداف القسم الموقوف تختفي معه وترجع معه */
const swRow = (a, t, on) => `<button class="swr" role="switch" data-k="${a}" data-a="${a}" aria-checked="${on}"><span>${t}</span><i></i></button>`;
sheets.onoff = () => { const gs = goals().filter(g => secOn(g.area)); return `<div class="sh sws">${top('وش تبين يطلع لك؟')}<div><h3>الأقسام</h3>${Object.keys(SW).map(v => swRow('secSw|' + v, VIEWS[v], secOn(v))).join('')}</div>${gs.length ? `<div><h3>الأهداف</h3>${gs.map(g => swRow('goalSw|' + g.id, E(g.t), !g.off)).join('')}</div>` : ''}</div>`; };
act.secSw = v => { Store.edit('settings', { secs: { [v]: !secOn(v) } }); redrawSheet(); };
act.goalSw = id => { Store.edit(id, { off: !Store.get(id).off }); redrawSheet(); };

/* ---------- العناية: ثلاث أيقونات، ورف جاهز، وخلطات بمكوناتها ----------
   في مستند الخطوة h-*: ck القسم (hair, skin, body)، ic الرسمة، ev التكرار (١ أسبوعي، ٢ كل أسبوعين، ٤ شهري)، wk أسبوع أول مرة، nth أي أسبوع من الشهر، mix {ing المكونات، how الطريقة سطر سطر}، lead التحضير قبلها بكم يوم */
ICON.find ||= '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>'; ICON.minus ||= '<path d="M5 12h14"/>'; ICON.trash ||= '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/>';
ICON.mix = '<path d="M4 11h16a8 8 0 0 1-5 7.4V20H9v-1.6A8 8 0 0 1 4 11zM14 11l4-7"/>';
/* رسمات العناية الملونة */
const PIC={
wash:'<path d="M11 8h9a7 7 0 0 1 7 7v3" stroke="#c9d6e0" stroke-width="4" fill="none"/><path d="M16 26a11 9 0 0 1 22 0z" fill="#e6b0d8"/><rect x="14" y="25" width="26" height="4" rx="2" fill="#cf93bf"/><g stroke="#8fd0ea" stroke-width="2.6"><path d="M18 33v3M27 33v5M36 33v3M22 40v3M32 40v3"/></g>',
oil:'<rect x="19" y="5" width="10" height="8" rx="2" fill="#a9765a"/><path d="M20 13h8v4c6 2 8 5 8 10v12a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4V27c0-5 2-8 8-10z" fill="#f7e3bd"/><path d="M12 27q6-3 12 0t12 0v12a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4z" fill="#eeb14f"/><path d="M24 28c3 4 4 5 4 7a4 4 0 0 1-8 0c0-2 1-3 4-7z" fill="#fff3d6"/>',
henna:'<path d="M6 25h36c0 11-7 18-18 18S6 36 6 25z" fill="#b9785a"/><path d="M6 25h36c0 2-.3 3.5-.7 5H6.7C6.3 28.5 6 27 6 25z" fill="#d1957a"/><ellipse cx="24" cy="25" rx="18" ry="4" fill="#8f9447"/><path d="M24 23C22 14 25 8 33 5c3 8 0 15-9 18z" fill="#8cc49a"/><path d="M23 23c-8 0-12-4-12-11 7 0 12 4 12 11z" fill="#6ba87d"/><path d="M25 22c2-5 4-9 7-13M22 21c-2-3-4-5-7-7" stroke="#dff0e0" stroke-width="1.2" fill="none"/>',
hairmask:'<rect x="9" y="12" width="30" height="9" rx="3" fill="#cf93bf"/><path d="M11 21h26v17a5 5 0 0 1-5 5H16a5 5 0 0 1-5-5z" fill="#f3cbe8"/><rect x="15" y="26" width="18" height="11" rx="3" fill="#fff6fb"/><path d="M24 28q4 3 0 7-4-4 0-7z" fill="#cf93bf"/><path d="M14 12c0-6 5-7 10-7s4 4 9 3c1 2-1 4-3 4z" fill="#fff"/>',
serum:'<path d="M20 4h8v6h-8z" fill="#f3cbe8"/><rect x="17" y="10" width="14" height="6" rx="2" fill="#f7eef6"/><path d="M15 20a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v19a4 4 0 0 1-4 4H19a4 4 0 0 1-4-4z" fill="#c4e4ef"/><path d="M15 28h18v11a4 4 0 0 1-4 4H19a4 4 0 0 1-4-4z" fill="#7dbbd6"/><path d="M24 16v14" stroke="#fff" stroke-width="2"/><path d="M39 18c2 3 3 4 3 5.5a3 3 0 0 1-6 0c0-1.5 1-2.5 3-5.5z" fill="#8fd0ea"/>',
cut:'<path d="M14 6l14 24M34 6L20 30" stroke="#dbe5ec" stroke-width="4.5"/><circle cx="15" cy="36" r="6" stroke="#e6b0d8" stroke-width="4" fill="none"/><circle cx="33" cy="36" r="6" stroke="#e6b0d8" stroke-width="4" fill="none"/><circle cx="24" cy="23" r="1.8" fill="#a9765a"/>',
comb:'<path d="M7 14a5 5 0 0 1 5-5h24a5 5 0 0 1 5 5v6H7z" fill="#d9a06f"/><path d="M10 20v17M15 20v19M20 20v19M25 20v19M30 20v19M35 20v19M39 20v17" stroke="#d9a06f" stroke-width="2.6"/><path d="M12 13h20" stroke="#f3cda6" stroke-width="2"/>',
cleanser:'<rect x="17" y="35" width="14" height="8" rx="2" fill="#cf93bf"/><path d="M12 6h24l-4 29H16z" fill="#f7eef6"/><path d="M12 6h24l-.6 5H12.6z" fill="#e6b0d8"/><g fill="#a9d6e6"><circle cx="21" cy="21" r="3.5"/><circle cx="27" cy="25" r="2.6"/><circle cx="26" cy="17" r="1.8"/></g>',
cream:'<path d="M9 24h30v13a6 6 0 0 1-6 6H15a6 6 0 0 1-6-6z" fill="#f7eef6"/><rect x="7" y="18" width="34" height="8" rx="3" fill="#a9d3b6"/><path d="M14 18c0-5 4-6 8-6 3 0 3-4 7-5 0 4 6 5 6 11z" fill="#fff"/><path d="M24 30c4 1 5 4 0 8-5-4-4-7 0-8z" fill="#8cc49a"/>',
sun:'<g stroke="#f7c766" stroke-width="3"><path d="M35 3v3M35 19v3M25.5 12.5h3M42 12.5h3M28 5.5l2 2M42 5.5l-2 2M42 19.5l-2-2"/></g><circle cx="35" cy="12.5" r="5" fill="#ffd98a"/><path d="M8 14h18l2 6v18a5 5 0 0 1-5 5H11a5 5 0 0 1-5-5V20z" fill="#f6b48f"/><rect x="10" y="7" width="14" height="8" rx="2" fill="#fbeee2"/><circle cx="17" cy="29" r="5" fill="#fff1d2"/>',
scrub:'<g fill="#f3a9c8"><circle cx="16" cy="26" r="8"/><circle cx="32" cy="26" r="8"/><circle cx="20" cy="35" r="8"/><circle cx="29" cy="35" r="8"/><circle cx="24" cy="21" r="9"/></g><g fill="#fbd3e4"><circle cx="19" cy="24" r="4.5"/><circle cx="29" cy="24" r="4.5"/><circle cx="24" cy="31" r="5"/><circle cx="17" cy="32" r="3"/><circle cx="32" cy="32" r="3"/></g><path d="M24 13c-5-6 5-11 5-5 0 3-3 4-5 5z" stroke="#fbeee2" stroke-width="2" fill="none"/><g fill="#cfe9f3"><circle cx="40" cy="14" r="3"/><circle cx="8" cy="15" r="2"/></g>',
mask:'<path d="M9 12q15-7 30 0c1 18-5 30-15 32C14 42 8 30 9 12z" fill="#a9d3b6"/><path d="M15 21q4-3 7 0-3 3-7 0zM26 21q4-3 7 0-3 3-7 0z" fill="#16303a"/><path d="M19 33q5 3.5 10 0-5-2.5-10 0z" fill="#c9707f"/><path d="M13 14q6-3 11-3" stroke="#d8efdf" stroke-width="2" fill="none"/>',
lips:'<path d="M5 24c6-8 11-11 15-11 2 0 3 1 4 2 1-1 2-2 4-2 4 0 9 3 15 11-6 9-12 13-19 13S11 33 5 24z" fill="#e58aa4"/><path d="M5 24c8-2 13-1 19 0 6-1 11-2 19 0-8 3-13 4-19 4S13 27 5 24z" fill="#b65674"/><path d="M15 32q9 4 18 0" stroke="#f9c3d1" stroke-width="2" fill="none"/>',
lotion:'<path d="M22 5h12v3h-7v5h-5z" fill="#c9d6e0"/><rect x="17" y="12" width="14" height="5" rx="2" fill="#e6b0d8"/><path d="M12 22a5 5 0 0 1 5-5h14a5 5 0 0 1 5 5v16a5 5 0 0 1-5 5H17a5 5 0 0 1-5-5z" fill="#fbeee2"/><path d="M24 23c5 2 7 7 0 14-7-7-5-12 0-14z" fill="#f7a9c0"/><path d="M24 26v8" stroke="#fff" stroke-width="1.4"/>',
razor:'<path d="M9 9h22a3 3 0 0 1 3 3v6H6v-6a3 3 0 0 1 3-3z" fill="#e6b0d8"/><path d="M6 15h28v4H6z" fill="#dbe5ec"/><path d="M17 19h6c1 8 10 10 16 20l-4 4C27 34 18 32 17 19z" fill="#f3cbe8"/><path d="M39 6l1.2 2.8L43 10l-2.8 1.2L39 14l-1.2-2.8L35 10l2.8-1.2z" fill="#ffd98a"/>',
nails:'<path d="M18 4h12l2 17H16z" fill="#f7eef6"/><rect x="15" y="19" width="18" height="4" rx="1.5" fill="#cf93bf"/><path d="M11 28a5 5 0 0 1 5-5h16a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H16a5 5 0 0 1-5-5z" fill="#e58aa4"/><path d="M16 28v9" stroke="#f9c3d1" stroke-width="2.6"/>',
feet:'<path d="M20 17c7 0 11 5 10 11-1 4-3 5-3 9 0 4-3 7-7 7s-7-3-7-8c0-6-3-8-3-12 0-4 4-7 10-7z" fill="#f3c4a6"/><g fill="#f3c4a6"><circle cx="11" cy="13" r="4"/><circle cx="19" cy="10" r="3.2"/><circle cx="26" cy="11.5" r="2.8"/><circle cx="31.5" cy="15" r="2.5"/></g><path d="M38 24c4 3 4 8 0 12-4-4-4-9 0-12z" fill="#a9d3b6"/>',
bath:'<path d="M4 26h40c0 10-5 15-12 15H16C9 41 4 36 4 26z" fill="#8fc6dc"/><path d="M4 26h40c0 2-.2 3.5-.6 5H4.6C4.2 29.5 4 28 4 26z" fill="#b5dfed"/><g fill="#fff"><circle cx="12" cy="24" r="4.5"/><circle cx="19" cy="21" r="5.5"/><circle cx="27" cy="23" r="4.5"/><circle cx="35" cy="22" r="5"/></g><circle cx="24" cy="10" r="3" fill="#f3cbe8"/><circle cx="32" cy="7" r="2" fill="#ffd98a"/><path d="M14 41l-2 3M34 41l2 3" stroke="#e6b0d8" stroke-width="3"/>',
mix:'<path d="M30 25L39 5" stroke="#d9a06f" stroke-width="4"/><path d="M6 24h36c0 12-7 19-18 19S6 36 6 24z" fill="#e6b0d8"/><path d="M6 24h36c0 2-.3 3.5-.7 5.5H6.7C6.3 27.5 6 26 6 24z" fill="#f3cbe8"/><ellipse cx="24" cy="24" rx="18" ry="4" fill="#fff3d6"/><circle cx="18" cy="24" r="1.6" fill="#eeb14f"/><circle cx="25" cy="25.5" r="1.3" fill="#8cc49a"/>',
honey:'<path d="M10 18h28v19a6 6 0 0 1-6 6H16a6 6 0 0 1-6-6z" fill="#f0b64c"/><rect x="8" y="11" width="32" height="8" rx="3" fill="#fbeee2"/><path d="M10 19h28v3c-3 0-3 5-6 5s-2-4-5-4-3 8-6 8-3-7-6-7-2-2-5-2z" fill="#fff"/><path d="M24 31l4 2.3v4.5L24 40l-4-2.2v-4.5z" fill="#fbdc95"/>',
rose:'<path d="M20 6h9v5h-9z" fill="#c9d6e0"/><path d="M14 6h6v3h-6z" fill="#e6b0d8"/><path d="M12 5L8 3M12 7.5H7M12 10l-4 2" stroke="#a9d6e6" stroke-width="2"/><path d="M15 17a6 6 0 0 1 6-6h7a6 6 0 0 1 6 6v21a5 5 0 0 1-5 5h-9a5 5 0 0 1-5-5z" fill="#fbdce6"/><circle cx="24.5" cy="26" r="6.5" fill="#e58aa4"/><path d="M24.5 21.5c4 1 4 5 1 6-3 .5-4-2.5-1.5-3.5M20 27c2 5 8 5 10 0" stroke="#fbdce6" stroke-width="1.5" fill="none"/><path d="M24 33c4-1 6 1 6 4-4 1-6-1-6-4z" fill="#8cc49a"/>',
sugar:'<path d="M7 25h34c-1 11-7 18-17 18S8 36 7 25z" fill="#a9d6e6"/><path d="M8 25c3-10 9-15 16-15s13 5 16 15z" fill="#fff"/><g fill="#e6b0d8"><rect x="13" y="7" width="8" height="8" rx="1.5" transform="rotate(-14 17 11)" fill="#fbeef7"/><circle cx="19" cy="21" r="1.3"/><circle cx="26" cy="17" r="1.3"/><circle cx="31" cy="22" r="1.3"/></g><path d="M37 5c2 3 3 4 3 6a3 3 0 0 1-6 0c0-2 1-3 3-6z" fill="#eeb14f"/>',
coffee:'<path d="M8 26h32c0 11-6 17-16 17S8 37 8 26z" fill="#fbeee2"/><ellipse cx="24" cy="26" rx="16" ry="4.5" fill="#8a5f43"/><g fill="#a9765a"><ellipse cx="17" cy="13" rx="5" ry="7" transform="rotate(-28 17 13)"/><ellipse cx="31" cy="12" rx="5" ry="7" transform="rotate(24 31 12)"/></g><path d="M14 8q5 4 6 10M34 6q-6 5-6 12" stroke="#6b4530" stroke-width="1.6" fill="none"/>'
};
const pics=k=>`<svg class="pp" viewBox="0 0 48 48" aria-hidden="true">${PIC[k]||PIC.mix}</svg>`;
const CART = {
hair:'<svg class="cz-art" viewBox="0 0 64 64"><path d="M32 8c-14 0-20 10-20 22 0 10-2 17-5 22 8 4 16 3 20 0h10c4 3 12 4 20 0-3-5-5-12-5-22C52 18 46 8 32 8z" fill="#a8708f"/><path d="M27 42h10v8c0 3-10 3-10 0z" fill="#eec2a8"/><path d="M21 28c0 11 5 17 11 17s11-6 11-17c-6-1-11-4-14-9-1 4-4 7-8 9z" fill="#f8d7c2"/><path d="M12 40c3 5 3 9 1 14M52 40c-3 5-3 9-1 14" stroke="#c791ae" stroke-width="1.8" fill="none"/><path d="M25 32q2 2 4 0M35 32q2 2 4 0M29 38q3 2.5 6 0" stroke="#7d5148" stroke-width="1.5" fill="none"/><circle cx="46" cy="19" r="4" fill="#f7a9c0"/><circle cx="46" cy="19" r="1.5" fill="#ffd99a"/></svg>',
skin:'<svg class="cz-art" viewBox="0 0 64 64"><path d="M14 27c0-12 8-18 18-18s18 6 18 18z" fill="#f7eef6"/><path d="M12 25q20-8 40 0v5q-20-8-40 0z" fill="#e6b0d8"/><path d="M16 27c0 17 8 27 16 27s16-10 16-27q-16-6-32 0z" fill="#f8d7c2"/><path d="M17.5 34c4-2 25-2 29 0-1 11-7 18.5-14.5 18.5S18.5 45 17.5 34z" fill="#a9d3b6"/><circle cx="25" cy="33" r="5" fill="#d6ecb5"/><circle cx="39" cy="33" r="5" fill="#d6ecb5"/><circle cx="25" cy="33" r="2.2" fill="#8fbf74"/><circle cx="39" cy="33" r="2.2" fill="#8fbf74"/><path d="M28.5 44q3.5 3 7 0" stroke="#c9707f" stroke-width="2" fill="none"/></svg>',
body:'<svg class="cz-art" viewBox="0 0 64 64"><path d="M8 34h48c0 13-7 19-16 19H24C15 53 8 47 8 34z" fill="#8fc6dc"/><path d="M8 34h48c0 3-.4 5-1 7H9c-.6-2-1-4-1-7z" fill="#b5dfed"/><g fill="#fff"><circle cx="17" cy="31" r="6"/><circle cx="26" cy="27" r="7"/><circle cx="36" cy="30" r="6"/><circle cx="45" cy="28" r="6.5"/><circle cx="51" cy="33" r="4"/></g><circle cx="32" cy="16" r="3.5" fill="#f3cbe8"/><circle cx="42" cy="13" r="2.3" fill="#cfe9f3"/><circle cx="22" cy="14" r="2" fill="#ffd99a"/><path d="M20 53l-2 5M44 53l2 5" stroke="#e6b0d8" stroke-width="3" fill="none"/></svg>'};
/* المشهد فوق: f من ٠ إلى ١ حسب اللي خلص، والشمعة تكبر معه */
const cscene = f => `<svg class="cz-sc" viewBox="0 0 190 104" aria-hidden="true"><defs><radialGradient id="czg"><stop stop-color="#ffd99a" stop-opacity=".55"/><stop offset="1" stop-color="#ffd99a" stop-opacity="0"/></radialGradient><linearGradient id="czw" x1="0" x2="1"><stop stop-color="#fbeee2"/><stop offset="1" stop-color="#e2c3b8"/></linearGradient><linearGradient id="czo" x1="0" x2="1"><stop stop-color="#f3c67d"/><stop offset="1" stop-color="#c98b4b"/></linearGradient></defs><circle class="cz-glow" cx="34" cy="38" r="${32 + f * 14}" fill="url(#czg)"/>
 <ellipse cx="96" cy="97" rx="92" ry="5" fill="#0b1520" opacity=".5"/>
 <g fill="#7fae92"><path d="M170 92c-4-22 0-40 10-54 6 20 2 38-10 54z"/><path d="M170 92c-10-14-13-28-10-42 11 11 15 25 10 42z" fill="#5f9279"/><path d="M170 92c2-14 8-24 18-30 1 14-6 25-18 30z" fill="#9cc7ab"/></g>
 <path d="M160 82h22l-3 14h-16z" fill="#e6b0d8"/><path d="M160 82h22l-1 4h-20z" fill="#cf93bf"/>
 <rect x="22" y="56" width="24" height="40" rx="4" fill="url(#czw)"/><ellipse cx="34" cy="56" rx="12" ry="3" fill="#fff7ee"/><path d="M34 56v-6" stroke="#6b5148" stroke-width="1.5"/><path class="cz-flame" d="M34 32c6 8 7 11 7 14a7 7 0 0 1-14 0c0-3 1-6 7-14z" fill="#ffc266"/><path class="cz-flame" d="M34 40c3 4 3.5 5 3.5 7a3.5 3.5 0 0 1-7 0c0-2 .5-3 3.5-7z" fill="#fff1c9"/>
 <g><path d="M57 62h16v6c5 2 7 5 7 9v15a4 4 0 0 1-4 4H54a4 4 0 0 1-4-4V77c0-4 2-7 7-9z" fill="#dce9f0" opacity=".28"/><path d="M52 79h26v12a3 3 0 0 1-3 3H55a3 3 0 0 1-3-3z" fill="url(#czo)"/><rect x="58" y="52" width="14" height="10" rx="2.5" fill="#b98a68"/><path d="M55 73v14" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/></g>
 <g><path class="cz-steam" d="M104 62c-5-6 5-10 0-17"/><path class="cz-steam cz-s2" d="M114 62c-5-6 5-10 0-17"/><path class="cz-steam cz-s3" d="M124 62c-5-6 5-10 0-17"/><path d="M90 68h48c0 16-10 28-24 28S90 84 90 68z" fill="#e6b0d8"/><path d="M90 68h48c0 3-.4 6-1.2 8.5H91.2C90.4 74 90 71 90 68z" fill="#f3cbe8"/><ellipse cx="114" cy="68" rx="24" ry="4.5" fill="#a9d6e6"/><g fill="#f7a9c0"><path class="cz-pet" d="M104 67c3-3 7-2 8 0-3 2-6 2-8 0z"/><path class="cz-pet cz-s2" d="M118 69c3-3 7-2 8 0-3 2-6 2-8 0z"/></g></g></svg>`;
/* رسمات المكونات */
Object.assign(PIC, {
yog:'<path d="M10 16h28l-3 23a4 4 0 0 1-4 4H17a4 4 0 0 1-4-4z" fill="#f7eef6"/><path d="M12 26h24l-1.5 11h-21z" fill="#a9d6e6"/><path d="M8 15c0-3 7-5 16-5s16 2 16 5-7 4-16 4-16-1-16-4z" fill="#fff"/><path d="M19 13c3-6 8 1 11-5 2 5-2 8-6 8-3 0-5-1-5-3z" fill="#fbeef7"/>',
egg:'<path d="M20 6c8 0 14 13 14 22a14 14 0 0 1-28 0C6 19 12 6 20 6z" fill="#fbeee2"/><path d="M33 22c6 0 10 7 9 13-1 5-5 8-10 8s-9-3-10-8 4-13 11-13z" fill="#fff"/><circle cx="32.5" cy="34" r="5" fill="#f6bf4f"/>',
olive:'<path d="M8 38C14 22 26 12 42 8" stroke="#8a6b4b" stroke-width="2.6" fill="none"/><path d="M22 20c-6-1-10-5-11-11 7 0 12 4 11 11zM30 14c-2-4-1-8 2-11 4 4 4 9-2 11z" fill="#8cc49a"/><path d="M33 17c5 0 9 3 10 8-5 1-10-2-10-8z" fill="#6ba87d"/><ellipse cx="22" cy="32" rx="6.5" ry="8.5" fill="#a3ad4a"/><ellipse cx="34" cy="34" rx="6" ry="8" fill="#7f8c3a"/><circle cx="20" cy="28" r="1.7" fill="#dbe39a"/>',
coco:'<circle cx="21" cy="22" r="16" fill="#8a5f43"/><path d="M12 14l6 4M22 9l-1 6M30 14l-5 4" stroke="#6b4530" stroke-width="1.8"/><circle cx="31" cy="31" r="13" fill="#a9765a"/><circle cx="31" cy="31" r="10" fill="#fff"/><circle cx="31" cy="31" r="6" fill="#e3f1f6"/>',
aloe:'<path d="M24 42C18 30 18 16 24 4c6 12 6 26 0 38z" fill="#8cc49a"/><path d="M23 42C12 36 7 26 7 14c10 5 16 15 16 28zM25 42c11-6 16-16 16-28-10 5-16 15-16 28z" fill="#6ba87d"/><path d="M24 12v20M12 21l6 11M36 21l-6 11" stroke="#d6efdc" stroke-width="1.6"/>',
tea:'<path d="M9 17h24v13a10 10 0 0 1-10 10h-4A10 10 0 0 1 9 30z" fill="#fbeee2"/><path d="M33 20c9-1 9 12-1 12" stroke="#fbeee2" stroke-width="3.5" fill="none"/><ellipse cx="21" cy="17" rx="12" ry="4" fill="#a5532f"/><path d="M17 10c-2-3 2-4 0-7M25 10c-2-3 2-4 0-7" stroke="#c9d6e0" stroke-width="2" fill="none"/><path d="M8 43h26" stroke="#e6b0d8" stroke-width="3"/>',
leaf:'<path d="M8 40C6 20 18 6 42 6c1 22-10 36-30 33z" fill="#8cc49a"/><path d="M6 43C14 30 22 22 33 15M17 29l-1-9M23 23l9 2M14 33l11 1" stroke="#dff0e0" stroke-width="2" fill="none"/>',
water:'<path d="M24 4c10 13 14 19 14 26a14 14 0 0 1-28 0c0-7 4-13 14-26z" fill="#8fd0ea"/><path d="M16 30a8 8 0 0 0 7 8" stroke="#fff" stroke-width="3" fill="none"/>',
herb:'<path d="M24 44V8" stroke="#6ba87d" stroke-width="2.6"/><g fill="#8cc49a"><path d="M24 14c-8 0-11-4-11-8 7 0 11 3 11 8zM24 14c8 0 11-4 11-8-7 0-11 3-11 8zM24 25c-9 0-13-4-13-9 8 0 13 4 13 9zM24 25c9 0 13-4 13-9-8 0-13 4-13 9z"/></g><path d="M24 36c-8 0-12-4-12-9 8 0 12 4 12 9zM24 36c8 0 12-4 12-9-8 0-12 4-12 9z" fill="#6ba87d"/>',
rosemary:'<path d="M15 44C20 30 25 18 33 5" stroke="#8a6b4b" stroke-width="2.4" fill="none"/><g stroke="#7fb08e" stroke-width="3.4"><path d="M18 36l-8-3M21 29l-9-4M24 22l-8-5M27 15l-7-5M19 34l9 2M22 27l9 1M25 20l9 0M29 12l8-1"/></g>',
chamomile:'<path d="M24 28v16M24 38c-4 0-7-2-8-6" stroke="#7fb08e" stroke-width="2.6" fill="none"/><g fill="#fff"><ellipse cx="24" cy="8" rx="4" ry="6"/><ellipse cx="24" cy="28" rx="4" ry="6"/><ellipse cx="14" cy="18" rx="6" ry="4"/><ellipse cx="34" cy="18" rx="6" ry="4"/><ellipse cx="17" cy="11" rx="4" ry="6" transform="rotate(-45 17 11)"/><ellipse cx="31" cy="11" rx="4" ry="6" transform="rotate(45 31 11)"/><ellipse cx="17" cy="25" rx="4" ry="6" transform="rotate(45 17 25)"/><ellipse cx="31" cy="25" rx="4" ry="6" transform="rotate(-45 31 25)"/></g><circle cx="24" cy="18" r="6" fill="#f6bf4f"/>',
lavender:'<path d="M24 44V14M17 44c1-10 2-16 0-24M31 44c-1-10-2-16 0-24" stroke="#7fb08e" stroke-width="2" fill="none"/><g fill="#b79be0"><ellipse cx="24" cy="6" rx="3" ry="4"/><ellipse cx="24" cy="13" rx="4" ry="4"/><ellipse cx="24" cy="20" rx="4" ry="4"/></g><g fill="#9d80cf"><ellipse cx="16" cy="12" rx="3" ry="4"/><ellipse cx="16.5" cy="19" rx="3.5" ry="4"/><ellipse cx="32" cy="12" rx="3" ry="4"/><ellipse cx="31.5" cy="19" rx="3.5" ry="4"/></g>',
mint:'<path d="M24 44V20" stroke="#5c9a72" stroke-width="2.6"/><path d="M24 22C12 22 6 14 8 5c11 0 17 7 16 17z" fill="#7cc795"/><path d="M24 22c12 0 18-8 16-17-11 0-17 7-16 17z" fill="#9adbae"/><path d="M24 36c-8 1-13-3-14-9 8-1 14 2 14 9zM24 36c8 1 13-3 14-9-8-1-14 2-14 9z" fill="#5fae7b"/><path d="M12 9l11 12M36 9L25 21" stroke="#e4f6ea" stroke-width="1.4"/>',
seeds:'<path d="M6 26h36c0 11-7 17-18 17S6 37 6 26z" fill="#fbeee2"/><path d="M8 26c4-8 10-12 16-12s12 4 16 12z" fill="#d9a55a"/><g fill="#b9803a"><ellipse cx="18" cy="22" rx="2" ry="1.4"/><ellipse cx="24" cy="18" rx="2" ry="1.4"/><ellipse cx="30" cy="22" rx="2" ry="1.4"/><ellipse cx="24" cy="24" rx="2" ry="1.4"/></g><ellipse cx="13" cy="9" rx="2.6" ry="1.8" fill="#d9a55a"/><ellipse cx="34" cy="8" rx="2.6" ry="1.8" fill="#d9a55a"/>',
clove:'<g fill="none" stroke="#8a5a3c" stroke-width="5"><path d="M17 20l-4 21M32 22l5 18"/></g><g fill="#a86f48"><path d="M10 14l5 3 3-7 3 8 5 0-5 6h-7z"/><path d="M25 17l5 2 1-7 4 6 5-2-3 7-7 2z"/></g><circle cx="18" cy="13" r="4" fill="#c98e62"/><circle cx="32" cy="14" r="4" fill="#c98e62"/>',
powder:'<path d="M6 28h36c0 10-7 15-18 15S6 38 6 28z" fill="#a9d6e6"/><path d="M8 28C12 16 18 9 24 9s12 7 16 19z" fill="#e2a03a"/><path d="M16 24c2-6 5-9 8-10" stroke="#f3c878" stroke-width="2.4" fill="none"/>',
white:'<path d="M6 28h36c0 10-7 15-18 15S6 38 6 28z" fill="#e6b0d8"/><path d="M8 28C12 16 18 9 24 9s12 7 16 19z" fill="#fdf9fc"/><path d="M16 24c2-6 5-9 8-10" stroke="#e5dbe6" stroke-width="2.4" fill="none"/>',
lemon:'<circle cx="24" cy="25" r="17" fill="#f6cf52"/><circle cx="24" cy="25" r="14" fill="#fff6d5"/><g fill="#f9dd7c"><path d="M24 23l-4-10a13 13 0 0 1 8 0zM26 24l10-5a13 13 0 0 1 0 9zM25 27l8 8a13 13 0 0 1-8 3zM23 27v11a13 13 0 0 1-8-3zM22 24l-10 4a13 13 0 0 1 0-9z"/></g><path d="M30 8c2-4 6-5 10-4-1 4-5 6-10 4z" fill="#8cc49a"/>',
oats:'<path d="M24 44V12" stroke="#c99a56" stroke-width="2.4"/><g fill="#e3bd7c"><ellipse cx="24" cy="8" rx="3.5" ry="6"/><ellipse cx="17" cy="17" rx="3.5" ry="6" transform="rotate(-32 17 17)"/><ellipse cx="31" cy="17" rx="3.5" ry="6" transform="rotate(32 31 17)"/><ellipse cx="17" cy="28" rx="3.5" ry="6" transform="rotate(-32 17 28)"/><ellipse cx="31" cy="28" rx="3.5" ry="6" transform="rotate(32 31 28)"/></g>',
cuke:'<path d="M7 33C5 27 25 6 33 8c8 2 8 9 4 14-6 8-26 20-30 11z" fill="#5fa574"/><circle cx="31" cy="31" r="12" fill="#7cc795"/><circle cx="31" cy="31" r="9.5" fill="#e6f5d8"/><g fill="#b5d69b"><ellipse cx="31" cy="26" rx="1.2" ry="2"/><ellipse cx="31" cy="36" rx="1.2" ry="2"/><ellipse cx="26" cy="31" rx="2" ry="1.2"/><ellipse cx="36" cy="31" rx="2" ry="1.2"/></g>',
avo:'<path d="M24 5c6 0 8 7 10 13 3 5 5 8 5 13a15 14 0 0 1-30 0c0-5 2-8 5-13C16 12 18 5 24 5z" fill="#5c8f57"/><path d="M24 9c4 0 6 6 8 12 2 4 3 6 3 10a11 10.5 0 0 1-22 0c0-4 1-6 3-10 2-6 4-12 8-12z" fill="#e4efb1"/><circle cx="24" cy="31" r="6" fill="#a9704a"/>',
jar:'<rect x="13" y="6" width="22" height="8" rx="2.5" fill="#cf93bf"/><path d="M11 18a4 4 0 0 1 4-4h18a4 4 0 0 1 4 4v21a4 4 0 0 1-4 4H15a4 4 0 0 1-4-4z" fill="#dce9f0"/><path d="M11 26h26v13a4 4 0 0 1-4 4H15a4 4 0 0 1-4-4z" fill="#f3cbe8"/><rect x="17" y="24" width="14" height="10" rx="2" fill="#fff"/>',
bottle:'<rect x="20" y="4" width="8" height="8" rx="2" fill="#a9765a"/><path d="M20 12h8v5c5 2 7 5 7 9v13a4 4 0 0 1-4 4H17a4 4 0 0 1-4-4V26c0-4 2-7 7-9z" fill="#d6ecb5"/><path d="M13 28h22v11a4 4 0 0 1-4 4H17a4 4 0 0 1-4-4z" fill="#b9cf6f"/>'
});
/* رسمة كل مكوّن من اسمه، واللي ما نعرفه ياخذ رسمة نوعه */
const INGPIC = [[/حن[ةه]|حناء/, 'henna'], [/عسل/, 'honey'], [/زبادي|لبن|روب/, 'yog'], [/بيض/, 'egg'], [/زيت زيتون|زيت الزيتون|زيتون/, 'olive'], [/زيت جوز|جوز الهند/, 'coco'], [/زيت/, 'bottle'], [/صبار|الوفيرا|ألوفيرا/, 'aloe'], [/شاي/, 'tea'], [/سدر/, 'leaf'], [/ماء ?ورد|ماء الورد|ورد/, 'rose'], [/ماء|مويه|موية/, 'water'], [/قهوة|قهوه/, 'coffee'], [/سكر/, 'sugar'], [/ليمون|برتقال/, 'lemon'], [/شوفان/, 'oats'], [/خيار/, 'cuke'], [/أفوكادو|افوكادو/, 'avo'], [/روزماري|إكليل|اكليل/, 'rosemary'], [/بابونج/, 'chamomile'], [/لافندر|خزامى/, 'lavender'], [/نعناع|ريحان/, 'mint'], [/حلبة|حلبه|حبة البركة|حبة سوداء|بذور|كتان/, 'seeds'], [/قرنفل|مسمار/, 'clove'], [/كركم|زعفران|قرفة|زنجبيل|فلفل/, 'powder'], [/ملح|نشا|طحين|بودرة|طين|بيكنج|كربونات|حليب/, 'white'], [/كريم|شيا|زبدة|فازلين|بلسم/, 'cream'], [/سيروم|جلسرين|فيتامين|خل/, 'serum'], [/عشب|أعشاب|اعشاب|ورق|شيح|ميرمية|مردقوش|زعتر|هيل|لبان|مر$/, 'herb']];
const ingPic = x => (HERBL.find(h => h[0] === x) || [])[2] || (INGPIC.find(t => t[0].test(x)) || [0, 'jar'])[1];
Object.assign(PIC, {
ginseng:'<path d="M22 14c7 0 9 5 7 11-1 4 1 6 4 12M21 14c-7 1-8 7-5 12 2 4-1 8-5 13M24 26c0 6 0 10-1 17" stroke="#e3bd7c" stroke-width="6" fill="none"/><path d="M18 20h9M18 25h6" stroke="#b98a4f" stroke-width="1.4"/><path d="M22 13c-3-3-7-4-10-3 1 3 5 5 10 4zM23 13c0-4 3-8 7-9 1 4-2 8-7 10z" fill="#7cc795"/><circle cx="21" cy="6" r="2.4" fill="#e5647a"/>',
lotus:'<path d="M24 38C10 40 4 32 3 24c8-1 16 4 21 14zM24 38c14 2 20-6 21-14-8-1-16 4-21 14z" fill="#e58aa4"/><path d="M24 38C12 34 9 24 11 15c7 3 12 11 13 23zM24 38c12-4 15-14 13-23-7 3-12 11-13 23z" fill="#f3a9c8"/><path d="M24 38c-7-9-7-20 0-30 7 10 7 21 0 30z" fill="#fbdce6"/><path d="M10 42h28" stroke="#7cc795" stroke-width="3"/>',
seaweed:'<path d="M14 44c-8-9 7-12 1-21-5-8 4-11 2-18M25 44c8-9-6-13 0-22 5-8-3-11 0-17M35 44c-5-7 5-10 1-17-3-6 3-8 1-13" stroke="#5fae7b" stroke-width="5" fill="none"/><path d="M25 44c8-9-6-13 0-22" stroke="#9adbae" stroke-width="1.6" fill="none"/>',
bloom:'<g fill="#e58aa4"><circle cx="24" cy="12" r="8"/><circle cx="36" cy="21" r="8"/><circle cx="31" cy="34" r="8"/><circle cx="17" cy="34" r="8"/><circle cx="12" cy="21" r="8"/></g><circle cx="24" cy="24" r="9" fill="#f3a9c8"/><circle cx="24" cy="24" r="5" fill="#f6cf52"/>',
hibis:'<g fill="#d9536b"><circle cx="24" cy="12" r="8.5"/><circle cx="36" cy="21" r="8.5"/><circle cx="31" cy="34" r="8.5"/><circle cx="17" cy="34" r="8.5"/><circle cx="12" cy="21" r="8.5"/></g><circle cx="24" cy="24" r="6" fill="#93304a"/><path d="M24 24l11-13" stroke="#f6cf52" stroke-width="2.6"/><g fill="#f6cf52"><circle cx="35" cy="11" r="2"/><circle cx="31" cy="12" r="1.5"/><circle cx="35" cy="15.5" r="1.5"/></g>',
lily:'<path d="M24 30v14" stroke="#7fb08e" stroke-width="2.6"/><path d="M24 30C10 30 5 22 6 12c9 1 16 8 18 18zM24 30c14 0 19-8 18-18-9 1-16 8-18 18z" fill="#f1e6f0"/><path d="M24 31c-7-7-7-18 0-26 7 8 7 19 0 26z" fill="#fff"/><path d="M24 29v-9M21 27l-3-7M27 27l3-7" stroke="#f0b64c" stroke-width="1.7"/><path d="M24 41c4-6 9-7 13-6-2 5-7 8-13 6z" fill="#7cc795"/>',
rice:'<path d="M6 27h36c0 11-7 16-18 16S6 38 6 27z" fill="#8fc6dc"/><path d="M8 27c2-9 8-14 16-14s14 5 16 14z" fill="#fff"/><g fill="#e8dcc6"><ellipse cx="18" cy="21" rx="2.6" ry="1.2" transform="rotate(-30 18 21)"/><ellipse cx="25" cy="18" rx="2.6" ry="1.2" transform="rotate(20 25 18)"/><ellipse cx="31" cy="22" rx="2.6" ry="1.2" transform="rotate(-15 31 22)"/><ellipse cx="24" cy="24" rx="2.6" ry="1.2"/></g><path d="M20 8c0-2 2-2 2-4M28 8c0-2 2-2 2-4" stroke="#c9d6e0" stroke-width="1.8" fill="none"/>',
berry:'<path d="M17 24C18 14 24 8 33 6M31 26c0-8 1-14 2-20" stroke="#7fb08e" stroke-width="2.2" fill="none"/><circle cx="16" cy="32" r="10" fill="#b9cf6f"/><circle cx="33" cy="34" r="9" fill="#a3bd58"/><path d="M16 23v18M33 26v16" stroke="#dcebaa" stroke-width="1.3"/><path d="M33 6c5-3 9-1 11 3-4 3-9 2-11-3z" fill="#7cc795"/>',
nut:'<circle cx="17" cy="20" r="11" fill="#b9803a"/><circle cx="33" cy="30" r="11" fill="#d19a55"/><path d="M12 15q4-4 8-2M28 25q4-4 8-2" stroke="#f1cf9b" stroke-width="2.2" fill="none"/><circle cx="15" cy="38" r="5" fill="#8a5a3c"/>',
pod:'<path d="M10 40C6 26 16 8 38 7c4 0 3 5 0 6-6 2-7 4-6 8 0 4-6 4-7 8-1 5-6 4-7 8-1 5-7 7-8 3z" fill="#9a6440"/><g fill="#c98e62"><circle cx="31" cy="13" r="2.6"/><circle cx="24" cy="19" r="2.6"/><circle cx="18" cy="26" r="2.6"/><circle cx="14" cy="34" r="2.4"/></g>',
wood:'<g stroke-width="7"><path d="M10 36L34 10" stroke="#a9704a"/><path d="M16 42L41 17" stroke="#c98e62"/></g><circle cx="34" cy="10" r="2" fill="#e9c39b"/><circle cx="41" cy="17" r="2" fill="#f1d6b8"/><path d="M27 41h14" stroke="#8a5a3c" stroke-width="5"/>',
cica:'<path d="M17 22c0 8 4 14 7 22M33 17c0 10-5 18-9 27" stroke="#5c9a72" stroke-width="2.2" fill="none"/><path d="M17 23C9 28 3 22 5 14S16 4 23 8s6 13 0 16c-2 1-4-3-6-1z" fill="#7cc795"/><path d="M33 26c-6 3-10-1-9-7s8-9 14-7 8 10 3 14c-3 2-5-2-8 0z" fill="#9adbae"/><path d="M17 22l-6-8M17 22V10M17 22l6-7M33 25l-4-7M33 25l1-9M33 25l6-6" stroke="#e4f6ea" stroke-width="1.2"/>',
resin:'<path d="M9 30l5-9 9 1 4 9-6 8-9-1z" fill="#f3dca2"/><path d="M26 22l6-9 9 4 1 9-8 6-7-3z" fill="#e9b86a"/><path d="M17 12l5-6 6 3-1 7-7 2z" fill="#fbeec6"/><path d="M31 38l4-4 6 2 0 5-6 3z" fill="#d1935a"/><path d="M14 21l4 7 9 3M32 13l2 8 8 5" stroke="#fff" stroke-opacity=".6" stroke-width="1.3" fill="none"/>',
matcha:'<path d="M6 26h36c0 11-7 17-18 17S6 37 6 26z" fill="#4c6b7a"/><ellipse cx="24" cy="26" rx="18" ry="5" fill="#a6c955"/><path d="M15 26q5-3 10 0t9-1" stroke="#d6ea9a" stroke-width="1.6" fill="none"/><path d="M27 5h10l-2 9h-6z" fill="#e3bd7c"/><path d="M29 14l-2 9M32 14v9M35 14l2 9" stroke="#e3bd7c" stroke-width="1.8"/>'
});
/* الأعشاب حسب بلدها: [الاسم، أسماء ثانية للبحث، الرسمة] */
const HERBS = {
  sa: ['سعودية', [['سدر', '', 'leaf'], ['حنة', 'حناء', 'henna'], ['ورد طائفي', 'جوري', 'rose'], ['مشاط', 'وردية طيب يماني', 'powder'], ['حبة البركة', 'حبة سوداء', 'seeds'], ['حلبة', '', 'seeds'], ['محلب', '', 'nut'], ['حب الرشاد', '', 'seeds'], ['لبان', 'لبان ذكر', 'resin'], ['مرّة', 'مر', 'resin'], ['ريحان', '', 'mint'], ['قرنفل', 'مسمار عويدي', 'clove']]],
  in: ['هندية', [['أملا', 'أملج', 'berry'], ['شيكاكاي', '', 'pod'], ['بهرنجراج', 'البرينغراج بهرنغراج', 'herb'], ['براهمي', '', 'cica'], ['نيم', '', 'herb'], ['ريثا', 'ريتا', 'nut'], ['أوراق الكاري', 'ورق كاري', 'leaf'], ['كركم', '', 'powder'], ['كركديه', 'هيبسكس', 'hibis'], ['خشب الصندل', 'صندل', 'wood']]],
  kr: ['كورية', [['جينسنغ', 'جنسنج', 'ginseng'], ['سنتيلا', 'سيكا', 'cica'], ['أرتيميسيا', 'شيح كوري', 'rosemary'], ['هوتوينيا', 'هارت ليف', 'leaf'], ['ماء الأرز', 'رز', 'rice'], ['لوتس', '', 'lotus'], ['فاوانيا', 'بيوني', 'bloom'], ['زنبق أبيض', 'ليلي', 'lily'], ['عرق السوس', '', 'wood'], ['شاي أخضر', '', 'tea']]],
  jp: ['يابانية', [['نخالة الأرز', 'رز', 'rice'], ['زيت الكاميليا', 'تسوباكي', 'bloom'], ['ماتشا', '', 'matcha'], ['يوزو', '', 'lemon'], ['واكامي', 'أعشاب بحرية طحالب', 'seaweed'], ['ورد ياباني', '', 'rose']]],
};
const HERBL = Object.values(HERBS).flatMap(h => h[1]);
Object.assign(PIC, {
milk:'<path d="M18 4h12v5H18z" fill="#8fc6dc"/><path d="M19 9h10v6c4 3 6 6 6 11v14a4 4 0 0 1-4 4H17a4 4 0 0 1-4-4V26c0-5 2-8 6-11z" fill="#dce9f0"/><path d="M13 24h22v16a4 4 0 0 1-4 4H17a4 4 0 0 1-4-4z" fill="#fff"/><path d="M24 29c3 3 4 4 4 6a4 4 0 0 1-8 0c0-2 1-3 4-6z" fill="#a9d6e6"/>',
milkp:'<path d="M9 13h23v26a4 4 0 0 1-4 4H13a4 4 0 0 1-4-4z" fill="#8fc6dc"/><rect x="7" y="7" width="27" height="7" rx="2.5" fill="#e6b0d8"/><rect x="9" y="21" width="23" height="13" fill="#fff"/><path d="M20.5 23c2 2 3 3 3 5a3 3 0 0 1-6 0c0-2 1-3 3-5z" fill="#a9d6e6"/><path d="M28 43c2-8 7-12 9-12s6 4 8 12z" fill="#fdf9fc"/>',
tahini:'<rect x="11" y="7" width="26" height="8" rx="3" fill="#a9765a"/><path d="M10 19a4 4 0 0 1 4-4h20a4 4 0 0 1 4 4v20a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4z" fill="#e6c79a"/><path d="M10 21q7 5 14 0t14 0v-2a4 4 0 0 0-4-4H14a4 4 0 0 0-4 4z" fill="#f3dfc0"/><rect x="15" y="25" width="18" height="12" rx="3" fill="#fff8ec"/><g fill="#d9a55a"><ellipse cx="20" cy="31" rx="1.6" ry="2.6" transform="rotate(-25 20 31)"/><ellipse cx="25" cy="30" rx="1.6" ry="2.6"/><ellipse cx="29" cy="32" rx="1.6" ry="2.6" transform="rotate(25 29 32)"/></g>',
bay:'<path d="M13 42C6 30 8 16 19 6c7 12 6 26-6 36z" fill="#7fa565"/><path d="M20 43c-1-14 6-26 20-31 3 14-5 27-20 31z" fill="#9dc07f"/><path d="M13 42C14 30 16 18 19 6M20 43c5-11 11-21 20-31M14 30l-4-4M16 22l-4-3M26 33l8-1M31 24l-1-7" stroke="#e4f0d6" stroke-width="1.5" fill="none"/>'
});
INGPIC.unshift([/^خل$/, 'bottle'], [/^خل /, 'vin'], [/حليب ?بودر/, 'milkp'], [/حليب|لبن رائب/, 'milk'], [/طحيني/, 'tahini'], [/غار/, 'bay'], [/^رز$|أرز|^الرز$/, 'rice']);
/* مكونات أساسية، ما تطلع إلا بالبحث */
const CBASE = ['خل', 'خل تفاح', 'طحينية', 'حليب', 'رز', 'صبار', 'قهوة', 'ورق غار', 'حبة البركة', 'سدر', 'حليب بودرة', 'نشا', 'سكر', 'حنة'];
PIC.vin = '<path d="M20 4h8v5h-8z" fill="#a9765a"/><path d="M20 9h8v7c5 3 7 6 7 11v13a4 4 0 0 1-4 4H17a4 4 0 0 1-4-4V27c0-5 2-8 7-11z" fill="#f0dcae"/><path d="M13 27h22v13a4 4 0 0 1-4 4H17a4 4 0 0 1-4-4z" fill="#dda04b"/><path d="M24 31c-6-3-8 1-7 4 1 4 4 6 7 5 3 1 6-1 7-5 1-3-1-7-7-4z" fill="#e5647a"/><path d="M24 31c0-2 1-3 3-4" stroke="#7cc795" stroke-width="2" fill="none"/>';

const CK = { hair: 'شعر', skin: 'بشرة', body: 'جسم' };
const W7 = [0, 1, 2, 3, 4, 5, 6], cr = (n, ck, ic, days, o = {}) => ({ n, ck, ic, days, ev: 1, lead: 0, ...o });
/* الرف: كل وحدة بأيامها المقترحة، والخلطة بمكوناتها وطريقتها، وكلها تتعدل قبل الإضافة */
const SHELF = [
  cr('غسيل الشعر', 'hair', 'wash', [0, 2, 5]), cr('زيت الشعر', 'hair', 'oil', [1, 4]), cr('حمام كريم', 'hair', 'hairmask', [6]), cr('سيروم الشعر', 'hair', 'serum', [0, 2, 5]), cr('تمشيط', 'hair', 'comb', W7), cr('قص الأطراف', 'hair', 'cut', [4], { ev: 4 }),
  cr('الحنة', 'hair', 'henna', [5], { lead: 1, ing: ['حنة', 'ماء دافئ'], how: 'أخلط الحنة بالماء\nأغطيها وأتركها تتخمر لبكرة\nأحطها على الشعر وأغسلها' }),
  cr('حمام زيت', 'hair', 'oil', [1], { ing: ['زيت زيتون', 'زيت جوز الهند'], how: 'أدفي الزيت شوي\nأدلك الفروة\nأغسله' }),
  cr('ماسك العسل', 'hair', 'honey', [6], { ing: ['عسل', 'زبادي', 'زيت زيتون'], how: 'أخلط المكونات\nأوزعه على الشعر\nأغسله' }),
  cr('غسول الوجه', 'skin', 'cleanser', W7), cr('مرطب الوجه', 'skin', 'cream', W7), cr('واقي الشمس', 'skin', 'sun', W7), cr('سيروم الوجه', 'skin', 'serum', [0, 2, 4]), cr('تقشير الوجه', 'skin', 'scrub', [1]), cr('ماسك الوجه', 'skin', 'mask', [3]), cr('العناية بالشفايف', 'skin', 'lips', [0, 3]),
  cr('زبادي وعسل', 'skin', 'honey', [3], { ing: ['زبادي', 'عسل'], how: 'أخلط المكونات\nأحطه على الوجه\nأغسله' }),
  cr('تونر ماء الورد', 'skin', 'rose', [0, 2, 4], { ing: ['ماء ورد'], how: 'أحطه في بخاخ\nأرشه على وجه نظيف' }),
  cr('ماسك الشوفان', 'skin', 'mix', [1], { ing: ['شوفان', 'زبادي'], how: 'أخلط المكونات\nأحطه على الوجه\nأغسله' }),
  cr('ترطيب الجسم', 'body', 'lotion', W7), cr('تقشير الجسم', 'body', 'scrub', [1]), cr('إزالة الشعر', 'body', 'razor', [4], { ev: 2 }), cr('الأظافر', 'body', 'nails', [5]), cr('القدمين', 'body', 'feet', [5]), cr('حمام استرخاء', 'body', 'bath', [6]),
  cr('سكر وزيت', 'body', 'sugar', [1], { ing: ['سكر', 'زيت جوز الهند'], how: 'أخلط السكر بالزيت\nأدلك الجسم بخفة\nأشطفه' }),
  cr('مقشر القهوة', 'body', 'coffee', [5], { ev: 2, ing: ['قهوة', 'زيت زيتون'], how: 'أخلط القهوة بالزيت\nأدلك الجسم\nأشطفه' }),
];
const CING = {
  hair: ['حنة', 'شاي أسود', 'سدر', 'زبادي', 'بيض', 'عسل', 'زيت زيتون', 'زيت خروع', 'زيت جوز الهند', 'صبار'],
  skin: ['عسل', 'زبادي', 'ماء ورد', 'صبار', 'شوفان', 'خيار', 'نشا', 'كركم'],
  body: ['سكر', 'قهوة', 'ملح', 'شوفان', 'عسل', 'زيت جوز الهند', 'زيت لوز', 'زيت زيتون'],
};
const CHERB = [...HERBL.map(h => h[0]), 'روزماري', 'بابونج', 'لافندر', 'نعناع', 'ميرمية', 'مردقوش', 'ليمون', 'أفوكادو', 'زيت السمسم', 'زيت الأرغان', 'جلسرين', 'طين', 'زبدة الشيا', 'قرفة'];
/* لون طبقة المكوّن في الوعاء */
const TINT = [[/حن[ةه]|سدر/, '#9a9a4e'], [/شاي/, '#a5633c'], [/عسل/, '#e9b44c'], [/زيتون|خروع/, '#b9b45a'], [/زيت/, '#ecd58a'], [/طحيني/, '#e6c79a'], [/غار/, '#9dc07f'], [/^رز/, '#f7f4f7'], [/زبادي|حليب/, '#f3ece0'], [/قهو/, '#8a5f43'], [/سكر|ملح|نشا/, '#f7f4f7'], [/ورد/, '#e9a5bd'], [/كركم/, '#e2a03a'], [/صبار|خيار/, '#8fcf9d'], [/بيض/, '#f2cf63'], [/شوفان|حلبة|قرف|قرنفل/, '#d8bd92'], [/روزماري|نعناع|ميرمية|مردقوش|عشب|ورق/, '#7fb08e'], [/لافندر/, '#b79be0'], [/لوتس|فاوانيا|كركديه|كاميليا/, '#e58aa4'], [/أملا|ماتشا|نيم|كاري|براهمي|سنتيلا|هوتوينيا|أرتيميسيا|بهرنج|واكامي|ريحان/, '#8fb66a'], [/أرز|زنبق/, '#f7f4f7'], [/جينسنغ|لبان|مرّة|يوزو|بركة|رشاد/, '#e3bd7c'], [/شيكاكاي|ريثا|صندل|السوس|محلب|مشاط/, '#a9704a'], [/بابونج|ليمون/, '#f6dc7a'], [/ماء/, '#8cc3e6']];
const tint = x => (TINT.find(t => t[0].test(x)) || [0, '#e6b0d8'])[1];
/* القديمة بدون قسم أو رسمة: نعرفها من اسمها */
const kindOf = h => h.ck || (/شعر|حن[ةه]|فروة/.test(h.n) && !/إزالة/.test(h.n) ? 'hair' : /وجه|بشر|شمس|واقي|شفا|تونر|غسول/.test(h.n) ? 'skin' : 'body');
const GUESS = [[/حن[ةه]|حناء/, 'henna'], [/إزالة|ليزر|حلاوة/, 'razor'], [/قص/, 'cut'], [/تمشيط|مشط/, 'comb'], [/غسول/, 'cleanser'], [/غسيل|غسل|شامبو/, 'wash'], [/زيت/, 'oil'], [/سيروم/, 'serum'], [/شمس|واقي/, 'sun'], [/قشر|تقشير/, 'scrub'], [/شفا/, 'lips'], [/ظاف|بديكير|منكير/, 'nails'], [/قدم|رجول/, 'feet'], [/تونر|ورد/, 'rose']];
const picOf = h => h.ic || (GUESS.find(g => g[0].test(h.n)) || [])[1] || (/ماسك|كريم/.test(h.n) ? (kindOf(h) === 'hair' ? 'hairmask' : 'mask') : /رطب/.test(h.n) ? (kindOf(h) === 'skin' ? 'cream' : 'lotion') : h.mix ? 'mix' : { hair: 'hairmask', skin: 'cream', body: 'lotion' }[kindOf(h)]);

const bowl = (ing, { brew = 0, mini } = {}) => {
  const h = ing.length ? Math.min(15, 44 / ing.length) : 0, y = 70 - (brew === 1 ? 20 : 34), c = tint(ing[0] || ''), id = mini ? 'czbm' : 'czb';
  return `<svg class="cz-bowl${mini ? ' mini' : ''}" viewBox="0 0 120 80" aria-hidden="true"><clipPath id="${id}"><path d="M12 24h96c0 30-19 47-48 47S12 54 12 24z"/></clipPath><g clip-path="url(#${id})">${brew ? `<g class="cz-rise" data-k="b${brew}"><path d="M8 ${y + 2}q13-5 26 0t26 0 26 0 26 0v60H8z" fill="${c}"/></g>${[34, 52, 70, 84].map((x, k) => `<circle class="cz-bub" style="animation-delay:${k * .5}s" cx="${x}" cy="66" r="${2 + k % 2}" fill="#fff8"/>`).join('')}` : ing.map((x, i) => `<rect class="cz-lay" data-k="${E(x)}" x="8" y="${70 - h * (i + 1)}" width="104" height="${h + 1}" fill="${tint(x)}"/>`).join('')}</g><path class="cz-rim" d="M12 24h96c0 30-19 47-48 47S12 54 12 24zM42 71h36"/></svg>`;
};
const careDoc = id => ({ ...Store.get('h-' + id), id });
const EV = [[1, 'كل أسبوع'], [2, 'كل أسبوعين'], [4, 'كل شهر']];
const UNIT = ['ملعقة', 'كوب', 'مل', 'قرام', 'حبة'], unitOf = x => /بيض|ليمون|خيار|أفوكادو/.test(x) ? 'حبة' : /^ماء|شاي/.test(x) ? 'كوب' : 'ملعقة';
/* amt: { المكوّن: { q الكمية، u الوحدة } } داخل mix */
const amtT = a => !a || !a.q ? '' : a.u === 'مل' || a.u === 'قرام' ? n(a.q) + ' ' + a.u : a.q === .5 ? 'نص ' + a.u : a.q === 1 ? a.u : a.q === 2 ? { ملعقة: 'ملعقتين', كوب: 'كوبين', حبة: 'حبتين' }[a.u] : n(a.q) + ' ' + (Number.isInteger(a.q) && a.q < 11 ? { ملعقة: 'ملاعق', كوب: 'أكواب', حبة: 'حبات' }[a.u] : a.u);
const numIn = v => { const x = parseFloat(String(v).replace(/[٠-٩]/g, c => '٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/[٫,،]/g, '.')); return x > 0 ? Math.min(9999, Math.round(x * 100) / 100) : 0; };
const LEAD = [[0, 'تحضيرها بنفس اليوم'], [1, 'تحضيرها قبل بيوم'], [2, 'تحضيرها قبل بيومين']];
const dateText = k => fmt(k, { weekday: 'long', day: 'numeric', month: 'long' });
const careWhen = h => [h.ev > 1 ? EV.find(e => e[0] === h.ev)[1] : '', daysText(h)].filter(Boolean).join('، ');
const csteps = t => (t || '').split('\n').map(s => s.trim()).filter(Boolean);
/* أول مرة: أقرب يوم من أيامها يمدي تحضرين قبله، و sh يأخرها أسبوع أسبوع */
const nthOf = k => { const x = Math.ceil(D(k).getDate() / 7); return x > 4 ? 1 : x; };
const careRep = d => { const l = d.mix ? d.lead : 0, near = r => { for (let i = l; i < 80; i++) { const k = add(today(), i); if (d.days.includes(D(k).getDay()) && evOk(r, k)) return k; } }; if (!d.days.length) return {}; const b = near({}), r = { ev: d.ev, wk: d.ev === 2 ? add(weekOf(b), d.sh * 7) : null, nth: d.ev === 4 ? (nthOf(b) - 1 + d.sh) % 4 + 1 : null }; return { ...r, base: b, first: near(r) }; };
const careDraft = (id, x) => {
  if (id === 'new') return { ck: x.ck, ic: x.ic || null, n: x.n || '', days: x.days.length === 7 ? [] : [...x.days], all: x.days.length === 7, ev: x.ev || 1, sh: 0, mix: !!x.ing, ing: [...(x.ing || [])], how: x.how || '', lead: x.lead || 0, seen: [...(x.ing || [])], amt: {} };
  const h = careDoc(id), d = { ck: kindOf(h), ic: h.ic || null, n: h.n, days: [...(h.days || [])], all: !(h.days || []).length, ev: h.ev || 1, sh: 0, mix: !!h.mix, ing: [...(h.mix?.ing || [])], how: h.mix?.how || '', lead: h.lead || 0, seen: [...(h.mix?.ing || [])], amt: JSON.parse(JSON.stringify(h.mix?.amt || {})) };
  if (d.ev > 1 && d.days.length) { const b = careRep(d).base; d.sh = d.ev === 4 ? (h.nth - nthOf(b) + 4) % 4 : Math.abs(Math.round((D(h.wk) - D(weekOf(b))) / 6048e5) % 2); }
  return d;
};
const mine = () => habits().filter(h => h.sec === 'care' && !h.off && !h.of);
const cchip = (a, t, on) => `<button type="button" class="chip" data-a="${a}" aria-pressed="${!!on}">${t}</button>`;
const cdot = k => `<span class="cz-o">${pics(k)}</span>`;
const shelf = ck => {
  const has = new Set(mine().map(h => h.n)), tile = (x, i) => `<button type="button" class="cz-t" data-a="cpick|${i}"${has.has(x.n) ? ' disabled' : ''}>${cdot(x.ic)}<span>${x.n}</span>${has.has(x.n) ? `<i class="cz-has">${I('check')}</i>` : ''}</button>`;
  const l = SHELF.map((x, i) => [x, i]).filter(([x]) => x.ck === ck), grid = (mix, own) => `<div class="cz-g">${l.filter(([x]) => !!x.ing === mix).map(a => tile(...a)).join('')}<button type="button" class="cz-t" data-a="cown|${mix ? 1 : ''}"><span class="cz-o">${I('plus')}</span><span>${own}</span></button></div>`;
  return `<div class="sh cf">${top('وش تضيفين؟')}<div class="seg">${Object.entries(CK).map(([v, t]) => `<button type="button" data-a="cck|${v}" aria-pressed="${ck === v}">${t}</button>`).join('')}</div>${grid(false, 'شي ثاني')}<h3>خلطات</h3>${grid(true, 'خلطتي')}</div>`;
};
/* البحث: ١٢ رسمة بس مهما كثرت المكونات، اللي تستخدمه أكثر أول، والاسم الجديد يطلع برسمة نوعه */
const cplain = t => t.replace(/[\u064B-\u0652]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').trim();
const csug = (d, q) => {
  const c = {}; for (const h of Store.list('h-')) if (h.mix && h.sec === 'care') for (const x of h.mix.ing || []) c[x] = (c[x] || 0) + (h.ck === d.ck ? 100 : 1);
  const mineI = Object.keys(c).sort((a, b) => c[b] - c[a]), all = [...new Set([...mineI.filter(x => c[x] >= 100), ...CBASE, ...d.seen, ...CING[d.ck], ...mineI, ...Object.values(CING).flat(), ...CHERB])];
  const t = q.trim(), hit = x => cplain(x + ' ' + ((HERBL.find(h => h[0] === x) || [])[1] || '')).includes(cplain(t)), near = x => { const a = cplain(x), b = cplain(t); return a === b ? 0 : a.startsWith(b) ? 1 : a.includes(' ' + b) ? 2 : 3; }, l = t ? all.filter(hit).sort((a, b) => near(a) - near(b)).slice(0, 8) : [], tile = x => `<button type="button" class="cz-t${d.ing.includes(x) ? ' on' : ''}" data-a="cing|${E(x)}">${cdot(ingPic(x))}<span>${E(x)}</span></button>`;
  return l.map(tile).join('') + (t && !l.some(x => cplain(x) === cplain(t)) ? tile(t.replace(/\|/g, ' ')) : '');
};
document.addEventListener('input', e => { if (e.target.id === 'c-ing') $('sheet').querySelector('.cz-sg').innerHTML = csug(S.sheet.d, e.target.value); });
const careForm = id => {
  const nu = id === 'new', d = S.sheet.d ||= nu ? null : careDraft(id);
  if (!d) return shelf(S.cshelf || S.cpart || 'hair');
  const first = d.all ? null : careRep(d).first, me = picOf({ ...d, n: d.n || '' }), pd = d.mix && d.lead && !d.all ? d.days.map(x => (x - d.lead + 7) % 7) : [];
  const pill = (id, t, l, v) => `<label class="cz-pk"><span>${l.find(x => x[0] === v)[1]}</span>${I('next')}<select id="${id}" aria-label="${t}">${l.map(x => `<option value="${x[0]}"${x[0] === v ? ' selected' : ''}>${x[1]}</option>`).join('')}</select></label>`;
  const back = (t, f) => `<div class="hline"><button type="button" class="ib flat" data-a="cview|" aria-label="رجوع">${I('next', 'flip')}</button><h2 class="grow" id="sheetTitle">${t}</h2></div>`;
  if (d.vw === 'find') return `<div class="sh cf cz-find">${back('المكونات')}<label class="cz-q">${I('find')}<input id="c-ing" data-free maxlength="40" placeholder="اكتبي مكوّن أو عشبة" aria-label="بحث عن مكوّن" enterkeyhint="search" autocomplete="off"></label><div class="cz-g cz-sg">${csug(d, '')}</div></div>`;
  if (d.vw === 'how') return `<div class="sh cf">${back('الطريقة')}<textarea id="c-how" data-free rows="4" placeholder="كل سطر خطوة" aria-label="الطريقة">${E(d.how)}</textarea><button type="button" class="btn main" data-a="cview|">تم</button></div>`;
  const sel = d.sel && d.ing.includes(d.sel) ? d.sel : null, am = sel && (d.amt[sel] || { q: 0, u: unitOf(sel) }), hs = csteps(d.how).length;
  return `<form class="sh cf" data-f="care">${top(nu ? 'إضافة على ' + CK[d.ck] : 'تعديل')}
  <div class="cz-nm">${nu ? `<button type="button" class="ib flat" data-a="cback0" aria-label="رجوع">${I('next', 'flip')}</button>` : ''}<span data-fly>${cdot(me)}</span><input id="c-n" data-free maxlength="40" value="${E(d.n)}" placeholder="اكتبي اسمها" aria-label="الاسم" enterkeyhint="done"></div>
  ${d.mix ? `<div class="cz-bw">${bowl(d.ing)}</div>
  <div class="cz-sl"><button type="button" class="cz-t cz-fi" data-a="cview|find" aria-label="بحث عن مكوّن"><span class="cz-o">${I('find')}</span><span>مكوّن</span></button>${d.ing.map(x => `<button type="button" class="cz-t${x === sel ? ' on' : ''}" data-k="${E(x)}" data-a="csel|${E(x)}" aria-pressed="${x === sel}">${cdot(ingPic(x))}<span>${E(x)}</span><b>${amtT(d.amt[x])}</b></button>`).join('')}</div>
  ${sel ? `<div class="cz-am" data-k="am-${E(sel)}"><button type="button" class="ib flat" data-a="cdel" aria-label="شيلي ${E(sel)}">${I('trash')}</button><div class="cz-st"><button type="button" data-a="cq|-1" aria-label="أقل">${I('minus')}</button><input id="c-q" value="${am.q ? n(am.q, 2) : ''}" placeholder="كم" inputmode="decimal" maxlength="6" aria-label="كمية ${E(sel)}" enterkeyhint="done"><button type="button" data-a="cq|1" aria-label="أكثر">${I('plus')}</button></div>${pillU(am.u)}</div>` : ''}` : ''}
  <div class="cz-wk">${WD.map((w, i) => { const on = d.all || d.days.includes(i), pr = !on && pd.includes(i); return `<button type="button" class="${pr ? 'pr' : ''}" data-a="cday|${i}" aria-pressed="${on}" aria-label="${w}${pr ? '، تحضير' : ''}"><i>${on ? pics(me) : pr ? pics('mix') : ''}</i><span>${['أحد', 'اثنين', 'ثلاثا', 'أربعا', 'خميس', 'جمعة', 'سبت'][i]}</span></button>`; }).join('')}</div>
  <div class="cz-pks">${d.all ? '<span class="mut sm">كل يوم</span>' : pill('c-ev', 'التكرار', EV, d.ev)}${d.mix && !d.all ? pill('c-lead', 'التحضير', LEAD, d.lead) : ''}${d.mix ? `<button type="button" class="cz-pk" data-a="cview|how"><span>${hs ? cnt(hs, 'خطوة', 'خطوتين', 'خطوات', 'خطوة') : 'الطريقة'}</span>${I('next')}</button>` : ''}${first && d.ev > 1 ? `<button type="button" class="cz-pk" data-a="cshift" aria-label="أول مرة ${dateText(first)}، اضغطي للأسبوع اللي بعده"><span>من ${fmt(first, { day: 'numeric', month: 'long' })}</span>${I('next')}</button>` : ''}</div>
  <button class="btn main">${nu ? 'إضافة' : 'حفظ'}</button>${nu ? '' : '<button type="button" class="btn link cz-off" data-a="offHabit">إيقافها</button>'}</form>`;
};
const pillU = u => `<label class="cz-pk"><span>${u}</span>${I('next')}<select id="c-u" aria-label="الوحدة">${UNIT.map(x => `<option${x === u ? ' selected' : ''}>${x}</option>`).join('')}</select></label>`;
{ const old = sheets.habit; sheets.habit = (id, s, g) => (id === 'new' ? s === 'care' : careDoc(id).sec === 'care') ? careForm(id) : old(id, s, g); }
/* ---- الحركة ---- */
const still = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
const mid = el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
const layer = () => $('sheet').open ? $('sheet') : document.body;
const fly = (a, html, to) => {
  if (!a || !to || still()) return; const b = mid(to), e = document.createElement('span'), at = (x, y, s) => `translate(${x - 20}px,${y - 20}px) scale(${s})`;
  e.className = 'cz-fly'; e.innerHTML = html; layer().append(e);
  e.animate([{ transform: at(...a, 1) }, { transform: at((a[0] + b[0]) / 2, Math.min(a[1], b[1]) - 50, 1.15), offset: .5 }, { transform: at(...b, .6) }], { duration: 520, easing: 'ease-in-out' }).onfinish = () => { e.remove(); to.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.22)' }, { transform: 'scale(1)' }], { duration: 260 }); };
};
const burst = el => {
  if (!el || still()) return; const [x, y] = mid(el);
  for (let k = 0; k < 9; k++) { const e = document.createElement('i'), a = k * .7; e.className = 'cz-sp'; e.style.cssText = `left:${x - 3}px;top:${y - 3}px;background:var(${k % 3 ? '--care' : '--moon'})`; document.body.append(e); e.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${Math.cos(a) * 36}px,${Math.sin(a) * 36}px) scale(.3)`, opacity: 0 }], { duration: 620, easing: 'ease-out' }).onfinish = () => e.remove(); }
  el.animate([{ transform: 'scale(.8)' }, { transform: 'scale(1.18)' }, { transform: 'scale(1)' }], { duration: 320, easing: 'ease-out' });
};
const petals = () => { if (still()) return; for (let k = 0; k < 14; k++) { const e = document.createElement('i'); e.className = 'cz-sp cz-petal'; e.style.left = 6 + k * 6.6 + '%'; document.body.append(e); e.animate([{ transform: 'translateY(-20px)', opacity: 0 }, { opacity: 1, offset: .15 }, { transform: `translate(${k % 2 ? 30 : -30}px,${innerHeight * .7}px) rotate(${200 + k * 30}deg)`, opacity: 0 }], { duration: 2200 + k * 90, delay: k % 5 * 130, fill: 'backwards', easing: 'ease-in' }).onfinish = () => e.remove(); } };
const soon = fn => requestAnimationFrame(fn), pressed = a => { const b = [...$('sheet').querySelectorAll('[data-a]')].find(e => e.dataset.a === a); return b && mid(b); };
const dropIn = (t, a) => soon(() => fly(a, `<b class="cz-drop" style="background:${tint(t)}"></b>`, $('sheet').querySelector('.cz-bowl')));
/* المكتوب في الخانات ينحفظ في المسودة قبل كل ضغطة */
const cedit = fn => { const d = S.sheet.d; if ($('c-n')) d.n = $('c-n').value; if ($('c-how')) d.how = $('c-how').value; if ($('c-q') && d.sel) { const q = numIn($('c-q').value); d.amt[d.sel] = { u: unitOf(d.sel), ...d.amt[d.sel], q }; } $('sheet').querySelector('.err')?.remove(); fn(d); redrawSheet(); };
const fresh = d => { S.sheet.d = d; const el = $('sheet'); el.innerHTML = sheets[S.sheet.a[0]](...S.sheet.a.slice(1)); el.scrollTop = 0; };
{ const go = act.go; act.go = v => { S.cpart = null; go(v); }; }
Object.assign(act, {
  cpart(v) { S.cpart = v || null; S.cshelf = null; scrollTo(0, 0); },
  cck(v) { S.cshelf = v; redrawSheet(); },
  cpick(i) { fresh(careDraft('new', SHELF[i])); },
  cown(m) { fresh(careDraft('new', { ck: S.cshelf || S.cpart || 'hair', days: [], ...(m ? { ing: [] } : {}) })); $('c-n').focus({ preventScroll: true }); },
  cback0() { fresh(null); },
  cview(v) { cedit(d => { d.vw = v || null; }); $('sheet').scrollTop = 0; if (v === 'find') $('c-ing').focus({ preventScroll: true }); },
  csel(t) { cedit(d => { d.sel = d.sel === t ? null : t; }); },
  cdel() { cedit(d => { d.ing = d.ing.filter(x => x !== d.sel); d.amt[d.sel] = null; d.sel = null; }); },
  cq(x) { cedit(d => { const a = d.amt[d.sel] || { q: 0, u: unitOf(d.sel) }, st = ['مل', 'قرام'].includes(a.u) ? 10 : a.q < 1 || (a.q === 1 && x < 0) ? .5 : 1; d.amt[d.sel] = { ...a, q: Math.max(0, Math.round((a.q + x * st) * 100) / 100) }; }); },
  cday(i) { let on; cedit(d => { if (d.all) { d.all = false; d.days = [...W7]; } const x = d.days.indexOf(+i); on = x < 0; on ? d.days.push(+i) : d.days.splice(x, 1); if (d.days.length === 7) { d.all = true; d.days = []; d.ev = 1; d.lead = 0; } }); if (on && !still()) $('sheet').querySelector(`[data-a="cday|${i}"] i`).animate([{ transform: 'scale(.7)', boxShadow: '0 0 0 0 #e6b0d8' }, { transform: 'scale(1.15)', boxShadow: '0 0 0 9px #e6b0d800' }, { transform: 'scale(1)' }], { duration: 340 }); },
  cshift: () => cedit(d => { d.sh = (d.sh + 1) % d.ev; }),
  cing(t) { const a = pressed('cing|' + t); let on; document.activeElement?.blur?.(); cedit(d => { on = !d.ing.includes(t); if (on) d.ing.push(t); if (!d.seen.includes(t)) d.seen.push(t); d.sel = t; d.vw = null; }); $('sheet').scrollTop = 0; if (on) dropIn(t, a); soon(() => $('sheet').querySelector('.cz-sl .on')?.scrollIntoView({ block: 'nearest', inline: 'center' })); },
  mixTick(x) { const d = S.sheet.d ||= {}, a = pressed('mixTick|' + x); d[x] = !d[x]; redrawSheet(); if (d[x] && x[0] === 'i') { const id = S.sheet.a[1]; dropIn(careDoc(id.replace(/_p$/, '')).mix.ing[+x.slice(1)], a); } },
  cdid(id, d) { const on = !didOn({ id }, d); dset(d, { h: { [id]: on } }); redrawSheet(); render(); toast(on ? 'انحسبت ' + dateText(d) : 'انشالت من ' + dateText(d)); },
  mixDone(id) { closeSheet(); act.chab(id); },
  chab(id) {
    const on = !didOn({ id }, cd()); act.hab(id); if (!on) return;
    soon(() => { const el = document.querySelector(`main [data-i="${id}"]`); burst(el); const l = careDue(cd()); if (el && l.length && l.every(h => didOn(h, cd()))) petals(); });
  },
  cback(x) { S.cback = Math.max(0, (S.cback || 0) + +x); },
});
document.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing && ['c-ing', 'c-n', 'c-q'].includes(e.target.id)) { e.preventDefault(); if (e.target.id === 'c-ing') { const t = e.target.value.trim(), l = [...$('sheet').querySelectorAll('.cz-sg .cz-t')]; if (t && l.length) act.cing((l.find(b => cplain(b.dataset.a.slice(5)) === cplain(t)) || l[0]).dataset.a.slice(5)); } else { e.target.blur(); if (e.target.id === 'c-q') cedit(() => {}); } } });
forms.care = () => {
  const id = S.sheet.a[1], g = S.sheet.a[3], d = S.sheet.d; if (!d || !$('c-n')) return; cedit(() => {});
  const nm = d.n.trim(), err = (el, t) => { el.insertAdjacentHTML('afterend', `<p class="err" role="alert">${t}</p>`); el.scrollIntoView({ block: 'center' }); };
  if (!nm) return err($('sheet').querySelector('.cz-nm'), 'اكتبي اسمها'); if (!d.all && !d.days.length) return err($('sheet').querySelector('.cz-wk'), 'اختاري اليوم');
  const r = d.all ? {} : careRep(d), key = id === 'new' ? uid('h') : 'h-' + id, ic = d.ic || null, from = mid($('sheet').querySelector('[data-fly]'));
  Store.edit(key, { n: nm, sec: 'care', ck: d.ck, ic, days: d.all ? [] : [...d.days].sort(), ev: d.all ? 1 : d.ev, wk: r.wk || null, nth: r.nth || null, mix: d.mix ? { ing: d.ing, how: d.how.trim(), amt: Object.fromEntries(Object.entries(d.amt).map(([k, a]) => [k, a?.q && d.ing.includes(k) ? a : null])) } : null, lead: d.mix && !d.all ? d.lead : 0, ...(id === 'new' ? { from: today(), o: Date.now(), ...(g ? { g } : {}) } : {}) });
  closeSheet(); if (id !== 'new') return toast('انحفظت');
  if (S.v === 'care') { S.cpart = d.ck; scrollTo(0, 0); } toast('انضافت');
  soon(() => soon(() => { const el = document.querySelector(`main [data-i="${key.slice(2)}"]`); fly(from, `<b class="cz-o">${pics(picOf({ ...d, n: nm }))}</b>`, el); }));
};
/* العدد: كم مرة سويتي كل وحدة خلال يوم أو أسبوع أو شهر، والأسهم ترجع للي قبل، والسحب يغير المدة */
const didOn = (h, k) => !!(day(k).h || {})[h.id];
const PER = { d: 'يوم', w: 'أسبوع', m: 'شهر' };
const perDays = (u, back) => { const t = today(); if (u === 'm') { const a = K(new Date(+t.slice(0, 4), +t.slice(5, 7) - 1 - back, 1, 12)), len = new Date(+a.slice(0, 4), +a.slice(5, 7), 0).getDate(); return Array.from({ length: len }, (_, i) => add(a, i)); } return u === 'd' ? [add(t, -back)] : W7.map(i => add(weekOf(t), i - 7 * back)); };
const perName = (u, back, ks) => u === 'd' ? ['اليوم', 'أمس'][back] || dateText(ks[0]) : u === 'w' ? ['هالأسبوع', 'الأسبوع الماضي'][back] || 'أسبوع ' + fmt(ks[0], { day: 'numeric', month: 'long' }) : back ? fmt(ks[0], { month: 'long', year: 'numeric' }) : 'هالشهر';
const tally = (h, ks) => { const done = ks.filter(k => didOn(h, k)).length; return { done, of: Math.max(done, ks.filter(k => active(k, [h]).length).length) }; };
const timesT = c => c === 0 ? 'ولا مرة' : c === 1 ? 'مرة' : c === 2 ? 'مرتين' : n(c) + (c < 11 ? ' مرات' : ' مرة');
const lastDid = h => { for (let i = 0, k = today(); i < 400 && k >= add(h.from || k, -400); i++, k = add(k, -1)) if (didOn(h, k)) return k; return null; };
const lastText = h => { const l = lastDid(h); return l ? 'آخر مرة ' + (l === today() ? 'اليوم' : l === add(today(), -1) ? 'أمس' : fmt(l, { day: 'numeric', month: 'long' })) : ''; };
const setPer = u => { S.cper = u; S.cback = 0; render(); };
document.addEventListener('change', e => { const v = e.target.value; if (e.target.id === 'c-per') setPer(v); if (e.target.id === 'c-ev') cedit(d => { d.ev = +v; d.sh = 0; }); if (e.target.id === 'c-lead') cedit(d => { d.lead = +v; }); if (e.target.id === 'c-u') cedit(d => { d.amt[d.sel] = { q: 0, ...d.amt[d.sel], u: v }; }); if (e.target.id === 'c-q') cedit(() => {}); });
let swx = null, swy = 0;
document.addEventListener('touchstart', e => { swx = e.touches.length === 1 && e.target.closest('[data-sw]') ? e.touches[0].clientX : null; swy = e.touches[0].clientY; }, { passive: true });
document.addEventListener('touchend', e => { if (swx === null) return; const t = e.changedTouches[0], dx = t.clientX - swx, l = ['d', 'w', 'm'], k = l.indexOf(S.cper || 'w') + (dx > 0 ? 1 : -1); swx = null; if (Math.abs(dx) > 50 && Math.abs(t.clientY - swy) < 40 && l[k]) setPer(l[k]); }, { passive: true });
/* خلطة تحضرت وما انحطت بيومها: تنتظر ٣ أيام بعده، أو لين يجي تحضيرها الجاي. تتسجل باليوم اللي انحطت فيه فعلاً */
const waits = (h, k) => {
  if (!h.lead || !h.mix || h.off || active(k, [h]).length) return false;
  for (let i = 1; i <= 3; i++) { const s = add(k, -i); if (!active(s, [h]).length) continue; let ready = false; for (let j = add(s, -h.lead); j <= k; j = add(j, 1)) { if (didOn({ id: h.id + '_p' }, j)) ready = true; if (j < k && ready && didOn(h, j)) return false; if (j > s && active(add(j, h.lead), [h]).length) return false; } return ready; }
  return false;
};
/* اللي طلعت بغير يومها: تنتظر، أو سوتها هاليوم */
const careLate = k => { const a = active(k); return mine().filter(h => !a.some(x => x.id === h.id) && (didOn(h, k) || waits(h, k))); };
/* التخمير: من لحظة ما تعلّم على التحضير إلى يوم الاستخدام. ١ تتخمر، ٢ جاهزة */
const brewing = (h, k) => { if (!h.lead || !h.mix || didOn(h, k)) return 0; if (waits(h, k)) return Array.from({ length: h.lead }, (_, i) => add(k, -i)).some(d => didOn({ id: h.id + '_p' }, d)) ? 1 : 2; for (let j = 0; j <= h.lead; j++) if (didOn({ id: h.id + '_p' }, add(k, -j)) && active(add(k, h.lead - j), [h]).length) return j === h.lead ? 2 : 1; return 0; };
const brewT = ['', 'تتخمر', 'تخمرت وجاهزة'];
const careDue = k => { const a = active(k); return habits().filter(h => h.sec === 'care' && (a.some(x => x.id === h.id) || (!h.off && (didOn(h, k) || waits(h, k))))); };
const crow = (h, k, sub = '', end = '') => { const p = h.p || h, b = brewing(p, k), on = didOn(h, k); return `<div class="cz-r" data-k="${h.id}"><span class="cz-o${on && !b ? ' y' : ''}" data-i="${h.id}">${b ? bowl(p.mix.ing, { brew: b, mini: 1 }) : pics(h.of ? 'mix' : picOf(h))}</span><button class="cz-tx" data-a="sheet|mix|${h.id}"><span>${E(h.n)}</span>${b ? `<span class="mut sm">${brewT[b]}</span>` : ''}${sub}</button>${end}<button class="cz-ck" data-a="chab|${h.id}" aria-pressed="${on}" aria-label="${E(h.n)}"><i>${I('check')}</i></button></div>`; };
/* سوتها بيوم ثاني؟ تضغط اليوم الصح، وتضغطه مرة ثانية يروح */
const dayRow = (id, k) => { const l = Array.from({ length: 8 }, (_, i) => add(today(), i - 7)).filter(d => d !== k).slice(-7); return `<div class="cz-dd"><p class="mut sm">${id.endsWith('_p') ? 'حضّرتيها' : 'سويتيها'} بيوم ثاني؟</p><div>${l.map(d => { const on = didOn({ id }, d); return `<button type="button" data-a="cdid|${id}|${d}" aria-pressed="${on}" aria-label="${dateText(d)}"><i>${on ? I('check') : n(D(d).getDate())}</i><span>${WD[D(d).getDay()].replace(/^ال/, '')}</span></button>`; }).join('')}</div></div>`; };
/* نافذة الوحدة: الوعاء يتعبى مع كل مكوّن تعلّمين عليه، وتنفع تسجلينها حتى لو مو يومها */
sheets.mix = id => {
  const h = habits().find(x => x.id === id) || {}, m = careDoc(h.of || id), x = m.mix || { ing: [] }, d = S.sheet.d || {}, how = csteps(x.how), k = cd(), on = didOn({ id }, k), b = h.of ? 0 : brewing(m, k);
  const step = (a, t) => `<button class="mstep" data-a="mixTick|${a}" aria-pressed="${!!d[a]}" style="--c:var(--care)"><span class="lb"><span>${I('check')}</span></span><span>${E(t)}</span></button>`;
  return `<div class="sh cf">${top(E(h.n || m.n))}<p class="mut sm">${[careWhen(m), h.of ? '' : lastText(m)].filter(Boolean).join('، ')}</p>${m.mix ? `<div class="cz-bw">${b ? bowl(x.ing, { brew: b }) + `<p class="mut sm">${brewT[b]}</p>` : bowl(x.ing.filter((_, i) => d['i' + i]))}</div>` : `<div class="cz-bw"><span class="cz-big">${pics(picOf(m))}</span></div>`}${x.ing.length ? `<div class="cz-sl">${x.ing.map((t, i) => `<button class="cz-t${d['i' + i] ? ' on' : ''}" data-a="mixTick|i${i}" aria-pressed="${!!d['i' + i]}">${cdot(ingPic(t))}<span>${E(t)}</span><b>${amtT((x.amt || {})[t])}</b></button>`).join('')}</div>` : ''}${how.length ? `<div class="cg"><h3>الطريقة</h3><div>${how.map((t, i) => step('s' + i, t)).join('')}</div></div>` : ''}${h.of ? '' : `<div class="cz-n">${['d', 'w', 'm'].map(u => { const ks = perDays(u, 0); return `<span>${perName(u, 0, ks)}<b>${timesT(tally(m, ks).done)}</b></span>`; }).join('')}</div>`}${k > today() ? '' : on ? `<button class="btn" data-a="mixDone|${id}">شيلي علامة ${k === today() ? 'اليوم' : dateText(k)}</button>` : `<button class="btn main" data-a="mixDone|${id}">${h.of ? 'حضّرتها' : 'سويتها'} ${k === today() ? 'اليوم' : dateText(k)}</button>`}${dayRow(id, k)}<button class="btn link" data-a="sheet|habit|${m.id}">تعديل</button></div>`;
};
page.care = () => {
  const k = cd(), p = S.cpart, l = careDue(k), done = l.filter(h => didOn(h, k)).length, back = backToday();
  if (p) {
    const u = S.cper || 'w', bk = S.cback || 0, ks = perDays(u, bk), hs = mine().filter(h => kindOf(h) === p);
    return `<header class="head cz-h"><button class="ib flat" data-a="cpart|" aria-label="رجوع">${I('next', 'flip')}</button><span class="cz-pt">${CART[p]}</span><h1 class="grow">${CK[p]}</h1><button class="ib flat cz-add" data-a="sheet|habit|new|care" aria-label="إضافة على ${CK[p]}">${I('plus')}</button></header>${back}${!hs.length ? `<button class="cz-e" data-a="sheet|habit|new|care"><span class="cz-o">${I('plus')}</span>ضيفي أول وحدة</button>` : `<div data-sw><div class="cz-per"><button class="ib flat" data-a="cback|1" aria-label="اللي قبل">${I('next', 'flip')}</button><label><span>${perName(u, bk, ks)}</span>${I('next')}<select id="c-per" aria-label="المدة">${Object.entries(PER).map(([v, t]) => `<option value="${v}"${v === u ? ' selected' : ''}>${t}</option>`).join('')}</select><span class="cz-pg">${['d', 'w', 'm'].map(v => `<i class="${v === u ? 'on' : ''}"></i>`).join('')}</span></label><button class="ib flat" data-a="cback|-1" aria-label="اللي بعد"${bk ? '' : ' disabled'}>${I('next')}</button></div>
    <section class="card cz-l">${hs.map(h => { const c = tally(h, ks); return crow(h, k, `<span class="cz-ps" aria-hidden="true">${Array.from({ length: c.of }, (_, i) => `<i class="${i < c.done ? 'y' : ''}" style="--k:${i}"></i>`).join('')}</span>`, `<b class="cz-c">${timesT(c.done)}</b>`); }).join('')}</section></div>`}`;
  }
  const fin = l.length && done === l.length, any = mine().length;
  return segLife() + `<div class="cz-top"><div><h1>${fin ? 'نعيمًا' : 'وقتك لك'}</h1><p class="mut">${k !== today() ? dayName() : fin ? 'خلصتي دلال اليوم' : done ? 'دلالك ماشي حلو' : D(k).getDay() === 5 ? 'جمعة هادية ودلال' : D(k).getDay() === 4 ? 'ليلة الجمعة، دللي نفسك' : 'لحظة هادية لك'}</p>${back}</div>${cscene(l.length ? done / l.length : 0)}</div>
  <div class="cz-p">${Object.entries(CK).map(([v, t]) => { const q = l.filter(h => kindOf(h.p || h) === v), f = q.length ? q.filter(h => didOn(h, k)).length / q.length : 0; return `<button data-a="cpart|${v}"><span class="cz-ring" style="--p:${f * 100}%">${CART[v]}</span>${t}</button>`; }).join('')}</div>
  ${l.length ? `<section class="card cz-l">${l.map(h => crow(h, k)).join('')}</section>` : `<p class="cz-no mut">${any ? 'اليوم راحة، استمتعي' : 'اختاري وحدة وضيفي أول شي تحبينه'}</p>`}`;
};

/* ---------- أذكاري: كل ذكر بوقته، بدون رقم مطلوب ----------
   zikr {items:{id:{n الاسم, w وقته (r قبل الشروق، a طول اليوم، g قبل الغروب، n آخر الليل), o}}, ch:{رقم القناة: id}} قنوات خاتم التسبيح
   وداخل يوم d-*: zk:{id:عدد} و zd:{id:true} قلته بدون عدد. أي عدد يكفي عشان ينحسب اليوم */
ICON.ring = '<circle cx="12" cy="14" r="6.500"/><rect x="8" y="3" width="8" height="6" rx="2"/><path d="M10.500 6h3"/>';
ICON.up = '<path d="M4 16.500l5.500-5.500 3.500 3.500L20 7.500M14.500 7.500H20V13"/>';
ICON.beads = '<circle cx="12" cy="3.800" r="1.600"/><circle cx="17" cy="5.800" r="1.600"/><circle cx="19" cy="10.500" r="1.600"/><circle cx="17" cy="15" r="1.600"/><circle cx="12" cy="17" r="1.600"/><circle cx="7" cy="15" r="1.600"/><circle cx="5" cy="10.500" r="1.600"/><circle cx="7" cy="5.800" r="1.600"/><path d="M12 18.600V22"/>';
const ZW = { n: 'آخر الليل', r: 'قبل الشروق', a: 'طول اليوم', g: 'قبل الغروب' };
/* الجاهز: [الاسم، أوقاته] */
const ZREADY = [['الباقيات الصالحات', ['r', 'g']], ['دعاء ذي النون', ['r', 'g']], ['تاج الذكر', ['a']], ['الصلاة على النبي ﷺ', ['a']], ['الحوقلة', ['a']], ['الاستغفار', ['n']]];
/* أول مرة: القائمة جاهزة بترتيب قنوات الخاتم. تنكتب مرة وحدة بس، وبعدها كلها للتعديل */
const zSeed = () => {
  if (Store.has('zikr')) return;
  const l = [['الاستغفار', 'n'], ['تاج الذكر', 'a'], ['الباقيات الصالحات', 'r'], ['الصلاة على النبي ﷺ', 'a'], ['الصلاة الإبراهيمية', 'a'], ['الحوقلة', 'a'], ['دعاء ذي النون', 'r'], ['الباقيات الصالحات', 'g'], ['دعاء ذي النون', 'g']];
  Store.edit('zikr', { items: Object.fromEntries(l.map(([n, w], i) => ['z-' + (i + 1), { n, w, o: i + 1 }])), ch: Object.fromEntries(l.slice(0, 7).map((_, i) => [i + 1, 'z-' + (i + 1)])) });
};
/* الثلث الأخير بين المغرب والفجر */
const zNow = () => { const h = nowH(), at = prayAt(), rise = 2 * at[1] - at[3], last = at[0] - (at[0] + 24 - at[3]) / 3; return h >= last && h < at[0] ? 'n' : h >= at[0] && h < rise ? 'r' : h >= at[2] && h < at[3] ? 'g' : 'a'; };
const zikrs = () => Object.entries(Store.get('zikr').items || {}).filter(([, x], _, l) => x && !l.some(([i, y]) => y && i === x.into)).map(([id, x]) => ({ id, ...x })).sort((a, b) => a.o - b.o);
/* ذكر مدموج: into يعني عدده ينحسب مع هالذكر، وأيامه القديمة تبقى بمكانها */
const zIn = id => [id, ...Object.entries(Store.get('zikr').items || {}).filter(([, x]) => x && x.into === id).map(([i]) => i)];
const zGot = (id, k) => zIn(id).reduce((a, i) => a + ((day(k).zk || {})[i] || 0), 0), zOn = (id, k) => zGot(id, k) > 0 || zIn(id).some(i => (day(k).zd || {})[i]);
const zPut = (id, v, was) => ({ zk: Object.fromEntries(zIn(id).map(i => [i, i === id ? v : 0])), ...(was ? {} : { zd: Object.fromEntries(zIn(id).map(i => [i, false])) }) });
/* الإبراهيمية من الصلاة على النبي ﷺ: سطر واحد ورقم واحد وقناة وحدة، بدون تفصيل (طلبها: ما تبي تتعلق بالأرقام). مرة وحدة بس، ولو رجعت ضافتها لحالها تبقى */
const zMerge = () => {
  const z = Store.get('zikr'); if (!z.items || z.mg) return;
  const l = zikrs(), to = l.find(x => /الصلاة على النبي/.test(x.n)), from = l.filter(x => x !== to && /الإبراهيمية|الابراهيمية/.test(x.n)), ch = {};
  if (to && from.length) { const c = Object.entries(z.ch || {}), f = c.filter(([, id]) => from.some(x => x.id === id)); f.forEach(([i]) => ch[i] = null); if (f.length && !c.some(([, id]) => id === to.id)) ch[f[0][0]] = to.id; }
  Store.edit('zikr', { mg: 1, ...(to && from.length ? { items: Object.fromEntries(from.map(x => [x.id, { into: to.id }])), ch } : {}) });
};
const z7 = k => Array.from({ length: 7 }, (_, i) => add(k, i - 6));
/* التدرج: أعلى معدل أسبوع كامل (من الأيام اللي قالته فيها، ٣ أيام وأكثر) وزيادة عُشر. يوم قليل ما ينقصه، لأنه ياخذ أعلى أسبوع */
const zNext = (id, k) => {
  let best = 0; for (let w = 1; w <= 16; w++) { const v = Array.from({ length: 7 }, (_, i) => zGot(id, add(weekOf(k), i - 7 * w))).filter(Boolean); if (v.length >= 3) best = Math.max(best, v.reduce((a, b) => a + b, 0) / v.length); }
  const u = best < 100 ? 5 : best < 500 ? 10 : 50; return best ? Math.ceil(Math.max(best * 1.1, best + 1) / u - 1e-9) * u : 0;
};
/* خاتم التسبيح: ثمان قنوات، والرقم المكتوب هو مجموع اليوم من الخاتم */
const ZCH = 8, zCh = () => { const c = Store.get('zikr').ch || {}, ids = zikrs().map(z => z.id); return Object.fromEntries(Object.entries(c).filter(([, id]) => ids.includes(id))); };
/* نفس الذكر بوقتين له قناة وحدة */
const zNum = id => { const l = zikrs(), nm = x => (l.find(z => z.id === x) || {}).n; return (Object.entries(zCh()).find(([, x]) => nm(x) === nm(id)) || [])[0]; };
sheets.zring = () => {
  const ch = zCh(), l = zikrs().filter((z, i, a) => a.findIndex(x => x.n === z.n) === i || Object.values(ch).includes(z.id)), k = cd();
  return `<div class="sh zk">${top('خاتمي')}<div class="zrg">${Array.from({ length: ZCH }, (_, i) => { const c = i + 1, id = ch[c], g = id && zGot(id, k); return `<div class="zr" data-k="${c}"><i class="zc1">${n(c)}</i><select data-zc="${c}" aria-label="ذكر القناة ${n(c)}" class="${id ? '' : 'mut'}"><option value="">اختاري الذكر</option>${l.map(z => `<option value="${z.id}"${z.id === id ? ' selected' : ''}>${E(z.n)}</option>`).join('')}</select><input class="zi" id="zv-${c}" data-zv="${c}" inputmode="numeric" maxlength="6" value="${g ? n(g) : ''}" placeholder="كم؟" enterkeyhint="${c < ZCH ? 'next' : 'done'}" aria-label="عدد القناة ${n(c)}"${id ? '' : ' disabled'}></div>`; }).join('')}</div></div>`;
};
/* محل المسابح: تبدأ ببسطة صغيرة وخيوط وخرز بسيط، والمحل يكبر على مهله لين أفخم الخرز. كل شي يترتب لحاله.
   كل يوم ذكر بخرزة، و٣ زيادة إذا زاد أسبوعها عن اللي قبله. الخرزات تتجمع وتفتحها بنفسها من الجمعة، وما تضيع لو تأخرت.
   الحفظ في zikr: ‏mw {بداية الأسبوع: كم خرزة انفتحت منه} بس، والباقي كله ينحسب منه */
ICON.gift = '<rect x="4" y="11" width="16" height="9.500" rx="1.500"/><path d="M3 7.500h18V11H3zM12 7.500v13M12 7.500C9 7.500 7 6 7.500 4.300 8.200 2.600 11 3.200 12 7.500c1-4.300 3.800-4.900 4.500-3.200C17 6 15 7.500 12 7.500z"/>';
const zSaid = d => new Set([...Object.entries(d.zk || {}), ...Object.entries(d.zd || {})].filter(([, v]) => v).map(([id]) => id)).size;
const ZPLUS = 3, zSun = k => add(k, -D(k).getDay()), zWeek = w => Array.from({ length: 7 }, (_, i) => add(w, i)), zTot = w => zWeek(w).reduce((a, k) => a + Object.values(day(k).zk || {}).reduce((x, y) => x + (y || 0), 0), 0);
const zMore = w => { const x = zTot(add(w, -7)); return x > 0 && zTot(w) > x; }, zEarn = w => zWeek(w).filter(k => zSaid(day(k))).length + (zMore(w) ? ZPLUS : 0);
const zbn = v => v === 1 ? 'خرزة وحدة' : v === 2 ? 'خرزتين' : v <= 10 ? n(v) + ' خرزات' : n(v) + ' خرزة';
/* خامات وخيوط حقيقية من سوق السبح، من الأرخص للأغلى.
   المستويات [المحل، كم خرزة بالمسبحة، لون الخيط، لون العقدة، اسم الخيط]، والخرز [الاسم، المستوى، فاتح، لون، غامق، بيضاوي، النقشة، سطر يعرّف فيه]. الجديد ينضاف بالأخير بس */
const ZL = [['بسطتي الصغيرة', 33, '#e9e2d0', 0, 'خيط قطن'], ['كشكي', 33, '#c79a5b', 0, 'خيط قطن مشمّع'], ['دكاني', 50, '#4fae7c', 0, 'خيط نايلون مجدول'], ['دكاني بالسوق', 50, '#b03a55', 0, 'خيط حرير'], ['محلي المعروف', 100, '#7ec4e6', 0, 'خيط حرير تركي'], ['معرضي', 100, '#c8d2dc', '#ffffff', 'خيط حرير وكركوشة فضة'], ['دار المسابح', 1000, '#e2b64b', '#fff0bd', 'خيط حرير وكركوشة ذهب']];
const ZT = ZL.map(l => [l[0], 0, l[2], l[3]]);
const ZM = [
  ['نوى الزيتون', 0, '#ecd2a4', '#c1935c', '#80582f', 1, 'grain', 'بذرة الزيتون نفسها. خامة بسيطة، بس تاخذ شغل يد طويل.'],
  ['الصندل', 0, '#f0cda6', '#cf9a68', '#925c36', 0, 'grain', 'خشب معروف بريحته، ومن أرخص الخامات.'],
  ['الكوك', 1, '#a8714a', '#6b3f25', '#34190d', 0, '', 'قشرة ثمرة استوائية قوية، وبنّيها يغمق كل ما استعملتيها.'],
  ['البكلايت', 1, '#ffc77d', '#d0702c', '#7c3110', 1, '', 'أول بلاستيك صناعي، من عام ١٩٠٧، ولونه يعتق مع السنين.'],
  ['عين النمر', 2, '#f5c56b', '#9b5f24', '#452409', 0, 'band', 'حجر له لمعة حريرية تتحرك مع الضوء.'],
  ['الفاتوران', 2, '#f0705a', '#a31f28', '#4e0911', 1, '', 'خامة مصبوبة قديمة، تعتق لين تصير حمرا غامقة.'],
  ['العقيق', 3, '#ffb084', '#d4552b', '#7e2410', 0, 'band', 'حجر برتقالي محمر، بارد باليد وأثقل من الخشب.'],
  ['اللازورد', 3, '#7f9cf0', '#2746ad', '#101f5c', 0, 'gold', 'حجر أزرق غامق، ولونه ثابت ما يتغير.'],
  ['الفيروز', 4, '#a9efe8', '#3bb5b4', '#186b78', 0, 'vein', 'حجر أزرق مخضر، ومنه مسابح تتطعم بالفضة.'],
  ['المرجان', 4, '#ff9a84', '#dc3b34', '#841418', 1, '', 'يطلع من البحر، ولونه أحمر زاهي.'],
  ['اللؤلؤ', 5, '#ffffff', '#e9e4ec', '#a8a2b8', 0, '', 'يطلع من البحر، أبيض وله لمعة هادية.'],
  ['اليسر', 5, '#71747f', '#23252d', '#08090c', 1, 'silver', 'المرجان الأسود من البحر الأحمر، ويطعمونه بالفضة.'],
  ['الكهرمان البلطيقي', 6, '#ffe9a0', '#f0a92b', '#a65a08', 1, 'glow', 'صمغ شجر تحجّر من ملايين السنين، خفيف ودافي باليد.'],
  ['الكهرمان الألماني', 6, '#fff6cf', '#f3cf6a', '#b67d1c', 1, 'glow', 'يعدّونه أفضل أنواع الكهرمان.']];
const zAll = () => Object.values(Store.get('zikr').mw || {}).reduce((a, v) => a + (v || 0), 0);
/* أي مسبحة هي فيها الحين: رقمها، وكم خرزة فيها، ومستوى المحل */
const zNow2 = (t = zAll()) => { let i = 0; while (i < ZM.length - 1 && t >= ZL[ZM[i][1]][1]) t -= ZL[ZM[i++][1]][1]; const s = ZM[i][1], n0 = ZL[s][1]; return { b: i, t: s, n: n0, c: Math.min(t, n0), done: i + (t >= n0) }; };
const zGift = () => { const mw = Store.get('zikr').mw || {}; return [...new Set(Store.list('d-').filter(zSaid).map(d => zSun(d.id.slice(2))))].filter(w => today() >= add(w, 5)).map(w => [w, zEarn(w)]).filter(([w, v]) => v > (mw[w] || 0)); }, zNew = () => zGift().reduce((a, [w, v]) => a + v - (Store.get('zikr').mw?.[w] || 0), 0);
const zGrad = () => `<svg class="zdef" aria-hidden="true"><defs>${ZM.map((m, i) => `<radialGradient id="zm${i}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="${m[2]}"/><stop offset=".45" stop-color="${m[3]}"/><stop offset="1" stop-color="${m[4]}"/></radialGradient>`).join('')}<radialGradient id="zlamp"><stop offset="0" stop-color="#ffd98a" stop-opacity=".55"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient><linearGradient id="zsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1a2b"/><stop offset="1" stop-color="#1d3247"/></linearGradient></defs></svg>`;
/* الكركوشة: عقدة وخيوط بلون الخيط */
const zTas = (x, y, t, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})" stroke="${ZT[t][2]}" stroke-width="1.500" stroke-linecap="round" fill="none"><path d="M0 0v5M-1 9l-4 14M-.5 9l-1.800 15M.5 9l1.800 15M1 9l4 14M0 9v15.500"/><rect x="-3" y="4" width="6" height="5" rx="2" fill="${ZT[t][3] || ZT[t][2]}" stroke="none"/></g>`;
/* الخرزة بنقشتها الحقيقية: عروق خشب، خطوط حجر، تطعيم فضة، ولمعة كهرمان */
const zBead = (b, r, cls = '', st = '') => {
  const m = ZM[b], ry = r * (m[5] ? .76 : 1), q = (v => v.toFixed(1)), w = q(Math.max(.4, r * .1));
  const fx = { grain: `<path d="M${q(-r * .7)} ${q(-ry * .3)}Q0 ${q(-ry * .75)} ${q(r * .7)} ${q(-ry * .3)}M${q(-r * .85)} ${q(ry * .15)}Q0 ${q(-ry * .15)} ${q(r * .85)} ${q(ry * .15)}M${q(-r * .6)} ${q(ry * .6)}Q0 ${q(ry * .35)} ${q(r * .6)} ${q(ry * .6)}" stroke="${m[4]}" stroke-opacity=".5"/>`, band: `<path d="M${q(-r * .35)} ${q(-ry * .85)}Q${q(-r * .05)} 0 ${q(-r * .35)} ${q(ry * .85)}M${q(r * .15)} ${q(-ry * .9)}Q${q(r * .45)} 0 ${q(r * .15)} ${q(ry * .9)}" stroke="${m[2]}" stroke-opacity=".75"/>`, vein: `<path d="M${q(-r * .6)} ${q(-ry * .5)}L${q(-r * .1)} ${q(-ry * .05)}L${q(-r * .3)} ${q(ry * .6)}M${q(-r * .1)} ${q(-ry * .05)}L${q(r * .6)} ${q(ry * .25)}" stroke="#4a3a2c" stroke-opacity=".6"/>`, gold: [[-.4, .3], [.3, -.35], [.45, .35], [-.05, .6]].map(([x, y]) => `<circle cx="${q(r * x)}" cy="${q(ry * y)}" r="${w}" fill="#e8c766"/>`).join(''), silver: [[0, 0], [-.5, 0], [.5, 0], [0, -.55], [0, .55]].map(([x, y]) => `<circle cx="${q(r * x)}" cy="${q(ry * y)}" r="${q(r * .12)}" fill="#e6ecf2"/>`).join(''), glow: `<ellipse cx="${q(r * .25)}" cy="${q(ry * .4)}" rx="${q(r * .5)}" ry="${q(ry * .3)}" fill="#fff3b8" fill-opacity=".45"/>` }[m[6]] || '';
  return `<g class="bd ${cls}"${st}><ellipse rx="${q(r)}" ry="${q(ry)}" fill="url(#zm${b})"/><g fill="none" stroke-width="${w}">${fx}</g><ellipse cx="${q(-r * .35)}" cy="${q(-ry * .45)}" rx="${q(r * .22)}" ry="${q(ry * .13)}" fill="#fff" fill-opacity=".55"/></g>`;
};
/* رسم المسبحة: الخيط بلونه، والخرز اللي تجمّع بس. مسبحة الألف كل خرزة فيها بعشر */
const zDraw = (m, W, H, N, rmax, fresh = 0) => {
  const per = m.n / N, on = m.c >= m.n ? N : m.c ? Math.max(1, Math.floor(m.c / per)) : 0, was = fresh ? Math.floor((m.c - fresh) / per) : on, cx = W / 2, rx = W / 2 - rmax - 1, ry = H / 2 - rmax - 1, cy = H / 2, M = 720, L = [0], P0 = Array.from({ length: M + 1 }, (_, k) => { const a = Math.PI * 2 * (.5 + k / M); return [cx - Math.sin(a) * rx, cy - Math.cos(a) * ry]; });
  for (let k = 1; k <= M; k++) L[k] = L[k - 1] + Math.hypot(P0[k][0] - P0[k - 1][0], P0[k][1] - P0[k - 1][1]);
  const r = Math.min(rmax, L[M] / (N + 4) / 2 - .2), t1 = Math.round(N / 3), t2 = Math.round(N * 2 / 3), small = rmax < 4, sep = ZT[m.t][3] ? ZT[m.t][2] : ZM[m.b][4]; let j = 0; const spot = u => { const at = u / (N + 4) * L[M]; while (L[j] < at) j++; const [x, y] = P0[j], q = P0[j - 1]; return `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(Math.atan2(y - q[1], x - q[0]) * 57.3).toFixed()})`; };
  return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="${ZT[m.t][2]}" stroke-width="${rmax > 4 ? 1.8 : 1.2}"/>${zTas(cx, cy + ry + rmax * 2.500, m.t, small ? .62 : 1)}${Array.from({ length: on }, (_, k) => { const f = k >= was, x = (k >= t1) + (k >= t2); let o = ''; if (k === t1 || k === t2) o = `<ellipse class="sp" transform="${spot(k + .5 + x)}" rx="${(r * .42).toFixed(1)}" ry="${(r * 1.250).toFixed(1)}" fill="${sep}" stroke="#ffffff40" stroke-width=".5"/>`; const tr = spot(k + 1.500 + x); return o + `<g transform="${tr}">${small ? `<ellipse rx="${r.toFixed(1)}" ry="${(r * (ZM[m.b][5] ? .76 : 1)).toFixed(1)}" fill="url(#zm${m.b})"/>` : zBead(m.b, r, f ? 'new' : '', f ? ` style="animation-delay:${Math.min(1200, (k - was) * 110)}ms"` : '')}</g>`; }).join('')}<rect x="${(cx - rmax * .75).toFixed(1)}" y="${(cy + ry - rmax * .6).toFixed(1)}" width="${(rmax * 1.500).toFixed(1)}" height="${(rmax * 3.300).toFixed(1)}" rx="${(rmax * .75).toFixed(1)}" fill="url(#zm${m.b})"/>`;
};
const zMini = m => `<svg viewBox="0 0 54 68" aria-hidden="true">${zDraw(m, 54, 50, 17, 3.5)}</svg>`;
/* منظر المحل: يكبر مع المستوى. المسابح اللي كملت معلقة، والخرز والخيوط اللي وصلت مصفوفة */
const zScene = m => {
  const L = m.t, rich = L >= 5, wood = ['#7a5636', '#7a5636', '#6b4a30', '#74492f', '#5a3a2a', '#40505f', '#8a6a2c'][L], edge = ['#93693f', '#93693f', '#8a6040', '#9a6440', '#b98a4a', '#d6dee6', '#f1d79a'][L], wall = [0, 0, '#22384a', '#2a3b4c', '#2c3350', '#2a4152', '#22304a'][L], cloth = ['#8d3b45', '#b5493f', '#2f7d68', '#2f6d9c', '#6a4a9c', '#aebbc7', '#d9ae4a'][L], N = m.done, sc = N <= 7 ? .56 : N <= 10 ? .44 : .37, gap = Math.min(38, 270 / Math.max(1, N)), kinds = m.b + 1, jg = Math.min(26, 164 / kinds), jx = L ? 276 : 250, top = L ? 40 : 30;
  const lamp = (x, y) => `<circle cx="${x}" cy="${y + 8}" r="30" fill="url(#zlamp)"/><path d="M${x} ${y - 14}v14" stroke="${edge}"/><path d="M${x - 5} ${y}h10l2 11-7 5-7-5z" fill="#ffd98a" stroke="${edge}"/>`;
  const jar = (x, i) => `<g transform="translate(${x.toFixed(1)} 120)"><rect x="-8" y="0" width="16" height="20" rx="4" fill="#ffffff14" stroke="#ffffff40" stroke-width=".8"/><rect x="-6" y="-3.500" width="12" height="4" rx="1.500" fill="${edge}"/>${[[-4, 16], [0, 16], [4, 16], [-4, 12], [0, 12], [4, 12], [-2, 8], [2, 8]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="2.300" fill="url(#zm${i})"/>`).join('')}</g>`;
  const spool = (x, i) => `<g transform="translate(${x.toFixed(1)} 126)"><path d="M-5 0H5v2H-5zM-5 12H5v2H-5z" fill="#b08a5e"/><rect x="-4" y="2" width="8" height="10" fill="${ZL[i][2]}"/><path d="M-4 5l8-1M-4 8l8-1M-4 11l8-1" stroke="#0003" stroke-width=".8"/></g>`;
  return `<svg class="zscene" viewBox="0 0 320 176" role="img" aria-label="${ZL[L][0]}، فيه ${n(N)} مسابح جاهزة"><rect width="320" height="176" rx="16" fill="url(#zsky)"/>${[[24, 16], [70, 8], [118, 20], [200, 10], [250, 22], [300, 12], [14, 60], [306, 56]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".9" fill="#ffffff90"/>`).join('')}
  ${wall ? `<path d="M10 ${rich ? 24 : 32}h300v130H10z" fill="${wall}"/><path d="M10 154h300v8H10z" fill="${wood}"/>` : '<path d="M0 158q160-10 320 0v2a16 16 0 0 1-16 16H16a16 16 0 0 1-16-16z" fill="#2b3a45"/>'}
  ${L >= 3 ? [60, 160, 260].map(x => `<path d="M${x - 36} 118V72a36 30 0 0 1 72 0v46z" fill="#ffffff0a" stroke="${edge}" stroke-opacity="${rich ? .8 : .35}"/>`).join('') : ''}
  <path d="M16 ${L ? 26 : 30}V158M304 ${L ? 26 : 30}V158" stroke="${wood}" stroke-width="${L >= 5 ? 9 : 5}"/>${rich ? `<path d="M9 34h14M9 150h14M297 34h14M297 150h14" stroke="${edge}" stroke-width="3"/>` : ''}
  <path d="M18 ${top}q142 ${L < 2 ? 12 : 3} 284 0" fill="none" stroke="${edge}" stroke-width="1.500"/>
  ${L ? `${Array.from({ length: 10 }, (_, i) => `<path d="M${8 + i * 30.400} 12h30.400v16a15.200 9 0 0 1-30.400 0z" fill="${i % 2 ? (rich ? '#f5f1e6' : '#e9dfcb') : cloth}"/>`).join('')}<path d="M6 9h308v5H6z" fill="${edge}"/>` : ''}
  ${L === 6 ? `<path d="M130 9q0-12 30-9 30-3 30 9z" fill="${edge}"/>` : ''}
  ${(L >= 5 ? [32, 288, 160] : L >= 2 ? [32, 288] : L ? [284] : []).map(x => lamp(x, x === 160 ? 94 : N > 7 ? 88 : 62)).join('')}
  ${Array.from({ length: N }, (_, i) => { const x = 160 + ((N - 1) / 2 - i) * gap; return `<g class="${i === N - 1 ? 'last' : ''}" transform="translate(${(x - 27 * sc).toFixed(1)} ${(top + (L < 2 ? 6 : 2) - Math.abs(x - 160) * (L < 2 ? .03 : 0)).toFixed(1)}) scale(${sc})">${zDraw({ b: i, t: ZM[i][1], n: 17, c: 17 }, 54, 60, 17, 3.8)}</g>`; }).join('')}
  ${L ? `<path d="M34 140h252v24H34z" fill="${wood}"/><path d="M28 137h264v5H28z" fill="${edge}"/>${rich ? `<path d="M44 147h232v11H44z" fill="none" stroke="${edge}" stroke-opacity=".7"/>` : ''}` : `<path d="M52 140h216l14 22H38z" fill="${cloth}"/><path d="M60 145h200l6 11H54z" fill="none" stroke="#e8c58a" stroke-width="1.200"/>`}
  ${Array.from({ length: kinds }, (_, i) => jar(jx - i * jg, i)).join('')}${Array.from({ length: L + 1 }, (_, i) => spool((L ? 42 : 72) + i * 10.500, i)).join('')}</svg>`;
};
sheets.zshop = (_, fresh = 0) => {
  const m = zNow2(), g = zNew(), t = today(), w = zSun(t), e = zEarn(w), got = Store.get('zikr').mw?.[w] || 0, nx = ZL[m.t + 1], left = ZM.filter((x, i) => x[1] === m.t && i >= m.done).length;
  const say = g ? `وصلك ${zbn(g)}، افتحيها` : got ? 'طلبية الأسبوع الجاي توصل الجمعة' : e ? `جمعتي ${zbn(e)}${zMore(w) ? `، منها ${n(ZPLUS)} لأنك زدتي` : ''}، وتوصل الجمعة` : 'كل يوم ذكر بخرزة، وتوصلك الجمعة';
  return `<div class="sh zk">${top(ZL[m.t][0])}${zGrad()}${zScene(m)}<p class="zlv" aria-label="المستوى ${n(m.t + 1)} من ${n(ZL.length)}">${ZL.map((_, i) => `<i class="${i <= m.t ? 'y' : ''}"></i>`).join('')}<span class="mut sm">${nx ? `باقي ${left === 1 ? 'مسبحة وحدة' : 'مسبحتين'} ويصير ${nx[0]}` : 'أفخم محل مسابح'}</span></p>
  <div class="zb" role="img" aria-label="${ZM[m.b][0]}، ${n(m.c)} من ${n(m.n)} خرزة"><svg viewBox="0 0 300 128">${zDraw(m, 300, 94, Math.min(100, m.n), 6, +fresh)}</svg><p><span><b class="num">${n(m.c)}</b> <span class="mut sm">من ${n(m.n)}</span></span></p></div>
  <div class="zif"><svg viewBox="-20 -20 40 40" aria-hidden="true">${zBead(m.b, 17)}</svg><p><b>${ZM[m.b][0]}</b> <span class="mut sm">${ZL[m.t][4]}</span><br><span class="mut sm">${ZM[m.b][7]}</span></p></div>
  <div class="zwk"><div class="zth">${zWeek(w).map(x => `<span class="${zSaid(day(x)) ? 'y' : ''}${x === t ? ' now' : ''}"><em></em>${['أحد', 'اثن', 'ثلا', 'أرب', 'خمي', 'جمع', 'سبت'][D(x).getDay()]}</span>`).join('')}</div><button class="zgift${g ? ' go' : ''}" data-a="zgift" aria-label="${g ? 'افتحي الخرزات' : 'تنفتح الجمعة'}"${g ? '' : ' disabled'}>${I('gift')}</button></div><p class="mut sm zn">${say}</p></div>`;
};
/* بعد تسجيل ذكر: أول ذكر باليوم يلمّع أيقونة المسبحة، وإذا صارت فيه هدية ينبهها */
const zMark = () => [zSaid(day(cd())) > 0, zNew()], zLit = ([had, g]) => { const [now, g2] = zMark(); if (g2 && !g) party('وصلتك خرزات جديدة لمحلك!'); else if (now && !had) soon(() => burst(document.querySelector('.zmi'))); };
/* مراجعة الفترة: مجموع كل ذكر، وسهم إذا زاد عن الفترة اللي قبلها */
const zReview = ks => {
  const l = zikrs(), len = ks.length, nm = [...new Set(l.map(z => z.n))], of = (x, days) => { const ids = l.filter(z => z.n === x).map(z => z.id); return [days.reduce((a, d) => a + ids.reduce((b, id) => b + zGot(id, d), 0), 0), days.filter(d => ids.some(id => zOn(id, d))).length]; };
  const rs = nm.map(x => [x, ...of(x, ks), of(x, ks.map(d => add(d, -len)))[0]]).filter(x => x[2]).sort((a, b) => b[1] - a[1] || b[2] - a[2]), miss = nm.filter(x => !rs.some(q => q[0] === x)), mx = Math.max(1, ...rs.map(x => x[1]));
  return rs.length ? `<section class="card zk"><div class="top"><h2>أذكاري</h2></div>${rs.map(([x, t, dn, w]) => `<div class="kv"><span>${E(x)}</span>${bar(t ? t / mx * 100 : 4, 'deen')}<b class="num">${t && w && t > w ? I('up') : ''}${t ? n(t) : cnt(dn, 'يوم', 'يومين', 'أيام', 'يوم')}</b></div>`).join('')}${miss.length ? `<p class="mut sm">ودك ترجعين له؟ ${E(miss[0])}</p>` : ''}</section>` : '';
};
/* النقاط آخر سبعة أيام: تبين وش اللي ناسيته، بدون عتب */
const zCard = () => {
  const k = cd(), all = zikrs(), w = S.zw || (k === today() ? zNow() : 'a'), l = all.filter(z => z.w === w);
  return `<section class="card zk"><div class="top"><h2>أذكاري</h2>${all.length ? `<button class="ib flat zmi${zNew() ? ' go' : ''}" data-a="sheet|zshop" aria-label="${zNew() ? 'مسبحتي، فيها هدية' : 'مسبحتي'}">${I('beads')}</button><button class="ib flat zgo" data-a="sheet|zring" aria-label="خاتمي">${I('ring')}</button>` : ''}<button class="ib flat" data-a="sheet|zikrEdit|new|${w}" aria-label="إضافة ذكر">${I('plus')}</button></div>${all.length ? seg(Object.entries(ZW), w, 'zw') : ''}${l.map(z => { const ds = z7(k), on = zOn(z.id, k), g = zGot(z.id, k); return `<div class="zr" data-k="${z.id}"><button class="zx" data-a="ztick|${z.id}"${lockA(z.id, k, on)} aria-pressed="${on}" aria-label="قلت ${E(z.n)}"><span>${lockI(z.id, k, on)}</span></button><button class="zo" data-a="sheet|zikr|${z.id}"><span><span>${E(z.n)}${zNum(z.id) ? `<i class="zc1">${n(zNum(z.id))}</i>` : ''}</span><span class="zd" role="img" aria-label="${n(ds.filter(d => zOn(z.id, d)).length)} من آخر ٧ أيام">${ds.map(d => `<i class="${zOn(z.id, d) ? 'y' : ''}"></i>`).join('')}</span></span>${g ? `<b class="num">${n(g)}</b>` : ''}</button></div>`; }).join('') || (all.length ? '<p class="empty">ما فيه ذكر بهالوقت.</p>' : '')}</section>`;
};
sheets.zikr = id => {
  const z = zikrs().find(x => x.id === id), k = cd(); if (!z) return `<div class="sh">${top('أذكاري')}</div>`;
  const g = zGot(id, k), up = zNext(id, k), ds = z7(k), v = ds.map(d => zGot(id, d)), sum = v.reduce((a, b) => a + b, 0), was = z7(add(k, -7)).reduce((a, d) => a + zGot(id, d), 0), mx = Math.max(1, ...v);
  return `<div class="sh zk"><div class="hline"><h2 id="sheetTitle">${E(z.n)}</h2><span class="mut sm">${ZW[z.w]}</span><button type="button" class="ib flat" data-a="sheet|zikrEdit|${id}" aria-label="تعديل">${I('edit')}</button><span class="grow"></span><button type="button" class="ib flat" data-a="close" aria-label="إغلاق">${I('x')}</button></div>
  <div class="zc${zOn(id, k) ? ' y' : ''}"><label><span class="mut sm">${zNum(id) ? 'اليوم' : 'كم قلتي؟'}</span><input id="z-n"${zNum(id) ? ' readonly tabindex="-1"' : ''} data-z="${id}" inputmode="numeric" maxlength="6" value="${g ? n(g) : ''}" placeholder="٠" enterkeyhint="done" aria-label="عدد اليوم"></label></div>${up ? `<p class="zup${g >= up ? ' y' : ''}">${I(g >= up ? 'check' : 'up')}<span>${g >= up ? 'زدتي اليوم، ما شاء الله' : `جربي هالأسبوع ${n(up)} باليوم`}</span></p>` : ''}
  <div class="zs"><div>${ds.map((d, i) => `<span><i class="${d === k ? 'c' : zOn(id, d) ? 'y' : ''}" style="height:${zOn(id, d) ? Math.max(6, v[i] / mx * 40) : 3}px"></i><small>${WD[D(d).getDay()].replace(/^ال/, '')}</small></span>`).join('')}</div></div>
  <p class="zw sm">${sum ? `قلتيه ${n(sum)} بآخر ٧ أيام` : 'ابدي بأي عدد، ولو مرة'}${was && sum > was ? '، أكثر من اللي قبلها' : ''}</p></div>`;
};
sheets.zikrEdit = (id, w0) => {
  const z = zikrs().find(x => x.id === id), d = S.sheet.d ||= { w: z ? [z.w] : [w0 || 'a'] }, have = zikrs().map(x => x.n), rd = z ? [] : ZREADY.filter(x => !have.includes(x[0]));
  return `<form class="sh zk" data-f="zikr">${top(z ? 'تعديل الذكر' : 'ذكر جديد')}<label class="fld"><span>الذكر</span><input id="z-t" data-free maxlength="40" value="${z ? E(z.n) : ''}" aria-label="الذكر" enterkeyhint="done"></label>
  ${rd.length ? `<div class="chips">${rd.map(x => `<button type="button" class="chip" data-a="zname|${x[0]}">${x[0]}</button>`).join('')}</div>` : ''}
  <div class="fld"><span>متى؟</span><div class="chips zt">${Object.entries(ZW).map(([v, t]) => `<button type="button" class="chip" data-a="zwhen|${v}" aria-pressed="${d.w.includes(v)}">${t}</button>`).join('')}</div></div>
  <button class="btn main full">حفظ</button>${z ? `<button type="button" class="btn link" data-a="zdel|${id}">حذف</button>` : ''}</form>`;
};
const zInt = v => Math.min(999999, parseInt(String(v).replace(/[٠-٩]/g, c => '٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/\D/g, ''), 10) || 0);
const zSet = (id, v) => { const k = cd(), was = zOn(id, k), dn = zMark(); dset(k, zPut(id, Math.min(999999, v), v)); if (S.sheet) redrawSheet(); if (!was && v) soon(() => { const c = document.querySelector('.zc'); if (c) burst(c); }); zLit(dn); };
Object.assign(act, {
  /* العلامة من البطاقة: قلته وبس. شيلها ما يمسح العدد إلا مع تراجع */
  ztick(id) {
    if (lockT(id, cd(), zOn(id, cd()))) return lockSay(id, cd());
    const k = cd(), g = zGot(id, k), was = Object.fromEntries(zIn(id).map(i => [i, (day(k).zk || {})[i] || 0]));
    if (!zOn(id, k)) { const dn = zMark(); dset(k, { zd: { [id]: true } }); return zLit(dn); }
    dset(k, zPut(id, 0));
    if (g) toast('انشالت العلامة والعدد', () => { dset(k, { zk: was }); render(); });
  },
  zw(v) { S.zw = v; },
  zname(x) { const [nm, w] = ZREADY.find(r => r[0] === x), d = S.sheet.d; d.w = [...w]; $('sheet').querySelector('.err')?.remove(); redrawSheet(); $('z-t').value = nm; },
  zwhen(v) { const d = S.sheet.d, one = S.sheet.a[1] !== 'new'; d.w = one ? [v] : d.w.includes(v) ? d.w.length > 1 ? d.w.filter(x => x !== v) : d.w : [...d.w, v]; redrawSheet(); },
  zgift() {
    const ws = zGift(), was = zNow2(), add2 = zNew(); if (!add2) return;
    Store.edit('zikr', { mw: Object.fromEntries(ws) }); const m = zNow2(), up = m.t > was.t, made = m.done > was.done;
    S.sheet.a = ['zshop', '', m.b === was.b ? add2 : m.c]; redrawSheet(); S.sheet.a = ['zshop']; $('sheet').scrollTop = 0;
    if (up) party('كبر محلك! صار ' + ZL[m.t][0]); else if (made) party('كملتي مسبحة ' + ZM[was.b][0] + '!');
  },
  zdel(id) { const z = Store.get('zikr').items[id]; Store.edit('zikr', { items: { [id]: null } }); closeSheet(); toast('انحذف', () => { Store.edit('zikr', { items: { [id]: z } }); render(); }); },
});
forms.zikr = () => {
  const id = S.sheet.a[1], nm = val('z-t'), { w } = S.sheet.d, old = zikrs().some(x => x.id === id);
  if (!nm) return fail('z-t', 'اكتبي الذكر');
  const p = { n: nm };
  Store.edit('zikr', { items: old ? { [id]: { ...p, w: w[0] } } : Object.fromEntries(w.map((x, i) => [uid('z'), { ...p, w: x, o: Date.now() + i }])) });
  S.zw = w[0]; closeSheet(); toast('انحفظ');
};
/* الأرقام من الخاتم. واللي ما له قناة ينكتب من شاشته */
document.addEventListener('change', e => {
  const t = e.target, v = zInt(t.value); if (t.id === 'z-n') { zSet(t.dataset.z, v); return render(); }
  if (t.dataset.zv) { zSet(zCh()[t.dataset.zv], v); return render(); }
  if (t.dataset.zc) { const c = t.dataset.zc, o = Object.entries(zCh()).find(([x, id]) => id === t.value && x !== c); Store.edit('zikr', { ch: { ...(o && t.value ? { [o[0]]: null } : {}), [c]: t.value || null } }); redrawSheet(); return render(); }
});
document.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing && (e.target.id === 'z-n' || e.target.dataset.zv)) { e.preventDefault(); const nx = e.target.dataset.zv && [...document.querySelectorAll('[data-zv]:not(:disabled)')].find(x => +x.dataset.zv > +e.target.dataset.zv); e.target.blur(); if (nx) nx.focus(); } });
document.addEventListener('focusin', e => { if (e.target.id === 'z-n' && !e.target.readOnly || e.target.dataset?.zv) e.target.select(); });
document.addEventListener('visibilitychange', () => { if (!document.hidden) { S.zw = null; render(); } });

/* ---------- سورة البقرة بالتدرج ----------
   صفحات المصحف من ملفها هي، وتنحفظ بجوالها بس (IndexedDB: pl.pages). ما تنرفع لأي مكان ولا هي داخل ملفات التطبيق.
   الحفظ: baq {n كم صفحة قرت من البداية، pn صفحات الملف، w كم صفحة باليوم، pt {رقم الصفحة: آخر وقت لها بالثواني}، g كم صفحة من الملف تنضم بصفحة وحدة (٢ تخليها ٥)، cs ثواني الصفحة المفتوحة، y وين وقفت فيها، night المظهر الليلي، rot بالعرض}، وباليوم bq كم صفحة */
const bq = () => Store.get('baq'), bG = () => bq().g || 1, bN = () => Math.ceil((bq().pn || 10) / bG()), bAt = () => (bq().n || 0) % bN(), bDay = k => day(k).bq || 0, bW = () => Math.min(bN(), bq().w || 1);
const bPg = v => v === 1 ? 'صفحة' : v === 2 ? 'صفحتين' : v <= 10 ? n(v) + ' صفحات' : n(v) + ' صفحة', bMs = s => (Math.floor(s / 60) + ':' + pad(Math.floor(s % 60))).replace(/\d/g, x => n(+x));
/* تقدير السورة كاملة: آخر وقت لكل صفحة، واللي ما انقاست نحسبها بالمتوسط */
const bAll = () => { const v = Object.values(bq().pt || {}).filter(Boolean); return v.length ? Math.max(1, Math.round(v.reduce((a, b) => a + b, 0) / v.length * bN() / 60)) : 0; };
/* مرة بالشهر نسألها تزيد، إذا قرت عددها ٢٠ يوم من آخر ٣٠. ما يزيد ولا ينقص لحاله أبد */
const bUp = () => bW() < bN() && Array.from({ length: 30 }, (_, i) => add(today(), -i)).filter(k => bDay(k) >= bW()).length >= 20 && !(bq().at && bq().at > add(today(), -30));
const bDB = () => new Promise((ok, no) => { const r = indexedDB.open('pl.pages', 1); r.onupgradeneeded = () => r.result.createObjectStore('p'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
const bPut = async l => { const db = await bDB(); return new Promise((ok, no) => { const t = db.transaction('p', 'readwrite'), s = t.objectStore('p'); s.clear(); l.forEach((b, i) => s.put(b, i)); t.oncomplete = () => { db.close(); ok(); }; t.onerror = t.onabort = () => { db.close(); no(t.error); }; }); };
const bGet = async i => { const db = await bDB(); return new Promise((ok, no) => { const r = db.transaction('p').objectStore('p').get(i); r.onsuccess = () => { db.close(); ok(r.result); }; r.onerror = () => { db.close(); no(r.error); }; }); };
/* القص: نشيل البياض برا الإطار، والإطار من اليمين واليسار بس إذا لقينا بعده فراغ واضح، عشان ما ينقص ولا حرف */
const bCrop = (x, W, H) => {
  const d = x.getImageData(0, 0, W, H).data, dark = (a, b) => d[(b * W + a) * 4] < 128, col = (a, y0, y1) => { let c = 0; for (let y = y0; y < y1; y += 2) if (dark(a, y)) c++; return c * 2 / (y1 - y0); }, row = b => { let c = 0; for (let a = 0; a < W; a += 2) if (dark(a, b)) c++; return c * 2 / W; };
  let l = 0, r = W - 1, t = 0, b = H - 1; while (l < W / 4 && col(l, 0, H) < .02) l++; while (r > W * .75 && col(r, 0, H) < .02) r--; while (t < H / 4 && row(t) < .02) t++; while (b > H * .75 && row(b) < .004) b--;
  const side = (from, dir) => { const y0 = Math.round(H * .1), y1 = Math.round(H * .8); let a = from, seen = false, best = 0, run = 0; for (let i = 0; i < W * .13; i++, a += dir) { const c = col(a, y0, y1); if (c > .45) { seen = true; best = 0; run = 0; } else if (seen && c < .004) { if (++run >= 4 && !best) best = a - dir * 2; } else run = 0; } return best || from; };
  const L = side(l, 1), R = side(r, -1); if (L > l && R < r) for (let y = b; y > H * .75; y--) if (row(y) > .5) { b = y; break; }   // سطور التفسير تحت الإطار عرضها أكبر من القص، فنوقف عند الإطار
  return [L, Math.max(0, t - 4), R - L + 1, Math.min(H, b + 6) - Math.max(0, t - 4)];
};
const bLoad = async f => {
  const say = t => { const e = document.querySelector('.bqs'); if (e) e.textContent = t; };
  try {
    say('أفتح الملف…'); const lib = await import(new URL('pdf.min.mjs', document.baseURI)); lib.GlobalWorkerOptions.workerSrc = new URL('pdf.worker.min.mjs', document.baseURI).href;
    const pdf = await lib.getDocument({ data: await f.arrayBuffer(), isEvalSupported: false }).promise, N = pdf.numPages, l = [];
    if (N > 60) { say(''); return toast('هذا مصحف كامل. اختاري ملف سورة البقرة بس'); }
    for (let i = 1; i <= N; i++) {
      say(`أجهز صفحة ${n(i)} من ${n(N)}`); const pg = await pdf.getPage(i), v0 = pg.getViewport({ scale: 1 }), v = pg.getViewport({ scale: 1900 / v0.width }), c = document.createElement('canvas'); c.width = Math.round(v.width); c.height = Math.round(v.height);
      const x = c.getContext('2d', { willReadFrequently: true }); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); await pg.render({ canvasContext: x, viewport: v }).promise;
      const [a, b, w, h] = bCrop(x, c.width, c.height), o = document.createElement('canvas'); o.width = w; o.height = h; o.getContext('2d').drawImage(c, a, b, w, h, 0, 0, w, h);
      l.push(await new Promise((ok, no) => o.toBlob(z => z ? ok(z) : no(new Error('blob')), 'image/png'))); c.width = o.width = 0; pg.cleanup();
    }
    await bPut(l); const same = bq().pn === N; Store.edit('baq', { pn: N, ok: true, ...(same ? {} : { n: Math.floor((bq().n || 0) / bN()) * Math.ceil(N / bG()), pt: null, cs: 0, y: 0 }) }); pdf.destroy(); closeSheet(); render(); toast('جهز مصحفك'); return true;
  } catch (e) { console.warn(e); say(''); toast('ما قدرت أفتح الملف. تأكدي إنه PDF وجربي مرة ثانية'); }
};
const bDots = () => { const at = bAt(), N = bN(); return `<span class="bqd" aria-hidden="true">${Array.from({ length: N }, (_, i) => `<i class="${i < at ? 'y' : i === at ? 'n' : ''}"></i>`).join('')}</span>`; };
const bCard = () => {
  const k = cd(), g = bDay(k), ok = bq().ok, on = g >= bW(), all = bAll();
  return `<section class="card bq"><div class="top"><h2>سورة البقرة</h2><button class="ib flat" data-a="sheet|baq" aria-label="تفاصيل سورة البقرة">${I('edit')}</button></div>${ok ? `<div class="bqr"><button class="zx" data-a="btick" aria-pressed="${on}" aria-label="قريت صفحة"><span>${I('check')}</span></button><button class="bqo" data-a="bopen"><span><b>صفحة ${n(bAt() + 1)}</b> <span class="mut sm">${g ? `قريتي ${bPg(g)}` : `اليوم ${bPg(bW())}`}</span></span>${bDots()}</button><button class="ib flat bqg" data-a="bopen" aria-label="افتحي المصحف">${I('deen')}</button></div>${bUp() ? `<button class="bup" data-a="bup">${I('up')}<span>سهلت عليك؟ نخليها ${bPg(bW() + 1)} باليوم</span></button>` : ''}` : `<label class="bqf">${I('deen')}<span>اختاري ملف المصحف مرة وحدة</span><input type="file" accept="application/pdf,.pdf" data-bqf></label><p class="mut sm bqs"></p>`}</section>`;
};
sheets.baq = () => {
  const all = bAll(), N = bN(), nn = bq().n || 0, r = Math.floor(nn / N), pt = bq().pt || {}, mx = Math.max(1, ...Object.values(pt).map(v => v || 0));
  return `<div class="sh zk">${top('سورة البقرة')}${all ? `<div class="bqt"><p><b class="num">${n(all)}</b> <span class="mut sm">دقيقة تقريباً للسورة كاملة</span></p><div class="bqb" role="img" aria-label="وقت كل صفحة بالدقايق">${Array.from({ length: N }, (_, i) => `<span><i class="${pt[i] ? 'y' : ''}" style="height:${pt[i] ? Math.max(4, pt[i] / mx * 44) : 3}px"></i>${n(i + 1)}</span>`).join('')}</div></div>` : '<p class="mut sm">افتحي المصحف واقري، والوقت ينحسب لحاله.</p>'}
  <div class="bqw"><span>كم صفحة باليوم</span><button class="ib flat" data-a="bw|-1" aria-label="أقل"${bW() <= 1 ? ' disabled' : ''}>${I('minus')}</button><b class="num">${n(bW())}</b><button class="ib flat" data-a="bw|1" aria-label="أكثر"${bW() >= N ? ' disabled' : ''}>${I('plus')}</button></div>
  <div class="bqw"><span>أنا واقفة عند صفحة</span><button class="ib flat" data-a="bp|-1" aria-label="اللي قبل"${bAt() ? '' : ' disabled'}>${I('minus')}</button><b class="num">${n(bAt() + 1)}</b><button class="ib flat" data-a="bp|1" aria-label="اللي بعد"${bAt() < N - 1 ? '' : ' disabled'}>${I('plus')}</button></div>
  ${(bq().pn || 10) > 1 ? seg([[1, bPg(bq().pn || 10)], [2, bPg(Math.ceil((bq().pn || 10) / 2)) + ' أطول']], bG(), 'bg') : ''}
  ${r ? `<p class="mut sm">ختمتي السورة ${r === 1 ? 'مرة' : r === 2 ? 'مرتين' : r <= 10 ? n(r) + ' مرات' : n(r) + ' مرة'}، ما شاء الله</p>` : ''}<label class="bqf sm2">${I('deen')}<span>${bq().ok ? 'بدّلي ملف المصحف' : 'اختاري ملف المصحف'}</span><input type="file" accept="application/pdf,.pdf" data-bqf></label><p class="mut sm bqs"></p></div>`;
};
/* القارئ: شاشة كاملة، يفتح مكان ما وقفتي، والوقت يمشي وهي مفتوحة قدامك بس */
const RD = { t: 0, last: 0, tm: 0, url: [], lock: null, i: 0 };
const rdEl = () => $('rd') || (document.body.insertAdjacentHTML('beforeend', '<dialog id="rd" aria-label="المصحف"></dialog>'), $('rd').addEventListener('cancel', e => { e.preventDefault(); act.bclose(); }), $('rd'));
const rdBump = () => { const w = Date.now(); if (RD.last && !document.hidden && !RD.done) RD.t += Math.min(5000, w - RD.last) / 1000; RD.last = document.hidden ? 0 : w; };
const rdSave = () => { const s = $('rds'); if (s && !RD.done) Store.edit('baq', { cs: Math.round(RD.t), y: +(s.scrollTop / Math.max(1, s.scrollHeight)).toFixed(4) }); };
/* الوقت ما يطلع وهي تقرا ولا بين الصفحات، بس إذا اكتفت: مجموع اللي قرته بهالجلسة */
const bSum = () => `قريتي ${bPg(RD.p)}${RD.s >= 20 ? ` في ${bMs(RD.s)}` : ''}`;
const bNx = `<button class="rdk o" data-a="bnext" aria-label="الصفحة الجاية">${'<'}svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 6l-6 6 6 6"/></svg></button>`;
const rdShow = async () => {
  const el = rdEl(), b = bq(), i = bAt(); g = bG(); let bs = []; try { bs = await Promise.all(Array.from({ length: Math.min(g, (b.pn || 10) - i * g) }, (_, x) => bGet(i * g + x))); } catch (e) {}
  if (!bs.length || bs.some(x => !x)) { Store.edit('baq', { ok: false }); render(); return toast('اختاري ملف المصحف من جديد، ومكانك محفوظ'); }
  RD.url.forEach(u => URL.revokeObjectURL(u)); RD.url = bs.map(x => URL.createObjectURL(x)); RD.i = i; RD.t = b.cs || 0; RD.last = Date.now(); RD.done = false;
  el.className = (b.night ? '' : 'day') + (b.rot ? ' rot' : '');
  el.innerHTML = `<div class="rdw"><header><button class="ib flat" data-a="bclose" aria-label="إغلاق">${I('x')}</button><b>صفحة ${n(i + 1)} <span class="mut sm">من ${n(bN())}</span></b><button class="ib flat" data-a="bday" aria-label="أبيض أو ليلي">${I('today')}</button><button class="ib flat" data-a="brot" aria-label="بالعرض عشان يكبر الخط">${I('turn')}</button></header><div id="rds" tabindex="0">${RD.url.map(u => `<img alt="صفحة ${n(i + 1)} من سورة البقرة" src="${u}">`).join('')}<div id="rde"><div class="rdb"><button class="rdk" data-a="bdone" aria-label="خلصت">${I('check')}</button>${i < bN() - 1 ? bNx : ''}</div></div></div></div>`;
  if (!el.open) { RD.p = RD.s = 0; el.showModal(); } const s = $('rds'), im = [...s.querySelectorAll('img')]; await Promise.all(im.map(x => x.decode().catch(() => {}))); s.scrollTop = (b.y || 0) * s.scrollHeight;
  clearInterval(RD.tm); RD.tm = setInterval(rdBump, 1000); try { RD.lock = await navigator.wakeLock?.request('screen'); } catch (e) {}
};
/* سجّلي صفحة: secs وقتها إذا انقرت من القارئ */
const bRead = secs => { const i = bAt(), k = cd(), d = bDay(k) + 1; Store.edit('baq', { n: (bq().n || 0) + 1, cs: 0, y: 0, ...(secs >= 20 ? { pt: { [i]: Math.round(secs) } } : {}) }); dset(k, { bq: d }); return { last: i === bN() - 1, hit: d === bW() }; };
const bTake = () => { rdBump(); const r = bRead(RD.t); RD.done = true; RD.p++; RD.s += RD.t; RD.told = false; return r; };
Object.assign(act, {
  bopen() { rdShow(); },
  bclose() { rdBump(); rdSave(); clearInterval(RD.tm); RD.last = 0; RD.lock?.release?.().catch(() => {}); RD.lock = null; const e = $('rd'); if (e?.open) e.close(); if (e) e.innerHTML = ''; RD.url.forEach(u => URL.revokeObjectURL(u)); RD.url = []; render(); if (RD.p && !RD.told) toast(bSum()); RD.p = 0; },
  bday() { Store.edit('baq', { night: !bq().night }); $('rd').classList.toggle('day', !bq().night); },
  brot() { const s = $('rds'), y = s.scrollTop / s.scrollHeight; Store.edit('baq', { rot: !bq().rot }); $('rd').classList.toggle('rot', bq().rot); s.scrollTop = y * s.scrollHeight; },
  /* الصح: خلصت واكتفت، فيطلع وقتها. السهم: تكمل اللي بعدها بدون وقت */
  bdone() {
    const r = bTake(); if (r.last) { act.bclose(); return party('ختمتي سورة البقرة، ما شاء الله!'); }
    $('rde').innerHTML = `<p><b>تقبل الله</b><br><span class="mut sm">${bSum()}</span></p>${bNx}`; RD.told = true;
    const s = $('rds'); s.scrollTop = s.scrollHeight; burst($('rde'));
  },
  bnext() { if (!RD.done) bTake(); rdShow(); },
  btick() {
    const k = cd(), g = bDay(k); if (g >= bW()) { Store.edit('baq', { n: Math.max(0, (bq().n || 0) - 1), cs: 0, y: 0 }); dset(k, { bq: g - 1 }); return toast('رجعت الصفحة'); }
    const r = bRead(0); if (r.last) party('ختمتي سورة البقرة، ما شاء الله!'); else soon(() => { const e = document.querySelector('.bq .zx'); if (e) burst(e); });
  },
  bup() { Store.edit('baq', { w: bW() + 1, at: today() }); toast(`صارت ${bPg(bW())} باليوم`); },
  bw(x) { Store.edit('baq', { w: Math.min(bN(), Math.max(1, bW() + +x)), at: today() }); redrawSheet(); },
  bg(x) {
    const a = bG(), g = +x, pn = bq().pn || 10, pt = bq().pt || {}, N0 = bN(), N = Math.ceil(pn / g), nn = bq().n || 0; if (a === g) return;
    const np = Object.fromEntries(Array.from({ length: Math.max(N, N0) }, (_, i) => [i, i >= N ? null : g > a ? (pt[2 * i] && pt[2 * i + 1] ? pt[2 * i] + pt[2 * i + 1] : null) : pt[i >> 1] ? Math.round(pt[i >> 1] / 2) : null]));
    Store.edit('baq', { g, n: Math.floor(nn / N0) * N + Math.floor(nn % N0 * a / g), pt: np, w: Math.max(1, Math.min(N, g > a ? Math.ceil(bW() / 2) : bW() * 2)), cs: 0, y: 0 }); redrawSheet();
  },
  bp(x) { Store.edit('baq', { n: Math.max(0, (bq().n || 0) + +x), cs: 0, y: 0 }); redrawSheet(); },
});
ICON.turn = '<rect x="3" y="9" width="18" height="11" rx="2"/><path d="M8 5.500A7 7 0 0 1 16 5.500M16 2.500v3h-3"/>';
document.addEventListener('change', e => { const f = e.target.matches?.('[data-bqf]') && e.target.files[0]; if (f) bLoad(f); });
document.addEventListener('visibilitychange', () => { if ($('rd')?.open) { if (document.hidden) { rdBump(); rdSave(); } else RD.last = Date.now(); } });
addEventListener('pagehide', () => { if ($('rd')?.open) { rdBump(); rdSave(); } });

/* ---------- الكتابة والصوت ---------- */
const write = (bind, text) => { const [id, f] = bind.split('~'); Store.edit(id, { [f]: text }); };
const Mic = (() => {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  let dict = null, rec = null, srOff = !SR, bound = false;
  const typed = why => { S.mic = null; S.live = ''; S.micMsg = why || 'التسجيل من الصفحة مو متاح في هالجهاز. اضغطي المايك اللي في الكيبورد وتكلمي، والكلام ينكتب هنا.'; const f = S.micFor; render(); $('a-' + f)?.focus(); };
  const put = t => { t = t.trim(); if (!t || !S.micFor) return; const [id, f] = S.micFor.split('~'), old = (Store.get(id)[f] || '').trimEnd(), v = old ? old + ' ' + t : t; const el = $('a-' + S.micFor); if (el) el.value = v; write(S.micFor, v); render(); };
  const init = async () => {
    try { dict = await window.claude?.use?.('dictation') || null; } catch (e) { dict = null; }
    if (dict && !bound) { bound = true;
      dict.onPartial(e => { S.live = e.text; render(); }); dict.onFinal(e => { S.live = ''; put(e.text); });
      dict.onState(e => { if (e.state === 'idle') { S.mic = null; S.live = ''; render(); } }); }
  };
  const browser = b => {
    if (srOff) return typed();
    try {
      rec = new SR(); rec.lang = 'ar-SA'; rec.continuous = true; rec.interimResults = true; let bad = '';
      rec.onresult = e => { let live = ''; for (let i = e.resultIndex; i < e.results.length; i++) if (e.results[i].isFinal) put(e.results[i][0].transcript); else live += e.results[i][0].transcript; S.live = live; render(); };
      rec.onerror = e => { bad = e.error; };
      rec.onend = () => { rec = null; if (S.mic !== b) return; if (bad && bad !== 'no-speech' && bad !== 'aborted') { if (bad === 'not-allowed' || bad === 'service-not-allowed') srOff = true; return typed(); } S.mic = null; S.live = ''; if (bad === 'no-speech') S.micMsg = 'ما سمعت شي، جربي مرة ثانية.'; render(); };
      rec.start(); S.mic = b; render();
    } catch (e) { typed(); }
  };
  return {
    init,
    toggle(b) {
      if (S.mic) { const was = S.mic; S.mic = null; S.live = ''; if (dict?.active()) dict.stop().catch(() => {}); else try { rec?.stop(); } catch (e) {} if (was === b) return; S.micFor = b; }
      S.micFor = b; S.micMsg = '';
      if (dict) { S.mic = b; dict.start({ language: 'ar' }).catch(e => { S.mic = null; if (e.code === 'stopped') return render(); if (e.code === 'unavailable') { dict = null; return browser(b); } if (e.code === 'dismissed') return render(); typed(); }); }
      else browser(b);
    },
    stop() { if (S.mic) { S.mic = null; S.live = ''; if (dict?.active()) dict.stop().catch(() => {}); try { rec?.stop(); } catch (e) {} } },
  };
})();

/* ---------- الرسم والأحداث ---------- */
const TABS = [['today', 'today', 'اليوم'], ['deen', 'grid', 'أقسامي'], ['journal', 'journal', 'يومياتي'], ['goals', 'goals', 'أهدافي'], ['review', 'review', 'المراجعة']];
const tabOf = v => ['deen', 'learn', 'health', 'care', 'work', 'money'].includes(v) ? 'deen' : ['clean', 'rewards'].includes(v) ? 'goals' : v;
let booted = false;
const render = () => {
  if (!booted) return;
  if (!secOn(S.v)) S.v = 'today';
  paint($('nav'), `<p class="brand">أهداف الحياة</p>${TABS.filter(x => x[0] !== 'deen' || firstSec()).map(([v, i, t]) => `<button class="tab" data-a="go|${v === 'deen' ? firstSec() : v}"${tabOf(S.v) === v ? ' aria-current="page"' : ''}>${I(i)}${t}</button>`).join('')}${Object.entries(VIEWS).filter(([v]) => secOn(v)).map(([v, t]) => `<button class="wide" data-a="go|${v}"${S.v === v ? ' aria-current="page"' : ''}>${I(v)}${t}</button>`).join('')}`);
  const m = $('main'), warn = ['local', 'lost', 'full', 'preview'].includes(Store.status().mode) || !Store.status().lsOk ? `<p class="warn" id="warn" role="status">${syncText()}</p>` : '<p id="warn" hidden></p>';
  if (['add', 'settings'].includes(S.lv) && m.dataset.v === S.v && $('lgv')?.dataset.v === S.lv) return;
  if (m.dataset.v !== S.v) { m.innerHTML = warn + page[S.v](); m.dataset.v = S.v; } else paint(m, warn + page[S.v]());
  if ($('syncline')) $('syncline').textContent = syncText();
};
const remember = () => { try { sessionStorage.setItem('planner27:ui', JSON.stringify({ v: S.v })); } catch (e) {} };

document.addEventListener('click', e => {
  const b = e.target.closest('[data-a]'); if (!b || b.disabled) return;
  const [f, ...a] = b.dataset.a.split('|');
  if (S.mic && ['go', 'day', 'open', 'rv', 'rmove'].includes(f)) Mic.stop();
  act[f](...a); render();
  if (S.sheet && ['quickHabit'].includes(f)) redrawSheet();
});
/* سحب مؤشر النوم */
let turning = false;
const turn = e => {
  const r = document.querySelector('[data-gauge] svg')?.getBoundingClientRect(); if (!r) return;
  const x = e.clientX - (r.left + r.width / 2), y = r.top + r.height * 104 / 112 - e.clientY, a = y <= 0 ? (x < 0 ? 0 : 1) : 1 - Math.atan2(y, x) / Math.PI;
  const v = Math.round((3 + a * 8) * 2) / 2; if (day(cd()).sleep !== v) { dset(cd(), { sleep: v }); render(); }
};
document.addEventListener('pointerdown', e => { const g = e.target.closest?.('[data-gauge]'); if (!g) return; turning = true; document.activeElement?.blur?.(); try { g.setPointerCapture(e.pointerId); } catch (x) {} turn(e); });
document.addEventListener('pointermove', e => { if (turning) turn(e); });
for (const t of ['pointerup', 'pointercancel']) document.addEventListener(t, () => { turning = false; });
document.addEventListener('submit', e => { e.preventDefault(); forms[e.target.dataset.f]?.(); render(); });
document.addEventListener('input', e => {
  const el = e.target;
  if (el.dataset.b) write(el.dataset.b, el.value);
  else if (el.dataset.t) dset(cd(), { t: { [el.dataset.t]: { t: el.value, ...(el.value.trim() ? {} : { d: false }) } } });
  else if (el.dataset.g) { const g = el.dataset.g, b = goalPct(Store.get(g)); Store.edit(g, { p: +el.value }); if (b < 100 && +el.value === 100) party('حققتي هدفك!'); render(); }
  else if ('sleep' in el.dataset) { const v = parse(el.value); if (!el.value.trim()) dset(cd(), { sleep: null }); else if (v >= 0 && v <= 24) dset(cd(), { sleep: v }); }
});
document.addEventListener('focusout', e => { if (e.target.matches('[data-t],[data-sleep],[data-b]')) setTimeout(render, 0); });
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.dataset.t && !e.isComposing) { e.preventDefault(); const nx = $('t' + (+e.target.dataset.t + 1)); nx ? nx.focus() : e.target.blur(); } });
addEventListener('hashchange', () => { const v = location.hash.slice(1); if (VIEWS[v] && v !== S.v) act.go(v); });
let lastDay = today();
setInterval(() => { if (today() !== lastDay) { lastDay = today(); render(); } }, 30000);
addEventListener('visibilitychange', () => { if (!document.hidden && today() !== lastDay) { lastDay = today(); render(); } });

const boot = d => {
  let ui = {}; try { ui = JSON.parse(sessionStorage.getItem('planner27:ui')) || {}; } catch (e) {}
  const h = location.hash.slice(1); S.v = VIEWS[h] ? h : VIEWS[d?.v] ? d.v : VIEWS[ui.v] ? ui.v : 'today';
  if (d) { S.day = d.day ?? null; S.month = d.month ?? null; S.rv = d.rv || 'week'; S.rk = d.rk ?? null; }
  booted = true; Mic.init(); let first = true;
  Store.start(why => {
    if (why === 'edit') return;                    // التعديل نفسه يرسم الشاشة
    render();
    if (first && d) { first = false; if (d.wnew && $('wnew')) $('wnew').value = d.wnew; if (d.sheet) try { openSheet(d.sheet.a); if (d.sheet.d) { S.sheet.d = d.sheet.d; redrawSheet(); } d.sheet.vals.forEach(([i, v]) => { if ($(i)) $(i).value = v; }); } catch (e) {} }
  });
};
boot(); zSeed(); zMerge(); Life.start(); render();
}
