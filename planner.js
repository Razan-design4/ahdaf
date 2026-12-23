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
  return Object.values(m).filter(h => h.n && secOn(h.sec) && (!h.g || goalOn(Store.get(h.g)))).sort((a, b) => (a.o ?? 1e15) - (b.o ?? 1e15));
};
const active = (k, all = habits()) => all.filter(h => (!h.from || h.from <= k) && (!h.off || k < h.off) && (!h.days || !h.days.length || h.days.includes(D(k).getDay())));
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
  let p = Object.values(d.h || {}).filter(Boolean).length * P.habit;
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
const habBtn = (h, d, edit) => `<div class="hrow" data-k="${h.id}"><button class="hab" style="--c:var(--${h.sec === 'life' ? 'moon' : h.sec})" data-a="hab|${h.id}" aria-pressed="${!!(d.h || {})[h.id]}"><span class="box">${I('check')}</span><span>${E(h.n)}</span></button>${edit ? `<button class="ib flat" data-a="sheet|habit|${h.id}" aria-label="تعديل ${E(h.n)}">${I('edit')}</button>` : ''}</div>`;
const prayers = d => { const ps = active(cd()).filter(h => h.pray); return ps.length && !noPray(cd()) ? `<div class="pray">${ps.map(h => `<button class="hab" data-k="${h.id}" style="--c:var(--deen)" data-a="hab|${h.id}" aria-pressed="${!!(d.h || {})[h.id]}"><span class="box">${I('check')}</span><span>${E(h.n)}</span></button>`).join('')}</div>` : ''; };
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
    <section class="card"><div class="top"><h2>الأذكار والورد</h2><span class="mut num">${n(dn)} من ${n(hs.filter(h => !(h.pray && noPray(cd()))).length)}</span></div><div class="habs">${hs.filter(h => !h.pray).map(h => habBtn(h, d, 1)).join('')}</div><button class="btn link" data-a="sheet|habit|new|deen">${I('plus')}أضيفي خطوة</button></section>${cd() === today() ? lessonCard() : ''}</div>`;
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
    const now = D(today().slice(0, 7) + '-01'), months = Math.max(1, (2027 - now.getFullYear()) * 12 + 12 - now.getMonth());
    const cats = {}; list.filter(t => t.ty === 'out').forEach(t => cats[t.c || 'أخرى'] = (cats[t.c || 'أخرى'] || 0) + t.a);
    return head('فلوسي') + segLife() + `<div class="head" style="margin-bottom:12px"><button class="ib" data-a="month|-1" aria-label="الشهر اللي قبل">${I('next', 'flip')}</button><div style="text-align:center"><h2>${fmt(mk + '-01', { month: 'long', year: 'numeric' })}</h2></div><button class="ib" data-a="month|1" aria-label="الشهر اللي بعد">${I('next')}</button></div>
    <div class="stack two"><div class="tiles span"><div class="tile"><span>الدخل</span><b class="num">${n(inc, 2)}</b></div><div class="tile"><span>المصروفات</span><b class="num">${n(out, 2)}</b></div><div class="tile"><span>الادخار</span><b class="num">${n(sv, 2)}</b></div><div class="tile"><span>الباقي معي</span><b class="num">${n(inc - out - sv, 2)}</b></div></div>
    <button class="btn main full span" data-a="sheet|tx|new">${I('plus')}سجّلي حركة</button>
    <section class="card"><div class="top"><h2>${g.target ? E(g.name || 'هدفي المالي') : 'هدفي المالي'}</h2><button class="btn link" data-a="sheet|savegoal">${g.target ? 'تعديل' : 'حددي هدفك'}</button></div>${g.target ? `<p style="margin-bottom:8px">${left ? `باقي لك <b>${money(left)}</b>` : '<b>وصلتي هدفك</b>'}</p>${bar(tot / g.target * 100, 'money')}<p class="note">جمّعتي ${money(tot)} من ${money(g.target)}.${left && months > 0 ? ` لو ادخرتي ${money(Math.ceil(left / months))} بالشهر توصلين له نهاية ٢٠٢٧.` : ''}</p>` : '<p class="empty">حددي المبلغ، وكل ادخار تسجلينه يقرّبك له.</p>'}</section>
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
    <section class="card"><div class="top"><h2>${secOn('money') ? 'مزاجي وفلوسي' : 'مزاجي'}</h2></div><p>${moods.length ? moods.map(m => m[0] + ' ' + n(m[1])).join('، ') : '<span class="mut">ما سجلتي مزاجك هالفترة.</span>'}</p>${secOn('money') ? `<p class="note">صرفتي ${money(sum(allTx, 'out'))} وادخرتي ${money(sum(allTx, 'save'))}.</p>` : ''}</section>${lifeReview(ks)}</div>`;
  },
};

/* ---------- طلب العلم وتنظيف البيت: من بيانات التطبيق نفسها (life.js) ---------- */
Object.assign(ICON, {
  learn: '<path d="M3 9l9-4.500L21 9l-9 4.500zM7 11.200V16c1.500 1.300 3.200 2 5 2s3.500-.7 5-2v-4.800M21 9v5"/>',
  clean: '<path d="M12 4l1.700 4.800L18.500 10.500l-4.800 1.700L12 17l-1.700-4.800L5.500 10.500l4.800-1.700zM18.500 15.500l.8 2.200 2.200.8-2.200.8-.8 2.200-.8-2.200-2.200-.8 2.200-.8z"/>',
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
    <section class="card"><div class="top"><h2>إذا عندك طاقة</h2></div><div class="chips">${c.energy.map(x => `<button class="chip" data-a="lf|cpick|${x.id}" aria-pressed="${c.pick === x.id}">${x.name}</button>`).join('')}</div>${en ? en.learn ? old(Life.parts(en.id)) : `<div class="habs one" style="margin-top:6px">${tick('lf|ctick|small:' + en.id, T('small:' + en.id), E(en.t), 'work')}</div>${old(Life.chips(en.name + ' ' + en.t))}` : ''}</section>
    <section class="card"><div class="top"><h2>إذا فيه</h2></div><div class="habs">${[['dish', 'صحون'], ['wash:me', 'غسلت ملابسي'], ['wash:fam', 'غسلت ملابس أهلي']].map(x => tick('lf|ctick|' + x[0], T(x[0]), x[1], 'work')).join('')}<button class="hab" style="--c:var(--work)" data-a="lf|ctick|iron" aria-pressed="${T('iron')}" aria-label="الكوي"><span class="box">${I('check')}</span>${I('iron', 'ironi')}</button></div></section>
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
const nowH = () => { const d = new Date(); return d.getHours() + d.getMinutes() / 60; };
/* كل المستحق في اليوم. o ترتيبه الحين، و null يعني مو وقته */
const dueAll = k => {
  const d = day(k), now = k === today(), h = nowH(), at = prayAt(), cp = now ? PR[at.filter(t => t <= h).length - 1] : null, am = h < at[2], rise = 2 * at[1] - at[3], out = [];
  const col = x => x.sec === 'life' ? 'moon' : x.sec;
  active(k).forEach(x => {
    if (x.pray && noPray(k)) return;
    const o = x.pray ? (x.id === cp ? 0 : null) : x.id === 'adhkar_am' ? (h >= at[0] && h < rise ? 1 : null) : x.id === 'adhkar_pm' ? (am ? null : 1) : 6;
    out.push({ id: x.id, c: col(x), n: E(x.n), on: !!(d.h || {})[x.id], a: 'hab|' + x.id, o, icon: { walk: 'walk', health: 'health', care: 'care', work: 'work', deen: 'deen', life: 'today' }[x.id === 'walk' ? 'walk' : x.sec], pray: x.pray, keep: x.sec === 'life' });
  });
  tasksOf(d).filter(t => (t.t || '').trim()).forEach(t => out.push({ id: 't' + t.i, c: 'moon', n: E(t.t), on: !!t.d, a: 'task|' + t.i, o: 3, icon: 'check', task: 1 }));
  if (now) minds().filter(x => x.on === k && !x.d).forEach(x => out.push({ id: x.id, c: 'moon', n: E(x.t), on: false, a: 'mind|' + x.id, o: 1.5, icon: 'bulb' }));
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
  const body = `<span class="ic" style="color:var(--${x.c})">${I(x.icon)}</span><span class="dt"><b>${x.n}</b>${x.sub ? `<span class="mut sm">${x.sub}</span>` : ''}</span>`, box = `<span class="lb"><span>${I('check')}</span></span>`;
  return `<div class="due${big ? ' big' : ''}" data-k="${x.id}" style="--c:var(--${x.c})">${x.go ? `<button class="dgo" data-a="go|${x.go}">${body}</button>${x.a ? `<button class="dbx" data-a="tk|${x.a}" aria-pressed="${x.on}" aria-label="${x.n}">${box}</button>` : ''}` : `<button class="dgo" data-a="tk|${x.a}" aria-pressed="${x.on}">${body}${box}</button>`}</div>`;
};
const dueTile = x => `<button class="hab" data-k="${x.id}" style="--c:var(--${x.c})" data-a="tk|${x.a}" aria-pressed="${x.on}"><span class="box">${I('check')}</span><span>${x.id === 'water' ? 'موية' : x.n}</span></button>`;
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
  habits: () => { const hs = habits().filter(h => !h.off); return `<div class="sh">${top('خطواتي اليومية')}${Object.entries(SEC).filter(([s]) => secOn(s)).map(([s, t]) => { const mine = hs.filter(h => h.sec === s); return `<div><div class="hline"><h3 class="grow">${t}</h3><button class="ib flat" data-a="sheet|habit|new|${s}" aria-label="خطوة جديدة في ${t}">${I('plus')}</button></div><div class="chips">${mine.map(h => `<button class="chip" data-k="${h.id}" data-a="sheet|habit|${h.id}">${E(h.n)}</button>`).join('')}</div>${(l => l.length ? `<p class="mut sm" style="margin:8px 0 4px">أفكار، اضغطي وتنضاف</p><div class="chips">${l.map(x => `<button class="chip" style="background:none;border:1px dashed var(--mut)" data-a="quickHabit|${x}|${s}">${I('plus')}${x}</button>`).join('')}</div>` : '')(IDEAS[s].filter(x => !hs.some(h => h.n === x)))}</div>`; }).join('')}</div>`; },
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
  hab(id) { const k = cd(), on = !(day(k).h || {})[id]; withParty(k, () => dset(k, { h: { [id]: on } })); if (on && id === 'walk') party('كفو، مشيتي اليوم!'); },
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
setInterval(() => { if (S.v === 'today' && !S.sheet && !document.activeElement?.matches('input,textarea')) render(); }, 60000);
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
boot(); Life.start();
}
