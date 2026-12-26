/* Abre a página da memória do aparelho, com ou sem internet. A versão é escrita por versao.mjs. */
const VERSAO='folha-717e1dfcad';
const ARQS=['./','estilo.css','copia.js','folha.js','app.webmanifest','papel.webp','linho.webp','icones/180.png','icones/192.png',
 'fontes/lora-latin-400-normal.woff2','fontes/lora-latin-600-normal.woff2','fontes/playfair-display-latin-600-normal.woff2','fontes/playfair-display-latin-600-italic.woff2','fontes/courier-prime-latin-700-normal.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSAO).then(c=>c.addAll(ARQS.map(a=>new Request(a,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 const velhos=(await caches.keys()).filter(k=>k.startsWith('folha-')&&k!==VERSAO);
 /* páginas de antes de versao.txt não sabem se trocar: recarrega por elas */
 let recarrega=false;
 for(const k of velhos){const f=await(await caches.open(k)).match('folha.js',{ignoreSearch:true});if(f&&!(await f.text()).includes('versao.txt'))recarrega=true;await caches.delete(k)}
 await self.clients.claim();
 /* sem esperar: a navegação só começa depois que esta ativação termina */
 if(recarrega)self.clients.matchAll({type:'window'}).then(ws=>ws.forEach(w=>w.navigate(w.url).catch(()=>{})));
})()));
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 const nome=r.mode==='navigate'?'./':r;
 /* só o cache desta versão: um cache antigo que sobrou não pode responder no lugar dele */
 e.respondWith(caches.open(VERSAO).then(async c=>{
  const x=await c.match(nome,{ignoreSearch:true});if(x||r.url.includes('versao.txt'))return x||fetch(r);
  const f=await fetch(r.url,{cache:'no-cache'});if(f.ok)e.waitUntil(c.put(nome,f.clone()));return f}));
});
