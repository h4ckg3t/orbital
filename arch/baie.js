export function vueBaie(X){
const {modeles,esc,fmtE}=X;
const UMM=44.45,LMM=482;
const css=document.createElement('style');css.textContent=`
.vb{position:fixed;inset:76px 14px 14px 14px;z-index:31;display:none;flex-direction:column;border-radius:14px;overflow:hidden;background:radial-gradient(120% 90% at 30% 0%,#161b21 0%,#0b0e11 60%,#08090b 100%);border:1px solid rgba(255,255,255,.1);box-shadow:0 40px 90px -30px rgba(0,0,0,.9);font-family:Instrument,sans-serif;color:#dfe4e8}
.vb.ouvert{display:flex}
.vb-tete{display:flex;align-items:center;gap:6px;height:48px;padding:0 10px 0 14px;border-bottom:1px solid rgba(255,255,255,.07);background:linear-gradient(#171c21,#12161a)}
.vb-tete h3{margin:0 14px 0 0;font-weight:600;font-size:15px;letter-spacing:.01em}
.vb-onglets{display:flex;gap:4px;flex:1}
.vb-onglets button{border:1px solid transparent;background:none;color:#8b96a0;border-radius:8px;padding:5px 11px;font:500 12.5px Instrument,sans-serif}
.vb-onglets button.actif{background:rgba(255,255,255,.07);color:#eef1f3;border-color:rgba(255,255,255,.1)}
.vb-onglets button.cible{border-color:#9ad6ff;color:#cfeaff}
.vb-tete .act{border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);border-radius:8px;color:#cfd6dc;padding:6px 12px;font:12.5px Instrument,sans-serif}
.vb-corps{flex:1;display:grid;grid-template-columns:auto auto minmax(320px,1fr);gap:30px;padding:18px 26px;overflow:auto;min-height:0;align-items:start}
.vb-det{position:sticky;top:0}
.vb-col h4{margin:0 0 8px;font:500 11.5px Mono,monospace;color:#7d8892;letter-spacing:.06em}
.vb-baie{position:relative;padding:14px 26px;background:linear-gradient(90deg,#0d1013,#15191d 8%,#111417 50%,#15191d 92%,#0d1013);border-radius:6px;box-shadow:inset 0 0 0 1px rgba(255,255,255,.05),0 20px 40px -20px #000}
.vb-rail{position:absolute;top:14px;bottom:14px;width:20px;background:repeating-linear-gradient(#1d2227 0 3px,#0a0c0e 3px 5px,#1d2227 5px var(--u));opacity:.9}
.vb-rail.g{left:4px}.vb-rail.d{right:4px}
.vb-num{position:absolute;font:9px Mono,monospace;color:#56616b;width:18px;text-align:center}
.vb-zone{position:relative;background:#07090a;box-shadow:inset 0 0 0 1px rgba(255,255,255,.04)}
.vb-vide{position:absolute;left:0;right:0;border-top:1px dashed rgba(255,255,255,.035);cursor:pointer}
.vb-vide:hover{background:rgba(154,214,255,.06)}
.vb.arme .vb-vide:hover{background:rgba(70,224,138,.12);box-shadow:inset 0 0 0 1px rgba(70,224,138,.5)}
.vb-eq{position:absolute;left:0;right:0;cursor:grab;transition:filter .12s}
.vb-eq svg{display:block;width:100%;height:100%}
.vb-eq:hover{filter:brightness(1.15)}
.vb-eq.choisi{outline:2px solid #9ad6ff;outline-offset:1px;z-index:2}
.vb-eq.glisse{opacity:.35}
.vb-fantome{position:absolute;left:0;right:0;pointer-events:none;border-radius:2px;z-index:5}
.vb-fantome.ok{box-shadow:0 0 0 2px #46e08a,0 0 22px rgba(70,224,138,.35);background:rgba(70,224,138,.08)}
.vb-fantome.ko{box-shadow:0 0 0 2px #ff6b7a;background:rgba(255,107,122,.08)}
.vb-fixe{position:absolute;left:0;right:0;pointer-events:none}
.vb-pdu{position:absolute;top:14px;bottom:14px;width:14px}
.vb-cordons{position:absolute;inset:0;pointer-events:none;overflow:visible}
.vb-det{min-width:300px;max-width:420px;display:flex;flex-direction:column;gap:18px}
.vb-det .bloc{background:rgba(255,255,255,.025);border:1px solid rgba(255,255,255,.06);border-radius:10px;padding:14px 16px}
.vb-det h2{margin:0 0 2px;font:600 18px Instrument,sans-serif}
.vb-det .sous{font:12px Mono,monospace;color:#7d8892}
.vb-li{display:flex;justify-content:space-between;gap:12px;font-size:13px;padding:5px 0;border-bottom:1px solid rgba(255,255,255,.04)}
.vb-li span{color:#8b96a0}.vb-li b{font:500 12.5px Mono,monospace;color:#e6eaed;text-align:right}
.vb-btns{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
.vb-btns button{border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);border-radius:8px;color:#dfe4e8;padding:6px 11px;font:12.5px Instrument,sans-serif}
.vb-btns button.rouge{color:#ffb3bb;border-color:rgba(255,107,122,.35)}
.vb-ajout{display:grid;gap:4px}
.vb-ajout button{display:grid;grid-template-columns:1fr auto auto;gap:10px;align-items:center;text-align:left;border:1px solid rgba(255,255,255,.07);background:rgba(255,255,255,.02);border-radius:8px;color:#dfe4e8;padding:7px 10px;font:13px Instrument,sans-serif}
.vb-ajout button small{font:11.5px Mono,monospace;color:#7d8892}
.vb-ajout button.actif{border-color:#46e08a;background:rgba(70,224,138,.08)}
.vb-aide{font-size:12.5px;color:#8b96a0;line-height:1.5;margin:8px 0 0}
.vb-jauge{height:5px;background:rgba(255,255,255,.07);border-radius:3px;overflow:hidden;margin:4px 0 8px}.vb-jauge i{display:block;height:100%;background:#9ad6ff}
@keyframes vbclig{0%,100%{opacity:1}50%{opacity:.15}}
@keyframes vbact{0%,100%{opacity:.25}20%{opacity:1}40%{opacity:.4}60%{opacity:1}}
.vb .l-act{animation:vbact 1.1s infinite steps(1)}
.vb .l-clig{animation:vbclig 1.6s infinite}
`;document.head.appendChild(css);
const el=document.createElement('section');el.className='vb';
el.innerHTML=`<div class="vb-tete"><h3>Baies</h3><div class="vb-onglets" id="vb-onglets"></div><button class="act" id="vb-fermer">Revenir à la salle</button></div><div class="vb-corps"><div class="vb-col"><h4>FACE AVANT</h4><div id="vb-avant"></div></div><div class="vb-col"><h4>FACE ARRIÈRE</h4><div id="vb-arriere"></div></div><div class="vb-det" id="vb-det"></div></div>`;
document.body.appendChild(el);
let bid=null,sel=null,arme=null,UPX=22,rendu=false;
const N=42,MAXPOS=40;
const r=(x,y,w,h,f,o='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${o}/>`;
const c=(x,y,rr,f,o='')=>`<circle cx="${x}" cy="${y}" r="${rr}" fill="${f}" ${o}/>`;
const t=(x,y,s,txt,f,o='')=>`<text x="${x}" y="${y}" font-size="${s}" fill="${f}" ${o}>${esc(txt)}</text>`;
const dl=()=>`style="animation-delay:-${(Math.random()*1.4).toFixed(2)}s"`;
let gid=0;
function oreilles(H,teinte){const g='g'+(++gid);return `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a515a"/><stop offset=".08" stop-color="${teinte}"/><stop offset=".92" stop-color="${teinte}"/><stop offset="1" stop-color="#050607"/></linearGradient><linearGradient id="o${g}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5a626b"/><stop offset="1" stop-color="#2a2f35"/></linearGradient></defs>`+r(0,0,17,H,`url(#o${g})`)+r(465,0,17,H,`url(#o${g})`)+[H/2-12,H/2+12].filter((y,i)=>H>50||i===0).map(y=>c(8.5,H>50?y:H/2,3,'#0b0d0f')+c(473.5,H>50?y:H/2,3,'#0b0d0f')).join('')+r(17,0,448,H,`url(#${g})`)+r(17,0,448,1.4,'rgba(255,255,255,.18)')+r(17,H-1.4,448,1.4,'rgba(0,0,0,.5)')}
function grille(x,y,w,h,pas=5,rr=1.4){let s=`<g fill="#050607">`;for(let yy=y+pas/2;yy<y+h;yy+=pas)for(let xx=x+pas/2+((Math.round((yy-y)/pas)%2)*pas/2);xx<x+w-1;xx+=pas)s+=c(xx,yy,rr,'#050607');return s+'</g>'}
function etiquette(x,y,e,w=120){return r(x,y,w,e.ip?22:14,'#0c0f12','rx="1.5"')+t(x+5,y+10,8.5,e.nom,'#eef1f3','font-family="Instrument" font-weight="600"')+(e.ip?t(x+5,y+19,7,e.ip,'#8b96a0','font-family="Mono"'):'')}
function baie25(x,y,w,h,i,etat){const led=etat==='panne'?'#ff9f3a':'#46e08a';return r(x,y,w,h,'#30353b','rx="1" stroke="#0b0d0f" stroke-width=".8"')+r(x+1,y+1,w-2,h*.2,'#8f989f','rx=".6"')+r(x+2,y+1.6,w*.45,h*.08,'#c9d0d5','rx=".4"')+r(x+2,y+h*.3,w-4,h*.5,'none','stroke="#1a1d21" stroke-width=".6"')+[...Array(Math.max(2,Math.floor(h/4)))].map((_,k)=>r(x+3,y+h*.32+k*3,w-6,.7,'#16191c')).join('')+c(x+w-3.5,y+3.5,1.4,led,`class="${etat==='panne'?'l-clig':'l-act'}" ${dl()}`)+(etat==='panne'?r(x,y+h-2,w,2,'#ff6b3a'):'')}
function boutonMarche(x,y){return c(x,y,4.5,'#1a1d20','stroke="#46e08a" stroke-width="1.1"')+c(x,y,1.6,'#46e08a')}
function portRJ(x,y,cable,w=13,h=10){return r(x,y,w,h,'#020303','stroke="#3a4046" stroke-width=".7"')+r(x+w*.3,y+h-2.5,w*.4,2.5,'#020303')+(cable?r(x+1.5,y+1.5,w-3,h-3.5,cable,'rx="1"')+r(x+w*.35,y+h-5,w*.3,3.5,'rgba(0,0,0,.35)'):'')+c(x+2,y-1.8,1,cable?'#46e08a':'#202428',cable?`class="l-act" ${dl()}`:'')+c(x+w-2,y-1.8,1,cable?'#f2cd7c':'#202428')}
function couleurPort(e,i){const k=X.cables.find(k=>(k.a[0]===e.id&&k.a[1]===i)||(k.b[0]===e.id&&k.b[1]===i));if(!k)return null;return '#'+X.TYPES[k.t].c.toString(16).padStart(6,'0')}
function avant(e){const M=modeles[e.m];const H=M.u*UMM;let s=`<svg viewBox="0 0 ${LMM} ${H}" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">`;
 if(e.m==='serveur1'||e.m==='bastion'){s+=oreilles(H,'#2a2e34');for(let i=0;i<(e.m==='bastion'?4:8);i++)s+=baie25(24+i*31,4,29,H-8,i);const x0=e.m==='bastion'?150:276;s+=grille(x0,6,286-x0+40,H-12,5,1.3);s+=etiquette(330,11,e,96);s+=boutonMarche(440,H/2-6)+c(440,H/2+8,1.6,'#5fb8ff');if(e.m==='bastion')s+=r(17,H-3,448,3,'#c2364a')}
 else if(e.m==='serveur'){s+=oreilles(H,'#272b31');for(let row=0;row<3;row++)for(let col=0;col<4;col++)s+=baie25(24+col*72,5+row*27.3,70,25.5,row*4+col);s+=grille(318,8,60,H-16,5,1.4);s+=etiquette(384,10,e,72);s+=r(384,40,72,22,'#0a1a12','rx="1.5"')+t(388,54,8,'POST OK','#8fe0b8','font-family="Mono"');s+=boutonMarche(395,H-14)+c(410,H-14,1.8,'#5fb8ff')+c(424,H-14,1.8,'#2b3036')}
 else if(e.m==='stockage'){s+=oreilles(H,'#2c2824');for(let row=0;row<3;row++)for(let col=0;col<4;col++){const i=row*4+col;s+=baie25(24+col*86,8+row*55,84,52,i,e.panne&&i===7?'panne':'')}s+=r(372,8,86,60,'#0b0e11','rx="2"')+t(378,24,9,e.nom,'#eef1f3','font-family="Instrument" font-weight="600"')+t(378,38,7.5,'12 disques 4 To','#8b96a0','font-family="Mono"')+t(378,52,7.5,e.panne?'disque 8 en panne':'grappe saine',e.panne?'#ffb36b':'#8fe0b8','font-family="Mono"');s+=grille(372,78,86,92,6,1.6)}
 else if(e.m==='commut'){s+=oreilles(H,'#1a2632');s+=etiquette(24,11,e,80);s+=c(112,12,1.6,'#46e08a')+c(112,22,1.6,'#46e08a',`class="l-act" ${dl()}`)+c(112,32,1.6,'#2b3036');for(let i=0;i<24;i++){const col=i%12,row=Math.floor(i/12);s+=portRJ(124+col*22+Math.floor(col/6)*6,8+row*17,couleurPort(e,i))}s+=[0,1,2,3].map(k=>r(410+k*13,13,11,8,'#1b2026','stroke="#4a5158" stroke-width=".6"')+r(412+k*13,15,7,4,'#050607')).join('')+r(410,27,24,9,'#050607','stroke="#3a4046" stroke-width=".6"')+t(437,34,6,'CONSOLE','#6d7882','font-family="Mono"')}
 else if(e.m==='parefeu'){s+=oreilles(H,'#3a1e16');s+=r(26,10,104,36,'#081310','rx="2"')+t(32,24,9,e.nom,'#8fe0b8','font-family="Mono"')+t(32,38,7.5,'sessions 1 284','#5aa883','font-family="Mono"');s+=etiquette(26,56,e,104);[['#46e08a','l-act'],['#46e08a',''],['#f2cd7c','']].forEach(([f,k],i)=>s+=c(144,16+i*12,2,f,k?`class="${k}" ${dl()}`:''));for(let i=0;i<8;i++)s+=portRJ(166+i*26,28,couleurPort(e,i),20,16);s+=grille(388,10,70,H-20,5,1.4)}
 else if(e.m==='onduleur'){const ch=Math.round(Math.min(99,X.puissance()/Math.max(1,X.capacite())*100));s+=oreilles(H,'#202225');s+=r(26,14,150,64,'#0e1a12','rx="3"')+t(34,34,10,'Secteur, en ligne','#8fe0b8','font-family="Mono"')+t(34,52,10,`Charge ${ch} %`,'#cfeedd','font-family="Mono"')+t(34,70,10,'Autonomie '+X.autonomie()+' min','#cfeedd','font-family="Mono"');s+=r(34,84,134,6,'#1b2a20')+r(34,84,134*ch/100,6,ch>80?'#ff6b7a':'#46e08a');s+=[0,1,2].map(i=>c(200+i*18,40,5,'#25292d','stroke="#3a4046"')).join('')+boutonMarche(256,40);s+=etiquette(196,64,e,90);s+=grille(300,10,158,H-20,7,2.2)}
 else if(e.m==='batterie'){s+=oreilles(H,'#1d2024');s+=r(30,10,420,H-20,'#15181b','rx="2"');for(let i=0;i<5;i++)s+=r(300+i*14,H/2-3,8,6,i<4?'#46e08a':'#2a2f33');s+=etiquette(40,16,e,120)}
 else if(e.m==='bandes'){s+=oreilles(H,'#24282c');s+=r(30,8,200,H-16,'#0b0e11','rx="2"');for(let i=0;i<10;i++)s+=r(38+i*19,16,14,H-32,'#2a3036');s+=r(250,12,90,30,'#081310','rx="2"')+t(256,30,8,'LTO-9 prêt','#8fe0b8','font-family="Mono"');s+=etiquette(250,52,e,120)}
 else if(e.m==='kvm'){s+=oreilles(H,'#22262a');s+=r(30,6,420,H-12,'#1d2125','rx="2"')+r(200,H/2-3,80,6,'#2b3036','rx="3"');s+=etiquette(40,11,e,96);s+=c(430,H/2,1.8,'#9ad6ff')}
 return s+'</svg>'}
function arriere(e){const M=modeles[e.m];const H=M.u*UMM;let s=`<svg viewBox="0 0 ${LMM} ${H}" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">`+r(17,0,448,H,'#121417')+r(0,0,17,H,'#202429')+r(465,0,17,H,'#202429');
 const alim=(x,y,h)=>r(x,y,64,h,'#1c2024','stroke="#2c3238" stroke-width=".8"')+c(x+20,y+h/2,Math.min(13,h/2-2),'#0a0c0e','stroke="#30363c"')+r(x+40,y+h/2-5,16,10,'#050607','rx="1"')+c(x+58,y+4,1.4,'#46e08a');
 const psu=['serveur1','serveur','bastion','stockage','parefeu','commut'].includes(e.m);
 if(psu){const h=Math.min(H-6,36);s+=alim(22,3,h)+alim(396,3,h)}
 if(['serveur1','serveur','bastion','stockage'].includes(e.m)){for(let i=0;i<M.ports;i++)s+=portRJ(150+i*24,H>50?H/2-6:H/2-4,couleurPort(e,i));s+=r(100,H/2-5,22,10,'#1c3b6e','rx="1"')+r(126,H/2-4,8,8,'#050607');s+=grille(260,4,120,H-8,5,1.3)}
 if(e.m==='commut'||e.m==='parefeu')s+=grille(100,4,280,H-8,6,1.8);
 if(e.m==='onduleur'){for(let i=0;i<8;i++)s+=r(120+i*34,H/2-12,24,24,'#0b0d0f','rx="2"')+r(126+i*34,H/2-4,4,8,'#2b3036')+r(134+i*34,H/2-4,4,8,'#2b3036');s+=r(30,H/2-20,70,40,'#1c2024','rx="2"')+t(36,H/2+4,8,'Batterie','#8b96a0','font-family="Mono"')}
 if(e.m==='kvm')s+=r(60,H/2-4,90,8,'#050607')+r(170,H/2-4,90,8,'#050607');
 return s+'</svg>'}
const pdus=()=>['serveur1','serveur','bastion','stockage','parefeu','commut'];
function libre(b,id,pos,u){if(pos<1||pos+u>MAXPOS)return false;return X.equipements.filter(e=>e.baie===b&&e.id!==id).every(e=>{const v=modeles[e.m].u;return pos+u<=e.pos||pos>=e.pos+v})}
const yDe=(pos,u)=>(N-(pos+u-1))*UPX;
function zone(face){
 const L=X.equipements.filter(e=>e.baie===bid);const W=Math.round(UPX*LMM/UMM),H=N*UPX;
 let h=`<div class="vb-baie" style="--u:${UPX}px"><div class="vb-rail g"></div><div class="vb-rail d"></div>`;
 for(let u=1;u<=N;u++)h+=`<div class="vb-num" style="top:${14+(N-u)*UPX+UPX/2-6}px;${face==='avant'?'left:5px':'right:5px'}">${u}</div>`;
 h+=`<div class="vb-zone" data-face="${face}" style="width:${W}px;height:${H}px">`;
 for(let p=1;p<MAXPOS;p++)if(!L.some(e=>p>=e.pos&&p<e.pos+modeles[e.m].u))h+=`<div class="vb-vide" data-pos="${p}" style="top:${yDe(p,1)}px;height:${UPX}px" title="Unité ${p}, libre"></div>`;
 h+=`<div class="vb-fixe" style="top:0;height:${3*UPX}px">${face==='avant'?fixeAvant():fixeArriere()}</div>`;
 for(const e of L){const u=modeles[e.m].u;h+=`<div class="vb-eq${sel===e.id?' choisi':''}" data-id="${e.id}" style="top:${yDe(e.pos,u)}px;height:${u*UPX}px">${face==='avant'?avant(e):arriere(e)}</div>`}
 h+=`</div>`;
 if(face==='arriere'){h+=`<div class="vb-pdu" style="left:-2px">${pdu('A',L)}</div><div class="vb-pdu" style="right:-2px">${pdu('B',L)}</div>`;h+=cordons(L,W)}
 return h+'</div>'}
function fixeAvant(){const H=3*UMM;return `<svg viewBox="0 0 ${LMM} ${H}" preserveAspectRatio="none" style="width:100%;height:100%">${r(0,0,LMM,UMM,'#15181b')}${r(17,8,448,28,'#0a0b0c')}${[...Array(40)].map((_,i)=>r(22+i*11,10,2,24,'#202428')).join('')}${r(0,UMM,LMM,UMM,'#181b1e')}${[...Array(24)].map((_,i)=>portRJ(60+i*15.5+Math.floor(i/6)*4,UMM+17,null,12,10)).join('')}${t(24,UMM+28,7,'BRASSAGE','#6d7882','font-family="Mono"')}${r(0,2*UMM,LMM,UMM,'#111316')}${[...Array(6)].map((_,i)=>r(40+i*70,2*UMM+12,50,20,'#0a0b0c','rx="3"')).join('')}</svg>`}
function fixeArriere(){const H=3*UMM;return `<svg viewBox="0 0 ${LMM} ${H}" preserveAspectRatio="none" style="width:100%;height:100%">${r(0,0,LMM,H,'#101214')}${r(17,UMM+8,448,28,'#0a0b0c')}</svg>`}
function pdu(cote,L){const H=N*UPX;let s=`<svg viewBox="0 0 14 ${H}" preserveAspectRatio="none" style="width:14px;height:${H}px;display:block;margin-top:0">${r(0,0,14,H,'#1a1d21','rx="3"')}${r(2,6,10,18,'#0e1a12','rx="1"')}${t(3,18,6,cote,'#8fe0b8','font-family="Mono"')}`;for(let i=0;i<24;i++){const y=36+i*((H-50)/24);s+=r(3,y,8,7,'#050607','rx="1"')}return s+'</svg>'}
function cordons(L,W){let s=`<svg class="vb-cordons" style="left:0;top:0;width:${W+52}px;height:${N*UPX+28}px">`;const H=N*UPX;let ia=0,ib=0;
 for(const e of L){if(!pdus().includes(e.m))continue;const u=modeles[e.m].u;const y=14+yDe(e.pos,u)+Math.min(u*UPX,UPX*.82)/2;const k=UPX/UMM;
  const xa=26+(22+40)*k,xb=26+(396+40)*k;const ya=14+36+(ia++)*((H-50)/24)+3,yb=14+36+(ib++)*((H-50)/24)+3;
  s+=`<path d="M${xa},${y} C${xa-30},${y} 30,${ya} 9,${ya}" stroke="#c2564a" stroke-width="2" fill="none" opacity=".9"/><path d="M${xb},${y} C${xb+30},${y} ${W+22},${yb} ${W+43},${yb}" stroke="#3d8bd9" stroke-width="2" fill="none" opacity=".9"/>`}
 return s+'</svg>'}
function details(){
 const b=X.baies.find(x=>x.id===bid);const L=X.equipements.filter(e=>e.baie===bid);const occ=L.reduce((a,e)=>a+modeles[e.m].u,0);const w=L.reduce((a,e)=>a+X.wEq(e),0);
 let h='';
 if(sel&&X.objets[sel]){const e=X.objets[sel].e,M=modeles[e.m];const ports=[...Array(M.ports)].map((_,i)=>{const k=X.cables.find(k=>(k.a[0]===e.id&&k.a[1]===i)||(k.b[0]===e.id&&k.b[1]===i));if(!k)return null;const o=k.a[0]===e.id?k.b:k.a;return [i+1,X.objets[o[0]]?.e.nom||'',o[1]+1,X.TYPES[k.t].nom]}).filter(Boolean);
  const srv=X.estServeur(e);
  h+=`<div class="bloc"><h2>${esc(e.nom)}</h2><div class="sous">${esc(X.libelle(e))}</div>
  <div style="margin-top:10px">${li('Emplacement',`${bid}, unités ${e.pos} à ${e.pos+M.u-1}`)}${li('Hauteur',M.u+'U')}${li('Consommation',X.wEq(e)+' W')}${e.ip?li('Adresse',e.ip):''}${e.zone?li('Zone',e.zone):''}${M.ports?li('Ports raccordés',`${ports.length} sur ${M.ports}`):''}</div>
  ${ports.length?`<div style="margin-top:8px">${ports.map(p=>li('Port '+p[0],`${esc(p[1])} port ${p[2]}, ${p[3].toLowerCase()}`)).join('')}</div>`:''}
  <div class="vb-btns"><button data-a="haut">Monter d'une unité</button><button data-a="bas">Descendre d'une unité</button>${srv?`<button data-a="console">Ouvrir la console</button>`:''}<button data-a="fiche">${srv&&!e.conf?'Mettre en service':'Fiche complète'}</button><button data-a="retirer" class="rouge">Retirer</button></div>
  <p class="vb-aide">Faites glisser l'équipement pour le déplacer dans la baie, ou sur le nom d'une autre baie en haut pour l'y transférer.</p></div>`}
 h+=`<div class="bloc"><h2>Baie ${esc(bid)}${b.lib?', '+esc(b.lib):''}</h2><div class="sous">42U, profondeur 1 000 mm</div><div style="margin-top:10px">${li('Unités occupées',occ+' sur 39')}</div><div class="vb-jauge"><i style="width:${occ/39*100}%"></i></div>${li('Consommation de la baie',w+' W')}${li('Alimentations',L.some(e=>pdus().includes(e.m))?'doublées, bandeaux A et B':'aucune')}${li('Porte arrière refroidie',b.porte?'oui':'non')}</div>`;
 h+=`<div class="bloc"><h4 style="margin:0 0 8px;font:500 11.5px Mono,monospace;color:#7d8892;letter-spacing:.06em">AJOUTER DANS CETTE BAIE</h4><div class="vb-ajout">${Object.entries(modeles).map(([k,M])=>`<button data-arme="${k}" class="${arme===k?'actif':''}"><span>${esc(X.cat(k).nom)}</span><small>${M.u}U</small>${X.prix()?`<small>${fmtE(X.cat(k).prix)}</small>`:''}</button>`).join('')}</div><p class="vb-aide">${arme?'Cliquez une unité libre sur la face avant pour poser l\'équipement à cet endroit.':'Choisissez un équipement, puis l\'unité où le poser.'}</p></div>`;
 return h}
const li=(a,b)=>`<div class="vb-li"><span>${a}</span><b>${b}</b></div>`;
function rendre(){if(!bid)return;
 const H=el.querySelector('.vb-corps').clientHeight-60;UPX=Math.max(28,Math.min(34,Math.floor((H-30)/N)));
 el.querySelector('#vb-onglets').innerHTML=X.baies.map(b=>`<button data-b="${b.id}" class="${b.id===bid?'actif':''}">${esc(b.id)}${b.lib?' '+esc(b.lib):''}</button>`).join('');
 el.querySelector('#vb-avant').innerHTML=zone('avant');el.querySelector('#vb-arriere').innerHTML=zone('arriere');el.querySelector('#vb-det').innerHTML=details();
 el.classList.toggle('arme',!!arme);if(!rendu){rendu=true;const L=X.equipements.filter(e=>e.baie===bid);const top=L.length?Math.max(...L.map(e=>e.pos+modeles[e.m].u)):10;el.querySelector('.vb-corps').scrollTop=Math.max(0,(N-top-4)*UPX)}}
function ouvrir(b,e){rendu=false;bid=b;sel=e||null;arme=null;el.classList.add('ouvert');X.porte(b,true);requestAnimationFrame(rendre)}
function fermer(){if(bid)X.porte(bid,false);bid=null;el.classList.remove('ouvert')}
el.querySelector('#vb-fermer').addEventListener('click',fermer);
el.querySelector('#vb-onglets').addEventListener('click',e=>{const b=e.target.closest('[data-b]');if(!b||drag)return;X.porte(bid,false);bid=b.dataset.b;sel=null;rendu=false;X.porte(bid,true);rendre()});
el.querySelector('#vb-det').addEventListener('click',e=>{
 const a=e.target.closest('[data-arme]');if(a){arme=arme===a.dataset.arme?null:a.dataset.arme;rendre();return}
 const b=e.target.closest('[data-a]');if(!b||!sel)return;const o=X.objets[sel];if(!o)return;const M=modeles[o.e.m];
 if(b.dataset.a==='haut'||b.dataset.a==='bas'){const p=o.e.pos+(b.dataset.a==='haut'?1:-1);if(!libre(bid,sel,p,M.u))return X.toast('Unité occupée ou hors de la baie');X.deplacerEq(sel,bid,p);rendre();return}
 if(b.dataset.a==='retirer'){X.retirer(sel);sel=null;rendre();return}
 if(b.dataset.a==='console'){X.console(sel);return}
 if(b.dataset.a==='fiche'){const id=sel;fermer();X.fiche(id);return}
});
let drag=null;
el.addEventListener('pointerdown',e=>{const q=e.target.closest('.vb-eq');if(!q)return;const z=q.closest('.vb-zone');const id=q.dataset.id;const o=X.objets[id];if(!o)return;
 sel=id;const rc=z.getBoundingClientRect();drag={id,u:modeles[o.e.m].u,z,dy:e.clientY-q.getBoundingClientRect().top,x0:e.clientX,y0:e.clientY,bouge:false,pos:o.e.pos,cible:null};e.preventDefault()});
window.addEventListener('pointermove',e=>{if(!drag)return;if(!drag.bouge&&Math.hypot(e.clientX-drag.x0,e.clientY-drag.y0)<4)return;
 if(!drag.bouge){drag.bouge=true;el.querySelectorAll(`.vb-eq[data-id="${drag.id}"]`).forEach(n=>n.classList.add('glisse'));drag.f=document.createElement('div');drag.f.className='vb-fantome';drag.z.appendChild(drag.f)}
 const ong=document.elementFromPoint(e.clientX,e.clientY)?.closest('#vb-onglets [data-b]');el.querySelectorAll('#vb-onglets button').forEach(b=>b.classList.toggle('cible',b===ong&&b.dataset.b!==bid));drag.cible=ong&&ong.dataset.b!==bid?ong.dataset.b:null;
 const rc=drag.z.getBoundingClientRect();const top=e.clientY-rc.top-drag.dy;const p=Math.round(N-top/UPX-drag.u+1);drag.pos=p;const ok=libre(bid,drag.id,p,drag.u);
 drag.f.className='vb-fantome '+(drag.cible?'':ok?'ok':'ko');drag.f.style.top=yDe(Math.max(1,Math.min(MAXPOS-drag.u,p)),drag.u)+'px';drag.f.style.height=drag.u*UPX+'px';drag.f.style.display=drag.cible?'none':'block'});
window.addEventListener('pointerup',e=>{if(!drag)return;const d=drag;drag=null;
 if(!d.bouge){rendre();return}
 if(d.cible){const L=X.equipements.filter(x=>x.baie===d.cible);let p=-1;for(let q=MAXPOS-d.u;q>=1;q--)if(libre(d.cible,d.id,q,d.u)){p=q;break}if(p<0){X.toast(`Plus de place dans la baie ${d.cible}`);rendre();return}X.deplacerEq(d.id,d.cible,p);X.toast(`${X.objets[d.id].e.nom} transféré dans ${d.cible}, unité ${p}`);rendre();return}
 if(!libre(bid,d.id,d.pos,d.u)){X.toast('Emplacement occupé');rendre();return}
 X.deplacerEq(d.id,bid,d.pos);rendre()});
el.addEventListener('click',e=>{const v=e.target.closest('.vb-vide');if(!v)return;if(!arme){sel=null;rendre();return}const M=modeles[arme];const p=+v.dataset.pos;const pos=libre(bid,null,p,M.u)?p:libre(bid,null,p-M.u+1,M.u)?p-M.u+1:-1;if(pos<0)return X.toast('Pas assez d\'unités libres à cet endroit');const id=X.installerA(bid,arme,pos);if(id){sel=id;arme=null}rendre()});
window.addEventListener('resize',()=>{if(bid)rendre()});
setInterval(()=>{if(bid&&!drag&&document.visibilityState==='visible'){const a=el.querySelector('#vb-avant');if(a&&X.equipements.some(e=>e.baie===bid&&e.m==='onduleur'))rendre()}},5000);
return {ouvrir,fermer,ouverte:()=>el.classList.contains('ouvert'),rendre};
}
