// Abre siempre desde la copia guardada: rápido y sin mezclar versiones. Al publicar cambios, sube el número de C.
const C='barra-v6',F=['./','index.html','estilo.css','datos.js','escena.js','app.js','gym.jpg','comida.jpg','icono-192.png'],
// Fotos y clips de la barra: se guardan después, sin frenar la instalación.
CL=[['g',12],['c',8]].flatMap(([k,m])=>[...Array(m).keys()].flatMap(i=>{const n=String(i).padStart(2,'0');return[`clips/${k}${n}.jpg`,...(i?[`clips/${k}${n}.mp4`]:[])]}));
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'}))))));
addEventListener('message',e=>{if(e.data==='ya')skipWaiting()});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('barra-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim()).then(()=>{caches.open(C).then(c=>CL.forEach(u=>c.match(u).then(m=>m||c.add(u)).catch(()=>{})))})));
addEventListener('fetch',e=>{const u=new URL(e.request.url),mia=u.origin===location.origin;if(e.request.method!=='GET'||!(mia||/^fonts\.g/.test(u.host)))return;
 e.respondWith((async()=>{const c=await caches.open(C),g=await c.match(e.request,{ignoreSearch:mia});if(g)return g;const r=await fetch(e.request);if(r.ok&&(!mia||/\/clips\//.test(u.pathname)))e.waitUntil(c.put(e.request,r.clone()));return r})())});
