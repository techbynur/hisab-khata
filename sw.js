self.addEventListener('install',e=>{e.waitUntil(caches.open('hisab-v1').then(c=>c.addAll(['./','manifest.json','icon-192.png'])));self.skipWaiting()});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith(fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open('hisab-v1').then(x=>x.put(r,c))}return res}).catch(()=>caches.match(r)))});
