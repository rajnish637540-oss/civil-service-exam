// Network-only for authentication, exam pages and API responses. Cache only static app metadata/icons.
const CACHE='cse-cloud-assets-v1';
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./manifest.json','./icon-192.png','./icon-512.png'])).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('cse-cloud-assets-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==self.location.origin||!/(manifest\.json|icon-192\.png|icon-512\.png)$/.test(u.pathname))return;e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)));});
