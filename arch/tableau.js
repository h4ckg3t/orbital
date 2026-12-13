export const BW=1600,BH2=1000;
const COUL_NOTES={jaune:'#f6e27a',rose:'#f5a8c0',vert:'#a8e6b4',bleu:'#a9d4f5'};
export function peindreTableau(g,d,echelle=1){
 g.save();g.scale(echelle,echelle);
 g.fillStyle='#fbfbf9';g.fillRect(0,0,BW,BH2);
 const gr=g.createLinearGradient(0,0,BW,BH2);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.5,'rgba(220,226,232,.18)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,BW,BH2);
 g.lineCap='round';g.lineJoin='round';
 for(const t of (d.traits||[])){g.strokeStyle=t.c;g.lineWidth=t.w;g.globalAlpha=t.o||1;g.beginPath();
  if(t.f==='rect'){g.strokeRect(Math.min(t.p[0],t.p[2]),Math.min(t.p[1],t.p[3]),Math.abs(t.p[2]-t.p[0]),Math.abs(t.p[3]-t.p[1]))}
  else if(t.f==='cercle'){g.ellipse((t.p[0]+t.p[2])/2,(t.p[1]+t.p[3])/2,Math.abs(t.p[2]-t.p[0])/2,Math.abs(t.p[3]-t.p[1])/2,0,0,Math.PI*2);g.stroke()}
  else if(t.f==='fleche'){const [a,b,c,e]=t.p;g.moveTo(a,b);g.lineTo(c,e);g.stroke();const an=Math.atan2(e-b,c-a),L=10+t.w*3;g.beginPath();g.moveTo(c,e);g.lineTo(c-L*Math.cos(an-.45),e-L*Math.sin(an-.45));g.moveTo(c,e);g.lineTo(c-L*Math.cos(an+.45),e-L*Math.sin(an+.45));g.stroke()}
  else if(t.f==='texte'){g.fillStyle=t.c;g.font=`600 ${t.w*6+14}px Instrument,sans-serif`;g.fillText(t.t,t.p[0],t.p[1])}
  else{g.moveTo(t.p[0],t.p[1]);for(let i=2;i<t.p.length;i+=2)g.lineTo(t.p[i],t.p[i+1]);if(t.p.length===2)g.lineTo(t.p[0]+.1,t.p[1]);g.stroke()}
  g.globalAlpha=1}
 for(const n of (d.notes||[])){g.save();g.translate(n.x,n.y);g.rotate((n.r||0)*Math.PI/180);g.shadowColor='rgba(0,0,0,.18)';g.shadowBlur=10;g.shadowOffsetY=4;g.fillStyle=COUL_NOTES[n.c]||COUL_NOTES.jaune;g.fillRect(0,0,190,150);g.shadowColor='transparent';g.fillStyle='rgba(0,0,0,.06)';g.fillRect(0,0,190,22);
  g.fillStyle='#2b2b2b';g.font="600 20px Instrument,sans-serif";const mots=String(n.t||'').split(/\s+/);let l='',y=50;for(const m of mots){const e=l?l+' '+m:m;if(g.measureText(e).width>166){g.fillText(l,12,y);y+=24;l=m;if(y>110)break}else l=e}if(y<=110&&l)g.fillText(l,12,y);
  if(n.s){g.font='13px Mono, monospace';g.fillStyle='#55524a';if(g.measureText(n.s).width<=168)g.fillText(n.s,12,138);else{const k=n.s.indexOf(', ');const l1=k>0?n.s.slice(0,k):n.s,l2=k>0?n.s.slice(k+2):'';g.fillText(l1,12,122);g.fillText(l2,12,139)}}g.restore()}
 g.restore()}
