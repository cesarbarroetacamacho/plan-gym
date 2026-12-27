'use strict';
/* Escena del cuestionario: clips ya renderizados, uno por respuesta.
   clips/g00.jpg … g11.jpg  = barra con cada carga   clips/g01.mp4 … g11.mp4 = entra el disco
   clips/c00.jpg … c07.jpg  = plato en cada paso      clips/c01.mp4 … c07.mp4 = se sirve el paso
   Uso: Escena.pon('gym'|'casa', paso, sinVideo). Hacia adelante de uno en uno reproduce el clip; en otro caso cambia la foto. */
const Escena=(()=>{
const CASA=true; // clips c00 a c07 (Pexels, cottonbro studio)
const MAX={gym:11,casa:7},n2=n=>String(n).padStart(2,'0'),$i=id=>document.getElementById(id);
const foto=(k,c)=>k==='casa'&&!CASA?'comida.jpg':`clips/${k[0]}${n2(c)}.jpg`,B={};
let tipo='',paso=-1,turno=0,ult='';
const quieto=()=>matchMedia('(prefers-reduced-motion:reduce)').matches||navigator.connection?.saveData;
// Se baja entero y se guarda en memoria: así funciona sin internet y sin peticiones por partes.
const trae=(k,c)=>{const u=`clips/${k[0]}${n2(c)}.mp4`;return c<1||c>MAX[k]||(k==='casa'&&!CASA)?null:B[u]||(B[u]=fetch(u).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>URL.createObjectURL(b)).catch(()=>{delete B[u];return null}))};
const pinta=u=>{const a=$i('es');if(ult===u)return;ult=u;a.src=u};
async function pon(k,c,ya){c=Math.max(0,Math.min(MAX[k],c));const v=$i('ev');if(!v)return;const sig=k===tipo&&c===paso+1,mismo=k===tipo&&c===paso;tipo=k;paso=c;if(mismo)return;const t=++turno;
 if(!ya&&!quieto())setTimeout(()=>trae(k,c+1),900);
 const fin=()=>{if(t!==turno)return;const a=$i('es');pinta(foto(k,c));const q=()=>{if(t===turno)v.classList.remove('ve')};a.decode?a.decode().then(q,q):q()};
 if(!sig||ya||quieto()){v.pause?.();fin();return}
 const u=await Promise.race([Promise.resolve(trae(k,c)),new Promise(r=>setTimeout(r,700,null))]);if(t!==turno)return;if(!u){fin();return}
 v.onended=fin;v.onerror=fin;v.onplaying=()=>{if(t===turno)v.classList.add('ve')};v.src=u;try{await v.play()}catch{fin()}}
return{pon,imagen:()=>$i('es')}})();
