// Works without a network after the first visit. A new build throws the old copy away.
const N='hpb-0.1.0-my1fgzbc',S=["./","icon-192.png","index.html","manifest.webmanifest","them-man-hinh.js","assets/index-DOBIHJmL.css","assets/index-DssjYGn6.js","font/barlow-condensed-latin-600-normal.woff2","font/barlow-condensed-latin-800-normal.woff2","font/barlow-condensed-vietnamese-600-normal.woff2","font/barlow-condensed-vietnamese-800-normal.woff2","font/bungee-latin-400-normal.woff2","font/bungee-vietnamese-400-normal.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(S)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('hpb-')&&x!==N).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||r.headers.has('range'))return;
if(r.mode==='navigate'){e.respondWith(fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(N).then(c=>c.put('./',y));}return x;}).catch(()=>caches.match('./',{ignoreSearch:true})));return;}
e.respondWith(caches.open(N).then(async c=>{const h=await c.match(r,{ignoreSearch:true});if(h)return h;const x=await fetch(r,{cache:'no-cache'});if(x.status===200)c.put(r,x.clone());return x;}));});
