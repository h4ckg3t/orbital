export const REFS={
 r670:{m:['serveur1','bastion'],type:'serveur',marque:'Dell',nom:'PowerEdge R670',u:1,base:4200,wBase:105,baies:10,ff:'2,5 pouces',dimm:32,sockets:2,gpu:1,gestion:'iDRAC 10',lic:['iDRAC Enterprise',380],raid:['PERC H965i',950],dlc:'kit de refroidissement liquide direct Dell',poids:18},
 dl360:{m:['serveur1','bastion'],type:'serveur',marque:'HPE',nom:'ProLiant DL360 Gen12',u:1,base:4350,wBase:110,baies:10,ff:'2,5 pouces',dimm:32,sockets:2,gpu:1,gestion:'iLO 7',lic:['iLO Advanced',420],raid:['MR416i-o',980],dlc:'refroidissement liquide direct HPE',poids:19},
 sr630:{m:['serveur1','bastion'],type:'serveur',marque:'Lenovo',nom:'ThinkSystem SR630 V4',u:1,base:4100,wBase:100,baies:10,ff:'2,5 pouces',dimm:32,sockets:2,gpu:1,gestion:'XClarity Controller 3',lic:['XClarity Controller Premier',360],raid:['RAID 940-16i',920],dlc:'module Neptune Core',poids:18},
 r770:{m:['serveur'],type:'serveur',marque:'Dell',nom:'PowerEdge R770',u:2,base:5400,wBase:150,baies:12,ff:'3,5 ou 2,5 pouces',dimm:32,sockets:2,gpu:2,gestion:'iDRAC 10',lic:['iDRAC Enterprise',380],raid:['PERC H965i',950],dlc:'kit de refroidissement liquide direct Dell',poids:28},
 dl380:{m:['serveur'],type:'serveur',marque:'HPE',nom:'ProLiant DL380 Gen12',u:2,base:5550,wBase:155,baies:12,ff:'3,5 ou 2,5 pouces',dimm:32,sockets:2,gpu:3,gestion:'iLO 7',lic:['iLO Advanced',420],raid:['MR416i-o',980],dlc:'refroidissement liquide direct HPE',poids:29},
 sr650:{m:['serveur'],type:'serveur',marque:'Lenovo',nom:'ThinkSystem SR650 V4',u:2,base:5300,wBase:145,baies:12,ff:'3,5 ou 2,5 pouces',dimm:32,sockets:2,gpu:3,gestion:'XClarity Controller 3',lic:['XClarity Controller Premier',360],raid:['RAID 940-16i',920],dlc:'module Neptune Core',poids:28},
 me5012:{m:['stockage'],type:'stockage',marque:'Dell',nom:'PowerVault ME5012',u:2,base:11800,wBase:180,baies:12,ff:'3,5 pouces',ctrl:2,poids:30,hote:'iSCSI 25 GbE ou Fibre Channel 32 Gb'},
 msa2070:{m:['stockage'],type:'stockage',marque:'HPE',nom:'MSA 2070 LFF',u:2,base:11200,wBase:175,baies:12,ff:'3,5 pouces',ctrl:2,poids:29,hote:'iSCSI 25 GbE ou Fibre Channel 32 Gb'},
 c9300:{m:['commut'],type:'reseau',marque:'Cisco',nom:'Catalyst 9300 24 ports',u:1,prix:6900,w:150,detail:'24 ports 1 Gb, liens montants 10 Gb, empilable',poids:8},
 cx6300:{m:['commut'],type:'reseau',marque:'HPE Aruba',nom:'CX 6300M 24 ports',u:1,prix:5400,w:120,detail:'24 ports 1 Gb, 4 ports SFP 50 Gb, empilable',poids:7},
 fg200g:{m:['parefeu'],type:'reseau',marque:'Fortinet',nom:'FortiGate 200G',u:1,prix:8900,w:145,detail:'pare-feu nouvelle génération, inspection 7 Gbit/s, VPN IPsec 36 Gbit/s, alimentations doublées',poids:7},
 srt6k:{m:['onduleur'],type:'onduleur',marque:'APC',nom:'Smart-UPS SRT 6000 RM',prix:5600,kva:6,cap:6000,wh:960,rendement:.94,detail:'en ligne double conversion, batteries remplaçables à chaud',poids:60},
 eaton9px:{m:['onduleur'],type:'onduleur',marque:'Eaton',nom:'9PX 6000i RT3U',prix:5100,kva:6,cap:6000,wh:900,rendement:.95,detail:'en ligne double conversion, carte réseau incluse',poids:57},
 srt192:{m:['batterie'],type:'batterie',marque:'APC',nom:'SRT192RMBP',u:3,prix:1950,wh:1920,detail:'module de batteries 192 V pour SRT 5 et 6 kVA',poids:91},
 ebm9px:{m:['batterie'],type:'batterie',marque:'Eaton',nom:'9PX EBM 180V RT3U',u:3,prix:1750,wh:1700,detail:'module de batteries pour 9PX 5 et 6 kVA',poids:80},
 cl3800:{m:['kvm'],type:'admin',marque:'ATEN',nom:'CL3800 console 19 pouces',u:1,prix:1900,w:40,detail:'écran, clavier et pavé tactile repliables',poids:16},
 lto9:{m:['bandes'],type:'sauvegarde',marque:'HPE',nom:'StoreEver MSL3040 LTO-9',u:3,prix:16500,w:110,detail:'bibliothèque de bandes, 40 emplacements, 18 To natifs par cartouche',poids:35,cartouches:40,toCart:18}
};
export const CPUS={
 x6517p:{nom:'Xeon 6517P',coeurs:16,ghz:'3,2',tdp:190,prix:1250},
 x6737p:{nom:'Xeon 6737P',coeurs:32,ghz:'2,9',tdp:270,prix:4100},
 x6747p:{nom:'Xeon 6747P',coeurs:48,ghz:'2,7',tdp:330,prix:6900},
 x6767p:{nom:'Xeon 6767P',coeurs:64,ghz:'2,4',tdp:350,prix:9600}
};
export const RAM={r16:{nom:'16 Go DDR5 6400',go:16,w:4,prix:190},r32:{nom:'32 Go DDR5 6400',go:32,w:5,prix:330},r64:{nom:'64 Go DDR5 6400',go:64,w:6,prix:640},r128:{nom:'128 Go DDR5 6400',go:128,w:8,prix:1650}};
export const DISQUES={
 ssd960:{nom:'SSD SATA 960 Go, lecture intensive',to:.96,w:3,iops:65000,prix:280,ff:'2,5'},
 ssd384:{nom:'SSD SAS 3,84 To, usage mixte',to:3.84,w:7,iops:180000,prix:1150,ff:'2,5'},
 nvme768:{nom:'SSD NVMe 7,68 To',to:7.68,w:14,iops:800000,prix:1550,ff:'2,5'},
 sas24:{nom:'Disque SAS 2,4 To 10 000 tr',to:2.4,w:8,iops:200,prix:390,ff:'2,5'},
 nl12:{nom:'Disque NL SAS 12 To 7 200 tr',to:12,w:9,iops:120,prix:430,ff:'3,5'},
 nl20:{nom:'Disque NL SAS 20 To 7 200 tr',to:20,w:10,iops:130,prix:680,ff:'3,5'}
};
export const RAIDS={aucun:{nom:'Aucun, disques indépendants',min:1},raid1:{nom:'RAID 1, miroir',min:2,max:2},raid5:{nom:'RAID 5, une parité',min:3},raid6:{nom:'RAID 6, double parité',min:4},raid10:{nom:'RAID 10, miroirs agrégés',min:4,pair:true}};
export const NICS={aucune:{nom:'Ports intégrés seulement, 2 x 1 Gb',w:0,prix:0},b57416:{nom:'Broadcom 57416, 2 x 10GBASE-T',w:10,prix:360},b57414:{nom:'Broadcom 57414, 2 x 25 GbE SFP28',w:12,prix:560},cx6dx:{nom:'NVIDIA ConnectX-6 Dx, 2 x 100 GbE',w:22,prix:1650}};
export const GPUS={aucun:{nom:'Aucune',w:0,prix:0,go:0},l4:{nom:'NVIDIA L4, 24 Go',w:72,prix:3100,go:24},l40s:{nom:'NVIDIA L40S, 48 Go',w:350,prix:9800,go:48,u2:true}};
export const ALIMS={a800:{nom:'800 W Titanium',w:800,prix:210},a1400:{nom:'1 400 W Platinum',w:1400,prix:290},a1800:{nom:'1 800 W Titanium',w:1800,prix:420}};
export const GROUPES={0:['Aucun',0],40:['Kohler SDMO, 40 kVA',22000],60:['Kohler SDMO, 60 kVA',28000],100:['Kohler SDMO, 100 kVA',39000]};
export const CUVES={8:['Cuve de 8 heures à 75 % de charge',0],24:['Cuve de 24 heures à 75 % de charge',3500]};
export const PRIX_ATS=4800,PRIX_DLC=1200;
export const REF_DEFAUT={serveur1:'r670',bastion:'r670',serveur:'r770',stockage:'me5012',commut:'c9300',parefeu:'fg200g',onduleur:'srt6k',batterie:'srt192',kvm:'cl3800',bandes:'lto9'};
export function refsPour(m){return Object.entries(REFS).filter(([k,r])=>r.m.includes(m)).map(([k])=>k)}
export function cfgDefaut(ref,m){const r=REFS[ref];if(!r)return null;
 if(r.type==='serveur'){const petit=m==='bastion';const un=m==='serveur1';return {cpu:petit?'x6517p':'x6737p',ncpu:petit||un?1:2,ram:petit?'r16':'r32',nram:petit||un?8:16,disque:'ssd960',ndisques:2,raid:'raid1',ctrl:true,nic:petit?'aucune':'b57414',gpu:'aucun',ngpu:0,alim:petit?'a800':'a1400',nalim:2,lic:!petit,dlc:false}}
 if(r.type==='stockage')return {disque:'nl12',ndisques:12,raid:'raid6',nctrl:2};
 return {}}
