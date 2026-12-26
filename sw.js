/* Abre a página da memória do aparelho, com ou sem internet. A versão é escrita por versao.mjs. */
const VERSAO='folha-6277917d85';
const ARQS=['./','estilo.css','copia.js','folha.js','app.webmanifest','papel.webp','linho.webp','icones/180.png','icones/192.png',
 'fontes/lora-latin-400-normal.woff2','fontes/lora-latin-600-normal.woff2','fontes/playfair-display-latin-600-normal.woff2','fontes/playfair-display-latin-600-italic.woff2','fontes/courier-prime-latin-700-normal.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSAO).then(c=>c.addAll(ARQS.map(a=>new Request(a,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('folha-')&&k!==VERSAO).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(caches.match(r.mode==='navigate'?'./':r,{ignoreSearch:true}).then(x=>x||fetch(r)));
});
