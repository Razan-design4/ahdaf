/* محرك طلب العلم وتنظيف البيت: نفس كود أهداف الحياة ونفس بيانات lg.v1 */
const Life=(()=>{
/* ============ أيقونات (Lucide) ============ */
const ICONS={
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
 moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
 home:'<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
 layers:'<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 cal:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
 gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
 play:'<path d="m7 4 13 8-13 8z"/>',
 check:'<path d="M20 6 9 17l-5-5"/>',
 pen:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
 chev:'<path d="m15 18-6-6 6-6"/>',
 list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
 video:'<rect x="2" y="5" width="15" height="14" rx="2"/><path d="m17 10 5-3v10l-5-3"/>',
 mic:'<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v5"/>',
 lock:'<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
 refresh:'<path d="M21 12a9 9 0 0 1-15.5 6.3L3 16M3 12a9 9 0 0 1 15.5-6.3L21 8"/><path d="M21 3v5h-5M3 21v-5h5"/>',
 trash:'<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 heart:'<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 12 5a5.5 5.5 0 0 0-10 3.5c0 2.3 1.5 4 3 5.5l7 7z"/>',
 book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
 star:'<path d="m12 2 3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21l1.4-7L2 9.3l7-.8z"/>',
 eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
 down:'<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',
 up:'<path d="M12 21V9M7 14l5-5 5 5M5 3h14"/>'
};
const ic=(n,cls='')=>`<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg>`;

/* ============ المواضيع والجدول ============ */
const SECTIONS=[
 {id:'iman',name:'التأسيس',hint:'الدرس الصباحي'},
 {id:'joy',name:'متعة وثقافة',hint:'المساء، اختياري'}
];
const TOPICS={
 asma:{name:'أسماء الله الحسنى',sec:'iman',icon:'star',kw:['تعرف عليه','تعرّف عليه','أسماء الله','اسماء الله','الأسماء الحسنى','الاسماء الحسنى','اسم الله','الرحمن','الرحيم','اللطيف','الودود','الكريم','الحليم','الغفور']},
 tawheed:{name:'التوحيد والعقيدة',sec:'iman',icon:'heart',kw:['توحيد','التوحيد','عقيدة','العقيدة','معرفة الله','الإيمان بالله','الايمان','أركان الإيمان','القدر','الواسطية','الطحاوية']},
 quran:{name:'القرآن',sec:'iman',icon:'book',kw:['تدبر','تفسير','سورة','القرآن','القران','آية','ايات','آيات','جزء عم','تلاوة']},
 salah:{name:'الصلاة والأذكار',sec:'iman',icon:'sun',kw:['الصلاة','صلاة','الخشوع','الوضوء','أذكار','اذكار','الذكر','الدعاء','دعاء','الصيام','الزكاة','العبادة','عبادات','قيام الليل']},
 seerah:{name:'السيرة والقصص',sec:'iman',icon:'book',kw:['السيرة النبوية','سيرة النبي','السيرة','سيرة','النبي','الرسول','صلى الله عليه وسلم','قصص الأنبياء','قصة نبي','الأنبياء','الصحابة','صحابي','الصحابي','أبو بكر','عمر بن الخطاب','عثمان','علي بن أبي طالب','خديجة','عائشة','يوسف عليه','موسى عليه','إبراهيم عليه','نوح']},
 raqaiq:{name:'رقائق وتزكية',sec:'iman',icon:'heart',kw:['مدارج السالكين','رقائق','تزكية','القلب','القلوب','أعمال القلوب','السير إلى الله','الإخلاص','التوبة']},
 podcast:{name:'بودكاست ديني',sec:'iman',icon:'mic',kw:['بودكاست','podcast','بودكاست ديني','حلقة بودكاست']},
 season:{name:'مواسم ورمضان',sec:'iman',icon:'moon',kw:['شهر رجب','شهر شعبان','في شعبان','الاستعداد لرمضان','استقبال رمضان','قبل رمضان','نستعد لرمضان','الأشهر الحرم','العشر الأواخر','ليلة القدر','عشر ذي الحجة','يوم عرفة','عاشوراء']},
 kahf:{name:'سورة الكهف',sec:'iman',icon:'book',kw:['الكهف']},
 poetry:{name:'شعر',sec:'joy',icon:'pen',kw:['شعر','قصيدة','ديوان','شاعر','الشاعر','أبيات','المتنبي','نزار']},
 history:{name:'تاريخ وقصص',sec:'joy',icon:'book',kw:['تاريخ','التاريخ','قصة','قصص','حضارة','الدولة','الأندلس','العثمانية','العباسية','الأموية','حرب','معركة']},
 sports:{name:'رياضة',sec:'joy',icon:'heart',kw:['رياضة','تمارين','تمرين','لياقة','مشي','يوغا','workout','بيلاتس','تمدد']},
 travel:{name:'سفر وثقافات',sec:'joy',icon:'eye',kw:['سفر','رحلتي إلى','رحلتي الى','السياحة','سياحة','ثقافة','ثقافات','دولة','بلاد','اليابان','تركيا','المغرب','travel','vlog']},
 free:{name:'منوع',sec:'joy',icon:'star',kw:[]},
 listen:{name:'وقت الفراغ',sec:'joy',icon:'mic',kw:[]}
};
// keyword priority: more specific topics first
const KW_ORDER=['season','kahf','raqaiq','podcast','asma','seerah','salah','tawheed','quran','poetry','sports','travel','history'];
const DAYS=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
// slot: list of topics, first non-empty wins
const SCHEDULE={
 0:{m:['asma','tawheed'],e:['@joy']},
 1:{m:['quran'],e:['@joy']},
 2:{m:['salah'],e:['@joy']},
 3:{m:['seerah'],e:['@joy']},
 4:{m:['quran'],e:['@joy']},
 5:{m:['kahf'],e:['@joy']},
 6:{m:['podcast'],e:['raqaiq','@joy']}
};
const LEVELS={1:'مستوى ١، أساسيات',2:'مستوى ٢، متوسط',3:'مستوى ٣، تعمق'};
const FOUNDATION=['asma','tawheed','quran','salah','seerah'];
const SINGLE_EVERY=3;
const PART_MIN=25*60, LONG_SEC=35*60, MORNING_SHORT=20*60;

/* ============ تخزين ============ */
const KEY='lg.v1';
let S=load();
function load(){
  try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.items)return s}catch(e){try{localStorage.setItem(KEY+'.bad',localStorage.getItem(KEY))}catch(x){}}
  return {items:[],settings:{apiKey:'',inbox:''},lastSync:0,doneLog:[]};
}
const slimDesc=d=>{d=String(d||'');if(d.length<=300)return d;const ts=d.split('\n').filter(l=>/\d{1,2}:\d{2}/.test(l)).join('\n').slice(0,2500);return d.slice(0,200)+(ts?'\n'+ts:'')};
function compact(){(S.items||[]).forEach(it=>{(it.videos||[]).forEach(v=>{if(v.desc&&v.desc.length>300)v.desc=slimDesc(v.desc);delete v.thumb});if(it.video&&it.video.desc&&it.video.desc.length>300)it.video.desc=slimDesc(it.video.desc);if(it.desc&&it.desc.length>300)it.desc=slimDesc(it.desc)})}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){compact();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e2){(S.items||[]).forEach(it=>{if(it.topic==='listen')(it.videos||[]).forEach(v=>{delete v.desc})});try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e3){toast('الذاكرة مليانة')}}}}
function mergeCustom(){(S.custom||[]).forEach(c=>{TOPICS[c.id]={name:c.name,sec:'joy',icon:'star',kw:c.kw||[]}})}
mergeCustom();
// المساء: اختيارها هي لكل يوم، وإلا التطبيق يختار
function morningOf(d){const m=SCHEDULE[d].m;const di=S.items&&S.items.find(i=>i.id===S.daily&&!itemDone(i));if(di&&m[0]===di.topic&&FOUNDATION.includes(di.topic))return FOUNDATION.filter(t=>t!==di.topic&&!['quran'].includes(t)).slice(0,2);return m}
function eveningOf(d){const c=(S.evening||{})[d];if(c&&TOPICS[c])return [c,'@joy'];return SCHEDULE[d].e}
const uid=()=>Math.random().toString(36).slice(2,10)+Date.now().toString(36);

