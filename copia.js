'use strict';
/* Guarda os pontos no aparelho e mantém uma cópia num repositório privado do GitHub.
   O mural é um gist secreto só com dois números, a e b, que o widget lê sem chave.
   Cada documento leva a hora em que mudou (t); ao juntar aparelho e GitHub, vale o mais recente. */
const copia=(()=>{
const REPO='gaveta',ARQ='a.json',MURAL='n.json',API='https://api.github.com';
const LINK='https://github.com/settings/personal-access-tokens/new?name=gaveta&expires_in=366&contents=write&gists=write';
const ler=(k,p)=>{try{return JSON.parse(localStorage.getItem(k))??p}catch(e){return p}};
const gravar=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}};
let docs=ler('heroina-docs',{}),conta=ler('heroina-conta',null),aoMudar=()=>{},aoEstado=()=>{},numeros=()=>null;
let espera=null,rodando=null,denovo=false,ultima=0,falhas=0;

class Falha extends Error{constructor(tipo,status){super(tipo);this.tipo=tipo;this.status=status}}
const pedir=async(chave,rota,opt={})=>{
 let r;
 try{r=await fetch(API+rota,{...opt,cache:'no-store',headers:{Accept:'application/vnd.github+json',Authorization:'Bearer '+chave,'X-GitHub-Api-Version':'2022-11-28'}})}
 catch(e){throw new Falha('fora')}
 if(r.ok)return r.json();
 if(r.status===401)throw new Falha('vencida',401);
 /* 403 também é usado para excesso de pedidos, que passa sozinho */
 if(r.status===403&&(r.headers.get('retry-after')||r.headers.get('x-ratelimit-remaining')==='0'))throw new Falha('erro',403);
 throw new Falha(r.status===403||r.status===404?'negada':'erro',r.status);
};
const paraB64=s=>{let o='';for(const b of new TextEncoder().encode(s))o+=String.fromCharCode(b);return btoa(o)};
const deB64=s=>new TextDecoder().decode(Uint8Array.from(atob(s.replace(/\s/g,'')),c=>c.charCodeAt(0)));
const rota=c=>`/repos/${c.dono}/${REPO}`;

const baixar=async c=>{
 try{const f=await pedir(c.chave,rota(c)+'/contents/'+ARQ);
  /* um arquivo ilegível nunca é tratado como vazio, para não apagar a cópia */
  let d;try{d=JSON.parse(deB64(f.content)).docs}catch(e){}
  if(!d||typeof d!=='object')throw new Falha('erro');
  return {sha:f.sha,docs:d};
 }catch(e){if(e.status!==404)throw e;await pedir(c.chave,rota(c));return {docs:{}}}
};
const enviar=(c,sha,d)=>pedir(c.chave,rota(c)+'/contents/'+ARQ,{method:'PUT',body:JSON.stringify({message:'a',content:paraB64(JSON.stringify({versao:1,docs:d},null,1)),...(sha?{sha}:{})})});

/* junta o que veio do GitHub; devolve se ainda há algo daqui para enviar */
const juntar=(la,primeira)=>{
 let mudou=false,falta=false;
 for(const id in la)if(!docs[id]||primeira||la[id].t>docs[id].t){docs[id]=la[id];mudou=true}
 for(const id in docs)if(!la[id]||docs[id].t>la[id].t)falta=true;
 if(mudou){gravar('heroina-docs',docs);aoMudar(docs)}
 return falta;
};
/* na primeira vez o GitHub vence, para um toque de teste não cobrir pontos de verdade */
const trocar=async(c,primeira)=>{
 for(let n=0;;n++){
  const la=await baixar(c);
  if(conta!==c&&!primeira)return;
  if(!juntar(la.docs,primeira&&!n)&&!primeira)return;
  try{await enviar(c,la.sha,docs);return}
  catch(e){if(!(e.status===409||e.status===422)||n>2)throw e}
 }
};
/* o endereço do mural fica em docs.mural, para todos os aparelhos usarem o mesmo.
   Se o mural falhar, a cópia dos pontos segue normal. */
const publicar=async c=>{
 const n=numeros();if(!n)return;
 const texto=JSON.stringify(n),id=docs.mural?.v.id,corpo=o=>({body:JSON.stringify({...o,files:{[MURAL]:{content:texto}}})});
 if(id&&c.mural===texto)return;
 try{
  if(id)await pedir(c.chave,'/gists/'+id,{method:'PATCH',...corpo({})});
  else{const g=await pedir(c.chave,'/gists',{method:'POST',...corpo({public:false})});
   docs.mural={t:Date.now(),v:{id:g.id}};gravar('heroina-docs',docs);await trocar(c)}
  c.mural=texto;c.muralFalhou=false;
 }catch(e){if(e.tipo==='negada')c.muralFalhou=true;else if(e.tipo==='vencida')throw e}
 gravar('heroina-conta',c);
};
const estado=()=>!conta?'sem':conta.problema||'ok';
const sincronizar=()=>{
 clearTimeout(espera);espera=null;
 if(!conta)return Promise.resolve();
 if(rodando){denovo=true;return rodando}
 const c=conta;aoEstado('enviando');
 rodando=(async()=>{
  let r='ok';
  try{await trocar(c);if(conta===c)await publicar(c);ultima=Date.now();falhas=0}catch(e){r=e.tipo||'erro'}
  rodando=null;if(conta!==c)return;
  const p=r==='vencida'||r==='negada'?r:undefined;
  if(c.problema!==p){c.problema=p;gravar('heroina-conta',c)}
  if(denovo&&r==='ok'){denovo=false;return sincronizar()}
  denovo=false;aoEstado(r);
  if(r==='fora'||r==='erro')espera=setTimeout(sincronizar,Math.min(300,15*2**falhas++)*1000);
 })();
 return rodando;
};
return {REPO,LINK,
 ligada:()=>!!conta,
 semMural:()=>!!conta?.muralFalhou,
 guardar(id,v){
  docs[id]={t:Math.max(Date.now(),(docs[id]?.t||0)+1),v};
  const ok=gravar('heroina-docs',docs);
  if(conta&&!conta.problema){clearTimeout(espera);espera=setTimeout(sincronizar,4000)}
  return ok},
 async ligar(chave){
  clearTimeout(espera);
  try{
   const c={chave,dono:(await pedir(chave,'/user')).login};
   if(rodando)await rodando;
   await trocar(c,true);
   conta=c;ultima=Date.now();falhas=0;
   if(!gravar('heroina-conta',c))return 'erro';
   await publicar(c).catch(()=>{});
   navigator.storage?.persist?.();aoEstado('ok');return 'ok';
  }catch(e){return e.tipo||'erro'}},
 desligar(){clearTimeout(espera);conta=null;try{localStorage.removeItem('heroina-conta')}catch(e){}aoEstado('sem')},
 iniciar(mudar,mostrar,contar){
  numeros=contar;aoMudar=mudar;aoEstado=mostrar;mudar(docs);mostrar(estado());sincronizar();
  /* ao sair, envia o que está esperando; ao voltar, busca o que mudou em outro aparelho */
  document.addEventListener('visibilitychange',()=>{if(document.hidden?espera:Date.now()-ultima>30000)sincronizar()});
  addEventListener('online',()=>sincronizar());
 }};
})();