export function tableau(X){
const css=document.createElement('style');css.textContent=`
.tb{position:fixed;inset:76px 14px 14px 14px;z-index:32;display:none;grid-template-columns:64px 1fr 300px;background:#14171b;border:1px solid rgba(255,255,255,.1);border-radius:14px;overflow:hidden;box-shadow:0 40px 90px -30px #000;font-family:Instrument,sans-serif;color:#dfe4e8}
.tb.ouvert{display:grid}
.tb-outils{display:flex;flex-direction:column;align-items:center;gap:6px;padding:14px 0;background:#101316;border-right:1px solid rgba(255,255,255,.06)}
.tb-outils button{width:42px;height:38px;border-radius:9px;border:1px solid transparent;background:none;color:#a7b0b8;display:grid;place-items:center}
.tb-outils button.actif{background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.14);color:#fff}
.tb-outils .sep{width:30px;height:1px;background:rgba(255,255,255,.08);margin:4px 0}
.tb-outils .pastille{width:20px;height:20px;border-radius:50%;border:2px solid rgba(255,255,255,.15)}
.tb-outils button.actif .pastille{border-color:#fff}
.tb-centre{position:relative;display:grid;place-items:center;padding:24px;background:radial-gradient(90% 80% at 50% 40%,#2a2f35,#14171b)}
.tb-cadre{position:relative;padding:14px;border-radius:6px;background:linear-gradient(#c9ced3,#9aa1a8);box-shadow:0 30px 60px -25px #000}
.tb-cadre canvas{display:block;background:#fbfbf9;cursor:crosshair;touch-action:none}
.tb-auget{position:absolute;left:10%;right:10%;bottom:-12px;height:12px;border-radius:0 0 4px 4px;background:linear-gradient(#aab1b7,#7d858c)}
.tb-droite{padding:16px;overflow:auto;border-left:1px solid rgba(255,255,255,.06);display:flex;flex-direction:column;gap:14px}
.tb-droite h4{margin:0 0 6px;font:500 11.5px Mono,monospace;color:#7d8892;letter-spacing:.06em}
.tb-tache{display:block;width:100%;text-align:left;border:1px solid rgba(255,255,255,.07);background:rgba(255,255,255,.02);border-radius:8px;color:#dfe4e8;padding:8px 10px;font:13px Instrument,sans-serif;margin-bottom:5px;cursor:grab}
.tb-tache small{display:block;color:#7d8892;font:11px Mono,monospace;margin-top:2px}
.tb-btn{border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);border-radius:8px;color:#dfe4e8;padding:7px 12px;font:12.5px Instrument,sans-serif}
.tb-ligne{display:flex;gap:6px;flex-wrap:wrap}
.tb-aide{font-size:12.5px;color:#8b96a0;line-height:1.5;margin:0}
.tb-saisie{position:absolute;z-index:3;background:rgba(255,255,255,.9);border:1px dashed #888;font:600 22px Instrument,sans-serif;padding:2px 6px;outline:0;min-width:120px}
`;document.head.appendChild(css);
const ic={stylo:'<path d="M4 20l4-1 11-11-3-3L5 16z"/>',surligneur:'<path d="M4 20h7M8 16l8-8 3 3-8 8H8z"/>',ligne:'<path d="M5 19L19 5"/>',fleche:'<path d="M5 19L19 5M11 5h8v8"/>',rect:'<rect x="4" y="6" width="16" height="12" rx="1"/>',cercle:'<circle cx="12" cy="12" r="8"/>',texte:'<path d="M5 6h14M12 6v13"/>',note:'<path d="M5 5h14v10l-4 4H5z"/><path d="M15 19v-4h4"/>',gomme:'<path d="M7 18l-3-3 9-9 6 6-6 6H7zM14 18h6"/>',annuler:'<path d="M9 7L4 12l5 5"/><path d="M4 12h10a6 6 0 010 12"/>',vider:'<path d="M5 7h14M9 7V5h6v2M7 7l1 13h8l1-13"/>'};
const svg=k=>`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ic[k]}</svg>`;
const COUL=[['#1d2430','Noir'],['#1f5fbf','Bleu'],['#c62f3a','Rouge'],['#1f8a4c','Vert'],['#e07a1f','Orange'],['#6b3fb5','Violet']];
const el=document.createElement('section');el.className='tb';
el.innerHTML=`<div class="tb-outils">${['stylo','surligneur','ligne','fleche','rect','cercle','texte','note','gomme'].map(k=>`<button data-o="${k}" title="${{stylo:'Feutre',surligneur:'Surligneur',ligne:'Ligne',fleche:'Flèche',rect:'Rectangle',cercle:'Cercle',texte:'Texte',note:'Note adhésive',gomme:'Gomme'}[k]}">${svg(k)}</button>`).join('')}<div class="sep"></div>${COUL.map(([c,n])=>`<button data-c="${c}" title="${n}"><span class="pastille" style="background:${c}"></span></button>`).join('')}<div class="sep"></div>${[2,5,10].map(w=>`<button data-w="${w}" title="Épaisseur ${w}"><span style="display:block;width:20px;height:${w}px;border-radius:4px;background:currentColor"></span></button>`).join('')}<div class="sep"></div><button data-a="annuler" title="Annuler">${svg('annuler')}</button><button data-a="vider" title="Tout effacer">${svg('vider')}</button></div>
<div class="tb-centre"><div class="tb-cadre"><canvas id="tb-c"></canvas><div class="tb-auget"></div></div></div>
<div class="tb-droite"><div class="tb-ligne"><button class="tb-btn" id="tb-fermer">Revenir à la salle</button><button class="tb-btn" id="tb-png">Télécharger l'image</button></div><div><h4>TÂCHES DU CADRAGE</h4><p class="tb-aide" style="margin-bottom:8px">Faites glisser une tâche sur le tableau pour l'afficher en note adhésive.</p><div id="tb-taches"></div></div><div><h4>NOTES</h4><p class="tb-aide">Double-cliquez une note pour la modifier, faites-la glisser pour la déplacer, gomme pour la retirer.</p></div></div>`;
document.body.appendChild(el);
const cv=el.querySelector('#tb-c');const g=cv.getContext('2d');
let d=null,outil='stylo',coul=COUL[0][0],ep=5,trace=null,deplace=null,ech=1;
const ok=()=>X.sauver();
function taille(){const zone=el.querySelector('.tb-centre');const W=zone.clientWidth-80,H=zone.clientHeight-80;ech=Math.min(W/BW,H/BH2);const dpr=devicePixelRatio||1;cv.style.width=BW*ech+'px';cv.style.height=BH2*ech+'px';cv.width=Math.round(BW*ech*dpr);cv.height=Math.round(BH2*ech*dpr);peindre()}
function peindre(){g.setTransform(1,0,0,1,0,0);peindreTableau(g,d,cv.width/BW);if(trace&&trace.f&&trace.p.length===4){g.save();g.scale(cv.width/BW,cv.width/BW);const tmp={traits:[trace],notes:[]};g.restore();peindreTableau(g,{traits:[...d.traits,trace],notes:d.notes},cv.width/BW)}}
function pt(e){const r=cv.getBoundingClientRect();return [(e.clientX-r.left)/r.width*BW,(e.clientY-r.top)/r.height*BH2]}
function noteEn(x,y){for(let i=d.notes.length-1;i>=0;i--){const n=d.notes[i];if(x>=n.x&&x<=n.x+190&&y>=n.y&&y<=n.y+150)return n}return null}
function proche(t,x,y){if(t.f==='rect'||t.f==='cercle'||t.f==='ligne'||t.f==='fleche'){const [a,b,c,e]=t.p;return x>=Math.min(a,c)-12&&x<=Math.max(a,c)+12&&y>=Math.min(b,e)-12&&y<=Math.max(b,e)+12}if(t.f==='texte')return Math.abs(x-t.p[0]-60)<80&&Math.abs(y-t.p[1]+10)<24;for(let i=0;i<t.p.length;i+=2)if(Math.hypot(t.p[i]-x,t.p[i+1]-y)<14)return true;return false}
cv.addEventListener('pointerdown',e=>{const [x,y]=pt(e);if(outil==='texte'||outil==='note')e.preventDefault();cv.setPointerCapture(e.pointerId);
 const n=noteEn(x,y);
 if(outil==='gomme'){if(n){d.notes.splice(d.notes.indexOf(n),1)}else{const i=d.traits.findIndex(t=>proche(t,x,y));if(i>=0)d.traits.splice(i,1)}trace={gomme:true};peindre();return}
 if(n&&outil!=='texte'){deplace={n,dx:x-n.x,dy:y-n.y};d.notes.splice(d.notes.indexOf(n),1);d.notes.push(n);return}
 if(outil==='note'){d.notes.push({x:x-95,y:y-75,t:'Nouvelle note',c:['jaune','rose','vert','bleu'][d.notes.length%4],r:(Math.random()*4-2).toFixed(1)});ok();peindre();editerNote(d.notes[d.notes.length-1]);return}
 if(outil==='texte'){saisirTexte(x,y);return}
 const f={ligne:'ligne',fleche:'fleche',rect:'rect',cercle:'cercle'}[outil];
 trace=f?{f,c:coul,w:ep,p:[x,y,x,y]}:{c:coul,w:outil==='surligneur'?ep*4:ep,o:outil==='surligneur'?.35:1,p:[x,y]}});
cv.addEventListener('pointermove',e=>{const [x,y]=pt(e);
 if(deplace){deplace.n.x=x-deplace.dx;deplace.n.y=y-deplace.dy;peindre();return}
 if(!trace)return;if(trace.gomme){const n=noteEn(x,y);if(n)d.notes.splice(d.notes.indexOf(n),1);const i=d.traits.findIndex(t=>proche(t,x,y));if(i>=0)d.traits.splice(i,1);peindre();return}
 if(trace.f){trace.p[2]=x;trace.p[3]=y}else{const l=trace.p.length;if(Math.hypot(trace.p[l-2]-x,trace.p[l-1]-y)>1.5)trace.p.push(Math.round(x*10)/10,Math.round(y*10)/10)}
 g.setTransform(1,0,0,1,0,0);peindreTableau(g,{traits:[...d.traits,trace],notes:d.notes},cv.width/BW)});
cv.addEventListener('pointerup',()=>{if(deplace){deplace=null;ok();return}if(trace&&!trace.gomme){d.traits.push(trace)}trace=null;ok();peindre()});
cv.addEventListener('dblclick',e=>{const [x,y]=pt(e);const n=noteEn(x,y);if(n)editerNote(n)});
function editerNote(n){const r=cv.getBoundingClientRect();const i=document.createElement('textarea');i.className='tb-saisie';i.value=n.t;Object.assign(i.style,{left:(n.x*ech+14)+'px',top:(n.y*ech+14)+'px',width:190*ech+'px',height:150*ech+'px',fontSize:Math.max(13,20*ech)+'px'});el.querySelector('.tb-cadre').appendChild(i);i.focus();i.select();const fin=()=>{n.t=i.value.trim()||n.t;i.remove();ok();peindre()};i.addEventListener('blur',fin);i.addEventListener('keydown',k=>{if(k.key==='Escape'||(k.key==='Enter'&&!k.shiftKey)){k.preventDefault();i.blur()}})}
function saisirTexte(x,y){const i=document.createElement('input');i.className='tb-saisie';i.style.left=(x*ech+14)+'px';i.style.top=(y*ech+14-20)+'px';i.style.color=coul;el.querySelector('.tb-cadre').appendChild(i);i.focus();requestAnimationFrame(()=>i.focus());const fin=()=>{const v=i.value.trim();i.remove();if(v){d.traits.push({f:'texte',c:coul,w:ep,p:[x,y],t:v});ok();peindre()}};i.addEventListener('blur',fin);i.addEventListener('keydown',k=>{if(k.key==='Enter'||k.key==='Escape'){k.preventDefault();i.blur()}})}
el.querySelector('.tb-outils').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.o){outil=b.dataset.o;el.querySelectorAll('[data-o]').forEach(x=>x.classList.toggle('actif',x===b))}
 if(b.dataset.c){coul=b.dataset.c;el.querySelectorAll('[data-c]').forEach(x=>x.classList.toggle('actif',x===b));if(outil==='gomme'||outil==='note'){outil='stylo';el.querySelectorAll('[data-o]').forEach(x=>x.classList.toggle('actif',x.dataset.o==='stylo'))}}
 if(b.dataset.w){ep=+b.dataset.w;el.querySelectorAll('[data-w]').forEach(x=>x.classList.toggle('actif',x===b))}
 if(b.dataset.a==='annuler'){d.traits.pop();ok();peindre()}
 if(b.dataset.a==='vider'){if(d.traits.length||d.notes.length){d._avant={traits:[...d.traits],notes:[...d.notes]};d.traits=[];d.notes=[];X.toast('Tableau effacé, Annuler le rétablit');ok();peindre()}}
 if(b.dataset.a==='annuler'&&d._avant&&!d.traits.length&&!d.notes.length){d.traits=d._avant.traits;d.notes=d._avant.notes;delete d._avant;ok();peindre()}});
