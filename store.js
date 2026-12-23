/* حفظ البلانر في الجوال: مفتاح مستقل pl.v1، وما يلمس lg.v1 (الدروس والتنظيف).
   مهم عند أي تعديل لاحق: لا تغيّر أسماء المستندات ولا الحقول، فهي بيانات محفوظة.
   d-YYYY-MM-DD يوم (wm دقايق المشي) · m-YYYY-MM حركات الشهر · h-* خطوة يومية · g-* هدف · r-* مكافأة · x-* مكافأة مأخوذة
   work مهام الشغل · settings الإعدادات · w-* و mo-* المراجعات · cycle أيام الدورة {s أول يوم، n عدد الأيام} · sleep وقت «نمت» لين تضغط «قمت» · mind في بالي · secs داخل settings و off داخل الهدف: الموقوف
   الحذف يكون بعلامة del أو قيمة null، ولا يمسح المستند. */
const Store = (() => {
  const KEY = 'pl.v1';
  let docs = {}, lsOk = true, onChange = () => {};
  const isObj = v => v && typeof v === 'object' && !Array.isArray(v);
  const merge = (a, b) => { const o = isObj(a) ? { ...a } : {}; for (const k in b) o[k] = isObj(b[k]) ? merge(o[k], b[k]) : b[k]; return o; };
  const write = () => localStorage.setItem(KEY, JSON.stringify(docs));
  const keep = () => {
    try { write(); lsOk = true; } catch (e) {
      try { Life.slim(); write(); lsOk = true; } catch (e2) { lsOk = false; }   // امتلت المساحة: نخفف وصف المقاطع ونعيد
    }
  };
  const read = () => {
    const raw = localStorage.getItem(KEY); if (!raw) return {};
    try { const d = JSON.parse(raw); if (isObj(d)) return d; } catch (e) {}
    try { localStorage.setItem(KEY + '.bad', raw); } catch (e) {}   // ملف تالف: نحتفظ به قبل ما نبدأ من جديد
    return {};
  };
  return {
    start(cb) {
      onChange = cb; try { docs = read(); } catch (e) { lsOk = false; } onChange('data');
      navigator.storage?.persist?.().catch(() => {});
      addEventListener('storage', e => { if (e.key === KEY) { docs = read(); onChange('data'); } });
    },
    edit(id, patch) { docs[id] = merge(docs[id], patch); keep(); onChange('edit'); },
    get: id => docs[id] || {}, has: id => !!docs[id], all: () => docs,
    list: pre => Object.keys(docs).filter(k => k.startsWith(pre)).sort().map(k => ({ id: k, ...docs[k] })),
    status: () => ({ mode: 'phone', waiting: 0, lsOk }),
    dump: () => docs,
    load(d) { docs = d; keep(); onChange('data'); },
  };
})();
