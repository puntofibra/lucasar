// Service worker: siempre pregunta al servidor si hay versión nueva (sin usar la caché del navegador);
// solo usa lo guardado si no hay conexión.
const CACHE='lucasar-v2';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(
  caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())
));
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||r.url.includes('script.google.com')||!r.url.startsWith(self.location.origin))return;
  e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{
    if(res.ok){const copia=res.clone();caches.open(CACHE).then(c=>c.put(r,copia));}
    return res;
  }).catch(()=>caches.match(r)));
});
