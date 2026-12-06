const C="pvds-v3",BASE=["./","index.html","img/copertina.jpg","img/sfondo.jpg","img/icona192.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(BASE)));self.skipWaiting()});
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);
 if(u.origin!==location.origin||u.pathname.endsWith(".mp3"))return; // l'audio passa sempre dalla rete
 e.respondWith(fetch(e.request).then(r=>{if(r.ok&&e.request.method==="GET"){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request)))});