function listeTaches(){const T=X.taches();el.querySelector('#tb-taches').innerHTML=T.map((t,i)=>`<div class="tb-tache" draggable="true" data-t="${i}">${X.esc(t.nom)}<small>${X.esc(t.qui)}, ${X.esc(t.quand)}</small></div>`).join('')||'<p class="tb-aide">Aucune tâche dans le cadrage.</p>'}
el.querySelector('#tb-taches').addEventListener('dragstart',e=>{const q=e.target.closest('[data-t]');if(q)e.dataTransfer.setData('text/plain','tache:'+q.dataset.t)});
cv.addEventListener('dragover',e=>e.preventDefault());
cv.addEventListener('drop',e=>{e.preventDefault();const v=e.dataTransfer.getData('text/plain');if(!v.startsWith('tache:'))return;const t=X.taches()[+v.slice(6)];if(!t)return;const [x,y]=pt(e);d.notes.push({x:x-95,y:y-75,t:t.nom,s:t.qui+', '+t.quand,c:['jaune','rose','vert','bleu'][d.notes.length%4],r:(Math.random()*4-2).toFixed(1)});ok();peindre()});
el.querySelector('#tb-fermer').addEventListener('click',fermer);
el.querySelector('#tb-png').addEventListener('click',()=>{const c=document.createElement('canvas');c.width=BW;c.height=BH2;peindreTableau(c.getContext('2d'),d,1);const a=document.createElement('a');a.href=c.toDataURL('image/png');a.download='Tableau_'+(X.nomEquipe()||'equipe').replace(/[^\w-]+/g,'_')+'.png';a.click()});
function ouvrir(data){d=data;d.traits=d.traits||[];d.notes=d.notes||[];el.classList.add('ouvert');el.querySelector('[data-o="stylo"]').classList.add('actif');el.querySelector(`[data-c="${coul}"]`).classList.add('actif');el.querySelector(`[data-w="${ep}"]`).classList.add('actif');listeTaches();requestAnimationFrame(taille)}
function fermer(){el.classList.remove('ouvert');X.fermeture&&X.fermeture()}
window.addEventListener('resize',()=>{if(el.classList.contains('ouvert'))taille()});
return {ouvrir,fermer,ouvert:()=>el.classList.contains('ouvert')};
}
