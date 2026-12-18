// Service worker: red primero (siempre la última versión), caché si no hay conexión
const CACHE='lucasar-v1';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||r.url.includes('script.google.com'))return;
  e.respondWith(fetch(r).then(res=>{
    if(res.ok){const copia=res.clone();caches.open(CACHE).then(c=>c.put(r,copia));}
    return res;
  }).catch(()=>caches.match(r)));
});
