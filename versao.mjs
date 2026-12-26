/* Rode antes de publicar: node versao.mjs. Muda a versão no sw.js quando algum arquivo da página muda. */
import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const sw=readFileSync('sw.js','utf8'),h=createHash('sha256');
for(const a of sw.match(/ARQS=\[([^\]]+)\]/)[1].match(/'[^']+'/g))h.update(readFileSync(a==="'./'"?'index.html':a.slice(1,-1)));
writeFileSync('sw.js',sw.replace(/VERSAO='[^']*'/,`VERSAO='folha-${h.digest('hex').slice(0,10)}'`));
