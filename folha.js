'use strict';
{
const $=id=>document.getElementById(id);
const key=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const add=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const noon=()=>{const d=new Date();d.setHours(12,0,0,0);return d};
const empty=()=>({days:{},prizes:{},claimed:{},wishlist:{items:[]},casa:{}});
let data=empty(),today=key(noon()),sel=today,col=null,ready=false,chest=null,armed=null;
const LEVEL=300,BOSS=250;
const TITLES=['Aprendiz','Exploradora','Guerreira','Guardiã','Feiticeira','Campeã','Lenda'];
const BOSSES=['Dragão do Sofá','Ogro da Preguiça','Bruxa do Fora de Hora','Monstro da Sede','Fantasma do “segunda eu começo”'];
const eyes=(x,y,g=26)=>`<circle cx="${x}" cy="${y}" r="8" fill="#fffdf6" stroke="#2b1a1c" stroke-width="2.6" stroke-linejoin="round"/><circle cx="${x+g}" cy="${y}" r="8" fill="#fffdf6" stroke="#2b1a1c" stroke-width="2.6" stroke-linejoin="round"/><circle cx="${x-3}" cy="${y+1}" r="4" fill="#2b1a1c"/><circle cx="${x+g-3}" cy="${y+1}" r="4" fill="#2b1a1c"/><path d="M${x-10} ${y-13}l16 6M${x+g+10} ${y-13}l-16 6" stroke="#2b1a1c" stroke-width="5" stroke-linecap="round"/>`;
const ART=[
`<path fill="#63001f" d="M-86-96q0-14 14-14H78q14 0 14 14v60H-86z"/><path fill="#7d7f2e" d="M40-60q52-10 62-54l12 20q-10 54-70 62z"/><path fill="#cf9a45" d="M20-120l16-22 6 26zM40-104l22-14-4 24z" stroke="#2b1a1c" stroke-width="2.6" stroke-linejoin="round"/><path fill="#a3a552" d="M-50-104q-4-54 40-54 36 0 38 40 34 12 30 62H-40q-2-20 6-30-14-4-16-18z" stroke="#2b1a1c" stroke-width="2.6" stroke-linejoin="round"/><path fill="#7d7f2e" d="M10-150q18 8 18 32 34 12 30 62H20q14-40-6-50z"/><path fill="#ebddb0" d="M-34-84h34q12 14 10 30h-46z" stroke="#2b1a1c" stroke-width="2.6" stroke-linejoin="round"/><path fill="#fbf0cf" d="M-30-150l-12-24 24 16zM2-154l10-24 8 28z" stroke="#2b1a1c" stroke-width="2.6" stroke-linejoin="round"/><path fill="#a3a552" d="M-74-122q0-16 20-16h34v36h-36q-18 0-18-20z" stroke="#2b1a1c" stroke-width="2.6" stroke-linejoin="round"/><circle cx="-64" cy="-124" r="3" fill="#2b1a1c"/><path fill="#fffdf6" d="M-60-102l5 10 5-10zM-44-102l5 10 5-10z" stroke="#2b1a1c" stroke-width="2.6" stroke-linejoin="round"/>${eyes(-28,-138,24)}<path fill="#8a2443" d="M-96-58q0-14 16-14t16 14v10H72v-10q0-14 16-14t16 14v48H-96z" stroke="#2b1a1c" stroke-width="2.6" stroke-linejoin="round"/><path fill="#b95f7d" d="M-62-56H70v24H-62z" stroke="#2b1a1c" stroke-width="2.6" stroke-linejoin="round"/><path fill="#2b1a1c" d="M-84-10h14V0h-14zM78-10h14V0H78z"/>`,
`<path stroke="#2b1a1c" stroke-width="20" stroke-linecap="round" d="M-70-40l-14-74"/><path stroke="#41452f" stroke-width="15" stroke-linecap="round" d="M-70-40l-14-74"/><path fill="#41452f" d="M-104-104q-14-52 16-54 28 0 20 52z" stroke="#2b1a1c" stroke-width="2.6" stroke-linejoin="round"/><path fill="#7d7f2e" d="M-46-34h34V0h-42q-2-16 8-34zM14-34h34q12 18 10 34H14z"/><path fill="#a3a552" d="M-62-30q-14-86 62-88 78 2 64 88-64 24-126 0z" stroke="#2b1a1c" stroke-width="2.6" stroke-linejoin="round"/><path fill="#7d7f2e" d="M22-114q54 14 42 84-20 8-42 10 22-46 0-94z"/><path fill="#41452f" d="M-64-52q64 22 130 0l0 26q-66 26-130 4z" stroke="#2b1a1c" stroke-width="2.6" stroke-linejoin="round"/><path stroke="#2b1a1c" stroke-width="27" stroke-linecap="round" d="M-54-88l-18 42"/><path stroke="#a3a552" stroke-width="22" stroke-linecap="round" d="M-54-88l-18 42"/><path fill="#a3a552" d="M-48-122q-22-12-24-26 18-2 28 8 6-32 46-32t46 32q10-10 26-8-2 16-24 26-6 32-48 32t-50-32z" stroke="#2b1a1c" stroke-width="2.6" stroke-linejoin="round"/><path fill="#9b1c3a" d="M-46-146q4-40 50-40 44 0 70 44-14-10-30-8-44-10-90 4z" stroke="#2b1a1c" stroke-width="2.6" stroke-linejoin="round"/><circle cx="76" cy="-140" r="10" fill="#fbf3e4" stroke="#2b1a1c" stroke-width="2.6" stroke-linejoin="round"/><path fill="#fbf3e4" d="M-48-148q48-16 96-2v10q-48-12-96 4z" stroke="#2b1a1c" stroke-width="2.6" stroke-linejoin="round"/>${eyes(-14,-126,30)}<path stroke="#2b1a1c" stroke-width="5" stroke-linecap="round" d="M-18-104h38"/><path fill="#fffdf6" d="M-14-104l5-13 6 13zM8-104l5-13 6 13z" stroke="#2b1a1c" stroke-width="2.6" stroke-linejoin="round"/>`,
`<path stroke="#2b1a1c" stroke-width="14" stroke-linecap="round" d="M-66 0v-112"/><path stroke="#fbf3e4" stroke-width="9" stroke-linecap="round" d="M-66 0v-112"/><circle cx="-66" cy="-136" r="30" fill="#d98aa3" stroke="#2b1a1c" stroke-width="2.6" stroke-linejoin="round"/><path stroke="#2b1a1c" stroke-width="12" fill="none" stroke-linecap="round" d="M-66-136q8-10 13 1t-11 14-19-12 14-24 27 13"/><path stroke="#fbf3e4" stroke-width="7" fill="none" stroke-linecap="round" d="M-66-136q8-10 13 1t-11 14-19-12 14-24 27 13"/><path fill="#8a2443" d="M-22-104h44L64 0H-52z" stroke="#2b1a1c" stroke-width="2.6" stroke-linejoin="round"/><path fill="#63001f" d="M4-104h18L64 0H20z"/><path stroke="#2b1a1c" stroke-width="23" stroke-linecap="round" d="M-14-88l-46 26"/><path stroke="#8a2443" stroke-width="18" stroke-linecap="round" d="M-14-88l-46 26"/><circle cx="-64" cy="-60" r="9" fill="#cfcf95" stroke="#2b1a1c" stroke-width="2.6" stroke-linejoin="round"/><path fill="#d98aa3" d="M-42-138q-10 30 2 50 12-6 10-30zM38-138q16 30 4 54-14-8-14-32z" stroke="#2b1a1c" stroke-width="2.6" stroke-linejoin="round"/><circle cy="-122" r="32" fill="#cfcf95" stroke="#2b1a1c" stroke-width="2.6" stroke-linejoin="round"/><path fill="#aaac66" d="M10-152q24 8 22 32-4 26-28 30 18-28 6-62z"/>${eyes(-16,-126,24)}<path fill="#aaac66" d="M-10-120l-16 12 16 4z"/><path stroke="#2b1a1c" stroke-width="4" stroke-linecap="round" fill="none" d="M-12-100q10 8 22-2"/><path fill="#2b1a1c" d="M-62-140q62-20 126 0l-6 8q-58-16-114 0z"/><path fill="#2b1a1c" d="M-34-146q8-50 46-68 2 14 24 16-14 14-6 52z"/><path fill="#cf9a45" d="M-34-150q30-10 64 0v-9q-32-9-62 0z" stroke="#2b1a1c" stroke-width="2.6" stroke-linejoin="round"/>`,
`<path fill="#cf9a45" d="M-58-22H58L46 0h-92z" stroke="#2b1a1c" stroke-width="2.6" stroke-linejoin="round"/><path fill="#a8742c" d="M-66-38H66v18H-66z"/><path stroke="#2b1a1c" stroke-width="33" stroke-linecap="round" stroke-linejoin="round" fill="none" d="M-30-76h-38v-42M34-92h36v-40"/><path stroke="#a3a552" stroke-width="28" stroke-linecap="round" stroke-linejoin="round" fill="none" d="M-30-76h-38v-42M34-92h36v-40"/><path fill="#a3a552" d="M-42-38v-92q0-44 42-44t42 44v92z" stroke="#2b1a1c" stroke-width="2.6" stroke-linejoin="round"/><path fill="#7d7f2e" d="M16-170q26 8 26 40v92H16q10-66 0-132z"/><g stroke="#fff6ea" stroke-width="3.5" stroke-linecap="round"><path d="M-30-60l-8-4M-28-94l-9-3M34-62l8-4M32-120l9-3M-6-52l-4 7M10-60l5 6M-68-100l-8-3M70-114l8-3"/></g>${eyes(-16,-130,28)}<path fill="#2b1a1c" d="M-16-104q14-12 30 0l-4 14h-22z"/><path fill="#d98aa3" d="M-6-94h13v18q-6 8-13 0z" stroke="#2b1a1c" stroke-width="2.6" stroke-linejoin="round"/><path fill="#d98aa3" d="M-14-172q-6-20 12-22 4-10 12 0 18 2 10 22-18 8-34 0z" stroke="#2b1a1c" stroke-width="2.6" stroke-linejoin="round"/>`,
`<path fill="#fbf3e4" d="M-60 0v-104q0-64 60-64t62 64V0q-14-22-26-4-10-18-22 2-12-20-24 0-12-20-24-2-12-16-26 4z" stroke="#2b1a1c" stroke-width="2.6" stroke-linejoin="round"/><path fill="#e3cfc0" d="M20-164q42 12 42 60V0q-14-22-26-4-6-10-12-8 20-84-4-152z"/>${eyes(-24,-118,34)}<path fill="#2b1a1c" d="M-18-92q12-10 24 0 2 20-12 20t-12-20z"/><g transform="rotate(-8 -62 -54)"><path fill="#fffdf6" d="M-98-84h64v58h-64z" stroke="#2b1a1c" stroke-width="2.6" stroke-linejoin="round"/><path fill="#9b1c3a" d="M-98-90h64v18h-64z" stroke="#2b1a1c" stroke-width="2.6" stroke-linejoin="round"/><g fill="#ecc7c8"><path d="M-90-64h10v10h-10zM-72-64h10v10h-10zM-54-64h10v10h-10zM-90-46h10v10h-10zM-72-46h10v10h-10zM-54-46h10v10h-10z"/></g><path stroke="#9b1c3a" stroke-width="4" stroke-linecap="round" d="M-91-65l12 12m0-12l-12 12"/></g><circle cx="-34" cy="-58" r="10" fill="#fbf3e4" stroke="#2b1a1c" stroke-width="2.6" stroke-linejoin="round"/>`];
const MED=ok=>`<svg viewBox="0 0 34 40" aria-hidden="true" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path fill="${ok?'#b95f7d':'none'}" d="M11 22L6 38l7-3 4 4 4-4 7 3-5-16z"/><circle cx="17" cy="15" r="12" fill="${ok?'#cf9a45':'var(--bg)'}"/>${ok?'<path fill="none" stroke="#2b1a1c" stroke-width="2.6" stroke-linecap="round" d="M11 15l4 5 8-9"/>':'<circle cx="17" cy="15" r="7" fill="none" stroke-dasharray="2 3"/>'}</svg>`;
/* desenho e tipo de cada prêmio, deduzidos do nome. O item pode dizer o desenho (k) e a variação (v) */
const extra=n=>(data.wishlist.items||[]).find(x=>x.name===n)||{};
const RANK=['A','2','3','4','5','6','7','8','9','10','J','Q','K'];
const TYPES=[['Roupas','♥'],['Bolsas e sapatos','♠'],['Joias e relógio','♦'],['Casa e lazer','♣']];
const KINDS=[[/sand[áa]lia|rasteira|chinelo/i,'sandalia',1],[/mocassim|loafer/i,'mocassim',1],[/mule|tamanco/i,'mule',1],[/bota|sapato|t[êe]nis|salto/i,'bota',1],[/mochila|bolsa.*(balde|saco)/i,'balde',1],[/bolsa|carteira/i,'bolsa',1],
[/\banel\b|alian[çc]a/i,'anel',2],[/rel[óo]gio/i,'relogio',2],[/pulseira|bracelete/i,'pulseira',2],[/colar|brinco|corrente/i,'colar',2],
[/quebra-?cabe[çc]a|puzzle/i,'puzzle',3],[/\bjogo\b|baralho/i,'jogo',3],[/faixa|el[áa]stico|halter/i,'faixa',3],[/travesseiro|almofada/i,'travesseiro',3],[/fone/i,'fone',3],[/livro/i,'livro',3],
[/\bbody\b/i,'body',0],[/trench|casaco|jaqueta|blazer/i,'casaco',0],[/regata/i,'regata',0],[/blusa|camisa|camiseta|top|vestido|saia|cal[çc]a/i,'blusa',0]];
const kind=n=>KINDS.find(k=>k[1]===extra(n).k)||KINDS.find(k=>k[0].test(n))||[0,'presente',3];
const tint=(n,d)=>/pret/i.test(n)?'#4a4145':/branc/i.test(n)?'#fffdf8':/vinho/i.test(n)?'#8a2443':/bronze/i.test(n)?'#b98a4e':/rosa/i.test(n)?'#d98aa3':d;
const G='#e0b45c';
const ring=(gem)=>`<circle cx="40" cy="50" r="19" fill="none" stroke-width="8"/><circle cx="40" cy="50" r="19" fill="none" stroke="${G}" stroke-width="4"/>${gem}`;
const PIC={
 blusa:n=>{const c=tint(n,'#b95f7d'),hem=extra(n).v==='longa'?'V54L57 70':extra(n).v==='listras'?'V74H57':'V66H57',l=/pret|vinho/i.test(n)?'#ffffff70':'#2b1a1c55';return `<path fill="${c}" d="M28 12L14 22 8 58l9 2 6-22${hem}V38l6 22 9-2-6-36-14-10Q40 ${extra(n).v==='longa'?'14':'24'} 28 12z"/><g fill="none" stroke="${l}" stroke-width="1.6">${extra(n).v==='drapeada'?'<path d="M27 20q13 18 26 0M25 27q15 20 30 0M26 36q14 16 28 0"/>':extra(n).v==='listras'?'<path d="M30 28v42M37 30v40M44 30v40M51 28v42"/>':'<path d="M27 24q14 12 28 22M25 36q14 10 30 20"/>'}</g>`},
 regata:n=>`<path fill="${tint(n,'#d98aa3')}" d="M25 10h7q8 18 16 0h7q-1 16 6 22v36H19V32q7-6 6-22z"/><g fill="#ffffff90" stroke="none"><circle cx="32" cy="38" r="2"/><circle cx="44" cy="34" r="2"/><circle cx="50" cy="46" r="2"/><circle cx="36" cy="50" r="2"/><circle cx="28" cy="58" r="2"/><circle cx="46" cy="59" r="2"/></g>`,
 body:n=>`<path fill="${tint(n,'#4a4145')}" d="M26 8q2 16 14 18Q52 24 54 8l9 6-5 17q-2 12 4 23L47 71H33L18 54q6-11 4-23l-5-17z"/><path fill="${G}" stroke="none" d="M40 34l2 5 5 2-5 2-2 5-2-5-5-2 5-2zM30 46l1 3 3 1-3 1-1 3-1-3-3-1 3-1z"/>`,
 casaco:n=>`<path fill="${tint(n,'#d9bf94')}" d="M30 8L16 18 9 56l9 2 5-18-5 34h44l-5-34 5 18 9-2-7-38L50 8 40 24z"/><path fill="none" d="M40 24v50M30 8l-3 14 13 14 13-14-3-14"/><path fill="#a8804a" d="M22 44h36v6H22z"/>`,
 sandalia:n=>`<path fill="none" stroke-width="10" d="M18 54q14-26 30-2M46 54q10-12 18 0"/><path fill="none" stroke="${tint(n,'#cf9a45')}" stroke-width="6" d="M18 54q14-26 30-2M46 54q10-12 18 0"/><path fill="#a8742c" d="M6 54q32 6 66-2 6 8-4 11-32 6-60 1-6-4-2-10z"/>`,
 mocassim:n=>`<path fill="${tint(n,'#8a2443')}" d="M8 32q10-4 18 4 8 8 22 8 22 2 25 16v3H8z"/><path fill="#fff4" d="M34 40l12-6 8 11-10 6z"/><path fill="#3f1521" d="M6 62h68v6H28l-2-2v5H8z"/>`,
 mule:n=>`<path fill="#d9b48a" d="M8 34q8-6 14 0 12 18 28 20 14 2 24 4v6H46q-16-2-26-14v18h-8q2-20-4-34z"/><path fill="${tint(n,'#8a5a3a')}" d="M30 48q2-14 14-16 4 12 16 16 14 2 15 13H50q-12-2-20-13z"/><path fill="none" stroke="#fff8" d="M42 38q4 9 14 13"/>`,
 bota:n=>`<path fill="${tint(n,'#4a4145')}" d="M24 8h25l1 32q20 4 23 20v4H45l-6-6h-5v14H23z"/><path fill="none" stroke="#fff8" d="M42 14l1 24"/>`,
 bolsa:n=>`<path fill="none" stroke-width="7" d="M18 38q22-52 44 0"/><path fill="none" stroke="#6a5a5e" stroke-width="3" d="M18 38q22-52 44 0"/><path fill="${tint(n,'#4a4145')}" d="M12 36h56q7 18 2 34H10q-5-16 2-34z"/><path fill="none" stroke="#ffffff59" stroke-width="1.6" d="M12 48l22 22M20 37l33 33M36 37l32 32M52 37l19 19M68 48L46 70M60 37L27 70M44 37L12 69M28 37L9 56"/>`,
 balde:n=>`<path fill="none" d="M20 30q20-40 40 0"/><path fill="${tint(n,'#6b4a3c')}" d="M16 32q24 8 48 0l6 36q-30 8-60 0z"/><path fill="#3f2a22" d="M16 32q24-9 48 0-24 8-48 0z"/><path fill="none" stroke="#f3dfc880" stroke-width="1.8" d="M14 46q26 8 52 0M12 58q28 8 56 0M26 36l-2 34M40 38v34M54 36l2 34"/><path fill="none" stroke="${G}" stroke-width="2.6" d="M34 36l-4 16M46 36l4 16"/>`,
 anel:n=>ring(/safira/i.test(n)?'<ellipse cx="40" cy="24" rx="10" ry="13" fill="#4b6aa8"/><path fill="#fff" d="M24 28l-5-6 5-6 5 6zM56 28l-5-6 5-6 5 6z"/><path fill="none" stroke="#fff9" d="M36 18q3-4 7-3"/>':'<path fill="#a3b56a" d="M28 26l12-14 12 14-12 11z"/><path fill="#fff" d="M22 33l5-5 5 5-5 5zM48 33l5-5 5 5-5 5z"/>'),
 relogio:()=>'<ellipse cx="40" cy="42" rx="30" ry="25" fill="none" stroke-width="10"/><ellipse cx="40" cy="42" rx="30" ry="25" fill="none" stroke="#cfcac6" stroke-width="6"/><ellipse cx="40" cy="58" rx="15" ry="18" fill="#cfcac6"/><ellipse cx="40" cy="58" rx="10" ry="13" fill="#fffdf8"/><path fill="none" d="M40 49v10l5 3"/>',
 pulseira:()=>`<ellipse cx="40" cy="34" rx="29" ry="19" fill="none" stroke-width="7"/><ellipse cx="40" cy="34" rx="29" ry="19" fill="none" stroke="${G}" stroke-width="3.6" stroke-dasharray="7 2"/><path fill="none" d="M40 53v8"/><circle cx="40" cy="53" r="5" fill="${G}"/><ellipse cx="40" cy="67" rx="5" ry="7" fill="${G}"/>`,
 colar:n=>`<path fill="none" stroke-width="6" d="M12 10q2 40 28 42 26-2 28-42"/><path fill="none" stroke="${G}" stroke-width="3" d="M12 10q2 40 28 42 26-2 28-42"/>${extra(n).v==='duplo'?'<path fill="#fff" d="M32 46q9 4 5 20-12-6-5-20z"/><circle cx="48" cy="58" r="8" fill="#fff"/><path fill="none" stroke="#8a9ab0" stroke-width="1.5" d="M44 58l4-4 4 4-4 5z"/>':`<circle cx="40" cy="52" r="5" fill="${G}"/><path fill="none" d="M40 57v8"/><ellipse cx="40" cy="69" rx="5" ry="7" fill="${G}"/>`}`,
 jogo:()=>'<rect x="14" y="18" width="30" height="42" rx="4" fill="#dcdcae" transform="rotate(-18 29 39)"/><rect x="25" y="14" width="30" height="42" rx="4" fill="#fffdf8"/><rect x="38" y="20" width="30" height="42" rx="4" fill="#f0cfd3" transform="rotate(18 53 41)"/><path fill="#9b1c3a" stroke="none" d="M55 50c-10-8-7-13-3-12q2 0 3 3 2-3 4-2c4 1 5 7-4 11z"/>',
 puzzle:n=>`<path fill="${/door|porta/i.test(n)?'#d98aa3':'#a9bcc4'}" d="M10 22h20q-6-14 8-14t8 14h20v18q14-6 14 7t-14 7v18H10V54q13 5 13-7t-13-7z"/>${/door|porta/i.test(n)?'<path fill="#41452f" d="M28 66V44q0-11 10-11t10 11v22z"/><circle cx="44" cy="52" r="1.6" fill="#e0b45c" stroke="none"/><path fill="none" d="M38 33v33"/>':'<path fill="#8a5a3a" d="M26 54h28l-6 9H32z"/><path fill="#fffdf8" d="M40 30v21H28zM43 34l9 17h-9z"/>'}`,
 faixa:()=>['#7d7f2e','#cf9a45','#b95f7d','#63001f'].map((c,i)=>`<ellipse cx="${26+i*9}" cy="40" rx="15" ry="${30-i*3}" fill="none" stroke-width="8"/><ellipse cx="${26+i*9}" cy="40" rx="15" ry="${30-i*3}" fill="none" stroke="${c}" stroke-width="4.4"/>`).join(''),
 travesseiro:()=>'<path fill="#dcdcae" d="M20 62V24q0-14 20-14t20 14v38z"/><path fill="#c3c68a" d="M8 44q0-8 8-8t8 8v26H12q-4 0-4-5zM72 44q0-8-8-8t-8 8v26h12q4 0 4-5z"/><path fill="#c3c68a" d="M22 56h36v14H22z"/><path fill="none" d="M30 18q10-4 20 0M40 30v12"/>',
 fone:()=>'<rect x="12" y="36" width="56" height="32" rx="15" fill="#e9e2d6"/><path fill="none" d="M12 50h56"/><path fill="#fffdf8" d="M22 12q12-4 13 8 0 9-9 8l-8 4q-4-14 4-20zM58 12q-12-4-13 8 0 9 9 8l8 4q4-14-4-20z"/><circle cx="40" cy="58" r="2.4" fill="#7d7f2e" stroke="none"/>',
 livro:()=>'<path fill="#8a2443" d="M16 10h44q4 0 4 4v52H20q-6 0-6-6V14z"/><path fill="#fffdf8" d="M20 60h44v8H20q-6-4 0-8z"/><path fill="none" stroke="#f0cfd3" d="M28 24h24M28 32h16"/>',
 presente:()=>'<path fill="#f0cfd3" d="M14 34h52v36H14z"/><path fill="#d98aa3" d="M10 24h60v12H10z"/><path fill="#8a2443" d="M35 24h10v46H35z"/><path fill="#8a2443" d="M40 24q-20-2-16-12t16 12q12-22 16-12t-16 12z"/>'};
const pic=n=>`<svg viewBox="0 0 80 80" aria-hidden="true" stroke="#2b1a1c" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">${PIC[kind(n)[1]](n)}</svg>`;
let view='tipo';try{view=localStorage.getItem('heroina-view')||view}catch(e){}
const setView=v=>{view=v;try{localStorage.setItem('heroina-view',v)}catch(e){}render()};
/* tracker do ano: bolinha nos dias em movimento, traço fino nos outros dias já vividos */
const META=200;
const drawYear=()=>{const y=+sel.slice(0,4),M=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'],first=Object.keys(data.days).sort()[0]||today;let o='',n=0;
 for(let d=1;d<=31;d++)o+=`<text x="14" y="${22+d*17}" text-anchor="end">${d}</text>`;
 M.forEach((m,c)=>{const x=38+c*31;o+=`<text x="${x}" y="16" text-anchor="middle">${m}</text>`;let a=0;const end=d=>{if(a){const y1=18+a*17,y2=18+(d-1)*17;o+=`<path d="M${x} ${y1}V${y2}" stroke="var(--mut)" stroke-width="1.2"/><circle cx="${x}" cy="${y1}" r="2"/><circle cx="${x}" cy="${y2}" r="2"/>`;a=0}};
  const last=new Date(y,c+1,0).getDate();for(let d=1;d<=last;d++){const k=key(new Date(y,c,d,12));if(moved(k)){end(d);n++;o+=`<circle cx="${x}" cy="${18+d*17}" r="5.6" fill="var(--rasp)"/>`}else if(k>=first&&k<today){if(!a)a=d}else{end(d);o+=k===today?`<circle cx="${x}" cy="${18+d*17}" r="5" fill="none" stroke="var(--rasp)" stroke-width="1.6"/>`:''}}end(last+1)});
 $('year').innerHTML=o;$('year').setAttribute('aria-label',n+' dias em movimento em '+y);$('yt').textContent='Dias em movimento, '+y;$('yn').replaceChildren(el('b','',ready?n:'…'),' / '+META)};
const PRIZES=['Um mimo de beleza ou estilo','Um passeio ou experiência','Um livro novo'];
const mealsN=d=>(d.meals||[]).filter(Boolean).length;
/* refeições marcadas no dia, em qualquer ordem: a 1ª vale 1 XP, a 2ª mais 2 e a 3ª mais 7 */
const MEALS=[0,1,3,10];
const xp=d=>!d?0:(d.move?10:0)+((d.train||[]).length?20:0)+((d.water||0)>=6?10:0)+(d.veg?10:0)+MEALS[mealsN(d)]+(d.sw||d.sweet?10:0);
/* o máximo de um dia: movimento, treino, água, frutas e verduras, refeições e o combinado dos doces */
const DAYMAX=xp({move:true,train:[1],water:6,veg:true,meals:[1,1,1],sw:'sem'});
const loss=d=>(d.offS?5:0)+(d.offB?5:0);
/* o preço em libras (gbp) do prêmio define o custo: £ 1 = 5 XP. Baú sem prêmio da wishlist custa LEVEL. */
const RATE=5,item=i=>(data.wishlist.items||[]).find(x=>x.name===data.prizes[i]);
const toXp=g=>g>0?Math.max(5,Math.round(g)*RATE):LEVEL;
const cost=i=>toXp(item(i)?.gbp);
/* minutos de cardio, somados de segunda a domingo: só contam nos dias com Cardio marcado. O dia em que a soma chega a CARDIO ganha CARDIO_XP, uma vez por semana. */
const CARDIO=200,CARDIO_XP=30,monday=d=>add(d,-((d.getDay()+6)%7));
const cardioMin=(m,n=7)=>{let s=0;for(let i=0;i<n;i++){const d=data.days[key(add(m,i))];if((d?.train||[]).includes('Cardio'))s+=d.cardio||0}return s};
const bonus=k=>{const d=new Date(k+'T12:00'),m=monday(d),n=(d.getDay()+6)%7;return cardioMin(m,n)<CARDIO&&cardioMin(m,n+1)>=CARDIO?CARDIO_XP:0};
const dayXp=k=>xp(data.days[k])+bonus(k);
/* dia a dia: soma os ganhos, abre os baús e só então desconta. O desconto nunca reabre conta de baú já aberto. */
/* dias parados são os que ganham menos de IDLE_MIN XP, sem contar os descontos por fora de hora: os primeiros IDLE_FREE não custam nada; depois, cada um tira IDLE_CUT do que foi juntado para o baú atual. Hoje só conta quando acaba. */
const IDLE_FROM='2026-12-26',IDLE_FREE=2,IDLE_CUT=.05,IDLE_MIN=10;
/* cuts guarda quanto cada dia parado tirou, para mostrar no dia e no total */
const progress=()=>{let i=0,have=0,idle=0;const cuts={};const ks=new Set(Object.keys(data.days));
 for(let d=new Date(IDLE_FROM+'T12:00');key(d)<today;d=add(d,1))ks.add(key(d));
 for(const k of [...ks].sort()){const d=data.days[k]||{},g=dayXp(k);have+=g;while(have>=cost(i))have-=cost(i++);have=Math.max(0,have-loss(d));
  if(g>=IDLE_MIN)idle=0;else if(k>=IDLE_FROM&&k<today&&++idle>IDLE_FREE){const h=Math.round(have*(1-IDLE_CUT));if(h<have)cuts[k]=have-h;have=h}}
 return {lvl:i+1,have,need:cost(i),cuts}};
const level=()=>progress().lvl;
const until=i=>{const p=progress();let s=-p.have;for(let k=p.lvl-1;k<=i;k++)s+=cost(k);return s};
const nf=n=>n.toLocaleString('pt-BR');
const pace=n=>{const d=Math.ceil(n/50),w=Math.round(d/7);return d<11?'cerca de '+d+(d===1?' dia':' dias'):'cerca de '+w+' semanas'};
const money=x=>x.gbp>0?'£ '+nf(Math.round(x.gbp))+(x.est?' (estimado)':''):'';
const moved=k=>{const d=data.days[k];return !!d&&(d.move||(d.train||[]).length>0)};
const streak=()=>{let d=noon(),n=0;if(!moved(key(d)))d=add(d,-1);while(moved(key(d))){n++;d=add(d,-1)}return n};
const weekXp=m=>[0,1,2,3,4,5,6].reduce((s,i)=>s+dayXp(key(add(m,i))),0);
const prize=i=>data.prizes[i]??PRIZES[i%3];
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const btn=(id,label,on,fn)=>{const b=el('button',on?'on':'',label);b.id=id;b.type='button';b.disabled=!ready;b.onclick=fn;return b};
const tog=(...a)=>{const b=btn(...a);b.setAttribute('aria-pressed',!!a[2]);return b};
const name=(t,sub,ok)=>{const n=el('div','nm'+(ok?' ok':''));n.append(el('b','',t),el('span','',sub));return n};
const quest=(cls,n,...kids)=>{const q=el('div','q '+cls);q.append(n,...kids);return q};
const grid=(cls,kids)=>{const g=el('div',cls);g.append(...kids);return g};
const group=(...kids)=>{const g=el('div','grp');g.append(...kids);return g};
let offOpen=false;
const sweets=(d,set)=>{
 const pick=v=>()=>set({sw:d.sw===v?'':v,sweet:false}),any=d.offS||d.offB;
 const q=quest('',name('Meu combinado com os doces','só à noite, porção pequena, +10 XP',d.sw||d.sweet),grid('g2',[tog('swn','Docinho à noite',d.sw==='noite',pick('noite')),tog('sws','Não quis doce',d.sw==='sem',pick('sem'))]));
 if(!offOpen&&!any){q.append(btn('ofx','Anotar algo fora de hora',false,()=>{offOpen=true;render();$('ofs').focus()}));$k(q.lastChild,'more');return q}
 const g=grid('g2',[tog('ofs','Doce, −5 XP',d.offS,()=>set({offS:!d.offS})),tog('ofb','Belisco, −5 XP',d.offB,()=>set({offB:!d.offB}))]);for(const b of g.children)$k(b,'soft');
 q.append(el('p','mut','Fora de hora'),g);return q};
const $k=(e,c)=>e.classList.add(c);
let foe=-1;
/* digitando: redesenha tudo menos as missões, para o teclado do iPhone não fechar */
const render=digitando=>{
 const focus=document.activeElement?.id,caret=focus==='cmin'?$('cmin').selectionStart:null;
 const {lvl,have,need,cuts}=progress(),st=streak();
 $('lvl').textContent='Nível '+lvl+', '+TITLES[Math.min(lvl-1,TITLES.length-1)];
 $('xpbar').style.width=have/need*100+'%';$('xptxt').textContent=ready?nf(have)+' de '+nf(need)+' XP':'Carregando…';
 $('goal').textContent=ready?prize(lvl-1)+', faltam '+nf(need-have)+' XP':'…';drawYear();
 $('streak').textContent=st;$('streaktxt').textContent=st===1?'dia seguido':'dias seguidos';
 const sd=new Date(sel+'T12:00'),m=monday(sd),w=weekXp(m),idx=Math.abs(Math.round(m.getTime()/6048e5))%BOSSES.length;
 if(foe!==idx){foe=idx;$('foe').innerHTML=ART[idx]}
 $('foe').style.opacity=w>=BOSS?.35:1;
 $('boss').textContent=BOSSES[idx];$('hp').style.width=Math.max(0,1-w/BOSS)*100+'%';
 $('hptxt').textContent=Math.max(0,BOSS-w)+' / '+BOSS;$('bosstxt').textContent=w>=BOSS?'Derrotado!':'';
 $('week').replaceChildren(...['S','T','Q','Q','S','S','D'].map((l,i)=>{const d=add(m,i),k=key(d),b=btn('w'+i,l,moved(k),()=>{sel=k;offOpen=false;render()});b.append(el('b','',d.getDate()));if(cuts[k])b.append(el('i','','−'+cuts[k]));b.setAttribute('aria-label',d.toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'})+(moved(k)?', em movimento':'')+(cuts[k]?', menos '+cuts[k]+' XP por dia parado':''));if(k===sel){b.classList.add('sel');b.setAttribute('aria-current','date')}b.disabled=!ready||k>today;return b}));
 const d=data.days[sel]||{};
 const go=k=>()=>{sel=k;offOpen=false;render()},prev=btn('wkp','Semana anterior',false,go(key(add(m,-1))));$('wk').replaceChildren(prev,...(key(add(m,7))<=today?[btn('wkn','Voltar para hoje',false,go(today))]:[]));
 $('daytitle').textContent=sd.toLocaleDateString('pt-BR',{weekday:'long'}).replace('-feira','');$('daysub').textContent=(sel===today?'hoje, ':'')+sd.toLocaleDateString('pt-BR',{day:'numeric',month:'long'});
 const got=dayXp(sel),off=loss(d)+(cuts[sel]||0);$('dayxp').hidden=!ready;$('dayxp').replaceChildren(el('b','',got),' / '+(DAYMAX+bonus(sel))+' XP',...(off?[el('span','','−'+off+' XP')]:[]));
 const gone=Object.values(cuts).reduce((a,x)=>a+x,0);$('gone').textContent=ready?'Descontado: '+(gone?'−':'')+nf(gone)+' XP':'';
 $('tip').textContent=data.casa.dicas?.[sd.getDay()]||'';
 const hits=f=>{const a=weekXp(m);f();const gain=weekXp(m)-a;if(gain>0)strike(gain)};
 const set=p=>hits(()=>save('day-'+sel,{...data.days[sel],...p}));
 const train=d.train||[],meals=d.meals||[false,false,false],wa=d.water||0;
 const cups=el('div','cups');cups.setAttribute('aria-hidden','true');for(let i=0;i<6;i++)cups.append(el('i',i<wa?'f':''));
 const less=btn('wm','−',false,()=>set({water:Math.max(0,wa-1)}));less.setAttribute('aria-label','Tirar um copo');
 const more=btn('wp','+',false,()=>set({water:wa+1}));more.disabled=!ready||wa>=6;more.setAttribute('aria-label','Mais um copo');
 const c=cardioMin(m),wkn=el('b','',nf(c)),wkt=el('span','tot'),wkb=el('div','bar'),wkf=el('i'),wks=el('div','cardio'+(c>=CARDIO?' ok':''));wkf.style.width=Math.min(1,c/CARDIO)*100+'%';
 wks.id='csem';wkt.append(wkn,' / '+CARDIO+' min');wkb.append(wkf);wks.append(name('Cardio na semana','+'+CARDIO_XP+' XP',c>=CARDIO),wkt,wkb);
 const box=el('label','min'),inp=el('input');inp.id='cmin';inp.inputMode='numeric';inp.maxLength=3;inp.autocomplete='off';inp.placeholder='0';inp.value=d.cardio||'';inp.disabled=!ready;
 inp.oninput=()=>{const t=inp.value.replace(/\D/g,'');if(t!==inp.value)inp.value=t;hits(()=>save('day-'+sel,{...data.days[sel],cardio:+t},true))};
 inp.onkeydown=e=>{if(e.key==='Enter')inp.blur()};box.append(el('span','','Minutos de cardio'),inp);
 const trainTap=n=>()=>{const on=!train.includes(n);set({train:on?[...train,n]:train.filter(x=>x!==n)});if(on&&n==='Cardio')$('cmin').focus()};
 if(digitando===true)$('csem').replaceWith(wks);else $('quests').replaceChildren(
  group(quest('one',name('Me mexi hoje','+10 XP',d.move),tog('mv','Feito',d.move,()=>set({move:!d.move}))),
   quest('',name('Treino','bônus de +20 XP',train.length),grid('g4',['Musculação','Yoga','Cardio','Pilates'].map((n,i)=>tog('tr'+i,n,train.includes(n),trainTap(n)))),...(train.includes('Cardio')?[box]:[]),wks)),
  group(quest('',name('Água',wa+' de 6 copos, +10 XP',wa>=6),grid('water',[less,cups,more])),
   quest('',name('Refeições completas','+1, +2 e +7 XP',mealsN(d)===3),grid('g3',['Café','Almoço','Jantar'].map((n,i)=>tog('me'+i,n,meals[i],()=>set({meals:meals.map((v,j)=>j===i?!v:v)}))))),
   quest('one',name('Frutas e verduras','+10 XP',d.veg),tog('vg','Comi',d.veg,()=>set({veg:!d.veg})))),
  group(sweets(d,set)));
 /* com wishlist, só aparecem os baús ativos e o atual; os genéricos ficam para quem ainda não tem wishlist */
 const n=Math.max(...((data.wishlist.items||[]).length?[lvl]:[8,lvl+4]),...Object.keys(data.prizes).map(i=>+i+1));
 const cards=Array.from({length:n},(_,i)=>({i,p:prize(i)}));
 const suit={};TYPES.forEach((t,k)=>cards.filter(c=>kind(c.p)[2]===k).sort((a,b)=>cost(a.i)-cost(b.i)||a.i-b.i).forEach((c,j)=>suit[c.i]=RANK[Math.min(j,12)]));
 const card=({i,p})=>{const open=i<lvl-1,got=!!data.claimed[i],k=kind(p)[2],b=btn('c'+i,null,false,()=>show(i));
  b.className=(got?'done':open?'open':i===lvl-1?'next':'')+(k%2?'':' r');b.innerHTML=pic(p);
  const e=el('em','',suit[i]);e.setAttribute('aria-hidden','true');e.append(el('b','',TYPES[k][1]+'\uFE0E'));b.prepend(e);
  b.append(el('span','',p),el('small','',got?'recebido':open?'pode pegar!':(i===lvl-1?'próximo, ':(i+1)+'º, ')+nf(cost(i))+' XP'));return b};
 const shelf=(t,sub,list)=>{const s=el('section','shelf'),h=el('h3','',t),g=el('div','cards');if(sub){const m=el('i','',sub+'\uFE0E');m.setAttribute('aria-hidden','true');h.prepend(m)}g.append(...list.map(card));s.append(h,g);return s};
 $('views').replaceChildren(...[['tipo','Por tipo'],['ordem','Por ordem de abertura']].map(([v,t])=>tog('v-'+v,t,view===v,()=>setView(v))));
 $('chests').replaceChildren(...(view==='ordem'?[shelf('Do primeiro ao último','',cards)]:TYPES.map((t,k)=>[t,cards.filter(c=>kind(c.p)[2]===k)]).filter(x=>x[1].length).map(([t,l])=>shelf(t[0],t[1],l))));
 const all=Object.values(data.days),wk=new Set(Object.keys(data.days).map(k=>key(monday(new Date(k+'T12:00')))));
 const won=[...wk].filter(k=>weekXp(new Date(k+'T12:00'))>=BOSS).length;
 $('badges').replaceChildren(...[['Primeiro passo',all.some(x=>xp(x)>0)],['7 dias seguidos em movimento',st>=7],['Primeiro chefe derrotado',won>=1],['10 treinos',all.filter(x=>(x.train||[]).length).length>=10],['Sereia: 7 dias com água completa',all.filter(x=>x.water>=6).length>=7]].map(([n,ok])=>{const li=el('li',ok?'ok':'');li.innerHTML=MED(ok);li.append(el('span','',n+(ok?'':' (falta)')));return li}));
 if(chest!==null)fill();
 if(ed)edConfere();$('edita').disabled=!ready;
 if(focus&&document.activeElement?.id!==focus){$(focus)?.focus({preventScroll:true});if(caret!==null)$('cmin')?.setSelectionRange(caret,caret)}
};
let hitT;
const strike=n=>{const s=$('stage');s.classList.remove('go');void s.offsetWidth;$('hit').textContent='+'+n;s.classList.add('go');clearTimeout(hitT);hitT=setTimeout(()=>s.classList.remove('go'),1300)};

/* baús */
const fill=()=>{
 const i=chest,open=i<level()-1,got=data.claimed[i];
 $('dpic').innerHTML=pic(prize(i));$('dt').textContent='Baú '+(i+1);$('dprize').textContent=prize(i);
 const it0=item(i);$('dstate').textContent=(it0?[money(it0),it0.note].filter(Boolean).join(', ')+'. ':'')+(got?'Recebido em '+new Date(got+'T12:00').toLocaleDateString('pt-BR',{day:'numeric',month:'long'}):open?'Você conquistou este baú.':'Custa '+nf(cost(i))+' XP, '+pace(cost(i))+' a 50 XP por dia. Faltam '+nf(until(i))+' XP até abrir.');
 $('claim').hidden=!open&&!got;$('claim').textContent=got?'Desfazer: ainda não recebi':'Já me dei este prêmio';
 $('pick').hidden=!!got;
 const items=data.wishlist.items||[],cur=item(i),url=cur?.url||'';
 $('shop').hidden=!url.startsWith('https://');if(!$('shop').hidden)$('shop').href=url;
 $('valf').hidden=!cur;if(cur&&document.activeElement!==$('val'))$('val').value=cur.gbp||'';$('rm').textContent=armed?'Confirmar: tirar este baú':'Tirar este baú';
 const where={};for(const k in data.prizes)where[data.prizes[k]]=+k;
 $('wl').replaceChildren(...items.map((x,j)=>[x,j]).filter(([x])=>x!==cur).map(([x,j])=>{
  const at=where[x.name],row=el('div','it'),b=btn('p'+j,null,false,()=>choose(x.name)),tx=el('span','',x.name);b.innerHTML=pic(x.name);b.append(tx);
  tx.append(el('small','',[money(x),nf(toXp(x.gbp))+' XP',at===undefined?'':data.claimed[at]?'já recebido':'está no baú '+(at+1)].filter(Boolean).join(', ')));
  if(at!==undefined&&data.claimed[at])b.disabled=true;
  row.append(b);return row}));
};
const show=i=>{chest=i;armed=null;document.activeElement?.blur?.();fill();if(!$('dlg').open)$('dlg').showModal();$('dlg').scrollTop=0};
const choose=name=>{const p={...data.prizes},from=Object.keys(p).find(k=>p[k]===name);if(from!==undefined&&+from!==chest)p[from]=prize(chest);p[chest]=name;armed=null;save('prizes',p);$('dlg').scrollTop=0};
$('claim').onclick=()=>{const c={...data.claimed};if(c[chest])delete c[chest];else c[chest]=key(noon());save('claimed',c)};
/* lista de baús como array, para inserir e tirar sem deixar buracos */
const list=o=>{const n=Math.max(-1,...Object.keys(data.prizes).map(Number),...Object.keys(data.claimed).map(Number))+1;return Array.from({length:n},(_,i)=>o[i])};
const unlist=a=>Object.fromEntries(a.map((v,i)=>[i,v]).filter(([,v])=>v!=null));
const splice=(at,del,...add)=>{const p=list(data.prizes),c=list(data.claimed);while(p.length<at){p.push(null);c.push(null)}p.splice(at,del,...add);c.splice(at,del,...add.map(()=>null));if(Object.keys(data.claimed).length)save('claimed',unlist(c));save('prizes',unlist(p))};
const patch=(name,f)=>save('wishlist',{items:data.wishlist.items.flatMap(x=>x.name===name?f(x):[x])});
$('valf').onsubmit=e=>{e.preventDefault();const g=+$('val').value;if(g>0){$('val').blur();patch(data.prizes[chest],x=>{const {est,...y}=x;return [{...y,gbp:g}]})}};
$('rm').onclick=()=>{if(!armed){armed=true;fill();return}const i=chest,name=data.prizes[i];$('dlg').close();chest=null;splice(i,1);patch(name,()=>[])};
$('addf').onsubmit=e=>{e.preventDefault();const name=$('np').value.trim(),gbp=+$('nv').value,url=$('nl').value.trim();if(!name||!(gbp>0))return;
 const items=data.wishlist.items||[];if(items.some(x=>x.name===name)){$('nmsg').textContent='Esse prêmio já está na wishlist.';return}
 const n=list(data.prizes).length;let at=Math.min(level(),n);while(at<n&&cost(at)<=toXp(gbp))at++;
 save('wishlist',{items:[...items,{name,gbp,...(url.startsWith('https://')?{url}:{})}]});splice(at,0,name);$('addf').reset();$('nmsg').textContent=name+' está no baú '+(at+1)+'.'};
$('close').onclick=()=>$('dlg').close();$('dlg').onclick=e=>{if(e.target===$('dlg'))$('dlg').close()};
$('dlg').onclose=()=>{const i=chest;chest=null;$('c'+i)?.focus({preventScroll:true})};

/* editar baús: mexe num rascunho, e só Salvar grava. Desativado é o prêmio que está na wishlist e em nenhum baú.
   Baús já abertos ou recebidos ficam presos no começo, porque a conta de XP refaz a história na ordem deles. */
let ed=null;
const edFixos=()=>Math.max(level()-1,...Object.keys(data.claimed).map(i=>+i+1));
const edFoto=()=>JSON.stringify([edFixos(),data.prizes,data.wishlist]);
const edNovo=()=>{const f=edFixos(),p=list(data.prizes),on=p.slice(f).filter(Boolean),em=new Set(p);
 ed={f,on,off:(data.wishlist.items||[]).map(x=>x.name).filter(n=>!em.has(n)),foto:edFoto(),ini:on.join('\n'),de:{},out:new Set(),puxa:null}};
const edPrizes=()=>({...Object.fromEntries(Object.entries(data.prizes).filter(([i])=>+i<ed.f)),...Object.fromEntries(ed.on.map((n,i)=>[ed.f+i,n]))});
const edMudou=()=>ed.on.join('\n')!==ed.ini||ed.out.size>0;
const edConta=()=>{
 [...$('edon').children].forEach((r,i)=>r.querySelector('small').textContent=(ed.f+i+1)+'º, '+nf(toXp(extra(ed.on[i]).gbp))+' XP');
 const era=data.prizes,a=level();let b=a;try{data.prizes=edPrizes();b=level()}finally{data.prizes=era}
 edCalma();$('edmsg').textContent=b>a?'Ao salvar, '+(b-a===1?'1 baú abre':b-a+' baús abrem')+' com o XP que você já tem.':'';
 $('edsalva').disabled=!edMudou()};
const ICO={ativo:'<path d="M2 12q10-14 20 0-10 14-20 0z"/><circle cx="12" cy="12" r="3.2"/>',inativo:'<path d="M2 12q10-14 20 0-10 14-20 0zM4 20L20 4"/>',lixo:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/>'};
const ico=(c,k,t)=>{const b=el('button',c);b.type='button';b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+ICO[k]+'</svg>';b.setAttribute('aria-label',t);return b};
/* excluir pede dois toques; o primeiro perde a validade em 4 segundos ou ao tocar em outra coisa */
let edT;
const edCalma=()=>{clearTimeout(edT);for(const b of $('edlg').querySelectorAll('.ex.sim')){b.classList.remove('sim');const m=b.parentNode.querySelector('small');m.textContent=b.dataset.era;b.setAttribute('aria-label','Excluir '+b.parentNode.dataset.n)}};
const edExclui=(b,n,de)=>{if(b.classList.contains('sim')){de.splice(de.indexOf(n),1);ed.out.add(n);edMostra();return}
 edCalma();const m=b.parentNode.querySelector('small');b.dataset.era=m.textContent;m.textContent='Toque de novo para excluir';b.classList.add('sim');b.setAttribute('aria-label','Confirmar: excluir '+n);edT=setTimeout(edCalma,4000)};
const edLinha=(n,on)=>{
 const row=el('div','ei'),tx=el('span','',n),b=ico('lk',on?'ativo':'inativo',(on?'Desativar ':'Reativar ')+n),x=ico('ex','lixo','Excluir '+n);row.dataset.n=n;tx.append(el('small','',on?'':nf(toXp(extra(n).gbp))+' XP'));
 x.onclick=()=>edExclui(x,n,on?ed.on:ed.off);
 b.onclick=()=>{const de=on?ed.on:ed.off,i=de.indexOf(n);de.splice(i,1);if(on){ed.de[n]=i;ed.off.unshift(n)}else ed.on.splice(ed.de[n]??ed.on.length,0,n);
  edMostra();if(!on){const r=edAcha(n);r.scrollIntoView({block:'center'});r.classList.add('novo')}};
 if(on){const h=el('button','pega');h.type='button';h.innerHTML='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 6h14M3 10h14M3 14h14"/></svg>';h.setAttribute('aria-label','Mover '+n+'. Arraste ou use as setas');
  h.onpointerdown=e=>{if(e.button===0&&e.isPrimary){e.preventDefault();edCalma();edPuxa(row,h,e)}};
  h.onkeydown=e=>{const d={ArrowUp:-1,ArrowDown:1}[e.key],i=ed.on.indexOf(n),j=i+d;if(!d)return;e.preventDefault();if(ed.puxa||j<0||j>=ed.on.length)return;
   ed.on.splice(i,1);ed.on.splice(j,0,n);edMostra();edAcha(n).querySelector('.pega').focus()};
  row.append(h)}
 const fig=el('i');fig.innerHTML=pic(n);row.append(fig,tx,b,x);return row};
const edAcha=n=>[...$('edon').children].find(r=>r.dataset.n===n);
const edMostra=()=>{
 $('edfix').textContent=ed.f?(ed.f===1?'1 baú já aberto fica como está.':ed.f+' baús já abertos ficam como estão.'):'';
 $('edon').replaceChildren(...ed.on.map(n=>edLinha(n,true)));$('edoff').replaceChildren(...ed.off.map(n=>edLinha(n,false)));$('edofft').hidden=!ed.off.length;edConta()};
/* quem anda no DOM são os vizinhos: tirar do lugar a linha puxada cortaria o toque no iPhone */
const edPuxa=(row,h,e0)=>{
 if(ed.puxa)return;
 const L=$('edon'),D=$('edlg'),pega=e0.clientY-row.getBoundingClientRect().top;let y=e0.clientY,quadro;
 const lugar=()=>{const topo=Math.max(-8,Math.min(L.offsetHeight-row.offsetHeight+8,y-L.getBoundingClientRect().top-pega)),pos=r=>r.offsetTop-L.offsetTop;let v;
  while((v=row.previousElementSibling)&&topo<pos(v)+v.offsetHeight/2)row.after(v);
  while((v=row.nextElementSibling)&&topo+row.offsetHeight>pos(v)+v.offsetHeight/2)row.before(v);
  row.style.transform='translateY('+(topo-pos(row))+'px)'};
 const rola=()=>{const r=D.getBoundingClientRect(),c=y-r.top-70,b=y-(r.bottom-$('edpe').offsetHeight-60),v=c<0?c:b>0?b:0;
  if(v){D.scrollTop+=Math.max(-14,Math.min(14,v/4));lugar()}quadro=requestAnimationFrame(rola)};
 const anda=e=>{if(e.pointerId===e0.pointerId){y=e.clientY;lugar()}};
 const para=()=>{cancelAnimationFrame(quadro);removeEventListener('pointermove',anda);removeEventListener('pointerup',solta);removeEventListener('pointercancel',solta);row.classList.remove('puxa');row.style.transform='';if(ed)ed.puxa=null};
 const solta=e=>{if(e.pointerId!==e0.pointerId)return;para();ed.on=[...L.children].map(r=>r.dataset.n);edConta()};
 ed.puxa=para;row.classList.add('puxa');addEventListener('pointermove',anda);addEventListener('pointerup',solta);addEventListener('pointercancel',solta);quadro=requestAnimationFrame(rola)};
/* chegou mudança de outro aparelho com a janela aberta: recomeça do que vale agora */
const edConfere=()=>{if(ed.foto===edFoto())return;const mexeu=edMudou()||ed.puxa;ed.puxa?.();edNovo();edMostra();if(mexeu)$('edmsg').textContent='Os baús mudaram em outro aparelho. Confira e edite de novo.'};
$('edita').onclick=()=>{edNovo();edMostra();$('edlg').showModal();$('edlg').scrollTop=0};
$('edsalva').onclick=()=>{
 const p=edPrizes(),out=ed.out,era=data.wishlist.items||[],items=era.filter(x=>!out.has(x.name)),soltos=ed.off.filter(n=>!items.some(x=>x.name===n));ed=null;$('edlg').close();
 /* prêmio antigo que só existia no baú: entra na wishlist para poder voltar */
 save('prizes',p);if(soltos.length||items.length<era.length)save('wishlist',{items:[...items,...soltos.map(name=>({name}))]})};
$('edfecha').onclick=()=>$('edlg').close();$('edlg').onclick=e=>{if(e.target===$('edlg')&&!edMudou())$('edlg').close()};
$('edlg').onclose=()=>{ed?.puxa?.();ed=null;$('edita').focus({preventScroll:true})};

/* dados: um documento por dia, mais prizes, claimed, wishlist e casa (dicas da rotina).
   copia.js guarda no aparelho e envia para o repositório privado. */
const put=(o,id,v)=>{if(id.startsWith('day-'))o.days[id.slice(4)]=v;else if(id in o&&id!=='days')o[id]=v};
const save=(id,val,digitando)=>{put(data,id,val);const ok=copia.guardar(id,val);render(digitando);$('status').textContent=ok?'Salvo':'Não consegui salvar neste aparelho. Toque de novo em instantes.'};
const load=docs=>{const n=empty();for(const id in docs)put(n,id,docs[id].v);data=n;ready=true;render()};
document.addEventListener('visibilitychange',()=>{const k=key(noon());if(!document.hidden&&k!==today){if(sel===today)sel=k;today=k;render()}});

/* painel da cópia no GitHub */
const NA_TELA=navigator.standalone===true||matchMedia('(display-mode: standalone)').matches,NO_SAFARI=navigator.standalone===false;
const TXT={
 sem:'Seus pontos estão só neste aparelho.',
 enviando:'Enviando a cópia…',
 ok:'Cópia em dia no GitHub.',
 fora:'Salvo neste aparelho. A cópia vai quando houver internet.',
 vencida:'A chave do GitHub venceu ou foi apagada. Seus pontos continuam salvos neste aparelho.',
 negada:'A chave não alcança o repositório '+copia.REPO+' com permissão de escrita. Seus pontos continuam salvos neste aparelho.',
 erro:'O GitHub não aceitou a cópia agora. Vou tentar de novo; seus pontos estão salvos neste aparelho.'};
const painel=e=>{
 const ruim=e==='vencida'||e==='negada',ligada=copia.ligada();
 $('ctxt').textContent=TXT[e];$('aviso').hidden=!(e==='sem'||ruim);
 $('atxt').textContent=ruim?TXT[e]:NO_SAFARI?'Primeiro, coloque o jogo na Tela de Início.':'Conecte sua chave para trazer seus pontos.';
 $('abre').textContent=ruim?'Trocar a chave':NO_SAFARI?'Ver como':'Conectar';
 $('instala').hidden=!NO_SAFARI||ligada;$('conecta').hidden=NO_SAFARI&&!ligada;
 $('sai').hidden=!ligada;$('cestado').textContent=TXT[e]+(copia.semMural()?' O widget não está recebendo o progresso: confira a permissão Gists na chave.':'')};
const abrir=()=>{$('cmsg').textContent='';if(!$('cfg').open)$('cfg').showModal()};
$('abre').onclick=$('cbtn').onclick=abrir;$('cfecha').onclick=()=>$('cfg').close();
$('novachave').href=copia.LINK;
$('chavef').onsubmit=async e=>{e.preventDefault();const b=$('liga'),c=$('chave').value.trim();if(!c)return;b.disabled=true;$('cmsg').textContent='Conectando…';
 const r=await copia.ligar(c);b.disabled=false;
 if(r==='ok'){$('chave').value='';$('cfg').close();$('status').textContent='Pontos conectados'}
 else $('cmsg').textContent={fora:'Sem conexão com o GitHub agora. Tente de novo.',vencida:'O GitHub não reconheceu essa chave. Copie de novo e cole inteira.',negada:'Essa chave não alcança o repositório '+copia.REPO+'. Confira o repositório escolhido e a permissão Contents: Read and write.'}[r]||'Não deu certo agora. Tente de novo.'};
$('sai').onclick=()=>{copia.desligar();$('cfg').close()};
/* os três únicos números que saem daqui: baú atual, XP juntado nele e o código do prêmio (FNV-1a do nome; 0 sem prêmio) */
const codigo=n=>{if(!n)return 0;let h=2166136261;for(const b of new TextEncoder().encode(n))h=Math.imul(h^b,16777619);return h>>>0};
copia.iniciar(load,painel,()=>{const p=progress();return {a:p.lvl,b:p.have,c:codigo(data.prizes[p.lvl-1])}});

/* versão nova: a página confere versao.txt ao abrir e ao voltar para a frente, e se troca sozinha.
   Os pontos e a chave ficam no localStorage, que nada aqui apaga. */
const VERSAO='folha-8466b3766d';
if('serviceWorker' in navigator){
 const sw=navigator.serviceWorker;let nova='',tocou=false,vendo=false;
 sw.register('sw.js',{updateViaCache:'none'}).catch(()=>{});
 /* não recarrega no meio de um toque, de um texto ou de uma janela aberta: fica para a próxima vez que abrir */
 const livre=()=>!tocou&&!document.querySelector('dialog[open]')&&!['np','nv','nl'].some(i=>$(i).value);
 const pronta=async v=>(await caches.has(v))&&!!(await (await caches.open(v)).match('./'));
 const trocar=async v=>{
  const r=await sw.getRegistration();await r?.update().catch(()=>{});
  for(let n=0;n<20&&!(await pronta(v)&&r?.active&&!r.installing&&!r.waiting);n++)await new Promise(f=>setTimeout(f,500));
  /* o iPhone às vezes prende o service worker antigo: tira só os arquivos guardados, e a página vem da rede */
  if(!await pronta(v)){if(sessionStorage.getItem('folha-tentou')===v||!navigator.onLine)return;for(const k of await caches.keys())if(k.startsWith('folha-'))await caches.delete(k)}
  if(sessionStorage.getItem('folha-tentou')===v)return;
  nova=v;
  if(livre()){sessionStorage.setItem('folha-tentou',v);location.reload()}};
 const conferir=async()=>{if(vendo)return;vendo=true;
  try{const r=await fetch('versao.txt',{cache:'no-store'}),v=r.ok?(await r.text()).trim():'';if(/^folha-\w+$/.test(v)&&v!==VERSAO)await trocar(v)}catch(e){}
  vendo=false};
 addEventListener('pointerdown',()=>{tocou=true},{passive:true});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)return;tocou=false;
  if(nova&&livre()){sessionStorage.setItem('folha-tentou',nova);location.reload()}else conferir()});
 conferir();
}
}
