const C='ahdaf-v22';
const ASSETS=['./','index.html','planner.css?v=22','store.js?v=22','life.js?v=22','planner.js?v=22','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/icon-180.png','icons/icon.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(ASSETS)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(!r.ok)return caches.match(e.request,{ignoreSearch:true}).then(m=>m||r);const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