function utileRaid(raid,n,to){if(raid==='raid1'||raid==='raid10')return n/2*to;if(raid==='raid5')return (n-1)*to;if(raid==='raid6')return (n-2)*to;return n*to}
const PENALITE={aucun:1,raid1:2,raid10:2,raid5:4,raid6:6};
export function bilan(e,m){const ref=e.ref||REF_DEFAUT[m||e.m];const r=REFS[ref];if(!r)return null;const out={ref,r,alertes:[],conseils:[],lignes:[]};
 if(r.type==='serveur'){const c=Object.assign(cfgDefaut(ref,e.m),e.cfg||{});out.c=c;const C=CPUS[c.cpu],R=RAM[c.ram],D=DISQUES[c.disque],N=NICS[c.nic],G=GPUS[c.gpu],A=ALIMS[c.alim];
  const prix=r.base+C.prix*c.ncpu+R.prix*c.nram+D.prix*c.ndisques+(c.ctrl?r.raid[1]:0)+N.prix+G.prix*c.ngpu+A.prix*c.nalim+(c.lic?r.lic[1]:0)+(c.dlc?PRIX_DLC:0);
  const ventil=r.wBase*(c.dlc?.65:1);const puceTyp=C.tdp*c.ncpu*.62+G.w*c.ngpu*.7,puceMax=C.tdp*c.ncpu+G.w*c.ngpu;const reste=R.w*c.nram+D.w*c.ndisques+(c.ctrl?15:0)+N.w;
  const w=Math.round((ventil+puceTyp+reste)/.95),wMax=Math.round((r.wBase+puceMax+reste)/.94);const liquide=c.dlc?Math.round(puceTyp*.8):0;
  Object.assign(out,{prix,w,wMax,liquide,air:w-liquide,btu:Math.round(w*3.412),poids:r.poids+c.ndisques*.4+c.ngpu*1.2,coeurs:C.coeurs*c.ncpu,go:R.go*c.nram,brut:D.to*c.ndisques,utile:utileRaid(c.raid,c.ndisques,D.to),iops:Math.round(D.iops*c.ndisques/(c.raid==='aucun'?1:1)),penalite:PENALITE[c.raid]});
  const capAlim=c.nalim>=2?A.w:A.w;if(wMax>capAlim)out.alertes.push(`Puissance maximale ${wMax} W au-dessus d'une alimentation de ${A.w} W${c.nalim>=2?', la redondance est perdue':''}`);
  if(c.nalim<2)out.alertes.push('Une seule alimentation, la panne de celle-ci ou de sa voie électrique arrête le serveur');
  if(c.ncpu>r.sockets)out.alertes.push('Plus de processeurs que de supports');
  if(c.nram>r.dimm)out.alertes.push(`${r.dimm} emplacements mémoire au plus`);
  if(c.nram<8*c.ncpu)out.conseils.push(`Mémoire sur ${c.nram} canaux pour ${8*c.ncpu} disponibles, la bande passante mémoire est réduite`);else if(c.nram!==8*c.ncpu&&c.nram!==16*c.ncpu)out.conseils.push(`${c.nram} barrettes ne se répartissent pas également sur les ${8*c.ncpu} canaux, prendre ${8*c.ncpu} ou ${16*c.ncpu} barrettes`);
  if(c.ndisques>r.baies)out.alertes.push(`${r.baies} baies de disques au plus`);
  if(D.ff==='3,5'&&r.u===1)out.alertes.push('Les disques 3,5 pouces ne rentrent pas dans un serveur 1U');
  const RR=RAIDS[c.raid];if(c.ndisques<RR.min)out.alertes.push(`${RR.nom} demande au moins ${RR.min} disques`);if(RR.max&&c.ndisques>RR.max)out.alertes.push(`${RR.nom} se fait sur ${RR.max} disques`);if(RR.pair&&c.ndisques%2)out.alertes.push(`${RR.nom} demande un nombre pair de disques`);
  if(c.raid!=='aucun'&&!c.ctrl)out.conseils.push('RAID logiciel sans contrôleur, la reconstruction charge les processeurs');
  if(c.raid==='aucun'&&c.ndisques>1)out.conseils.push('Aucune redondance, un disque en panne fait perdre ses données');
  if(c.ngpu>r.gpu)out.alertes.push(`${r.gpu} carte${r.gpu>1?'s':''} graphique${r.gpu>1?'s':''} au plus dans ce châssis`);if(G.u2&&r.u===1&&c.ngpu)out.alertes.push(`La ${G.nom} demande un châssis 2U`);
  if(!c.lic)out.conseils.push(`Sans licence ${r.lic[0]}, pas de console distante ni d'alertes du matériel`);
  out.lignes=[['Processeurs',`${c.ncpu} x ${C.nom}, ${C.coeurs*c.ncpu} cœurs`],['Mémoire',`${c.nram} x ${R.nom}, ${R.go*c.nram} Go`],['Disques',`${c.ndisques} x ${D.nom}`],['Stockage',`${fmtTo(out.brut)} bruts, ${fmtTo(out.utile)} utiles en ${RAIDS[c.raid].nom}`],['Contrôleur',c.ctrl?r.raid[0]:'aucun, RAID logiciel'],['Réseau',N.nom],['Cartes graphiques',c.ngpu?`${c.ngpu} x ${G.nom}`:'aucune'],['Alimentations',`${c.nalim} x ${A.nom}`],['Gestion à distance',`${r.gestion}${c.lic?', '+r.lic[0]:''}`],['Refroidissement',c.dlc?r.dlc:'par air']];
  return out}
 if(r.type==='stockage'){const c=Object.assign(cfgDefaut(ref,e.m),e.cfg||{});out.c=c;const D=DISQUES[c.disque];
  const prix=r.base+D.prix*c.ndisques+(c.nctrl<2?-2400:0);const w=Math.round((r.wBase*(c.nctrl<2?.7:1)+D.w*c.ndisques)/.94);
  Object.assign(out,{prix,w,wMax:Math.round(w*1.25),liquide:0,air:w,btu:Math.round(w*3.412),poids:r.poids+c.ndisques*.7,brut:D.to*c.ndisques,utile:utileRaid(c.raid,c.ndisques,D.to),iops:D.iops*c.ndisques,penalite:PENALITE[c.raid]});
  const RR=RAIDS[c.raid];if(c.ndisques<RR.min)out.alertes.push(`${RR.nom} demande au moins ${RR.min} disques`);if(RR.pair&&c.ndisques%2)out.alertes.push(`${RR.nom} demande un nombre pair de disques`);
  if(c.nctrl<2)out.alertes.push('Un seul contrôleur, sa panne coupe l\'accès aux données');if(c.raid==='raid5'&&D.to>=12)out.conseils.push('RAID 5 sur de gros disques, une seconde panne pendant la reconstruction perd tout');
  out.lignes=[['Disques',`${c.ndisques} x ${D.nom}`],['Stockage',`${fmtTo(out.brut)} bruts, ${fmtTo(out.utile)} utiles en ${RR.nom}`],['Contrôleurs',`${c.nctrl}, actifs ensemble`],['Raccordement',r.hote]];return out}
 const w=r.w||0;Object.assign(out,{prix:r.prix,w,wMax:w,liquide:0,air:w,btu:Math.round(w*3.412),poids:r.poids});
 if(r.type==='sauvegarde'){out.brut=r.cartouches*r.toCart;out.lignes=[['Capacité',`${r.cartouches} cartouches de ${r.toCart} To, ${fmtTo(out.brut)} natifs`]]}
 return out}
export function fmtTo(t){return t>=1?(Math.round(t*10)/10).toString().replace('.',',')+' To':Math.round(t*1000)+' Go'}
export function autonomie(wh,charge,cap){if(!charge)return 999;const k=charge/cap>.6?.82:charge/cap>.3?.9:.97;return Math.max(0,Math.round(wh*.92*k*60/charge))}