/* ============ أدوات ============ */
const nf=new Intl.NumberFormat('ar-SA');
const N=n=>nf.format(n);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function fmtDur(sec){
  if(!sec)return '';
  const m=Math.round(sec/60);
  if(m<60)return `${N(m)} دقيقة`;
  const h=Math.floor(m/60),r=m%60;
  return r?`${N(h)} س و${N(r)} د`:`${N(h)} ساعة`;
}
function fmtClock(sec){
  sec=Math.max(0,Math.round(sec));
  const h=Math.floor(sec/3600),m=Math.floor(sec%3600/60),s=sec%60;
  const p=x=>String(x).padStart(2,'0');
  return h?`${h}:${p(m)}:${p(s)}`:`${m}:${p(s)}`;
}
function isoDur(d){const m=/P(?:(\d+)D)?T?(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/.exec(d||'');if(!m)return 0;return (+m[1]||0)*86400+(+m[2]||0)*3600+(+m[3]||0)*60+(+m[4]||0)}
function toast(msg){hook.toast(msg)}
function hijri(d=new Date()){try{return new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura',{day:'numeric',month:'long',year:'numeric'}).format(d).replace(/\s?هـ$/,'')+' هـ'}catch(e){return ''}}
function greg(d=new Date()){return new Intl.DateTimeFormat('ar-SA-u-ca-gregory',{day:'numeric',month:'long'}).format(d)}
function hParts(d=new Date()){try{const p=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn',{day:'numeric',month:'numeric'}).formatToParts(d);return {m:+p.find(x=>x.type==='month').value,d:+p.find(x=>x.type==='day').value}}catch(e){return {m:0,d:0}}}
function daysUntil(month){const t=new Date();for(let i=1;i<400;i++){const d=new Date(t);d.setDate(t.getDate()+i);const h=hParts(d);if(h.m===month&&h.d===1)return i}return 0}
function season(){
  const h=hParts();
  if(h.m===7||h.m===8){const n=daysUntil(9);return {title:h.m===7?'رجب، بداية الاستعداد':'شعبان، تجهيز القلب لرمضان',sub:`باقي ${N(n)} يوم على رمضان إن شاء الله`,pct:Math.max(0,Math.min(1,1-n/60))}}
  if(h.m===9)return {title:'رمضان مبارك',sub:h.d>=21?'العشر الأواخر، اجتهدي فيها':`اليوم ${N(h.d)} من رمضان`,pct:h.d/30};
  if(h.m===12&&h.d<=10)return {title:'العشر الأوائل من ذي الحجة',sub:`اليوم ${N(h.d)} من العشر`,pct:h.d/10};
  if(h.m===1&&h.d<=10)return {title:'محرم وعاشوراء',sub:h.d<10?`باقي ${N(10-h.d)} أيام على عاشوراء`:'اليوم عاشوراء',pct:h.d/10};
  return null;
}

/* ============ تصنيف تلقائي ============ */
// العنوان أول: إذا العنوان واضح ناخذ منه، وإلا نشوف الوصف والباقي
function guessBy(title,rest){const a=guessTopic(title);return a!=='free'?a:guessTopic(title+' '+rest)}
function guessTopic(text){
  const t=(text||'').toLowerCase();
  if(t.includes('الكهف'))return 'kahf';
  let best=null,score=0;
  for(const id of KW_ORDER){
    let s=0;for(const k of TOPICS[id].kw){if(t.includes(k.toLowerCase()))s+=k.length>4?2:1}
    if(s>score){score=s;best=id}
  }
  return best||'free';
}
function seasonMonth(t){
  t=t||'';
  if(/شعبان|استعداد لرمضان|الاستعداد لرمضان|استقبال رمضان|قبل رمضان|نستعد لرمضان|تستعد/.test(t))return 8;
  if(/رجب|الأشهر الحرم/.test(t))return 7;
  if(/ذي الحجة|ذو الحجة|عرفة|الحج|الأضحى/.test(t))return 12;
  if(/عاشوراء|محرم/.test(t))return 1;
  return 9;
}
const MONTHS={7:'رجب',8:'شعبان',9:'رمضان',12:'ذو الحجة',1:'محرم'};
// تدرج القصص: الأنبياء ثم السيرة ثم الصحابة
function storyStage(t){t=t||'';if(/الأنبياء|الانبياء|نبي الله|عليه السلام|آدم|نوح|إبراهيم|موسى|عيسى|يوسف/.test(t))return 1;if(/الصحابة|صحابي|الصحابي|رضي الله|الخلفاء|أبو بكر|عمر بن|عثمان|خديجة|عائشة/.test(t))return 3;return 2}
// إذا خلصتي سلسلة من مرحلة، أي شي جديد من نفس المرحلة يروح آخر الطابور، عشان توصلين للسيرة
const rawStage=i=>i.stage||storyStage(i.title);
const stageOf=i=>{if(i.topic!=='seerah')return 0;const st=rawStage(i);const doneSt=S.items.some(x=>x!==i&&x.topic==='seerah'&&x.type==='series'&&itemDone(x)&&rawStage(x)===st);return doneSt?st+3:st};
function guessLevel(text,count){
  const t=text||'';
  if(/مدارج|زاد المعاد|شرح كتاب|متن|الواسطية|الطحاوية|إحياء|الفوائد لابن القيم|تعمق|متقدم/.test(t))return 3;
  if(/مبتدئ|للمبتدئين|مختصر|ميسر|مبسط|سهل|بداية|للأطفال|أساسيات|خطوة/.test(t))return 1;
  if(count&&count>40)return 2;
  return 1;
}

/* ============ تقسيم المقاطع ============ */
function parseChapters(desc,dur){
  if(!desc)return [];
  const out=[];
  for(const line of desc.split(/\n/)){
    const m=/(?:^|\s)((?:\d{1,2}:)?\d{1,2}:\d{2})(?:\s|$)/.exec(line);
    if(!m)continue;
    const p=m[1].split(':').map(Number);const s=p.length===3?p[0]*3600+p[1]*60+p[2]:p[0]*60+p[1];
    const title=line.replace(m[1],'').replace(/^[\s\-–—:|•·]+|[\s\-–—:|•·]+$/g,'').trim();
    out.push({s,title});
  }
  out.sort((a,b)=>a.s-b.s);
  if(out.length<3||out[0].s!==0)return [];
  if(dur&&out[out.length-1].s>dur)return [];
  return out;
}
function partsOf(v){
  const d=v.duration||0;
  if(!d||d<=LONG_SEC)return [{from:0,to:d,title:''}];
  const ch=parseChapters(v.desc,d);
  if(ch.length){
    const parts=[];let cur=null;
    ch.forEach((c,i)=>{
      const end=i+1<ch.length?ch[i+1].s:d;
      if(!cur){cur={from:c.s,to:end,titles:[c.title]}}
      else if(end-cur.from<=PART_MIN+10*60){cur.to=end;cur.titles.push(c.title)}
      else{parts.push(cur);cur={from:c.s,to:end,titles:[c.title]}}
    });
    if(cur)parts.push(cur);
    return parts.map(p=>({from:p.from,to:p.to,title:p.titles.filter(Boolean).slice(0,2).join('، ')}));
  }
  const n=Math.ceil(d/PART_MIN),len=d/n,parts=[];
  for(let i=0;i<n;i++)parts.push({from:Math.round(i*len),to:i===n-1?d:Math.round((i+1)*len),title:''});
  return parts;
}

/* ============ المنطق: وش أشوف اليوم؟ ============ */
const videosOf=it=>it.type==='series'?it.videos:[it.video];
const vDone=v=>v.done;
function itemProgress(it){
  const vs=videosOf(it);let tot=0,dn=0;
  vs.forEach(v=>{const n=partsOf(v).length;tot+=n;dn+=v.done?n:Math.min(v.partsDone||0,n)});
  return {tot,dn,pct:tot?dn/tot:0,eps:vs.length,epsDone:vs.filter(vDone).length};
}
const itemDone=it=>videosOf(it).every(vDone);
function joyTopics(){return Object.keys(TOPICS).filter(t=>t!=='listen'&&TOPICS[t].sec==='joy'&&topicItems(t).some(i=>!itemDone(i)))}
// تنويع: الموضوع اللي ما شفتيه من زمان يطلع أول، واللي شفتيه أمس يتأخر
function lastSeen(t){let m=0;topicItems(t).forEach(i=>videosOf(i).forEach(v=>{if(v.doneAt&&v.doneAt>m)m=v.doneAt;if(v.partAt&&v.partAt>m)m=v.partAt}));return m}
function joyRotated(){
  const today=new Date().toDateString();
  const pinnedTomorrow=(S.evening||{})[(new Date().getDay()+1)%7];
  return joyTopics().map(t=>{let ls=lastSeen(t);if(ls&&new Date(ls).toDateString()===today)ls=0;return {t,ls}})
    .sort((a,b)=>(a.t===pinnedTomorrow)-(b.t===pinnedTomorrow)||a.ls-b.ls).map(x=>x.t);
}
function slotsPerWeek(topic){if(TOPICS[topic]&&TOPICS[topic].sec==='joy'){const fixed=Object.values(S.evening||{}).filter(x=>x===topic).length;return Math.max(1,fixed||Math.floor(6/Math.max(1,joyTopics().length)))}let n=0;for(const d in SCHEDULE){if(SCHEDULE[d].m.includes(topic)||SCHEDULE[d].e[0]===topic)n++}return Math.max(1,n)}
function eta(it){
  const p=itemProgress(it);const left=p.tot-p.dn;if(left<=0)return '';
  const weeks=Math.ceil(left/(slotsPerWeek(it.topic)+(S.daily===it.id?6:0)));
  if(weeks<=1)return 'تخلصينها هالأسبوع إن شاء الله';
  if(weeks<5)return `تقريبًا ${N(weeks)} أسابيع بهالمعدل`;
  const mo=Math.round(weeks/4.3);
  if(mo>12)return 'سلسلة طويلة، خذيها على راحتك بدون استعجال 🤍';
  return mo<=1?'تقريبًا شهر بهالمعدل':`تقريبًا ${N(mo)} شهور بهالمعدل`;
}
function topicItems(topic){return S.items.filter(i=>i.topic===topic)}
// سلاسل نفس البرنامج (مثل مواسم سنوات مختلفة) تترتب بالسنة
function qcmp(x,y){const kx=seriesKey(x.title)||x.title.replace(/\d+|[٠-٩]+/g,'').trim(),ky=seriesKey(y.title)||y.title.replace(/\d+|[٠-٩]+/g,'').trim();
  if(kx&&kx===ky)return (yearOf(x.title)-yearOf(y.title))||(epNum(x.title)-epNum(y.title))||(x.added-y.added);
  return (stageOf(x)-stageOf(y))||(x.level-y.level)||(x.added-y.added)}
function activeSeries(topic){
  const list=topicItems(topic).filter(i=>i.type==='series'&&!itemDone(i));
  let a=list.find(i=>i.active);
  if(!a&&list.length){
    // التطبيق يختار: أقل مستوى، بعدين الأقدم
    list.sort(qcmp);
    a=list[0];a.active=true;save();
  }
  return a||null;
}
function lockedFor(it){
  if(it.type!=='series'||it.level<2||it.forceOpen||!FOUNDATION.includes(it.topic))return false;
  const others=topicItems(it.topic).filter(i=>i!==it);
  if(others.some(i=>i.level<it.level&&!itemDone(i)))return true;
  if(it.level===3&&!others.some(i=>i.level<3&&itemDone(i)))return true;
  return false;
}
function nextUnit(it){
  const vs=videosOf(it);
  const idx=vs.findIndex(v=>!v.done);if(idx<0)return null;
  const v=vs[idx];const parts=partsOf(v);const pi=Math.min(v.partsDone||0,parts.length-1);
  return {it,v,idx,parts,pi,part:parts[pi]};
}
function pickFor(topics,preferShort){
  topics=topics.flatMap(t=>t==='@joy'?joyRotated():[t]);
  for(const tp of topics){
    const a=activeSeries(tp);
    let singles=topicItems(tp).filter(i=>i.type==='video'&&!itemDone(i)).sort((x,y)=>(stageOf(x)-stageOf(y))||x.added-y.added);
    if(preferShort){const sh=singles.filter(i=>(i.video.duration||0)<=MORNING_SHORT||(i.video.partsDone||0)>0);if(sh.length)singles=sh}
    // بعد كل ٣ حلقات من السلسلة، يطلع لك مقطع مفرد من نفس الموضوع
    const started=singles.find(i=>(i.video.partsDone||0)>0);
    if(started)return nextUnit(started);
    const since=(S.since||{})[tp]||0;
    if(a&&!lockedFor(a)){if(singles.length&&since>=SINGLE_EVERY)return nextUnit(singles[0]);return nextUnit(a)}
    if(singles.length)return nextUnit(singles[0]);
  }
  return null;
}

/* ============ يوتيوب ============ */
function parseYT(url){
  url=url.trim();if(!url)return null;
  try{
    const u=new URL(url.startsWith('http')?url:'https://'+url);
    const list=u.searchParams.get('list');
    let v=u.searchParams.get('v');
    if(!v&&/youtu\.be$/.test(u.hostname))v=u.pathname.slice(1);
    if(!v){const m=/\/(?:shorts|live|embed)\/([\w-]{11})/.exec(u.pathname);if(m)v=m[1]}
    if(list&&(!v||/playlist/.test(u.pathname)))return {kind:'playlist',id:list};
    if(v)return {kind:'video',id:v.slice(0,11)};
    if(list)return {kind:'playlist',id:list};
    const ch=/^\/(?:channel\/(UC[\w-]{20,})|(@[^\/]+)|c\/([^\/]+)|user\/([^\/]+))/.exec(u.pathname);
    if(ch&&/youtube\.com$/.test(u.hostname))return {kind:'channel',id:ch[1],handle:ch[2]?decodeURIComponent(ch[2]):null,name:ch[3]||ch[4]?decodeURIComponent(ch[3]||ch[4]):null};
  }catch(e){}
  return null;
}
async function api(path,params){
  const k=S.settings.apiKey.trim();if(!k)throw new Error('nokey');
  const q=new URLSearchParams({...params,key:k});
  const r=await fetch(`https://www.googleapis.com/youtube/v3/${path}?${q}`);
  const j=await r.json();
  if(!r.ok){const e=new Error((j.error&&j.error.message)||'api');e.code=r.status;throw e}
  return j;
}
async function fetchVideos(ids){
  const out={};
  for(let i=0;i<ids.length;i+=50){
    const j=await api('videos',{part:'snippet,contentDetails',id:ids.slice(i,i+50).join(','),maxResults:50});
    j.items.forEach(x=>out[x.id]={id:x.id,title:x.snippet.title,channel:x.snippet.channelTitle,desc:slimDesc(x.snippet.description),duration:isoDur(x.contentDetails.duration),pub:Date.parse(x.snippet.publishedAt)||0});
  }
  return out;
}
async function fetchPlaylist(pid){
  const meta=await api('playlists',{part:'snippet,contentDetails',id:pid});
  if(!meta.items.length)throw new Error('notfound');
  const sn=meta.items[0].snippet;
  const ids=[];let page='';
  do{
    const j=await api('playlistItems',{part:'contentDetails',playlistId:pid,maxResults:50,...(page?{pageToken:page}:{})});
    j.items.forEach(x=>ids.push(x.contentDetails.videoId));page=j.nextPageToken||'';
  }while(page&&ids.length<1000);
  const vids=await fetchVideos(ids);
  return {title:sn.title,channel:sn.channelTitle,desc:sn.description||'',videos:ids.map(id=>vids[id]).filter(Boolean)};
}
async function videoNoKey(id){
  const r=await fetch(`https://noembed.com/embed?url=${encodeURIComponent('https://www.youtube.com/watch?v='+id)}`);
  const j=await r.json();if(j.error)throw new Error('notfound');
  return {id,title:j.title,channel:j.author_name,desc:'',duration:0};
}
const ytLink=(id,from)=>`https://www.youtube.com/watch?v=${id}${from?`&t=${Math.floor(from)}s`:''}`;

// القنوات: نجيب سلاسلها (قوائم التشغيل) وهي تختار
async function channelInfo(p){
  let q=p.id?{id:p.id}:p.handle?{forHandle:p.handle}:{forUsername:p.name};
  let j=await api('channels',{part:'snippet,contentDetails',...q});
  if(!j.items||!j.items.length){if(p.name){j=await api('channels',{part:'snippet,contentDetails',forHandle:'@'+p.name})}}
  if(!j.items||!j.items.length)throw new Error('notfound');
  const c=j.items[0];const pls=[];let page='';
  do{const r=await api('playlists',{part:'snippet,contentDetails',channelId:c.id,maxResults:50,...(page?{pageToken:page}:{})});
    r.items.forEach(x=>{if(x.contentDetails.itemCount>1)pls.push({id:x.id,title:x.snippet.title,count:x.contentDetails.itemCount})});page=r.nextPageToken||''}while(page&&pls.length<300);
  return {id:c.id,title:c.snippet.title,uploads:c.contentDetails.relatedPlaylists.uploads,pls};
}
async function followChannel(chId,cObj){
  const c=cObj||(S._chan&&S._chan.id===chId?S._chan:null);if(!c)return {ok:false,msg:'جربي مرة ثانية'};
  if(S.items.some(i=>i.chId===chId))return {ok:false,msg:'القناة موجودة من قبل'};
  const ids=[];let page='';
  do{const j=await api('playlistItems',{part:'contentDetails',playlistId:c.uploads,maxResults:50,...(page?{pageToken:page}:{})});j.items.forEach(x=>ids.push(x.contentDetails.videoId));page=j.nextPageToken||''}while(page&&ids.length<1500);
  const vids=await fetchVideos(ids);
  const list=ids.map(id=>vids[id]).filter(v=>v&&!isShort(v)).sort((a,b)=>(a.pub||0)-(b.pub||0));
  const it={id:uid(),type:'series',chId,pid:c.uploads,byDate:true,title:c.title,channel:c.title,topic:'listen',level:1,added:Date.now(),confirmed:true,videos:list.map(v=>({...v,done:false,partsDone:0,note:''}))};
  S.items.push(it);save();return {ok:true,it};
}

// قنواتها في وقت الفراغ تنضاف لحالها مرة وحدة (بدون لصق)
const MY_CHANNELS=[
  {handle:'@m.Shawky91'},
  {handle:'@'+decodeURIComponent('%D8%A8%D9%83%D9%8A%D9%84%D8%B4%D9%85%D9%84%D8%A7%D9%86-%D9%876%D8%B0')},
  {key:'taj2',nick:'صفاء',handle:'@'+decodeURIComponent('%D8%A7%D9%84%D8%A7%D8%A8%D8%B0%D9%83%D8%B1%D8%A7%D9%84%D9%84%D9%87%D8%AA%D8%B7%D9%85%D8%A6%D9%86%D8%A7%D9%84%D9%82%D9%84%D9%88%D8%A8-%D9%861%D9%86'),video:'عظمة تاج الذكر محمد السعودي',check:'تاج الذكر'}
];
// من وين تبدأ كل قناة (اللي قبله محسوب إنها خلصته)
const normT=t=>String(t||'').replace(/[\u064B-\u065F\u0670\u0640\u200c-\u200f]/g,'').replace(/[أإآ]/g,'ا').replace(/\s+/g,' ');
const MY_STARTS=[{t:['السعودي','عظمة تاج الذكر','لا يتخيلها'],k:'taj#4'},{t:['سورة الإخلاص كنز عظيم'],k:'ikh'}];
function applyStarts(){
  S.starts=S.starts||{};let ch=false;const today=new Date().toDateString();
  MY_STARTS.forEach(({t,k:key})=>{if(S.starts[key])return;
    for(const it of S.items.filter(i=>i.chId)){const k=it.videos.findIndex(v=>t.every(w=>normT(v.title).includes(normT(w))));
      if(k<0)continue;
      it.videos.forEach((v,i)=>{if(i<k){if(!v.done){v.done=true;v.partsDone=partsOf(v).length;v.doneAt=Date.now()-864e5}}
        else if(v.done&&new Date(v.doneAt||0).toDateString()!==today){v.done=false;v.partsDone=0;delete v.doneAt}});
      S.starts[key]=1;ch=true;break}});
  if(ch){save();render()}
}
async function seedChannels(){
  if(!S.settings.apiKey.trim())return;
  S.seeded=S.seeded||{};let added=0;
  for(const [i0,m] of MY_CHANNELS.entries()){const n=m.key||i0;
    if(S.seeded[n])continue;
    try{
      let c=null;
      if(m.handle)c=await channelInfo({handle:m.handle}).catch(()=>null);
      if(c){}else if(m.video){const r=await api('search',{part:'snippet',type:'video',q:m.video,maxResults:10});
        const hit=(r.items||[]).find(x=>(x.snippet.title||'').includes(m.check));if(hit)c=await channelInfo({id:hit.snippet.channelId})}
      else if(m.search){const r=await api('search',{part:'snippet',type:'channel',q:m.search,maxResults:5});
        for(const x of r.items||[]){const ci=await channelInfo({id:x.snippet.channelId});
          if(!m.check){c=ci;break}
          const u=await api('playlistItems',{part:'snippet',playlistId:ci.uploads,maxResults:50});
          if((u.items||[]).some(y=>(y.snippet.title||'').includes(m.check))){c=ci;break}}}
      if(!c)continue;
      const ex=S.items.find(i=>i.chId===c.id);let it=ex;
      if(!ex){const r=await followChannel(c.id,c);if(r.ok){it=r.it;added++}}
      if(it&&m.nick)it.nick=m.nick;
      S.seeded[n]=1;save();
    }catch(e){}
  }
  if(added){render();toast('انضافت قنواتك لوقت الفراغ')}
}

// مقاطع القنوات الجديدة تنضاف لحالها (كل 6 ساعات)
async function refreshChannels(force){
  if(!S.settings.apiKey.trim())return;
  if(!force&&Date.now()-(S.chSync||0)<6*3600e3)return;
  let n=0;
  for(const it of S.items.filter(i=>i.chId&&i.pid)){
    try{
      const have=new Set(it.videos.map(v=>v.id));
      const j=await api('playlistItems',{part:'contentDetails',playlistId:it.pid,maxResults:50});
      const ids=(j.items||[]).map(x=>x.contentDetails.videoId).filter(id=>!have.has(id));
      if(!ids.length)continue;
      const vids=await fetchVideos(ids);
      const list=ids.map(id=>vids[id]).filter(v=>v&&!isShort(v)).sort((a,b)=>(a.pub||0)-(b.pub||0));
      list.forEach(v=>it.videos.push({...v,done:false,partsDone:0,note:''}));n+=list.length;
    }catch(e){}
  }
  S.chSync=Date.now();save();if(n)render();
}
async function channelSheet(url){
  const p=parseYT(url);
  openSheet(`<h1 style="font-size:24px">أجيب سلاسل القناة…</h1>`);
  try{
    const c=await channelInfo(p);S._chan=c;
    const have=new Set(S.items.filter(i=>i.pid).map(i=>i.pid));
    const list=c.pls.filter(x=>!have.has(x.id));
    openSheet(`<h1 style="font-size:24px">${esc(c.title)}</h1>
      <button class="btn block" style="margin-top:12px" data-follow="${c.id}">${ic('mic')} أضيفيها لوقت الفراغ (كل مقاطعها بالترتيب)</button>
      <p class="sub" style="margin-top:16px">${list.length?'أو اختاري سلسلة منها':''}</p>
      ${list.length?`<div class="list" style="margin-top:12px">${list.map(x=>`<div class="li" data-plrow="${x.id}"><span class="grow"><div class="t">${esc(x.title)}</div><div class="s">${N(x.count)} مقطع</div></span><button class="btn sm" data-addpl="${x.id}">${ic('plus')} أضيفي</button></div>`).join('')}</div>`:''}
`);
  }catch(e){openSheet(`<h1 style="font-size:24px">ما قدرت أفتح القناة</h1><p class="sub">${esc(errMsg(e))}</p>`)}
}
async function addLink(url){
  const p=parseYT(url);if(!p)return {ok:false,msg:'هذا الرابط مو من يوتيوب'};
  if(p.kind==='channel')return {ok:false,channel:url,msg:'رابط قناة'};
  if(p.kind==='playlist'){
    if(S.items.some(i=>i.type==='series'&&i.pid===p.id))return {ok:false,msg:'هذي القائمة موجودة من قبل'};
    if(!S.settings.apiKey)return {ok:false,msg:'القوائم تحتاج "مفتاح يوتيوب" من الإعدادات'};
    const pl=await fetchPlaylist(p.id);
    const text=pl.title+' '+pl.desc+' '+pl.channel+' '+pl.videos.slice(0,5).map(v=>v.title).join(' ');
    const it={id:uid(),type:'series',pid:p.id,title:pl.title,channel:pl.channel,topic:guessBy(pl.title,text),level:guessLevel(text,pl.videos.length),added:Date.now(),videos:sortEpisodes(pl.videos.filter(v=>!isShort(v)).map(v=>({...v,done:false,partsDone:0,note:''})))};
    if(it.topic==='season')it.month=seasonMonth(text);
    S.items.push(it);save();return {ok:true,it};
  }
  if(S.items.some(i=>i.type==='video'&&i.video.id===p.id))return {ok:false,msg:'هذا المقطع موجود من قبل'};
  const v=S.settings.apiKey?(await fetchVideos([p.id]))[p.id]:await videoNoKey(p.id);
  if(!v)return {ok:false,msg:'ما لقيت المقطع، يمكن محذوف أو خاص'};
  if(isShort(v))return {ok:false,msg:'هذا شورت، ما أضفته'};
  const text=v.title+' '+v.channel+' '+(v.desc||'').slice(0,400);
  let topic=guessBy(v.title,text);
  if(v.duration>=50*60&&topic!=='kahf'&&TOPICS[topic].sec==='iman'&&/بودكاست|podcast|حلقة|لقاء|حوار/i.test(text))topic='podcast';
  const it={id:uid(),type:'video',title:v.title,channel:v.channel,topic,level:guessLevel(text),added:Date.now(),video:{...v,done:false,partsDone:0,note:''}};
  if(topic==='season')it.month=seasonMonth(text);
  S.items.push(it);save();return {ok:true,it};
}
// يجمع الحلقات المتفرقة من نفس السلسلة (نفس القناة وبداية العنوان) في سلسلة وحدة
const progKey=t=>{const k=seriesKey(t)||String(t||'');return k.replace(/[٠-٩\d]+/g,'').replace(/(رمضان|الموسم|موسم|الحلقة|حلقة|الجزء|برنامج)/g,'').replace(/[^\u0621-\u064Aa-z ]/gi,' ').replace(/\s+/g,' ').trim()};
const chOf=i=>i.channel||(i.video&&i.video.channel)||'';
const sameProg=it=>{const pk=progKey(it.title);if(pk.length<4)return [];const c=chOf(it);return S.items.filter(i=>i!==it&&progKey(i.title)===pk&&(!c||!chOf(i)||chOf(i)===c))};
function seriesKey(title){
  let t=(title||'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));
  const m=/^(.*?)(?:[\(\[|\-–—:،]|\s)*(?:الحلقة|الدرس|الجزء|حلقة|درس|ح|part|ep)?\s*\(?\d+/i.exec(t);
  const base=(m?m[1]:'').replace(/[\s\-–—:|،(]+$/,'').trim();
  return base.length>=6?base:'';
}
const latin=t=>(t||'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));
function yearOf(t){t=latin(t);const y=/\b(1[34]\d\d|19\d\d|20\d\d)\b/.exec(t);if(y)return +y[1];const s=/(?:الموسم|موسم|الجزء|season)\s*(\d+)/i.exec(t);return s?+s[1]:0}
function epNum(title){
  let t=latin(title).replace(/\b(1[34]\d\d|19\d\d|20\d\d)\b/g,' ');
  let m=/(?:الحلقة|حلقة|الدرس|درس|المجلس|مجلس|episode|ep|#|ح)\s*[:\-]?\s*\(?(\d+)/i.exec(t);
  if(!m)m=/\((\d+)\)/.exec(t);
  if(!m)m=/(\d+)/.exec(t);
  return m?+m[1]:0;
}
const isShort=v=>/#?shorts?\b|شورتس|شورت|ريلز|reels?\b/i.test(v.title||'')||(v.duration>0&&v.duration<=60);
// ترتيب الحلقات بالرقم (والسنة) حتى لو صاحب القناة ملخبطها
// أول شي رقم الحلقة، وإذا ما فيه رقم يرتب بالأقدم نشرًا
function sortEpisodes(vs){
  const withNum=vs.filter(v=>epNum(v.title)>0).length;
  const useNum=withNum>=vs.length*0.6;
  const hasPub=vs.some(v=>v.pub);
  if(!useNum&&!hasPub)return vs;
  return vs.map((v,i)=>({v,i})).sort((a,b)=>{
    if(useNum){const na=epNum(a.v.title),nb=epNum(b.v.title);
      if(na&&nb)return (yearOf(a.v.title)-yearOf(b.v.title))||(na-nb)||(a.i-b.i);
      if(na!==nb)return na?-1:1;}
    return ((a.v.pub||0)-(b.v.pub||0))||(a.i-b.i);
  }).map(x=>x.v);
}
function cleanSeries(it){if(it.type!=='series'||it.byDate)return;it.videos=sortEpisodes(it.videos.filter(v=>v.done||!isShort(v)))}
function groupSingles(){
  const groups={};
  S.items.filter(i=>i.type==='video').forEach(i=>{const k=seriesKey(i.title);if(k)(groups[i.channel+'|'+k]=groups[i.channel+'|'+k]||[]).push(i)});
  let n=0;
  for(const key in groups){
    const g=groups[key];const [ch,base]=[key.split('|')[0],key.slice(key.indexOf('|')+1)];
    let ser=S.items.find(i=>i.type==='series'&&i.autoKey===key);
    if(!ser&&g.length<2)continue;
    if(!ser){ser={id:uid(),type:'series',autoKey:key,title:base,channel:ch,topic:guessTopic(base)==='kahf'?'kahf':g[0].topic,level:Math.min(...g.map(x=>x.level)),added:Math.min(...g.map(x=>x.added)),confirmed:g.every(x=>x.confirmed),videos:[]};S.items.push(ser);n++}
    g.forEach(i=>{if(!ser.videos.some(v=>v.id===i.video.id))ser.videos.push(i.video)});
    ser.videos=sortEpisodes(ser.videos);
    S.items=S.items.filter(i=>!g.includes(i));
    if(S.daily&&g.some(i=>i.id===S.daily))S.daily=ser.id;
  }
  if(n||Object.keys(groups).length)save();
  return n;
}
async function syncInbox(manual){
  const p=parseYT(S.settings.inbox||'');
  if(!p||p.kind!=='playlist'||!S.settings.apiKey){if(manual)toast('حطي رابط قائمة التطبيق والمفتاح في الإعدادات');return}
  try{
    const ids=[];let page='';
    do{const j=await api('playlistItems',{part:'contentDetails',playlistId:p.id,maxResults:50,...(page?{pageToken:page}:{})});j.items.forEach(x=>ids.push(x.contentDetails.videoId));page=j.nextPageToken||''}while(page&&ids.length<1000);
    S.seen=S.seen||[];
    const have=new Set([...S.seen,...S.items.flatMap(i=>videosOf(i).map(v=>v.id)),...S.items.filter(i=>i.pid).map(i=>'pl:'+i.pid)]);
    const fresh=ids.filter(id=>!have.has(id));
    let n=0;for(const id of fresh){S.seen.push(id);const r=await addLink('https://youtu.be/'+id);if(r.ok)n++}
    // روابط السلاسل اللي تحطينها في وصف القائمة (من اللابتوب مثلًا)
    try{const meta=await api('playlists',{part:'snippet',id:p.id});const desc=(meta.items[0]&&meta.items[0].snippet.description)||'';
      const links=desc.match(/https?:\/\/\S+/g)||[];
      for(const l of links){const q=parseYT(l);if(!q)continue;const key=q.kind==='playlist'?'pl:'+q.id:q.id;if(have.has(key)||S.seen.includes(key))continue;S.seen.push(key);const r=await addLink(l);if(r.ok)n++}
    }catch(e){}
    S.seen=S.seen.slice(-3000);
    S.lastSync=Date.now();groupSingles();save();
    if(n)toast(`وصلت ${N(n)} مقاطع جديدة ورتبتها لك`);else if(manual)toast('ما فيه جديد في القائمة');
    render();
  }catch(e){if(manual)toast(errMsg(e))}
}
function errMsg(e){
  if(e.message==='nokey')return 'يحتاج مفتاح يوتيوب من الإعدادات';
  if(e.message==='notfound')return 'ما لقيتها، تأكدي إنها "غير مدرجة" أو عامة مو خاصة';
  if(e.code===400||e.code===403)return 'المفتاح فيه مشكلة، تأكدي منه في الإعدادات';
  return 'صار خطأ في الاتصال، جربي مرة ثانية';
}

/* ============ الواجهة ============ */
function go(t){hook.view(t==='today'?'':t)}
function render(){hook.render()}

function td(){const k=new Date().toDateString();if(!S.td||S.td.day!==k)S.td={day:k,done:[],more:[]};return S.td}
const SLOT={m:['sun','الدرس الصباحي'],e:['moon','للمساء، إذا فضيتي'],d:['star','سلسلتك اليومية'],f:['mic','وقت الفراغ'],s:['moon','']};
function pickSeason(months){
  const its=S.items.filter(i=>i.topic==='season'&&months.includes(i.month||9)&&!itemDone(i)).sort((x,y)=>(y.active?1:0)-(x.active?1:0)||x.added-y.added);
  return its.length?nextUnit(its[0]):null;
}
// وقت الفراغ: قناة وحدة كل مرة، اللي صار لها أطول وقت ما سمعتيها، والمقطع اللي بعد آخر واحد شفتيه
const shortName=t=>{t=String(t||'').replace(/^(قناة|الشيخ|الأستاذ|الاستاذ|د\.)\s*/,'').trim();return t.length>22?t.slice(0,20)+'…':t};
function pickListen(){
  const l=S.items.filter(i=>i.topic==='listen'&&!itemDone(i));if(!l.length)return null;
  const last=i=>Math.max(0,...videosOf(i).map(v=>Math.max(v.doneAt||0,v.partAt||0)));
  const today=new Date().toDateString();
  const lp=S.listenPick&&S.listenPick.d===today&&l.find(i=>i.id===S.listenPick.id);if(lp)return nextUnit(lp);
  const cur=l.find(i=>new Date(last(i)).toDateString()===today&&videosOf(i).some(v=>(v.partsDone||0)>0&&!v.done));
  return nextUnit(cur||l.sort((a,b)=>last(a)-last(b))[0]);
}
function seasonCard(){
  const h=hParts();const se=season();
  let alert='';
  if(h.m===7){const n=daysUntil(8);if(n<=7)alert=`قرّب شعبان، بعد ${N(n)} أيام نبدأ الاستعداد لرمضان إن شاء الله`}
  if(h.m===8&&h.d<=3)alert='دخل شعبان! هذا وقت الاستعداد لرمضان، قلبيًا ومعنويًا 🤍';
  if(!se)return '';
  const months=h.m===8?[8,7]:[h.m];
  const u=pickSeason(months);
  const waiting=h.m===7?S.items.filter(i=>i.topic==='season'&&i.month===8&&!itemDone(i)).length:0;
  let body='';
  if(u)body=`<div class="li" style="padding:12px 0 0;min-height:0"><span class="grow"><div class="t">${esc(u.v.title)}</div><div class="s">${esc(u.v.channel||'')}${u.v.duration?'، '+fmtDur(u.v.duration):''}، اختياري</div></span>
      <a class="iconbtn" href="${ytLink(u.v.id,u.part.from)}" target="_blank" rel="noopener" aria-label="افتحي">${ic('play')}</a><button class="iconbtn" data-done="${u.it.id}|${u.v.id}" aria-label="خلصت">${ic('check')}</button></div>`;
  else if(h.m===8)body=`<p class="small" style="margin:10px 0 0">أنصحك تضيفين مقاطع عن الاستعداد لرمضان، وأطلعها لك هنا كل يوم. <button class="btn ghost sm" data-go="add" style="margin-top:6px">${ic('plus')} أضيفي</button></p>`;
  if(waiting)body+=`<p class="small muted" style="margin:10px 0 0">${N(waiting)} ${waiting>2&&waiting<11?'مقاطع':'مقطع'} لرمضان محفوظة لشعبان</p>`;
  else if(h.m===7&&!u)body+='';
  return `<div class="card" style="border-color:var(--gold)">
    ${alert?`<div class="note" style="margin:0 0 12px">${ic('star')} ${alert}</div>`:''}
    <span class="label" style="color:var(--gold)">${ic('moon')} ${se.title}</span>
    <div class="small muted" style="margin:4px 0 8px">${se.sub}</div><div class="bar"><i style="width:${se.pct*100}%"></i></div>
    ${body}
  </div>`;
}
function viewTopics(){
  let h=`<header class="top"><div><h1>المواضيع</h1></div></header>
  <div class="list"><button class="li" data-fawaid><span class="dot gold">${ic('heart')}</span><span class="grow"><div class="t">دفتر فوائدي</div><div class="s">${(S.fawaid||[]).length?N(S.fawaid.length)+' فائدة':'اللي لمسك من كل حلقة'}</div></span>${ic('chev')}</button></div>`;
  for(const sec of SECTIONS){
    h+=`<h2>${sec.name} <span class="small muted">(${sec.hint})</span></h2><div class="list">`;
    for(const id in TOPICS){
      const t=TOPICS[id];if(t.sec!==sec.id)continue;
      const items=topicItems(id);const a=activeSeries(id);
      const left=items.filter(i=>!itemDone(i)).length;
      let sub=left?`${N(left)} بالانتظار`:'فاضي، أضيفي شي';
      if(a){const p=itemProgress(a);sub=`${esc(a.title)}، ${N(Math.round(p.pct*100))}٪`}
      h+=`<button class="li" data-topic="${id}"><span class="dot ${sec.id==='joy'?'gold':''}">${ic(t.icon)}</span><span class="grow"><div class="t">${t.name}</div><div class="s ellipsis">${sub}</div></span>${ic('chev')}</button>`;
    }
    h+=`</div>`;
  }
  return h;
}
function itemRow(it,showActions){
  const p=itemProgress(it);const lk=lockedFor(it);
  return `<button class="li ${lk?'lock':''}" data-item="${it.id}"><span class="dot">${ic(lk?'lock':it.type==='series'?'list':'video')}</span><span class="grow">
   <div class="t">${esc(it.title)}</div>
   <div class="s">${esc(it.channel||'')}، ${it.type==='series'?`${N(p.eps)} حلقة`:fmtDur(it.video.duration)||'مقطع'}، مستوى ${N(it.level)}</div>
   ${p.dn?`<div class="bar" style="margin-top:6px"><i style="width:${p.pct*100}%"></i></div>`:''}
  </span></button>`;
}
function topicSheet(id){
  const t=TOPICS[id];const items=topicItems(id);const a=activeSeries(id);
  const queue=items.filter(i=>i.type==='series'&&i!==a&&!itemDone(i)).sort(qcmp);
  const singles=items.filter(i=>i.type==='video'&&!itemDone(i));
  const done=items.filter(itemDone);
  let h=`<h1 style="font-size:26px">${t.name}</h1>`;
  if(!items.length)h+=`<div class="empty"><div class="big">ما فيه شي هنا</div><p>أضيفي قائمة تشغيل أو مقطع لهالموضوع، وأنا أحطه في مكانه.</p><button class="btn" data-go="add">${ic('plus')} أضيفي</button></div>`;
  if(a){const p=itemProgress(a);h+=`<h2>اللي تمشين عليه الحين</h2><div class="card"><div class="row between"><span class="chip gold">${LEVELS[a.level]}</span><span class="small muted">${N(p.epsDone)} من ${N(p.eps)} حلقة</span></div>
    <div class="title-lg">${esc(a.title)}</div><div class="muted small">${esc(a.channel)}</div>
    <div class="bar" style="margin-top:12px"><i style="width:${p.pct*100}%"></i></div><div class="tiny muted" style="margin-top:4px">${eta(a)}</div>
    <div class="row wrapf" style="margin-top:12px"><button class="btn ghost sm" data-item="${a.id}">التفاصيل</button></div></div>`}
  if(queue.length)h+=`<h2>التالي <span class="small muted">(${N(queue.length)} بالانتظار)</span></h2><details><summary class="btn ghost sm">وريني الطابور</summary><div class="list" style="margin-top:10px">${queue.map(i=>itemRow(i)).join('')}</div></details>`;
  if(singles.length)h+=`<h2>مقاطع مفردة</h2><div class="list">${singles.map(i=>itemRow(i)).join('')}</div>`;
  const tf=(S.fawaid||[]).filter(f=>f.topic===id);
  if(tf.length)h+=`<h2>فوائدك هنا</h2><div class="list">${tf.slice(0,5).map(faidaRow).join('')}</div>`;
  if(done.length)h+=`<h2>خلصتيها ✓</h2><div class="list">${done.map(i=>itemRow(i)).join('')}</div>`;
  openSheet(h);
}
function itemSheet(itemId){
  const it=S.items.find(i=>i.id===itemId);if(!it)return;
  const p=itemProgress(it);const vs=videosOf(it);const lk=lockedFor(it);
  let h=`<span class="chip">${TOPICS[it.topic].name}</span><h1 style="font-size:23px;margin-top:8px">${esc(it.title)}</h1><p class="sub">${esc(it.channel||'')}</p>`;
  if(lk)h+=`<div class="note">${ic('lock')} هذي أعمق شوي، تنفتح لك بعد ما تخلصين اللي قبلها في نفس الموضوع. <button class="btn ghost sm" style="margin-top:8px" data-force="${it.id}">أبي أبدأ فيها الحين</button></div>`;
  h+=`<div class="bar" style="margin-top:12px"><i style="width:${p.pct*100}%"></i></div><div class="tiny muted" style="margin-top:4px">${N(Math.round(p.pct*100))}٪ ${eta(it)?'، '+eta(it):''}</div>`;
  h+=`<label class="f">الموضوع</label><div class="pills">${Object.keys(TOPICS).map(k=>`<button class="pill ${k===it.topic?'on':''}" data-settopic="${it.id}|${k}">${TOPICS[k].name}</button>`).join('')}</div>`;
  h+=`<button class="pill" style="margin-top:8px" data-newtopic="${it.id}">${ic('plus')} موضوع جديد</button>`;
  if(it.topic==='season')h+=`<label class="f">متى يطلع لك؟</label><div class="pills">${[7,8,9,12,1].map(m=>`<button class="pill ${(it.month||9)===m?'on':''}" data-setmonth="${it.id}|${m}">${MONTHS[m]}</button>`).join('')}</div>`;
  h+=`<label class="f">المستوى</label><div class="pills">${[1,2,3].map(l=>`<button class="pill ${l===it.level?'on':''}" data-setlevel="${it.id}|${l}">${LEVELS[l]}</button>`).join('')}</div>`;
  if(it.type==='series'&&!itemDone(it)&&!lk)h+=S.daily===it.id?`<button class="btn ghost block" style="margin-top:16px" data-daily="">${ic('star')} شيليها من اليومي</button>`:`<button class="btn ghost block" style="margin-top:16px" data-daily="${it.id}">${ic('star')} خليها سلسلتي اليومية</button><p class="tiny muted" style="margin:6px 4px 0">تطلع لك حلقة منها كل يوم، عشان تخلصينها أسرع.</p>`;
  if(it.type==='series'&&!it.active&&!itemDone(it)&&!lk)h+=`<button class="btn block" style="margin-top:16px" data-activate="${it.id}">${ic('play')} خليها اللي أمشي عليها الحين</button>`;
  if(it.type==='series')h+=`<button class="btn ghost block" style="margin-top:16px" data-pickstart="${it.id}">${ic('list')} وين وصلتي؟ حددي آخر مقطع شفتيه</button>`;
  if(it.type==='series')h+=`<h2>الحلقات</h2><div class="list">${vs.map((v,i)=>`<div class="li"><span class="dot ${v.done?'gold':''}">${v.done?ic('check'):N(i+1)}</span><span class="grow"><div class="t" style="font-size:15px">${esc(v.title)}</div><div class="s">${fmtDur(v.duration)}${partsOf(v).length>1?`، ${N(partsOf(v).length)} أجزاء`:''}${v.note?`، ${esc(v.note)}`:''}</div></span><button class="iconbtn" data-toggle="${it.id}|${v.id}" aria-label="${v.done?'رجعيها':'خلصتها'}">${ic(v.done?'refresh':'check')}</button></div>`).join('')}</div>`;
  else{const v=it.video;h+=`<div class="row wrapf" style="margin-top:16px"><a class="btn" style="text-decoration:none" target="_blank" rel="noopener" href="${ytLink(v.id)}">${ic('play')} افتحي</a><button class="btn ghost" data-toggle="${it.id}|${v.id}">${v.done?'رجعيها لغير منتهي':'خلصتها ✓'}</button></div>`}
  h+=`<button class="btn danger block" style="margin-top:24px" data-del="${it.id}">${ic('trash')} احذفيها من التطبيق</button>`;
  openSheet(h,'item:'+itemId);
}
function viewAdd(){
  const k=!!S.settings.apiKey;
  return `<header class="top"><div><h1>إضافة</h1><p class="sub">رابط قائمة أو مقطع، أو أكثر من رابط</p></div></header>
  <div class="card"><label class="f" for="links" style="margin-top:0">الروابط</label>
  <textarea id="links" placeholder="https://www.youtube.com/playlist?list=..."></textarea>
  <div class="row" style="margin-top:12px"><button class="btn" style="flex:1" id="pasteBtn">${ic('plus')} الصقي وأضيفي</button><button class="btn ghost" id="addBtn">أضيفي</button></div>
  <div id="addOut" class="stack" style="margin-top:12px"></div></div>
  ${k?'':`<div class="note">عشان التطبيق يقرا القوائم كاملة ويعرف مدة كل مقطع، يحتاج "مفتاح يوتيوب" مرة وحدة. <button class="btn ghost sm" data-go="settings" style="margin-top:8px">من الإعدادات</button></div>`}
`;
}
function viewWeek(){
  const d=new Date().getDay();
  const order=[6,0,1,2,3,4,5];
  const nm=l=>l[0]==='@joy'?'منوع من مقاطعك':l[0]==='raqaiq'?'رقائق (مدارج السالكين)':TOPICS[l[0]].name+(l[0]==='asma'?'، بعدها التوحيد':'');
  return `<header class="top"><div><h1>الجدول</h1></div></header>
  ${(()=>{const di=S.items.find(x=>x.id===S.daily&&!itemDone(x));return di?`<div class="list"><div class="li"><span class="dot gold">${ic('star')}</span><span class="grow"><div class="t">كل يوم</div><div class="s">${esc(di.title)}</div></span></div></div>`:''})()}
  <div class="list">${order.map(i=>`<button class="li dayrow ${i===d?'today':''}" data-eve="${i}" aria-label="عدلي مساء ${DAYS[i]}">
    <span class="grow"><div class="row" style="gap:8px;margin-bottom:6px"><span class="daytag d${i} ${i===d?'on':''}">${DAYS[i]}</span>${i===d?'<span class="tiny" style="color:var(--gold);font-weight:600">اليوم</span>':''}</div>
    <div class="ln">${ic('sun')}<span>${nm(morningOf(i))}</span></div>
    <div class="ln muted">${ic('moon')}<span>${nm(eveningOf(i))}</span></div></span>${ic('chev')}</button>`).join('')}</div>
`;
}
function viewSettings(){
  const st=S.settings;const base=location.href.split(/[?#]/)[0];
  return `<header class="top"><div><h1>الإعدادات</h1></div></header>
  <div class="card"><h3>قائمة التطبيق في يوتيوب</h3><p class="small muted" style="margin:4px 0 0">القائمة اللي تحفظين فيها أي مقطع، والتطبيق يسحب الجديد منها كل ما فتحتيه. خليها "غير مدرجة".</p>
  <label class="f" for="inbox">رابط القائمة</label><input type="url" id="inbox" dir="ltr" value="${esc(st.inbox)}" placeholder="https://www.youtube.com/playlist?list=...">
  <label class="f" for="apikey">مفتاح يوتيوب</label><input type="text" id="apikey" dir="ltr" value="${esc(st.apiKey)}" placeholder="AIza..." autocomplete="off">
  <button class="btn block" style="margin-top:14px" id="saveSet">احفظي</button>
  ${S.lastSync?`<p class="tiny muted">آخر تحديث: ${new Date(S.lastSync).toLocaleString('ar-SA')}</p>`:''}</div>
  <div class="card small"><h3>الإضافة من يوتيوب</h3><ol class="steps">
   <li><b>مقطع مفرد:</b> في يوتيوب اضغطي <b>حفظ</b> واختاري قائمة التطبيق. يوصل لحاله.</li>
   <li><b>قائمة كاملة:</b> <b>مشاركة</b> ← <b>نسخ الرابط</b>، وبعدها هنا: <b>طلب العلم</b> ← <b>أضيفي مقطع</b> ← <b>الصقي وأضيفي</b>.</li></ol></div>
  <div class="card"><h3>نسخة احتياطية</h3><p class="small muted" style="margin:4px 0 12px">بياناتك محفوظة في الجهاز. خذي نسخة من فترة لفترة.</p>
  <div class="row"><button class="btn ghost" style="flex:1" id="exp">${ic('down')} نزلي نسخة</button><label class="btn ghost" style="flex:1">${ic('up')} رجعي نسخة<input type="file" id="imp" accept="application/json" hidden></label></div></div>`;
}

/* ============ ورقة ============ */
let sheetRef=null;
const SHX=`<div class="shx"><button data-skip aria-label="إغلاق"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>`;
function openSheet(html,key){html=html.replace(/ ?[\u2713\u2728\u{1F90D}\u{1F389}\u{1F4A1}]/gu,'');if(key&&sheetRef&&sheetRef.key===key){const sh=sheetRef.bg.querySelector('.sheet');const y=sh.scrollTop;sh.innerHTML=SHX+html;sh.scrollTop=y;sheetRef.html=html;return}closeSheet();const bg=document.createElement('div');bg.className='sheet-bg lg';bg.dataset.lg='';bg.innerHTML=`<div class="sheet" role="dialog" aria-modal="true">${SHX}${html}</div>`;bg.addEventListener('click',e=>{if(e.target===bg)closeSheet()});document.body.appendChild(bg);sheetRef={bg,html,key}}
function closeSheet(){if(sheetRef){sheetRef.bg.remove();sheetRef=null}}
let lastSheet=null;
function refreshSheet(){if(!lastSheet)return;const [k,id]=lastSheet;k==='topic'?topicSheet(id):itemSheet(id)}

/* ============ الأهداف: الرئيسية + تنظيف البيت ============ */
ICONS.sparkle='<path d="M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>';
ICONS.back='<path d="m9 18 6-6-6-6"/>';
const CLEAN_PROJECTS=[
 {id:'room',name:'غرفتي',perDay:1,steps:['التسريحة كاملة ✓','الثلاجة كاملة: فوقها «ركن الطلعة» (معقمات، مناديل، نظارة)، وداخلها الأدوية المنتهية زبالة، وفضي الزبالة الكبيرة',
  'المكتب كامل: الأوراق والأقلام والكرسي',
  'ركن الصلاة والقراءة: الجلسة تحت الدريشة، والسجادة، والطاولة الصغيرة، والمركى والكتب',
  'ركن النوم: الكومودينة، والسرير وتكنيس المرتبة، والمنشر وورا الباب',
  'الدولاب الرصاصي كامل: الأدراج الأربعة',
  'دولاب الملابس، القسمين المعلّقين والقسم الثاني: اللي ما لبستيه سنة صدقة، وطلعي أشياء الرياضة والحوسة، والمنتهي من الكريمات زبالة',
  'دولاب الملابس، القسم الثالث والأقسام الفوق: الشتوي والبيجامات، والصف الفاضي يصير مخزون المنتجات، والذكريات',
  'التلفزيون والستاند، والأرضية والزوايا: مسح نهائي ✨']},

 {id:'kitchen',name:'المطبخ',free:true,steps:['المطبخ كامل، على راحتك: الثلاجة والفريزر والدواليب والأسطح']},
 {id:'hall',name:'الصالة اللي فوق',free:true,steps:['الصالة اللي فوق كاملة، على راحتك: الدفاتر والكتب والملابس والفرش والمنتجات، وأشياء أهلك لأصحابها، والصدقة طلعيها']},

 {id:'mom',name:'غرفة أمي',learn:true,steps:[]},
 {id:'sister',name:'غرفة أختي',learn:true,steps:[]}
];
const FRIDAY=['الحمام اللي فوق','الحمام اللي تحت','الصالة اللي تحت','المقلط اللي تحت'];const SATURDAY=[];
function CL(){
  if(!S.clean)S.clean={done:{},log:[],day:{},wash:null};
  const c=S.clean;const k=new Date().toDateString();if(c.day.k!==k)c.day={k,steps:0,ticks:[]};
  if(!c.fxDresser){const nd={};Object.keys(c.done).forEach(x=>{const [pp,ii]=x.split(':');nd[pp==='room'?'room:'+(+ii+1):x]=c.done[x]});
    nd['room:0']=new Date(2026,11,16,12).getTime();c.done=nd;if(k===new Date(2026,11,16).toDateString())c.day.steps=Math.max(c.day.steps,1);c.fxDresser=1}
  return c}
const cKey=(p,i)=>p+':'+i;
function evAdd(k){const c=CL();c.ev=(c.ev||[]).filter(x=>x.at>Date.now()-60*864e5);c.ev.push({k,at:Date.now()})}
function evDel(k){const c=CL();const a=c.ev||[];const today=new Date().toDateString();for(let i=a.length-1;i>=0;i--)if(a[i].k===k&&new Date(a[i].at).toDateString()===today){a.splice(i,1);break}}
const evKind=k=>k.startsWith('fri:')?'fri':k.startsWith('small:')?'small':k;
function sumTiles(from,to,title){const cnt={};(CL().ev||[]).filter(x=>x.at>=from&&x.at<to).forEach(x=>{const k=evKind(x.k);cnt[k]=(cnt[k]||0)+1});
  const rows=[['step','خطوات الحملة'],['part','غرف أهلي'],['small','إذا عندك طاقة'],['fri','أماكن الجمعة'],['thu','تنظيف عادي'],['dish','الصحون'],['wash:me','غسيل ملابسي'],['wash:fam','غسيل أهلي'],['iron','الكوي']].filter(([k])=>cnt[k]);
  return `<div class="card" style="margin-top:14px"><span class="label">${ic('cal')} ${title}</span>${rows.length?`<div class="tiles">${rows.map(([k,t])=>`<div class="tile"><b>${N(cnt[k])}</b><span>${t}</span></div>`).join('')}</div>`:'<p style="margin:8px 0 0">بداية جديدة، ولا يهمك 🤍</p>'}</div>`}
const GMONTHS=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
function cleanWeek(){const now=new Date();const d=now.getDay();let h='';
  if(d===5){const st=new Date(now);st.setHours(0,0,0,0);st.setDate(st.getDate()-d);h+=sumTiles(st.getTime(),Infinity,'ملخص أسبوعك')}
  if(now.getDate()<=2){const a=new Date(now.getFullYear(),now.getMonth()-1,1),b=new Date(now.getFullYear(),now.getMonth(),1);h+=sumTiles(a.getTime(),b.getTime(),'ملخص شهر '+GMONTHS[a.getMonth()])}
  return h}
function curProject(){const c=CL();return CLEAN_PROJECTS.find(p=>!p.learn&&(p.steps.some((_,i)=>!c.done[cKey(p.id,i)])))}
function projDone(id){const p=CLEAN_PROJECTS.find(x=>x.id===id);return p.steps.length&&p.steps.every((_,i)=>CL().done[cKey(id,i)])}
function nextStep(){const p=curProject();if(!p)return null;const i=p.steps.findIndex((_,i)=>!CL().done[cKey(p.id,i)]);return {p,i,t:p.steps[i]}}
function perDay(){const p=curProject();return (p&&p.perDay)||1}
function todaySteps(){const c=CL();const p=curProject();if(!p||!p.steps.length)return [];if(new Date().getDay()===5&&!(c.day.extra))return [];const left=Math.max(0,perDay()+(c.day.extra||0)-c.day.steps);
  const out=[];p.steps.forEach((t,i)=>{if(out.length<left&&!c.done[cKey(p.id,i)])out.push({p,i,t})});return out}
function cleanToday(){
  const c=CL();const d=new Date().getDay();const st=nextStep();
  const out={step:st,stepDone:todaySteps().length===0,ticks:c.day.ticks,extra:[]};
  if(d===5)FRIDAY.forEach(x=>out.extra.push({id:'fri:'+x,t:x,kind:'fri'}));
  if(d===6)SATURDAY.forEach(x=>out.extra.push({id:'fri:'+x,t:x,kind:'fri'}));
  if(d===4&&projDone('room'))out.extra.push({id:'thu',t:'تنظيف عادي لغرفتي',kind:'thu'});
  if(new Date().getDate()<=7&&d===6&&projDone('room'))out.extra.push({id:'month',t:'التنظيف العميق الشهري لغرفتي',kind:'month'});
  return out}
function ironDue(){const w=CL().wash;return w&&!w.ironed?w:null}
function homeLine(){const st=nextStep();const c=CL();if(st&&st.t&&todaySteps().length===0&&new Date().getDay()===5&&!c.day.steps)return {t:'الجمعة: الحمامين والصالة والمقلط اللي تحت',ok:false};if(st&&st.t&&todaySteps().length===0)return {t:'خلصتي خطوة اليوم 🤍',ok:true};if(!st)return {t:'خلصتي كل الحملة 🎉',ok:true};if(!st.t)return {t:st.p.name+': اوصفيها لي وأقسمها لك',ok:false};const ts=todaySteps();return {t:ts.length>1?`${N(ts.length)} خطوات اليوم، أولها: ${st.t}`:st.t,ok:false,sub:st.p.name}}
function cleanProjSheet(id){const p=CLEAN_PROJECTS.find(x=>x.id===id);const c=CL();
  if(p.learn){openSheet(`<h1 style="font-size:24px">${esc(p.name)}</h1><p class="sub">كل ما نظفتي جزء اكتبيه، وأحفظه لك. الأقدم يطلع فوق</p>${partsHtml(id)}`,'cproj:'+id);return}
  openSheet(`<h1 style="font-size:24px">${esc(p.name)}</h1><p class="sub">${p.steps.length?'اضغطي على أي خطوة تعلمينها أو ترجعينها':'لما توصفين لي المكان أقسمه لك خطوات'}</p>
   ${p.steps.length?`<div class="list" style="margin-top:12px">${p.steps.map((t,i)=>{const on=!!c.done[cKey(p.id,i)];return `<button class="li" data-cstep="${p.id}|${i}" data-sheet="1"><span class="dot ${on?'gold':''}">${on?ic('check'):N(i+1)}</span><span class="grow"><div class="t" style="font-size:15px;${on?'opacity:.6':''}">${esc(t)}</div></span></button>`}).join('')}</div>`:''}`,'cproj:'+id)}

const ROOMS=[{id:'myroom',name:'غرفتي',every:7},{id:'bath_up',name:'الحمام اللي فوق',every:7,fri:'الحمام اللي فوق'},{id:'bath_dn',name:'الحمام اللي تحت',every:7,fri:'الحمام اللي تحت'},{id:'salah',name:'الصالة اللي تحت',every:7,fri:'الصالة اللي تحت'},{id:'mqlt',name:'المقلط اللي تحت',every:7,fri:'المقلط اللي تحت'}];
function roomLast(id){const c=CL();c.last=c.last||{};if(!c.last[id])c.last[id]=Date.now()-3*864e5;return c.last[id]}
function roomPct(r){const days=(Date.now()-roomLast(r.id))/864e5;return Math.max(0,Math.min(1,1-days/r.every))}
function roomState(p){return p>.6?['نظيفة','var(--success)']:p>.3?['قربت','var(--gold-bar)']:['تحتاج','var(--danger)']}
function cleanedRoom(id){const c=CL();c.last=c.last||{};c.last[id]=Date.now()}
function roomsHtml(){return `<h2>حالة البيت</h2><div class="list">${ROOMS.map(r=>{const p=roomPct(r);const [lb,col]=roomState(p);
  return `<button class="li" data-croom="${r.id}"><span class="grow"><div class="row between"><span class="t">${r.name}</span><span class="small" style="color:${col};font-weight:600">${lb}</span></div>
   <div class="bar" style="margin-top:8px"><i style="width:${Math.round(p*100)}%;background:${col}"></i></div></span></button>`}).join('')}</div>`}
function roomSheet(id){const r=ROOMS.find(x=>x.id===id);const d=Math.floor((Date.now()-roomLast(id))/864e5);
  openSheet(`<h1 style="font-size:24px">${r.name}</h1><p class="sub">${d<1?'نظفتيها اليوم':'آخر تنظيف قبل '+N(d)+(d===1?' يوم':' أيام')}</p>
   <button class="btn block" style="margin-top:16px" data-croomdone="${id}">${ic('check')} نظفتها الحين</button>`)}
const ENERGY=[{id:'kitchen',name:'المطبخ',t:'درج أو رف واحد من المطبخ'},{id:'hall',name:'الصالة اللي فوق',t:'نوع واحد على كيفك (بطانيات، شرابات، أدوات، منتجات…)'},{id:'mom',name:'غرفة أمي',learn:1},{id:'sister',name:'غرفة أختي',learn:1}];
function parts(id){const c=CL();c.parts=c.parts||{};return c.parts[id]=c.parts[id]||[]}
function agoTxt(ts){const d=Math.floor((Date.now()-ts)/864e5);return d<1?'اليوم':d===1?'أمس':'قبل '+N(d)+' أيام'}
function partsHtml(id){const l=parts(id).slice().sort((a,b)=>a.at-b.at);const today=new Date().toDateString();
  return (l.length?`<div class="list" style="margin-top:10px">${l.map(x=>{const on=new Date(x.at).toDateString()===today;return `<button class="li" data-cpart="${id}|${esc(x.t)}" aria-pressed="${on}"><span class="dot ${on?'gold':''}">${on?ic('check'):ic('sparkle')}</span><span class="grow"><div class="t">${esc(x.t)}</div><div class="s">آخر تنظيف: ${agoTxt(x.at)}</div></span></button>`}).join('')}</div>`:'')+
  `<div class="row" style="gap:8px;margin-top:10px"><input type="text" dir="rtl" placeholder="وش نظفتي؟ مثلاً: الدولاب" style="flex:1;margin:0"><button class="btn sm" data-cpadd="${id}">${ic('plus')} احفظي</button></div>`}
function energyHtml(){const c=CL();const pk=c.day.pick;const e=ENERGY.find(x=>x.id===pk);
  let h=`<h2>إذا عندك طاقة</h2><p class="small muted" style="margin:-4px 4px 8px">اختاري المكان اللي لك خلق فيه، اختياري</p><div class="pills">${ENERGY.map(x=>`<button class="pill ${x.id===pk?'on':''}" data-cpick="${x.id}" aria-pressed="${x.id===pk}">${x.name}</button>`).join('')}</div>`;
  if(e&&!e.learn){const id='small:'+e.id;const on=c.day.ticks.includes(id);h+=`<div class="list" style="margin-top:10px"><button class="li" data-ctick="${id}" aria-pressed="${on}"><span class="dot ${on?'gold':''}">${on?ic('check'):ic('plus')}</span><span class="grow"><div class="t" style="${on?'text-decoration:line-through;opacity:.6':''}">${esc(e.t)}</div></span></button></div>`+hackChips(e.name+' '+e.t)}
  if(e&&e.learn)h+=partsHtml(e.id);
  return h}
const HOW={'ركن النوم':['الصبح: شيلي كل طبقات السرير ودخليها الغسالة','رشي بيكربونات الصوديوم على المرتبة، وتتركينها ١–٣ ساعات','وهي تاخذ وقتها: رتبي الكومودينة ونظفي تحت السرير وحوله','كنسي المرتبة','المنشر وورا الباب','انشري أغطية السرير اللي غسلتيها، ولما تنشف رتبي السرير فيها ✨']};
const howOf=t=>{const k=Object.keys(HOW).find(k=>String(t).includes(k));return k?HOW[k]:null};
const HPLACES={'الأسطح':['أسطح','الأسطح','سطح','مكتب','طاولة','تسريحة','كومودينة'],'المطبخ':['مطبخ','فرن','مغسلة','مايكرويف'],'الثلاجة':['ثلاجة'],'الحمام':['حمام'],'السرير والفرش':['مرتبة','سرير','فرش','كنب','جلسة','لباد','بطاني'],'الملابس والبقع':['ملابس','غسيل','بقع','عباي'],'الأرضيات':['أرضية','الأرضية','زوايا','سجاد'],'الزجاج والمرايات':['دريشة','مراية','زجاج','تلفزيون'],'الأجهزة':['غسالة','مكنسة'],'ثاني':[]};
function hacks(){if(!S.hacks)S.hacks=[{id:'h1',title:'تنظيف الأسطح',place:'الأسطح',items:'بيكربونات، وخل، وماء حار',how:'',link:'',added:Date.now()}];return S.hacks}
function hacksFor(t){t=String(t||'');return hacks().filter(h=>(HPLACES[h.place]||[]).some(w=>t.includes(w)))}
function hackChips(t){const l=hacksFor(t);return l.length?`<div class="row wrapf" style="gap:6px;margin-top:8px">${l.map(h=>`<button class="hchip" data-hview="${h.id}">💡 ${esc(h.title)}</button>`).join('')}</div>`:''}
function hacksSheet(){const l=hacks();const by={};l.forEach(h=>(by[h.place]=by[h.place]||[]).push(h));
  openSheet(`<h1 style="font-size:24px">هاكاتي</h1><p class="sub">تطلع لك لحالها مع المهمة اللي تناسبها</p>
   <button class="btn block" style="margin-top:12px" data-hadd>${ic('plus')} أضيفي هاك</button>
   ${Object.keys(by).map(pl=>`<h2 style="font-size:17px">${esc(pl)}</h2><div class="list">${by[pl].map(h=>`<button class="li" data-hview="${h.id}"><span class="grow"><div class="t">${esc(h.title)}</div>${h.items?`<div class="s">${esc(h.items)}</div>`:''}</span>${ic('chev')}</button>`).join('')}</div>`).join('')}`,'hacks')}
function hackForm(id){const h=id?hacks().find(x=>x.id===id):{title:'',place:'الأسطح',items:'',how:'',link:''};window._hp=h.place;
  openSheet(`<h1 style="font-size:24px">${id?'عدلي الهاك':'هاك جديد'}</h1>
   <label class="f" for="hT">اسمه</label><input type="text" id="hT" dir="rtl" value="${esc(h.title)}" placeholder="مثلاً: تلميع الحمام">
   <label class="f">لأي مكان؟</label><div class="pills" id="hP">${Object.keys(HPLACES).map(p=>`<button class="pill ${p===h.place?'on':''}" data-hplace="${p}">${p}</button>`).join('')}</div>
   <label class="f" for="hI">وش تحتاجين؟</label><input type="text" id="hI" dir="rtl" value="${esc(h.items)}" placeholder="بيكربونات، خل، ماء حار">
   <label class="f" for="hH">الطريقة (اختياري)</label><textarea id="hH" style="direction:rtl;text-align:right;min-height:96px" placeholder="كل خطوة في سطر">${esc(h.how)}</textarea>
   <button class="btn block" style="margin-top:16px" data-hsave="${id||''}">${ic('check')} احفظي</button>`,'hform')}
function hackView(id){const h=hacks().find(x=>x.id===id);if(!h)return;const st=String(h.how||'').split('\n').map(x=>x.trim()).filter(Boolean);
  openSheet(`<span class="chip">${esc(h.place)}</span><h1 style="font-size:24px;margin-top:8px">${esc(h.title)}</h1>
   ${h.items?`<label class="f">تحتاجين</label><div class="card" style="margin:0">${esc(h.items)}</div>`:''}
   ${st.length?`<label class="f">الطريقة</label><ol class="howl">${st.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>`:''}
   <div class="row" style="gap:10px;margin-top:16px"><button class="btn ghost" style="flex:1" data-hedit="${h.id}">${ic('pen')} عدلي</button><button class="btn danger" style="flex:1" data-hdel="${h.id}">${ic('trash')} احذفي</button></div>`,'hview')}
function hackClick(ds){
  if('hacks' in ds){hacksSheet();return true}
  if('hadd' in ds){hackForm();return true}
  if(ds.hplace){window._hp=ds.hplace;document.querySelectorAll('#hP .pill').forEach(x=>x.classList.toggle('on',x.dataset.hplace===ds.hplace));return true}
  if(ds.hsave!==undefined){const t=document.getElementById('hT').value.trim();if(!t){toast('اكتبي اسم الهاك');return true}
    const v={title:t,place:window._hp||'ثاني',items:document.getElementById('hI').value.trim(),how:document.getElementById('hH').value.trim()};
    if(ds.hsave){Object.assign(hacks().find(x=>x.id===ds.hsave),v)}else hacks().push({id:uid(),added:Date.now(),...v});
    save();render();hacksSheet();toast('انحفظ ✓');return true}
  if(ds.hview){hackView(ds.hview);return true}
  if(ds.hedit){hackForm(ds.hedit);return true}
  if(ds.hdel){S.hacks=hacks().filter(x=>x.id!==ds.hdel);save();render();hacksSheet();toast('انحذف');return true}
  return false}
function cleanClick(b,ds){
  if(hackClick(ds))return true;
    if(ds.cstep){const [pid,i]=ds.cstep.split('|');const c=CL();const k=cKey(pid,i);
    if(c.done[k]){const was=new Date(c.done[k]).toDateString()===new Date().toDateString();delete c.done[k];evDel('step');if(was&&!ds.sheet)c.day.steps=Math.max(0,c.day.steps-1)}else{c.done[k]=Date.now();evAdd('step');if(!ds.sheet){c.day.steps++;toast('أحسنتِ ✓')}}
    if(projDone(pid)&&c.done[k]&&pid==='room')cleanedRoom('myroom');if(projDone(pid)&&c.done[k])toast('ما شاء الله! خلصتي '+CLEAN_PROJECTS.find(p=>p.id===pid).name+' 🎉');
    save();render();if(ds.sheet)cleanProjSheet(pid);return true}
  if(ds.cpick){const c=CL();c.day.pick=c.day.pick===ds.cpick?null:ds.cpick;save();render();return true}
  if(ds.cpadd){const id=ds.cpadd;const el=b.parentElement.querySelector('input');const t=(el&&el.value||'').trim();if(!t){toast('اكتبي وش نظفتي');return true}
    const l=parts(id);const x=l.find(p=>p.t===t);if(x)x.at=Date.now();else l.push({t,at:Date.now()});evAdd('part');const inSheet=!!b.closest('.sheet');save();render();if(inSheet)cleanProjSheet(id);toast('انحفظ ✓');return true}
  if(ds.cpart){const [id,t]=ds.cpart.split('|');const x=parts(id).find(p=>p.t===t);if(x){if(new Date(x.at).toDateString()===new Date().toDateString()){x.at=x.prev||x.at;delete x.prev;evDel('part')}else{x.prev=x.at;x.at=Date.now();evAdd('part');toast('أحسنتِ ✓')}}
    const inSheet=!!b.closest('.sheet');save();render();if(inSheet)cleanProjSheet(id);return true}
  if('cmore' in ds){const c=CL();c.day.extra=(c.day.extra||0)+1;save();render();return true}
  if(ds.ctick){const c=CL();const t=c.day.ticks;const on=t.includes(ds.ctick);
    if(on){c.day.ticks=t.filter(x=>x!==ds.ctick);evDel(ds.ctick)}else{t.push(ds.ctick);evAdd(ds.ctick);{const r=ROOMS.find(r=>r.fri&&'fri:'+r.fri===ds.ctick);if(r)cleanedRoom(r.id);if(ds.ctick==='thu'||ds.ctick==='month')cleanedRoom('myroom')}if(ds.ctick.startsWith('wash:'))c.wash={who:ds.ctick.slice(5),at:Date.now(),ironed:false}}
    save();render();return true}
  if('ciron' in ds){CL().wash.ironed=true;evAdd('iron');save();render();toast('تمام ✓');return true}
  if(ds.chow){const [pid,i,j]=ds.chow.split('|');const c=CL();c.sub=c.sub||{};const k=cKey(pid,i);const a=c.sub[k]=c.sub[k]||[];const n=+j;
    if(a.includes(n))c.sub[k]=a.filter(x=>x!==n);else a.push(n);save();render();return true}
  if(ds.cproj){cleanProjSheet(ds.cproj);return true}
  if(ds.croom){roomSheet(ds.croom);return true}
  if(ds.croomdone){cleanedRoom(ds.croomdone);save();closeSheet();render();toast('تمام ✓ تعبّى الشريط');return true}
  return false}

/* ============ أحداث ============ */
function findV(ref){const [iid,vid]=ref.split('|');const it=S.items.find(i=>i.id===iid);if(!it)return {};const v=videosOf(it).find(x=>x.id===vid);return {it,v}}
document.addEventListener('click',e=>{const b=e.target.closest('button,[data-go]');if(b&&b.closest('[data-lg]'))handle(b,b.dataset)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&sheetRef)closeSheet()});
async function handle(b,ds){
  b=b||{dataset:ds,closest:()=>null};
  if(cleanClick(b,ds))return;
  if(ds.go){closeSheet();go(ds.go);return}
  if('sync' in ds){toast('أحدّث…');await syncInbox(true);return}
  if(ds.faida){const {it,v}=findV(ds.faida);if(v)askFaida(it,v);return}
  if(ds.more){td().more.push(ds.more);save();render();return}
  if(ds.done){const {it,v}=findV(ds.done);if(!v)return;const kind=ds.done.split('|')[2],at=Date.now();if(kind){const t=td();t.un=t.un||{};t.un[kind]={ref:it.id+'|'+v.id,at,active:it.active,since:(S.since||{})[it.topic],was:{done:v.done,partsDone:v.partsDone,doneAt:v.doneAt,partAt:v.partAt}};t.done.push(kind);t.more=t.more.filter(k=>k!==kind)}const parts=partsOf(v);v.partsDone=(v.partsDone||0)+1;v.partAt=Date.now();if(v.partsDone>=parts.length){v.done=true;v.doneAt=Date.now();S.since=S.since||{};S.since[it.topic]=it.type==='series'?(S.since[it.topic]||0)+1:0}
    S.doneLog.push(at);S.doneLog=S.doneLog.slice(-200);
    if(itemDone(it)){it.active=false;toast('ما شاء الله! خلصتيها كاملة 🎉')}else toast(v.done?'أحسنتِ ✓':'تمام، الجزء الجاي جاهز لك');
    save();render();return}
  if(ds.savefaida){const [iid,vid]=ds.savefaida.split('|');const it=S.items.find(i=>i.id===iid);const txt=document.getElementById('faidaTxt').value.trim();if(txt&&it){const v=videosOf(it).find(x=>x.id===vid);S.fawaid=S.fawaid||[];S.fawaid.unshift({id:uid(),t:Date.now(),text:txt,topic:it.topic,title:v?v.title:it.title,vid})}save();closeSheet();if(txt)toast('انحفظت في فوائدي 🤍');return}
  if('skip' in ds){closeSheet();return}
  if('fawaid' in ds){fawaidSheet(ds.fawaid||null);return}
  if(ds.faida){const f=(S.fawaid||[]).find(x=>x.id===ds.faida);if(!f)return;openSheet(`<p style="font-size:19px;line-height:1.8;margin:8px 0">${esc(f.text)}</p><p class="sub">${esc(f.title)}</p><button class="btn danger block" style="margin-top:20px" data-delfaida="${f.id}">${ic('trash')} احذفيها</button>`);return}
  if(ds.delfaida){S.fawaid=S.fawaid.filter(f=>f.id!==ds.delfaida);save();fawaidSheet(null);return}
  if(ds.note){const {v}=findV(ds.note);if(!v)return;
    openSheet(`<h1 style="font-size:24px">ملاحظة</h1><p class="sub">وش كانوا يتكلمون عنه وين وقفتي؟</p><textarea id="noteTxt" style="direction:rtl;text-align:right;margin-top:12px">${esc(v.note||'')}</textarea><button class="btn block" style="margin-top:12px" data-savenote="${ds.note}">احفظي</button>`);
    setTimeout(()=>document.getElementById('noteTxt').focus(),100);return}
  if(ds.savenote){const {v}=findV(ds.savenote);v.note=document.getElementById('noteTxt').value.trim();save();closeSheet();render();toast('انحفظت');return}
  if(ds.topic){lastSheet=['topic',ds.topic];topicSheet(ds.topic);return}
  if(ds.item){lastSheet=['item',ds.item];itemSheet(ds.item);return}
  if(ds.listen){const d=new Date().toDateString();S.listenPick=(S.listenPick&&S.listenPick.d===d&&S.listenPick.id===ds.listen)?null:{d,id:ds.listen};save();render();return}
  if(ds.settopic){const [id,t]=ds.settopic.split('|');const it=S.items.find(i=>i.id===id);const same=sameProg(it).filter(i=>i.topic!==t);
    [it,...same].forEach(x=>{x.topic=t;x.active=false;x.confirmed=true;if(t==='season'&&!x.month)x.month=seasonMonth(x.title)});
    save();itemSheet(id);render();toast(same.length?`تم، هي و${N(same.length)} من نفس البرنامج صارت في ${TOPICS[t].name}`:'تم، صارت في '+TOPICS[t].name);return}
  if(ds.setmonth){const [id,m]=ds.setmonth.split('|');const it=S.items.find(i=>i.id===id);it.month=+m;save();itemSheet(id);render();return}
  if(ds.newtopic){openSheet(`<h1 style="font-size:24px">موضوع جديد</h1><p class="sub">للمتعة والثقافة، مثلًا: طبخ، لغات، علم نفس</p><label class="f" for="ntName">اسم الموضوع</label><input type="text" id="ntName"><button class="btn block" style="margin-top:12px" data-savetopic="${ds.newtopic}">أضيفي</button>`);setTimeout(()=>document.getElementById('ntName').focus(),100);return}
  if(ds.savetopic){const name=document.getElementById('ntName').value.trim();if(!name){toast('اكتبي اسم الموضوع');return}const id='c_'+uid();S.custom=S.custom||[];S.custom.push({id,name,kw:[name]});mergeCustom();const it=S.items.find(i=>i.id===ds.savetopic);if(it){it.topic=id;it.confirmed=true;it.active=false}save();if(it)itemSheet(ds.savetopic);else closeSheet();render();toast('انضاف الموضوع');return}
  if(ds.confirm){const it=S.items.find(i=>i.id===ds.confirm);if(it){it.confirmed=true;save()}const row=b.closest('[data-row]');if(row){row.style.transition='opacity .2s';row.style.opacity='0';setTimeout(()=>row.remove(),200)}if(document.querySelector('.sheet')&&!S.items.some(i=>!i.confirmed)){closeSheet();render()}return}
  if('review' in ds){reviewEdit=false;reviewSheet();return}
  if(ds.rok){const it=S.items.find(i=>i.id===ds.rok);if(it){it.confirmed=true;save()}reviewEdit=false;render();reviewSheet();return}
  if('redit' in ds){reviewEdit=true;reviewSheet();return}
  if(ds.rlevel){const [id,l]=ds.rlevel.split('|');const it=S.items.find(i=>i.id===id);if(it){it.level=+l;save()}reviewSheet();return}
  if(ds.rtopic){const [id,t]=ds.rtopic.split('|');const it=S.items.find(i=>i.id===id);if(it){const same=sameProg(it).filter(i=>i.topic!==t);
    [it,...same].forEach(x=>{x.topic=t;x.active=false;x.confirmed=true;if(t==='season'&&!x.month)x.month=seasonMonth(x.title)});save();toast(same.length?`صارت هي و${N(same.length)} من نفس البرنامج في ${TOPICS[t].name}`:'صارت في '+TOPICS[t].name)}
    reviewEdit=false;reviewSheet();return}
  if('allok' in ds){S.items.forEach(i=>i.confirmed=true);save();closeSheet();render();toast('تمام 🤍');return}
  if(ds.eve){const d=+ds.eve;const cur=(S.evening||{})[d]||'';const opts=Object.keys(TOPICS).filter(t=>TOPICS[t].sec==='joy');
    openSheet(`<h1 style="font-size:24px">مساء ${DAYS[d]}</h1><p class="sub">وش تبين يكون؟</p><div class="pills" style="margin-top:12px"><button class="pill ${!cur?'on':''}" data-seteve="${d}|">منوع من مقاطعي، كل يوم شي</button>${d===6?'':''}${opts.map(t=>`<button class="pill ${cur===t?'on':''}" data-seteve="${d}|${t}">${TOPICS[t].name}</button>`).join('')}${d===6?`<button class="pill ${cur==='raqaiq'?'on':''}" data-seteve="${d}|raqaiq">رقائق (مدارج السالكين)</button>`:''}</div><p class="small muted" style="margin-top:12px">إذا الموضوع اللي اخترتيه فاضي أو خلص، أختار لك من مقاطعك الثانية.</p>`);return}
  if(ds.seteve!==undefined){const [d,t]=ds.seteve.split('|');S.evening=S.evening||{};if(t)S.evening[d]=t;else delete S.evening[d];save();closeSheet();render();toast('تمام، تغير');return}
  if(ds.daily!==undefined){S.daily=ds.daily||null;save();if(lastSheet)itemSheet(lastSheet[1]);render();toast(ds.daily?'صارت سلسلتك اليومية 🤍':'تمام، شلتها من اليومي');return}
  if(ds.follow){b.disabled=true;b.textContent='أجيب مقاطعها…';try{const r=await followChannel(ds.follow);if(r.ok){lastSheet=['item',r.it.id];itemSheet(r.it.id);render();toast('انضافت لوقت الفراغ، حددي آخر مقطع شفتيه')}else{toast(r.msg);b.disabled=false}}catch(e){toast(errMsg(e));b.disabled=false}return}
  if(ds.upto){const [iid,vid]=ds.upto.split('|');const it=S.items.find(i=>i.id===iid);let hit=false;it.videos.forEach(v=>{if(!hit){v.done=true;v.partsDone=partsOf(v).length;v.doneAt=v.doneAt||Date.now()-864e5}else{v.done=false;v.partsDone=0}if(v.id===vid)hit=true});save();itemSheet(iid);render();toast('تمام، بنكمل من اللي بعده');return}
  if('pickstart' in ds){const it=S.items.find(i=>i.id===ds.pickstart);openSheet(`<h1 style="font-size:24px">وين وصلتي؟</h1><p class="sub">اضغطي على آخر مقطع شفتيه</p><div class="list" style="margin-top:12px">${it.videos.map((v,i)=>`<button class="li" data-upto="${it.id}|${v.id}"><span class="dot ${v.done?'gold':''}">${v.done?ic('check'):N(i+1)}</span><span class="grow"><div class="t" style="font-size:15px">${esc(v.title)}</div><div class="s">${v.pub?new Date(v.pub).toLocaleDateString('ar-SA',{year:'numeric',month:'short'}):''}</div></span></button>`).join('')}</div>`);return}
  if(ds.addpl){b.disabled=true;b.textContent='…';try{const r=await addLink('https://www.youtube.com/playlist?list='+ds.addpl);const row=b.closest('[data-plrow]');if(r.ok){groupSingles();if(row)row.innerHTML=`<span class="grow"><div class="t">${esc(r.it.title)}</div><div class="s">انضافت في ${TOPICS[r.it.topic].name}</div></span><span class="chip ok">${ic('check')}</span>`;else{toast('انضافت');closeSheet()}render()}else{toast(r.msg);b.disabled=false;b.innerHTML=ic('plus')+' أضيفي'}}catch(e){toast(errMsg(e));b.disabled=false}return}
  if(ds.setlevel){const [id,l]=ds.setlevel.split('|');const it=S.items.find(i=>i.id===id);it.level=+l;save();itemSheet(id);render();return}
  if(ds.activate){const it=S.items.find(i=>i.id===ds.activate);topicItems(it.topic).forEach(i=>i.active=false);it.active=true;save();itemSheet(it.id);render();toast('صارت هي اللي تمشين عليها');return}
  if(ds.force){const it=S.items.find(i=>i.id===ds.force);it.forceOpen=true;topicItems(it.topic).forEach(i=>i.active=false);it.active=true;save();itemSheet(it.id);render();return}
  if(ds.toggle){const {it,v}=findV(ds.toggle);v.done=!v.done;v.partsDone=v.done?partsOf(v).length:0;if(itemDone(it))it.active=false;save();itemSheet(it.id);render();return}
  if(ds.del){const it=S.items.find(i=>i.id===ds.del);if(!b.dataset.sure){b.dataset.sure=1;b.textContent='متأكدة؟ اضغطي مرة ثانية';return}S.items=S.items.filter(i=>i!==it);save();closeSheet();render();toast('انحذفت');return}
  if(b.id==='pasteBtn'){try{const t=await navigator.clipboard.readText();document.getElementById('links').value=t;await addMany(t)}catch(err){toast('اضغطي مطولًا في الخانة واختاري لصق، وبعدين أضيفي')}return}
  if(b.id==='addBtn'){await addMany(document.getElementById('links').value);return}
  if(b.id==='saveSet'){S.settings.inbox=document.getElementById('inbox').value.trim();S.settings.apiKey=document.getElementById('apikey').value.trim();save();toast('انحفظت');syncInbox(true);return}
  if(b.id==='exp'){const blob=new Blob([JSON.stringify({...S,planner:Store.dump()})],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`ahdaf-${new Date().toISOString().slice(0,10)}.json`;a.click();return}
}
document.addEventListener('change',e=>{
  if(e.target.id==='imp'){const f=e.target.files[0];if(!f)return;f.text().then(t=>{const d=JSON.parse(t);if(!d.items)throw 0;const pl=d.planner;delete d.planner;S=d;save();if(pl)Store.load(pl);render();toast('رجعت النسخة')}).catch(()=>toast('الملف مو صحيح'))}
});
function levelAdvice(it){
  if(it.level<2||!FOUNDATION.includes(it.topic))return '';
  const basics=topicItems(it.topic).filter(i=>i!==it&&i.level===1);
  const q=encodeURIComponent(TOPICS[it.topic].name.split('،')[0]+' للمبتدئين');
  if(basics.some(itemDone))return '';
  if(basics.length)return `<div class="note small">${ic('lock')} هذي أعمق شوي، خليتها بعدين في الطابور. خلصي اللي عندك من المستوى ١ أول وتنفتح لك.</div>`;
  if(it.level===2)return `<div class="note small">${ic('star')} هذي ${LEVELS[2]}. ما عندك أساسيات في ${TOPICS[it.topic].name} للحين، فأنصحك تبدين بقائمة للمبتدئين، وإذا حسيتي إنها مناسبة لك كملي فيها عادي. <a href="https://www.youtube.com/results?search_query=${q}" target="_blank" rel="noopener" style="color:inherit;font-weight:700">دوري في يوتيوب</a></div>`;
  return `<div class="note small">${ic('lock')} هذي أعمق شوي (${LEVELS[it.level]}) وما عندك أساسيات في ${TOPICS[it.topic].name} للحين. خليتها بعدين، وأنصحك تبدين بقائمة للمبتدئين. <a href="https://www.youtube.com/results?search_query=${q}" target="_blank" rel="noopener" style="color:inherit;font-weight:700">دوري في يوتيوب</a></div>`;
}
function confirmRow(it){
  return `<div class="card" style="margin:0;padding:14px" data-row><div class="t" style="font-weight:600">${esc(it.title)}</div>
   <div class="row wrapf" style="gap:6px;margin-top:6px"><span class="chip">${TOPICS[it.topic].name}</span><span class="chip gold">${LEVELS[it.level]}</span>${it.topic==='season'?`<span class="chip">${MONTHS[it.month||9]}</span>`:''}</div>
   ${levelAdvice(it)}<div class="row" style="margin-top:10px"><button class="btn sm" data-confirm="${it.id}">${ic('check')} صح</button><button class="btn ghost sm" data-item="${it.id}">غيري</button></div></div>`;
}
let reviewEdit=false;
function reviewSheet(){
  const l=S.items.filter(i=>!i.confirmed);
  if(!l.length){closeSheet();render();toast('خلصتي الترتيب 🤍');return}
  const it=l[0];const ch=it.channel||(it.video&&it.video.channel)||'';
  const cnt=it.type==='series'?`، ${N((it.videos||[]).length)} حلقة`:'';
  openSheet(`<div class="row between"><span class="label">${ic('list')} اللي رتبته لك</span><span class="chip">باقي ${N(l.length)}</span></div>
   <div class="card" style="margin:14px 0 0;padding:18px">
    <div class="t" style="font-size:20px;font-weight:700;line-height:1.6">${esc(it.title)}</div>
    <div class="small muted" style="margin-top:4px">${esc(ch)}${cnt}</div>
    <div class="row wrapf" style="gap:6px;margin-top:12px"><span class="chip">${TOPICS[it.topic].name}</span><span class="chip gold">${LEVELS[it.level]}</span>${it.topic==='season'?`<span class="chip">${MONTHS[it.month||9]}</span>`:''}</div>
    ${reviewEdit?`<label class="f">الموضوع الصح</label><div class="pills">${Object.keys(TOPICS).filter(k=>k!==it.topic).map(k=>`<button class="pill" data-rtopic="${it.id}|${k}">${TOPICS[k].name}</button>`).join('')}</div>
      <label class="f">المستوى</label><div class="pills">${[1,2,3].map(v=>`<button class="pill ${v===it.level?'on':''}" data-rlevel="${it.id}|${v}">${LEVELS[v]}</button>`).join('')}</div>`:''}
   </div>
   <div class="row" style="margin-top:14px;gap:10px"><button class="btn" style="flex:2;min-height:52px" data-rok="${it.id}">${ic('check')} ${reviewEdit?'تم':'صح'}</button>${reviewEdit?'':`<button class="btn ghost" style="flex:1;min-height:52px" data-redit>غيري</button>`}</div>
   ${l.length>1?`<button class="btn ghost block sm" style="margin-top:10px" data-allok>${ic('check')} الباقي كله صح</button>`:''}`,'review');
}

function askFaida(it,v){
  openSheet(`<h1 style="font-size:24px">وش أكثر شي لمسك؟</h1><p class="sub">سطر واحد يكفي، وينحفظ في دفتر فوائدك. (اختياري)</p>
   <label class="f" for="faidaTxt">الفائدة</label><textarea id="faidaTxt" style="direction:rtl;text-align:right;min-height:96px" placeholder="مثلًا: الرحمن رحمته واسعة تشمل الكل"></textarea>
   <div class="row" style="margin-top:12px"><button class="btn" style="flex:1" data-savefaida="${it.id}|${v.id}">${ic('check')} احفظيها</button><button class="btn ghost" data-skip>مو الحين</button></div>`);
}
function faidaRow(f){return `<button class="li" style="align-items:flex-start" data-faida="${f.id}"><span class="dot gold">${ic('heart')}</span><span class="grow"><div style="font-size:16px;line-height:1.7">${esc(f.text)}</div><div class="s">${esc(f.title)}، ${new Date(f.t).toLocaleDateString('ar-SA-u-ca-islamic-umalqura',{day:'numeric',month:'long'})}</div></span></button>`}
function fawaidSheet(){
  const l=S.fawaid||[];
  let h=`<h1 style="font-size:26px">دفتر فوائدي</h1><p class="sub">اللي لمسك من كل حلقة، مرتب حسب الموضوع</p>`;
  if(!l.length)h+=`<div class="empty"><div class="big">الدفتر فاضي</div><p>بعد ما تخلصين أي حلقة، اكتبي سطر عن أكثر شي لمسك، ويتجمع هنا.</p></div>`;
  const by={};l.forEach(f=>(by[f.topic]=by[f.topic]||[]).push(f));
  for(const t in by)h+=`<h2>${esc((TOPICS[t]||{name:'منوع'}).name)} <span class="chip">${N(by[t].length)}</span></h2><div class="list">${by[t].map(faidaRow).join('')}</div>`;
  openSheet(h);
}
function weekSummary(){
  const d=new Date().getDay();if(d!==5&&d!==6)return '';
  const wk=Date.now()-7*864e5;
  const parts=S.doneLog.filter(x=>x>wk).length;
  const fw=(S.fawaid||[]).filter(f=>f.t>wk).length;
  const ser=S.items.filter(i=>i.type==='series'&&videosOf(i).some(v=>(v.partAt||0)>wk));
  const msg=parts?`ما شاء الله، خلصتي ${N(parts)} ${parts>2&&parts<11?'حلقات':'حلقة'} هالأسبوع${fw?` وكتبتي ${N(fw)} ${fw>2&&fw<11?'فوائد':'فائدة'}`:''} 🤍`:'أسبوع جديد وبداية جديدة، ولا يهمك 🤍 خطوة وحدة تكفي.';
  return `<div class="card"><span class="label">${ic('cal')} ملخص أسبوعك</span><p style="margin:8px 0 ${ser.length?'10px':'0'}">${msg}</p>
   ${ser.map(i=>{const p=itemProgress(i);return `<div style="margin-top:10px"><div class="row between small"><span class="ellipsis">${esc(i.title)}</span><span>${N(Math.round(p.pct*100))}٪</span></div><div class="bar"><i style="width:${p.pct*100}%"></i></div></div>`}).join('')}
   ${fw?`<button class="btn ghost sm" style="margin-top:14px" data-fawaid>${ic('book')} راجعي فوائدك</button>`:''}</div>`;
}
async function addMany(text){
  const out=document.getElementById('addOut');
  const links=(text.match(/https?:\/\/\S+|(?:www\.)?youtu\S+/g)||[]);
  if(!links.length){out.innerHTML=`<div class="note">ما لقيت روابط يوتيوب في الخانة</div>`;return}
  out.innerHTML=`<div class="muted small">أرتبها لك… ${ic('clock')}</div>`;
  const res=[];
  const chans=[];
  for(const l of links){try{const r=await addLink(l);if(r.channel)chans.push(r.channel);else res.push(r)}catch(err){res.push({ok:false,msg:errMsg(err)})}}
  if(chans.length)setTimeout(()=>channelSheet(chans[0]),50);
  if(chans.length>1)res.push({ok:false,msg:`فيه ${N(chans.length)} قنوات، افتحت لك الأولى. الصقي الباقي وحدة وحدة.`});
  groupSingles();
  res.forEach(r=>{if(r.ok&&!S.items.includes(r.it))r.it=S.items.find(i=>i.type==='series'&&i.videos.some(v=>v.id===(r.it.video||{}).id))||r.it});
  const seen=new Set();res.forEach(r=>{if(r.ok){if(seen.has(r.it.id))r.dup=true;seen.add(r.it.id)}});
  out.innerHTML=res.filter(r=>!r.dup).map(r=>r.ok?confirmRow(r.it):`<div class="note">${esc(r.msg)}</div>`).join('');
  if(res.some(r=>r.ok))document.getElementById('links').value='';
}

/* ============ الربط مع البلانر ============ */
const hook={render(){},toast(){},view(){}};
const DAYSTR=()=>new Date().toDateString();
const plain=t=>String(t||'').replace(/[✓✨🤍🎉]/gu,'').trim();
// الدرس الحالي لكل خانة: m الصباح، e المساء، d اليومية، f:<id> وقت الفراغ
function slotUnit(key){
  const d=new Date().getDay();
  if(key==='m')return pickFor(morningOf(d),true);
  if(key==='e')return pickFor(eveningOf(d),false);
  if(key==='d'){const di=S.items.find(i=>i.id===S.daily&&!itemDone(i));return di?nextUnit(di):null}
  const it=S.items.find(i=>i.id===key.slice(2));return it&&!itemDone(it)?nextUnit(it):null;
}
function lessonInfo(key){
  const t=td();const on=t.done.includes(key)&&!t.more.includes(key);const un=(t.un||{})[key];
  let u=slotUnit(key),it=u&&u.it,v=u&&u.v,part=u&&u.part,pi=u?u.pi:0,parts=u?u.parts.length:1;
  if(on&&un){const f=findV(un.ref);if(f.v){it=f.it;v=f.v;const ps=partsOf(v);parts=ps.length;pi=Math.min(un.was.partsDone||0,parts-1);part=ps[pi]}}
  if(!v)return on?{key,on,topic:'',title:'',i:0,of:0,min:0,undo:false}:null;
  const p=itemProgress(it),ser=it.type==='series';
  return {key,on,undo:!!un,ref:it.id+'|'+v.id,id:it.id,topic:TOPICS[it.topic]?TOPICS[it.topic].name:'',title:v.title,series:ser?it.title:'',channel:v.channel||'',i:ser?it.videos.indexOf(v)+1:1,of:ser?p.eps:1,pct:p.pct*100,
    time:fmtDur(v.duration),part:parts>1?{i:pi+1,of:parts,from:part.from,to:part.to,title:part.title}:null,note:v.note||'',url:ytLink(v.id,part.from),eta:ser?eta(it):''};
}
function lessonToggle(key){
  const x=lessonInfo(key);if(!x)return;
  if(!x.on)return handle(null,{done:x.ref+'|'+key});
  const t=td(),un=(t.un||{})[key];if(!un){toast('ترجعينها من تفاصيل السلسلة');return}
  const {it,v}=findV(un.ref);if(it&&v){for(const k of ['done','partsDone','doneAt','partAt'])if(un.was[k]===undefined)delete v[k];else v[k]=un.was[k];it.active=un.active;S.since=S.since||{};if(un.since===undefined)delete S.since[it.topic];else S.since[it.topic]=un.since}
  const j=S.doneLog.lastIndexOf(un.at);if(j>=0)S.doneLog.splice(j,1);
  t.done.splice(t.done.lastIndexOf(key),1);delete t.un[key];save();
}
function cleanInfo(){
  const c=CL(),T=cleanToday(),p=curProject(),fri=new Date().getDay()===5,ts=todaySteps();
  const mk=(p,i)=>{const t=p.steps[i],k=cKey(p.id,i),hw=howOf(t),sub=(c.sub||{})[k]||[];return {ref:p.id+'|'+i,t:plain(t),name:p.name,on:!!c.done[k],how:hw?hw.map((h,j)=>({t:plain(h),on:sub.includes(j)})):[]}};
  const did=[];CLEAN_PROJECTS.forEach(p=>p.steps.forEach((_,i)=>{const a=c.done[cKey(p.id,i)];if(typeof a==='number'&&new Date(a).toDateString()===DAYSTR())did.push(mk(p,i))}));
  return {fri,steps:ts.map(x=>mk(x.p,x.i)),did,over:!p,proj:p&&!p.free?{id:p.id,name:p.name,dn:p.steps.filter((_,i)=>c.done[cKey(p.id,i)]).length,of:p.steps.length}:null,
    extra:T.extra.map(x=>({id:x.id,t:x.t,on:c.day.ticks.includes(x.id)})),ticks:c.day.ticks,pick:c.day.pick||null,iron:ironDue(),
    energy:ENERGY,rooms:ROOMS.map(r=>({id:r.id,name:r.name,p:Math.round(roomPct(r)*100)})),hacks:hacks()};
}
function projectsSheet(){const c=CL();openSheet(`<h1>الأماكن</h1><div class="list">${CLEAN_PROJECTS.map(p=>{const dn=p.steps.filter((_,i)=>c.done[cKey(p.id,i)]).length,all=p.steps.length;
  return `<button class="li" data-cproj="${p.id}"><span class="grow"><div class="t">${esc(p.name)}</div></span><span class="s">${p.learn?(parts(p.id).length?N(parts(p.id).length)+' أجزاء':''):p.free?(dn?ic('check'):'على راحتك'):`${N(dn)} من ${N(all)}`}</span>${ic('chev')}</button>`}).join('')}</div>`,'projs')}
const noHead=h=>h.replace(/<header class="top">[\s\S]*?<\/header>/,'');
return {
  hook,lesson:lessonInfo,toggle:lessonToggle,clean:cleanInfo,projects:projectsSheet,
  do(ds,el){return handle(el||null,ds)},
  view:v=>noHead(({topics:viewTopics,add:viewAdd,week:viewWeek,settings:viewSettings})[v]()),
  daily:()=>{const m=pickFor(morningOf(new Date().getDay()),true),di=S.items.find(i=>i.id===S.daily&&!itemDone(i)),t=td();return !!(t.done.includes('d')||(di&&!(m&&m.it===di)))},
  listen:()=>{const p=S.listenPick&&S.listenPick.d===DAYSTR()?S.listenPick.id:null;return S.items.filter(i=>i.topic==='listen'&&(!itemDone(i)||i.id===p)).map(i=>({id:i.id,name:i.nick||shortName(i.title),on:i.id===p}))},
  series:()=>Object.keys(TOPICS).filter(t=>t!=='listen').map(t=>{const l=topicItems(t).filter(i=>i.type==='series'&&!itemDone(i)),a=l.find(i=>i.active)||l.sort(qcmp)[0];if(!a)return null;const p=itemProgress(a);return {id:a.id,topic:TOPICS[t].name,dn:p.epsDone,of:p.eps,pct:p.pct*100}}).filter(Boolean),
  toReview:()=>S.items.filter(i=>!i.confirmed).length,
  fawaid:()=>(S.fawaid||[]).length,
  season:seasonCard,weekLearn:weekSummary,weekClean:cleanWeek,parts:partsHtml,chips:hackChips,
  fresh(id,at){const c=CL();c.last=c.last||{};const was=c.last[id];c.last[id]=at||Date.now();save();return was},
  stats(a,b){return {lessons:S.doneLog.filter(x=>x>=a&&x<b).length,clean:(CL().ev||[]).filter(x=>x.k==='step'&&x.at>=a&&x.at<b).length}},
  slim(){compact();localStorage.setItem(KEY,JSON.stringify(S))},
  async start(){
    const add=new URLSearchParams(location.search).get('add');
    try{compact();save()}catch(e){}
    (function migrate(){let ch=false;
    S.items.forEach(it=>{const before=JSON.stringify((it.videos||[]).map(v=>v.id));cleanSeries(it);if(before!==JSON.stringify((it.videos||[]).map(v=>v.id)))ch=true;
      if(it.topic==='season'&&guessTopic(it.title)!=='season'){it.topic=guessBy(it.title,'');if(it.topic==='season')it.topic='free';it.confirmed=false;it.active=false;ch=true}});
    const nb=S.items.length;S.items=S.items.filter(i=>i.type!=='video'||i.video.done||!isShort(i.video));if(S.items.length!==nb)ch=true;
    if(!S.fx1){S.items.forEach(it=>{if(/تعر[ّ]?ف عليه/.test(it.title||'')||(it.videos||[]).some(v=>/تعر[ّ]?ف عليه/.test(v.title||''))){it.topic='asma';it.confirmed=true}});S.fx1=1;ch=true}
    if(ch)save()})();
    groupSingles();hook.render();
    if(add){history.replaceState(null,'',location.pathname);hook.view('add');document.getElementById('links').value=add;await addMany(add)}
    else if(Date.now()-S.lastSync>30*60*1000)syncInbox(false);
    seedChannels().then(()=>{applyStarts();return refreshChannels()});
    if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
  }
};
})();
