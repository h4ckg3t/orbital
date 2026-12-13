import {REFS,CPUS,RAM,DISQUES,RAIDS,NICS,GPUS,ALIMS,refsPour,cfgDefaut,bilan,fmtTo,REF_DEFAUT} from './materiel.js';
export function configurateur(X){
const {esc,fmtE}=X;
const css=document.createElement('style');css.textContent=`
.cf{position:fixed;inset:76px 14px 14px 14px;z-index:32;display:none;flex-direction:column;border-radius:14px;overflow:hidden;background:radial-gradient(120% 90% at 20% 0%,#161b21 0%,#0b0e11 60%,#08090b 100%);border:1px solid rgba(255,255,255,.1);box-shadow:0 40px 90px -30px rgba(0,0,0,.9);font-family:Instrument,sans-serif;color:#dfe4e8}
.cf.ouvert{display:flex}
.cf-tete{display:flex;align-items:center;gap:14px;height:56px;padding:0 12px 0 20px;border-bottom:1px solid rgba(255,255,255,.07);background:linear-gradient(#171c21,#12161a)}
.cf-tete h3{margin:0;font-weight:600;font-size:16px}
.cf-tete .m{color:#8b96a0;font-size:13px}
.cf-tete .esp{flex:1}
.cf-tete button{border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);border-radius:8px;color:#cfd6dc;padding:7px 13px;font:13px Instrument,sans-serif}
.cf-tete button.plein{background:#dfe9f1;color:#0b0e11;border-color:#dfe9f1;font-weight:600}
.cf-corps{flex:1;display:grid;grid-template-columns:minmax(520px,1.25fr) minmax(360px,1fr);gap:34px;padding:22px 28px;overflow:auto;min-height:0;align-items:start}
.cf-modeles{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:22px}
.cf-mod{text-align:left;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.025);border-radius:10px;padding:12px 14px;color:#cfd6dc;font:13px Instrument,sans-serif}
.cf-mod b{display:block;font-weight:600;color:#eef1f3;font-size:14px;margin:2px 0}
.cf-mod small{color:#7d8892;font:11.5px Mono,monospace}
.cf-mod.actif{border-color:#9ad6ff;background:rgba(154,214,255,.07)}
.cf-sec{padding:14px 0;border-top:1px solid rgba(255,255,255,.06)}
.cf-sec h4{margin:0 0 4px;font:500 11.5px Mono,monospace;color:#7d8892;letter-spacing:.06em;text-transform:uppercase}
.cf-sec p{margin:0 0 10px;color:#8b96a0;font-size:12.5px;line-height:1.45}
.cf-rang{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
.cf select{background:#0e1215;border:1px solid rgba(255,255,255,.14);color:#e6eaee;border-radius:8px;padding:7px 10px;font:13px Instrument,sans-serif;min-width:260px}
.cf-pas{display:inline-flex;align-items:center;border:1px solid rgba(255,255,255,.14);border-radius:8px;overflow:hidden}
.cf-pas button{width:30px;height:32px;border:0;background:rgba(255,255,255,.05);color:#e6eaee;font:15px Instrument,sans-serif}
.cf-pas b{min-width:38px;text-align:center;font:500 13px Mono,monospace}
.cf-coche{display:flex;gap:9px;align-items:center;font-size:13px;color:#cfd6dc}
.cf-res{position:sticky;top:0;border:1px solid rgba(255,255,255,.08);border-radius:12px;padding:18px 20px;background:rgba(10,13,16,.7)}
.cf-res .prix{font:600 30px Instrument,sans-serif;color:#eef1f3;margin:2px 0}
.cf-res .delta{font:12.5px Mono,monospace;color:#8b96a0}
.cf-chiffres{display:grid;grid-template-columns:1fr 1fr;gap:12px 18px;margin:16px 0}
.cf-chiffres div span{display:block;color:#7d8892;font-size:12px}
.cf-chiffres div b{font:500 15px Mono,monospace;color:#e6eaee}
.cf-l{display:flex;justify-content:space-between;gap:14px;padding:6px 0;border-top:1px solid rgba(255,255,255,.05);font-size:12.5px}
.cf-l span{color:#8b96a0}.cf-l b{font-weight:500;text-align:right;color:#dfe4e8}
.cf-al{margin:10px 0 0;padding:0;list-style:none}
.cf-al li{font-size:12.5px;padding:5px 0;color:#ffb3bb}
.cf-al li.c{color:#f2cd7c}
.cf-al li.ok{color:#8fe0b8}
`;document.head.appendChild(css);
const el=document.createElement('div');el.className='cf';document.body.appendChild(el);
let id=null,e=null,ref=null,cfg=null;
const pas=(k,v,min,max,st=1)=>`<span class="cf-pas"><button data-pas="${k}" data-d="${-st}" data-min="${min}" data-max="${max}">−</button><b>${v}</b><button data-pas="${k}" data-d="${st}" data-min="${min}" data-max="${max}">+</button></span>`;
const sel=(k,T,v,filtre)=>`<select data-k="${k}">${Object.entries(T).filter(([kk,o])=>!filtre||filtre(kk,o)).map(([kk,o])=>`<option value="${kk}"${kk===v?' selected':''}>${esc(o.nom)}${o.prix&&X.prix()?', '+fmtE(o.prix):''}</option>`).join('')}</select>`;
function rendre(){const r=REFS[ref];const b=bilan({m:e.m,ref,cfg},e.m);const ancien=X.prixEq(e);const reste=X.reste()+ancien-b.prix;
 const mods=refsPour(e.m).map(k=>{const R=REFS[k];const p=bilan({m:e.m,ref:k,cfg:R.type===r.type?cfg:null},e.m).prix;return `<button class="cf-mod${k===ref?' actif':''}" data-ref="${k}"><small>${esc(R.marque)}</small><b>${esc(R.nom)}</b>${X.prix()?`<small>${fmtE(p)}</small>`:''}</button>`}).join('');
 let f='';const c=cfg;
 if(r.type==='serveur'){f+=`<div class="cf-sec"><h4>Processeurs</h4><p>Le nombre de cœurs fixe combien de services et de machines virtuelles le serveur porte. Le TDP est la chaleur que le processeur dégage à pleine charge.</p><div class="cf-rang">${sel('cpu',Object.fromEntries(Object.entries(CPUS).map(([k,o])=>[k,{...o,nom:`${o.nom}, ${o.coeurs} cœurs, ${o.ghz} GHz, ${o.tdp} W`}])),c.cpu)}${pas('ncpu',c.ncpu,1,r.sockets)}</div></div>`;
  f+=`<div class="cf-sec"><h4>Mémoire</h4><p>Huit canaux par processeur. Remplir tous les canaux donne la pleine bande passante, utile pour une base de données.</p><div class="cf-rang">${sel('ram',RAM,c.ram)}${pas('nram',c.nram,1,r.dimm)}</div></div>`;
  f+=`<div class="cf-sec"><h4>Disques, ${r.baies} baies en façade, ${esc(r.ff)}</h4><p>Les SSD NVMe répondent le plus vite, les disques mécaniques coûtent le moins par téraoctet.</p><div class="cf-rang">${sel('disque',DISQUES,c.disque)}${pas('ndisques',c.ndisques,0,r.baies)}</div></div>`;
  f+=`<div class="cf-sec"><h4>Protection des disques</h4><p>Le RAID répartit les données sur plusieurs disques pour survivre à une panne. Il ne remplace pas une sauvegarde.</p><div class="cf-rang">${sel('raid',RAIDS,c.raid)}<label class="cf-coche"><input type="checkbox" data-c="ctrl"${c.ctrl?' checked':''}> Contrôleur ${esc(r.raid[0])}${X.prix()?', '+fmtE(r.raid[1]):''}</label></div></div>`;
  f+=`<div class="cf-sec"><h4>Réseau</h4><div class="cf-rang">${sel('nic',NICS,c.nic)}</div></div>`;
  f+=`<div class="cf-sec"><h4>Cartes graphiques, ${r.gpu} au plus</h4><p>Pour l'apprentissage automatique et l'inférence des modèles côté Data.</p><div class="cf-rang">${sel('gpu',GPUS,c.gpu)}${pas('ngpu',c.ngpu,0,r.gpu)}</div></div>`;
  f+=`<div class="cf-sec"><h4>Alimentations</h4><p>Deux alimentations branchées sur deux voies électriques A et B. Chacune doit pouvoir porter seule tout le serveur.</p><div class="cf-rang">${sel('alim',ALIMS,c.alim)}${pas('nalim',c.nalim,1,2)}</div></div>`;
  f+=`<div class="cf-sec"><h4>Administration et refroidissement</h4><div class="cf-rang" style="flex-direction:column;align-items:flex-start;gap:8px"><label class="cf-coche"><input type="checkbox" data-c="lic"${c.lic?' checked':''}> Licence ${esc(r.lic[0])} pour ${esc(r.gestion)}${X.prix()?', '+fmtE(r.lic[1]):''}</label><label class="cf-coche"><input type="checkbox" data-c="dlc"${c.dlc?' checked':''}> Refroidissement liquide direct, ${esc(r.dlc)}${X.prix()?', '+fmtE(1200):''}</label></div></div>`}
 else if(r.type==='stockage'){f+=`<div class="cf-sec"><h4>Disques, ${r.baies} baies, ${esc(r.ff)}</h4><div class="cf-rang">${sel('disque',DISQUES,c.disque)}${pas('ndisques',c.ndisques,2,r.baies)}</div></div><div class="cf-sec"><h4>Protection</h4><div class="cf-rang">${sel('raid',RAIDS,c.raid)}</div></div><div class="cf-sec"><h4>Contrôleurs</h4><p>Deux contrôleurs actifs ensemble, chacun relié à un commutateur différent.</p><div class="cf-rang">${pas('nctrl',c.nctrl,1,2)}</div></div>`}
 else f+=`<div class="cf-sec"><h4>Caractéristiques</h4><p>${esc(r.detail||'')}</p></div>`;
 const ch=(a,v)=>`<div><span>${a}</span><b>${v}</b></div>`;
 const res=`<div class="cf-res"><span style="color:#7d8892;font-size:12px">${esc(r.marque)} ${esc(r.nom)}</span>${X.prix()?`<div class="prix">${fmtE(b.prix)}</div><div class="delta">${b.prix>=ancien?'+':''}${fmtE(b.prix-ancien)} sur le projet, il resterait ${fmtE(reste)}</div>`:`<div class="prix">${b.w} W</div><div class="delta">puissance typique à la prise</div>`}
  <div class="cf-chiffres">${ch('Puissance typique',b.w+' W')}${ch('Puissance maximale',b.wMax+' W')}${ch('Chaleur',b.btu.toLocaleString('fr-FR')+' BTU par heure')}${ch('Vers le liquide',b.liquide?b.liquide+' W':'aucune')}${ch('Poids',Math.round(b.poids)+' kg')}${b.coeurs?ch('Cœurs',b.coeurs):''}${b.go?ch('Mémoire',b.go+' Go'):''}${b.utile!==undefined?ch('Stockage utile',fmtTo(b.utile)):''}${b.iops?ch('Lectures par seconde',b.iops.toLocaleString('fr-FR')):''}${b.penalite?ch('Pénalité en écriture','x '+b.penalite):''}</div>
  ${(b.lignes||[]).map(([a,v])=>`<div class="cf-l"><span>${a}</span><b>${esc(v)}</b></div>`).join('')}
  <ul class="cf-al">${b.alertes.map(a=>`<li>${esc(a)}</li>`).join('')}${b.conseils.map(a=>`<li class="c">${esc(a)}</li>`).join('')}${!b.alertes.length&&!b.conseils.length?'<li class="ok">Configuration cohérente</li>':''}${reste<0&&X.prix()?'<li>Budget du projet dépassé</li>':''}</ul></div>`;
 el.innerHTML=`<div class="cf-tete"><h3>${esc(e.nom)}</h3><span class="m">${esc(X.place(e))}</span><span class="esp"></span><button data-a="annuler">Annuler</button><button class="plein" data-a="ok"${b.alertes.length||(reste<0&&X.prix())?' disabled style="opacity:.45"':''}>Commander cette configuration</button></div><div class="cf-corps"><div><div class="cf-modeles">${mods}</div>${f}</div>${res}</div>`}
el.addEventListener('click',ev=>{const t=ev.target.closest('button');if(!t)return;
 if(t.dataset.ref){const nr=t.dataset.ref;if(REFS[nr].type!==REFS[ref].type)cfg=cfgDefaut(nr,e.m);ref=nr;rendre();return}
 if(t.dataset.pas){const k=t.dataset.pas;cfg[k]=Math.max(+t.dataset.min,Math.min(+t.dataset.max,cfg[k]+ +t.dataset.d));if(k==='ngpu'&&cfg.ngpu>0&&cfg.gpu==='aucun')cfg.gpu='l4';if(k==='ngpu'&&cfg.ngpu===0)cfg.gpu='aucun';rendre();return}
 if(t.dataset.a==='annuler'){fermer();return}
 if(t.dataset.a==='ok'){X.appliquer(id,ref,cfg);fermer()}});
el.addEventListener('change',ev=>{const t=ev.target;if(t.dataset.k){cfg[t.dataset.k]=t.value;if(t.dataset.k==='gpu')cfg.ngpu=t.value==='aucun'?0:Math.max(1,cfg.ngpu);if(t.dataset.k==='raid'&&t.value==='raid1')cfg.ndisques=2;rendre()}if(t.dataset.c){cfg[t.dataset.c]=t.checked;rendre()}});
function ouvrir(i){id=i;e=X.objets[i].e;ref=e.ref||REF_DEFAUT[e.m];cfg=Object.assign(cfgDefaut(ref,e.m)||{},JSON.parse(JSON.stringify(e.cfg||{})));rendre();el.classList.add('ouvert')}
function fermer(){el.classList.remove('ouvert');id=null;X.ferme&&X.ferme()}
return {ouvrir,fermer,get ouvert(){return el.classList.contains('ouvert')}}}
