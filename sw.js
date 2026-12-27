// Abre siempre desde la copia guardada: rápido y sin mezclar versiones. Al publicar cambios, sube el número de C.
const C='barra-v5',F=['./','index.html','estilo.css','datos.js','app.js','gym.jpg','comida.jpg','icono-192.png'];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'}))))));
addEventListener('message',e=>{if(e.data==='ya')skipWaiting()});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('barra-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url),mia=u.origin===location.origin;if(e.request.method!=='GET'||!(mia||/^fonts\.g/.test(u.host)))return;
 e.respondWith((async()=>{const c=await caches.open(C),g=await c.match(e.request,{ignoreSearch:mia});if(g)return g;const r=await fetch(e.request);if(r.ok&&!mia)e.waitUntil(c.put(e.request,r.clone()));return r})())});
