const C="ekde-v1";
const FILES=["./","./index.html","./manifest.webmanifest","./icon-180.png","./icon-192.png","./icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;
 const u=new URL(r.url);const mine=u.origin===location.origin,font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(!mine&&!font)return;
 const save=res=>{if(res&&res.ok){const c=res.clone();caches.open(C).then(x=>x.put(r,c))}return res};
 if(r.mode==="navigate"){e.respondWith(fetch(r).then(save).catch(()=>caches.match(r).then(x=>x||caches.match("./index.html"))));return}
 e.respondWith(caches.match(r).then(x=>x||fetch(r).then(save)))});
