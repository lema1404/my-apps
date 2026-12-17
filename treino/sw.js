// Rede primeiro: sempre busca a versão nova; se estiver sem internet, usa a cópia salva.
const C='treino-v2';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{
    const c=r.clone();caches.open(C).then(x=>x.put(e.request,c)).catch(()=>{});return r;
  }).catch(()=>caches.match(e.request)));
});
