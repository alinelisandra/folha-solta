/* Rode antes de publicar: node versao.mjs. Escreve a versão em sw.js, folha.js, index.html e versao.txt, pelo conteúdo dos arquivos. */
import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const SEM=/const VERSAO='[^']*'/,SEMQ=/\?v=[^"]*"/g,ler=a=>readFileSync(a,'latin1').replace(SEM,'').replace(a==='index.html'?SEMQ:/$^/,'');
const sw=readFileSync('sw.js','utf8'),h=createHash('sha256').update(ler('sw.js'),'latin1');
for(const a of sw.match(/ARQS=\[([^\]]+)\]/)[1].match(/'[^']+'/g))h.update(ler(a==="'./'"?'index.html':a.slice(1,-1)),'latin1');
const v='folha-'+h.digest('hex').slice(0,10);
for(const a of ['sw.js','folha.js'])writeFileSync(a,readFileSync(a,'utf8').replace(SEM,`const VERSAO='${v}'`));
writeFileSync('index.html',readFileSync('index.html','utf8').replace(SEMQ,`?v=${v}"`));
writeFileSync('versao.txt',v+'\n');
