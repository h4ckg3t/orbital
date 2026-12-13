export function consoles(X){
const {objets,regles,esc,toast,lire,garder}=X;
const pause=ms=>new Promise(r=>setTimeout(r,ms));
const OUTILS={"LISEZ_MOI.txt": "OUTILS PYTHON DE LA SALLE SERVEUR\n\nCe dossier accueille les outils écrits par votre équipe. Un outil tourne\nsur ce serveur, avec son adresse, sa zone et les règles du pare-feu. Une\nrequête vers la base suit le même chemin que psql, câbles, pare-feu\ncentral, pare-feu local et pg_hba.conf compris. Un outil qui marche sur\nun serveur peut donc échouer sur un autre, et c'est voulu.\n\nÉcrire et lancer\n  nano sonde.py               ouvre l'éditeur, Ctrl O enregistre, Ctrl X quitte\n  python3 exemple.py          lance un script\n  python3                     ouvre l'interpréteur interactif, exit() pour sortir\n  nohup python3 sonde.py &    lance un script en arrière-plan, sorties dans nohup.out\n  ps                          liste les scripts en cours sur ce serveur\n  kill 4242                   arrête le script de numéro 4242\n  Ctrl C                      interrompt le script au premier plan\n\nLe module orbital\n  import orbital\n\n  orbital.serveur()\n      Dictionnaire du serveur courant, clés nom, ip, zone et role.\n\n  orbital.serveurs()\n      Liste des serveurs en service dans la salle, mêmes clés.\n\n  await orbital.requete(sql, compte, hote=None)\n      Envoie une requête SQL à la base PostgreSQL avec le compte donné.\n      Rend une liste de dictionnaires, un par ligne de résultat.\n      Lève ConnectionError si le réseau ou pg_hba.conf refuse la connexion.\n      Lève orbital.ErreurBase si PostgreSQL refuse la requête.\n\n  await orbital.port_ouvert(hote, port)\n      Rend True si le port répond depuis ce serveur, sinon False.\n\n  orbital.publier(titre, texte)\n      Affiche un message sur les écrans de supervision de la salle.\n\nLes fonctions précédées de await attendent une réponse du réseau. On les\nappelle dans une fonction déclarée avec async def, elle-même lancée par\nasyncio.run(main()), comme dans exemple.py.\n\nComptes de la base\n  app_ingestion    ajoute des mesures, lit la liste des satellites\n  analyste_data    lit les mesures et les satellites\n  auditeur_secu    lit le journal des accès\n  dba_kepler       administre la base\n\nTables de la base telemetrie\n  satellites       id, nom, orbite, lancement\n  mesures          id, satellite_id, horodatage, capteur, valeur\n  operateurs       id, nom, courriel, telephone, habilitation\n  journal_acces    id, horodatage, compte, depuis, requete, resultat\n\nFichiers de ce dossier\n  exemple.py            montre le module orbital en action\n  sonde.py              à écrire, vérifie les services de la salle\n  ingestion.py          à écrire, envoie les mesures du jour dans la base\n  anomalies.py          à écrire, repère les mesures anormales\n  mesures_du_jour.csv   mesures reçues ce matin de la station sol\n\nLimites de cette console\n  input() ne lit pas le clavier, passez vos paramètres par sys.argv.\n  Seule la bibliothèque standard de Python est présente.\n  Un script arrêté par kill perd les fichiers qu'il n'a pas encore rendus.\n", "anomalies.py": "\"\"\"Détection des mesures anormales.\n\nObjectif\n    Repérer, pour un capteur donné, les mesures qui s'écartent nettement\n    du comportement habituel de chaque satellite.\n\nUtilisation prévue\n    python3 anomalies.py temperature\n\nÀ écrire\n    1. Récupérer le nom du capteur dans sys.argv.\n    2. Charger les mesures récentes de ce capteur avec analyste_data.\n    3. Calculer, par satellite, une valeur de référence et un écart\n       habituel. Le module statistics peut aider.\n    4. Afficher les mesures hors norme et publier le nombre trouvé.\n\nÀ justifier devant le jury\n    Le seuil choisi, la période étudiée, et ce que vaut la détection\n    si un capteur tombe en panne franche.\n\"\"\"\nimport asyncio\nimport statistics\nimport sys\nimport orbital\n\n\nasync def main():\n    pass\n\n\nasyncio.run(main())\n", "exemple.py": "import asyncio\nimport orbital\n\n\nasync def main():\n    moi = orbital.serveur()\n    print(\"Ce script tourne sur\", moi[\"nom\"], \"dans la zone\", moi[\"zone\"])\n    print()\n    print(\"Serveurs en service\")\n    for s in orbital.serveurs():\n        print(\" \", s[\"nom\"].ljust(14), s[\"ip\"].ljust(14), s[\"role\"])\n    print()\n    try:\n        lignes = await orbital.requete(\"SELECT nom, orbite FROM satellites ORDER BY id\", \"analyste_data\")\n    except ConnectionError as e:\n        print(\"Base injoignable depuis\", moi[\"nom\"])\n        print(\" \", e)\n        return\n    print(\"Satellites suivis\")\n    for l in lignes:\n        print(\" \", l[\"nom\"].ljust(16), l[\"orbite\"])\n\n\nasyncio.run(main())\n", "ingestion.py": "\"\"\"Ingestion des mesures du jour.\n\nObjectif\n    Lire mesures_du_jour.csv et enregistrer chaque mesure dans la table\n    mesures de la base, avec le compte app_ingestion.\n\nÀ écrire\n    1. Lire le fichier avec le module csv de Python.\n    2. Écarter les lignes illisibles et compter combien sont écartées.\n    3. Envoyer les mesures valides à la base.\n    4. Afficher un bilan, mesures envoyées et lignes écartées.\n\nPoints de vigilance\n    Une valeur venue d'un fichier ne se colle jamais telle quelle dans\n    une requête SQL. Cherchez pourquoi, et comment l'éviter.\n    Que se passe-t-il si le script est lancé deux fois ?\n\"\"\"\nimport asyncio\nimport csv\nimport orbital\n\nFICHIER = \"mesures_du_jour.csv\"\n\n\ndef lire_mesures(chemin):\n    pass\n\n\nasync def main():\n    pass\n\n\nasyncio.run(main())\n", "mesures_du_jour.csv": "satellite_id,horodatage,capteur,valeur\n1,2026-12-14T06:00:00+01:00,temperature,58.5\n2,2026-12-14T06:00:45+01:00,temperature,62.7\n3,2026-12-14T06:01:30+01:00,temperature,52.7\n4,2026-12-14T06:02:15+01:00,temperature,60.5\n1,2026-12-14T06:03:00+01:00,tension,28.9\n2,2026-12-14T06:03:45+01:00,tension,27.09\n3,2026-12-14T06:04:30+01:00,tension,27.24\n4,2026-12-14T06:05:15+01:00,tension,28.16\n1,2026-12-14T06:06:00+01:00,attitude,21.5\n2,2026-12-14T06:06:45+01:00,attitude,113.1\n3,2026-12-14T06:07:30+01:00,attitude,286.0\n4,2026-12-14T06:08:15+01:00,attitude,189.1\n1,2026-12-14T06:09:00+01:00,signal,-106.5\n2,2026-12-14T06:09:45+01:00,signal,-95.3\n3,2026-12-14T06:10:30+01:00,signal,-92.8\n4,2026-12-14T06:11:15+01:00,signal,-92.2\n1,2026-12-14T06:12:00+01:00,temperature,63.6\n2,2026-12-14T06:12:45+01:00,temperature,131.4\n3,2026-12-14T06:13:30+01:00,temperature,64.9\n4,2026-12-14T06:14:15+01:00,temperature,59.7\n1,2026-12-14T06:15:00+01:00,tension,27.23\n2,2026-12-14T06:15:45+01:00,tension,27.5\n3,2026-12-14T06:16:30+01:00,tension,\n4,2026-12-14T06:17:15+01:00,tension,28.73\n1,2026-12-14T06:18:00+01:00,attitude,344.8\n2,2026-12-14T06:18:45+01:00,attitude,84.0\n3,2026-12-14T06:19:30+01:00,attitude,1.5\n4,2026-12-14T06:20:15+01:00,attitude,343.1\n1,2026-12-14T06:21:00+01:00,signal,-108.4\n2,2026-12-14T06:21:45+01:00,signal,-86.1\n3,2026-12-14T06:22:30+01:00,signal,-91.0\n4,2026-12-14T06:23:15+01:00,signal,-105.1\n1,2026-12-14T06:24:00+01:00,temperature,58.8\n2,2026-12-14T06:24:45+01:00,temperature,-12.0\n3,2026-12-14T06:25:30+01:00,temperature,64.3\n4,2026-12-14T06:26:15+01:00,temperature,59.3\n1,2026-12-14T06:27:00+01:00,tension,27.97\n2,2026-12-14T06:27:45+01:00,tension,27.53\n3,2026-12-14T06:28:30+01:00,tension,28.9\n4,2026-12-14T06:29:15+01:00,tension,27.05\n1,2026-12-14T06:30:00+01:00,attitude,94.0\n9,2026-12-14T06:30:45+01:00,attitude,191.7\n3,2026-12-14T06:31:30+01:00,attitude,292.1\n4,2026-12-14T06:32:15+01:00,attitude,294.6\n1,2026-12-14T06:33:00+01:00,signal,-109.1\n2,2026-12-14T06:33:45+01:00,signal,-89.2\n3,2026-12-14T06:34:30+01:00,signal,-80.4\n4,2026-12-14T06:35:15+01:00,signal,-103.2\n1,2026-12-14T06:36:00+01:00,temperature,4.1\n2,2026-12-14T06:36:45+01:00,temperature,68.8\n3,2026-12-14T06:37:30+01:00,temperature,53.7\n4,2026-12-14T06:38:15+01:00,temperature,67.0\n1,2026-12-14T06:39:00+01:00,tension,28.6\n2,2026-12-14T06:39:45+01:00,tension,28.89\n3,2026-12-14T06:40:30+01:00,tension,27.3\n4,hier,tension,28.65\n1,2026-12-14T06:42:00+01:00,attitude,47.2\n2,2026-12-14T06:42:45+01:00,attitude,189.6\n3,2026-12-14T06:43:30+01:00,attitude,297.4\n4,2026-12-14T06:44:15+01:00,attitude,86.6\n1,2026-12-14T06:45:00+01:00,signal,-82.7\n2,2026-12-14T06:45:45+01:00,signal,-82.9\n3,2026-12-14T06:46:30+01:00,signal,-94.0\n4,2026-12-14T06:47:15+01:00,signal,-104.5\n", "sonde.py": "\"\"\"Sonde de la salle serveur.\n\nObjectif\n    Vérifier depuis ce serveur que chaque service attendu répond,\n    puis afficher l'état sur les écrans de supervision de la salle.\n\nÀ écrire\n    1. Compléter SERVICES avec les couples (serveur, port) attendus.\n    2. Écrire verifier(), qui teste chaque couple et rend ceux qui\n       ne répondent pas.\n    3. Dans main(), publier un résumé lisible par l'équipe d'astreinte.\n    4. Recommencer toutes les 30 secondes, sans jamais s'arrêter.\n\nQuestions à se poser\n    Depuis quel serveur la sonde doit-elle tourner pour voir toutes\n    les zones ? Que devient la sonde si le pare-feu change ?\n\"\"\"\nimport asyncio\nimport orbital\n\nSERVICES = [\n]\n\n\nasync def verifier():\n    pass\n\n\nasync def main():\n    moi = orbital.serveur()\n    print(\"Sonde lancée sur\", moi[\"nom\"])\n\n\nasyncio.run(main())\n"};
const DEB={
 'nginx':{svc:'nginx',ports:[80,443],taille:'1 412 ko'},
 'postgresql-client':{cmd:'psql',taille:'2 104 ko'},
 'fail2ban':{svc:'fail2ban',taille:'2 330 ko'},
 'auditd':{svc:'auditd',taille:'636 ko'},
 'ufw':{cmd:'ufw',taille:'169 ko'},
 'unattended-upgrades':{svc:'unattended-upgrades',taille:'358 ko'},
 'lynis':{cmd:'lynis',taille:'1 683 ko'},
 'wazuh-agent':{svc:'wazuh-agent',depot:'wazuh',taille:'11 905 ko',manuel:true},
 'clamav':{svc:'clamav-freshclam',taille:'9 511 ko'},
 'rkhunter':{cmd:'rkhunter',taille:'1 176 ko'},
 'chrony':{svc:'chrony',taille:'287 ko'},
 'htop':{cmd:'htop',taille:'394 ko'},
 'tcpdump':{cmd:'tcpdump',taille:'1 254 ko'},
 'nmap':{cmd:'nmap',taille:'5 112 ko'},
 'python3':{cmd:'python3',taille:'512 ko'},
 'python3-pip':{cmd:'pip',taille:'1 344 ko'},
 'git':{cmd:'git',taille:'8 902 ko'},
 'inetutils-telnetd':{svc:'inetutils-inetd',ports:[23],taille:'96 ko'},
 'netcat-openbsd':{cmd:'nc',taille:'47 ko'},
 'openssh-server':{svc:'ssh',ports:[22],taille:'1 822 ko'},
 'postgresql':{svc:'postgresql',ports:[5432],taille:'45 220 ko'}
};
const FEAT={
 'AD-Domain-Services':'Services AD DS',
 'DNS':'Serveur DNS',
 'DHCP':'Serveur DHCP',
 'Web-Server':'Serveur Web (IIS)',
 'Windows-Server-Backup':'Sauvegarde Windows Server',
 'RSAT-AD-Tools':'Outils AD DS et AD LDS',
 'FS-SMB1':'Prise en charge du partage de fichiers SMB 1.0',
 'Telnet-Client':'Client Telnet',
 'Windows-Defender':'Microsoft Defender Antivirus'
};
const MAJ_WIN=['KB5048654','KB5044281','KB5046616','KB5043050','KB5041160','KB5040437','KB5039227','KB5037782','KB5036909','KB5035857','KB5034439','KB5034129','KB5033118','KB5032198'];
let pgMajor='17';
const base=lire('serveurs',{});
const etats={};
function sshdConf(){return `Include /etc/ssh/sshd_config.d/*.conf\n#Port 22\n#PermitRootLogin prohibit-password\n#PasswordAuthentication yes\nKbdInteractiveAuthentication no\nUsePAM yes\nX11Forwarding yes\nPrintMotd no\nAcceptEnv LANG LC_*\nSubsystem sftp /usr/lib/openssh/sftp-server`}
function hbaConf(){return `local   all             postgres                                peer\nlocal   all             all                                     peer\nhost    all             all             127.0.0.1/32            scram-sha-256\nhost    all             all             ::1/128                 scram-sha-256`}
function authLog(nom){const l=[];const ips=['185.220.101.47','45.141.84.12','193.32.162.71'];const us=['root','admin','oracle','ubuntu','test','postgres','pi'];for(let i=0;i<22;i++){const ip=ips[i%3];const m=String(8+Math.floor(i/4)).padStart(2,'0');const s=String((i*13)%60).padStart(2,'0');l.push(`Dec 13 04:${m}:${s} ${nom} sshd[${21400+i*7}]: Failed password for ${i%5===0?'invalid user ':''}${us[i%us.length]} from ${ip} port ${40000+i*311} ssh2`)}l.push(`Dec 13 07:58:12 ${nom} sshd[22811]: Accepted password for admin from 10.20.99.5 port 51544 ssh2`);return l.join('\n')}
function neuf(e){
 const r=e.role||'autre';
 if(e.os==='win'){
  return {os:'win',maj:11,feat:['Windows-Defender',...(r==='tableau'?['Web-Server']:[]),...(r==='bastion'?['RSAT-AD-Tools']:[])],
   svc:{TermService:{a:1,d:'Automatic'},LanmanServer:{a:1,d:'Automatic'},Spooler:{a:1,d:'Automatic'},WinDefend:{a:1,d:'Automatic'},EventLog:{a:1,d:'Automatic'},...(r==='tableau'?{W3SVC:{a:1,d:'Automatic'}}:{}),...(r==='base'?{'postgresql-x64-17':{a:1,d:'Automatic'}}:{})},
   fw:{Domain:1,Private:1,Public:1},regles:[],rt:true,sig:false,smb1:false,invite:false,nla:1,mods:[],fich:[],forest:'',psql:['tableau','bastion','base','ingestion'].includes(r),reboot:false,users:['Administrateur','Invité','DefaultAccount','WDAGUtilityAccount']};
 }
 const p=['openssh-server','sudo','curl','ca-certificates','rsyslog','cron','vim','nano','systemd','python3'];
 const svc={ssh:{a:1,d:1},rsyslog:{a:1,d:1},cron:{a:1,d:1}};
 const f={'/etc/ssh/sshd_config':sshdConf(),'/etc/hostname':e.nom,'/etc/hosts':`127.0.0.1\tlocalhost\n${e.ip}\t${e.nom}.kepler.local ${e.nom}`,'/etc/apt/sources.list':'deb http://deb.debian.org/debian bookworm main contrib\ndeb http://deb.debian.org/debian bookworm-updates main contrib\ndeb http://security.debian.org/debian-security bookworm-security main contrib','/etc/os-release':'PRETTY_NAME="Debian GNU/Linux 12 (bookworm)"\nNAME="Debian GNU/Linux"\nVERSION_ID="12"\nVERSION="12 (bookworm)"\nID=debian','/var/log/auth.log':`Dec 13 07:58:12 ${e.nom} sshd[1811]: Accepted password for admin from 10.20.99.5 port 51544 ssh2`,'/etc/passwd':'root:x:0:0:root:/root:/bin/bash\ndaemon:x:1:1:daemon:/usr/sbin:/usr/sbin/nologin\nadmin:x:1000:1000:Administrateur,,,:/home/admin:/bin/bash'};
 if(r==='web'){p.push('nginx');svc.nginx={a:1,d:1};f['/var/log/auth.log']=authLog(e.nom);f['/etc/nginx/sites-enabled/telemetrie']='server {\n    listen 443 ssl;\n    server_name telemetrie.orbitale-systemes.fr;\n    location / { proxy_pass http://127.0.0.1:8080; }\n}'}
 if(r==='ingestion'){p.push('python3','postgresql-client');svc['telemetrie-ingestion']={a:1,d:1}}
 if(r==='tableau'){p.push('python3','postgresql-client');svc['telemetrie-tableau']={a:1,d:1}}
 if(r==='bastion')p.push('postgresql-client');
 if(r==='base'||r==='replique'){p.push('postgresql','postgresql-client');svc.postgresql={a:r==='base'?1:0,d:1}}
 return {os:'deb',maj:37,paquets:p,svc,fich:f,ufw:{actif:0,defaut:'allow',regles:[]},depots:[],rootVerrou:0,wazuh:'',reboot:false};
}
function etat(id){
 if(etats[id])return etats[id];
 const e=objets[id]?.e;if(!e)return null;
 etats[id]=base[id]||neuf(e);
 if(etats[id].os==='deb'&&(objets[id].e.role==='base'||objets[id].e.role==='replique')){const k=`/etc/postgresql/${pgMajor}/main/pg_hba.conf`;if(!Object.keys(etats[id].fich).some(x=>x.endsWith('/main/pg_hba.conf'))){etats[id].fich[k]=hbaConf();etats[id].fich[`/etc/postgresql/${pgMajor}/main/postgresql.conf`]="listen_addresses = 'localhost'\nport = 5432\nmax_connections = 100\nssl = off\nlog_connections = off\npassword_encryption = scram-sha-256"}}
 if(etats[id].os==='deb'&&!etats[id].outils){etats[id].outils=1;if(!etats[id].paquets.includes('python3'))etats[id].paquets.push('python3');for(const [k,v] of Object.entries(OUTILS))if(etats[id].fich['/home/admin/outils/'+k]===undefined)etats[id].fich['/home/admin/outils/'+k]=v}
 return etats[id];
}
function sauver(){garder('serveurs',etats)}
const osDe=id=>{const e=objets[id]?.e;if(!e||!e.conf||!(e.m==='serveur'||e.m==='serveur1'||e.m==='bastion'))return null;return etat(id).os};
const relie=id=>Object.values(objets).some(o=>o.e.m==='commut'&&o.e.id!==id&&X.cheminVers(id,o.e.id))||objets[id]?.e.m==='commut';
const ip2n=ip=>ip.split('.').reduce((a,b)=>a*256+(+b),0);
function dansReseau(ip,cidr){if(!cidr||cidr==='any'||cidr==='Anywhere')return true;const [r,m]=cidr.split('/');const b=m===undefined?32:+m;if(!/^\d+\.\d+\.\d+\.\d+$/.test(r)||!/^\d+\.\d+\.\d+\.\d+$/.test(ip))return false;const mask=b===0?0:(~0<<(32-b))>>>0;return ((ip2n(ip)&mask)>>>0)===((ip2n(r)&mask)>>>0)}
function ecoute(id,port){
 const s=etat(id);if(!s)return false;
 if(s.os==='deb'){for(const [n,v] of Object.entries(s.svc)){if(!v.a)continue;const pk=Object.entries(DEB).find(([k,d])=>d.svc===n);if(pk&&pk[1].ports&&pk[1].ports.includes(port))return true;if((n==='telemetrie-ingestion'||n==='telemetrie-tableau')&&port===8080)return true}return false}
 const m={3389:'TermService',445:'LanmanServer',80:'W3SVC',443:'W3SVC',22:'sshd',53:'DNS',389:'NTDS',5432:'postgresql-x64-17'};const n=m[port];return !!(n&&s.svc[n]&&s.svc[n].a);
}
function hote(id,port,srcIp){
 const s=etat(id);if(!s)return {ok:true};
 const e=objets[id].e;
 if(!ecoute(id,port))return {ok:false,motif:`${e.nom} ne répond pas sur le port ${port}, aucun service à l'écoute`,refus:1};
 if(port===5432&&s.os==='deb'){const k=Object.keys(s.fich).find(x=>x.endsWith('/main/postgresql.conf'));const m=(s.fich[k]||'').match(/^\s*listen_addresses\s*=\s*'([^']*)'/m);const v=m?m[1]:'localhost';if(!(v==='*'||v.split(',').map(x=>x.trim()).includes(e.ip)))return {ok:false,motif:`PostgreSQL sur ${e.nom} n'écoute que sur ${v}`,refus:1}}
 if(s.os==='deb'){const u=s.ufw;if(!u.actif)return {ok:true};for(const r of u.regles){if(r.port&&+r.port!==port)continue;if(!dansReseau(srcIp,r.de))continue;return r.action==='allow'?{ok:true}:{ok:false,motif:`Le pare-feu local de ${e.nom} bloque le port ${port}`}}return u.defaut==='allow'?{ok:true}:{ok:false,motif:`Le pare-feu local de ${e.nom} bloque le port ${port}, politique par défaut deny`}}
 const prof=s.fw.Domain||s.fw.Private||s.fw.Public;if(!prof)return {ok:true};
 if(port===3389||port===445||port===53||port===389)return {ok:true};
 for(const r of s.regles){if(+r.port===port&&r.dir==='Inbound')return r.action==='Allow'?{ok:true}:{ok:false,motif:`Le pare-feu Windows de ${e.nom} bloque le port ${port}`}}
 return {ok:false,motif:`Le pare-feu Windows de ${e.nom} bloque le port ${port}`};
}
function hba(compte,ip){
 const bid=X.baseId();if(!bid)return {ok:false,motif:'Aucun serveur de base en service'};const s=etat(bid);if(!s||s.os!=='deb')return {ok:true};
 const t=s.fich[Object.keys(s.fich).find(k=>k.endsWith('/main/pg_hba.conf'))]||'';
 for(const l of t.split('\n')){const c=l.replace(/#.*/,'').trim().split(/\s+/);if(c.length<5||c[0]!=='host'&&c[0]!=='hostssl')continue;const [,dbn,us,ad,me]=c;if(dbn!=='all'&&dbn!=='telemetrie')continue;if(us!=='all'&&!us.split(',').includes(compte))continue;if(!dansReseau(ip,ad))continue;if(me==='reject')return {ok:false,motif:`Connexion rejetée par pg_hba.conf pour ${compte} depuis ${ip}`};return {ok:true,methode:me}}
 return {ok:false,motif:`Aucune entrée de pg_hba.conf pour l'hôte ${ip}, utilisateur ${compte}`};
}
function score(id){
 const s=etat(id);if(!s)return null;const k=[];
 if(s.os==='deb'){const c=s.fich['/etc/ssh/sshd_config']||'';const v=x=>{const m=c.match(new RegExp('^\\s*'+x+'\\s+(\\S+)','mi'));return m?m[1].toLowerCase():''};
  k.push(['PKGS-7392','Des mises à jour de sécurité sont en attente',s.maj===0]);
  k.push(['SSH-7408','Connexion SSH directe du compte root autorisée',v('PermitRootLogin')==='no']);
  k.push(['SSH-7408','Authentification SSH par mot de passe active',v('PasswordAuthentication')==='no']);
  k.push(['FIRE-4590','Aucun pare-feu local actif avec une politique restrictive',s.ufw.actif&&s.ufw.defaut==='deny']);
  k.push(['DEB-0880','Aucune protection contre les essais de mot de passe répétés',s.paquets.includes('fail2ban')&&s.svc.fail2ban?.a]);
  k.push(['ACCT-9628','Audit du noyau non actif',s.paquets.includes('auditd')&&s.svc.auditd?.a]);
  k.push(['HRDN-7230','Aucun agent de supervision de sécurité',s.paquets.includes('wazuh-agent')&&s.svc['wazuh-agent']?.a&&!!s.wazuh]);
  k.push(['PKGS-7420','Mises à jour automatiques non configurées',s.paquets.includes('unattended-upgrades')]);
  k.push(['INSE-8016','Service telnet présent',!s.paquets.includes('inetutils-telnetd')]);
  k.push(['AUTH-9283','Mot de passe du compte root utilisable',!!s.rootVerrou]);
 }else{
  k.push(['WU','Mises à jour Windows en attente',s.maj===0]);
  k.push(['DEF-1','Protection en temps réel de Defender désactivée',s.rt]);
  k.push(['DEF-2','Signatures antivirus périmées',s.sig]);
  k.push(['SMB-1','Protocole SMB 1.0 actif',!s.smb1]);
  k.push(['FW-1','Un profil du pare-feu Windows est désactivé',s.fw.Domain&&s.fw.Private&&s.fw.Public]);
  k.push(['ACC-1','Compte Invité actif',!s.invite]);
  k.push(['LOG-1','Sysmon absent, journalisation fine des processus',!!s.svc.Sysmon64]);
  k.push(['EDR-1','Aucun agent de supervision de sécurité',!!(s.svc.WazuhSvc&&s.svc.WazuhSvc.a)]);
  k.push(['SPL-1','Service Spouleur d\'impression actif sur un serveur',!s.svc.Spooler.a&&s.svc.Spooler.d==='Disabled']);
  k.push(['RDP-1','Bureau à distance sans authentification réseau préalable',s.nla===1]);
 }
 const n=k.filter(x=>x[2]).length;return {indice:Math.min(100,46+n*5+(n===10?4:0)),points:n,controles:k};
}
const css=document.createElement('style');css.textContent=`
.kvm{position:fixed;inset:80px 14px 14px 360px;z-index:30;display:none;flex-direction:column;border-radius:14px;overflow:hidden;background:#0c0f12;border:1px solid rgba(255,255,255,.1);box-shadow:0 40px 90px -30px rgba(0,0,0,.9)}
.kvm.ouvert{display:flex}
.kvm-tete{display:flex;align-items:stretch;height:42px;background:linear-gradient(#1a1f24,#14181c);border-bottom:1px solid rgba(255,255,255,.07);font-size:12.5px}
.kvm-onglets{display:flex;flex:1;overflow-x:auto;scrollbar-width:none}.kvm-onglets button{flex:0 0 auto}.kvm-onglets button:not(.actif) span.ip{display:none}
.kvm-onglets button{border:0;background:none;color:#8b96a0;padding:0 16px;display:flex;align-items:center;gap:9px;border-right:1px solid rgba(255,255,255,.06);white-space:nowrap}
.kvm-onglets button.actif{background:#0c0f12;color:#eaeef1}
.kvm-onglets i{width:16px;height:16px;display:inline-grid;place-items:center;border-radius:3px;font-style:normal;font:600 9px Mono,monospace}
.kvm-onglets i.deb{background:#2a0e14;color:#e8466a}.kvm-onglets i.win{background:#0a2a4a;color:#5fb8ff}
.kvm-onglets b{font-weight:500}
.kvm-onglets span{color:#5d6872;font:11px Mono,monospace}
.kvm-onglets .x{display:inline-grid;place-items:center;width:18px;height:18px;border-radius:4px;color:#5d6872}.kvm-onglets .x:hover{background:rgba(255,255,255,.08);color:#eaeef1}
.kvm-info{display:flex;align-items:center;gap:14px;padding:0 14px;color:#6d7882;font:11.5px Mono,monospace}
.kvm-info button{border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);border-radius:7px;color:#cfd6dc;padding:4px 10px;font:12px Instrument,sans-serif}
.kvm-ecran{flex:1;overflow:auto;padding:14px 18px 18px;font:13.5px/1.5 Mono,monospace;white-space:pre-wrap;word-break:break-word;cursor:text;font-variant-ligatures:none;font-feature-settings:"liga" 0,"calt" 0}
.kvm-ecran.deb{background:#0b0d0e;color:#d3d7cf}
.kvm-ecran.win{background:#012456;color:#eeedf0}
.kvm-ecran .ligne-saisie{display:flex}
.kvm-ecran input{flex:1;background:none;border:0;outline:0;color:inherit;font:inherit;padding:0;caret-color:currentColor}
.kvm-ecran .vu{color:#8ae234;font-weight:500}.kvm-ecran .bl{color:#729fcf;font-weight:500}.kvm-ecran .rg{color:#ef2929}.kvm-ecran .ja{color:#fce94f}.kvm-ecran .gr{color:#8a929a}.kvm-ecran .cy{color:#34e2e2}
.kvm-ecran.win .rg{color:#ff5f5f;background:#000}.kvm-ecran.win .ja{color:#ffff5f}.kvm-ecran.win .vu{color:#5fff87;font-weight:400}.kvm-ecran.win .gr{color:#a7b8d6}
.kvm-ecran .tit{color:#eaeef1;font-weight:500}
.kvm-demarre{display:grid;place-items:center;height:100%;text-align:center;white-space:normal}
.kvm-demarre.win{font-family:'Segoe UI',Instrument,sans-serif}
.kvm-demarre.win .av{width:96px;height:96px;border-radius:50%;background:#2a4c7a;margin:0 auto 14px;display:grid;place-items:center}
.kvm-demarre.win h3{font-weight:400;font-size:26px;margin:0 0 6px;color:#fff}
.kvm-demarre p{color:#aab6c8;margin:0;font-size:13px}
.kvm-barre{height:3px;width:220px;background:rgba(255,255,255,.12);margin:18px auto 0;overflow:hidden;border-radius:2px}.kvm-barre i{display:block;height:100%;width:30%;background:#5fb8ff;animation:kvmb 1s linear infinite}
@keyframes kvmb{from{transform:translateX(-100%)}to{transform:translateX(340%)}}
.nano{position:absolute;left:0;right:0;top:42px;bottom:0;display:none;flex-direction:column;background:#0b0d0e;color:#d3d7cf;font:13.5px/1.5 Mono,monospace;font-variant-ligatures:none;font-feature-settings:"liga" 0,"calt" 0;z-index:2}
.nano.ouvert{display:flex}
.nano-tete{display:flex;align-items:center;gap:0;background:#d3d7cf;color:#0b0d0e;padding:0 12px;height:22px;white-space:pre}
.nano-tete span:first-child{flex:0 0 auto}.nano-tete b{flex:1;text-align:center;font-weight:500}.nano-tete span:last-child{flex:0 0 90px;text-align:right}
.nano-zone{position:relative;flex:1;overflow:hidden}
.nano-zone pre,.nano-zone textarea{position:absolute;inset:0;margin:0;padding:6px 14px;font:inherit;white-space:pre;overflow:auto;tab-size:4;border:0;outline:0;font-variant-ligatures:none;font-feature-settings:"liga" 0,"calt" 0}
.nano-zone pre{color:#d3d7cf;pointer-events:none;scrollbar-width:none}
.nano-zone textarea{background:transparent;color:transparent;caret-color:#eeeeec;resize:none}
.nano-zone textarea::selection{background:rgba(114,159,207,.35);color:transparent}
.nano i{font-style:normal}.nano .nk{color:#34e2e2}.nano .nf{color:#ad7fa8}.nano .ns{color:#8ae234}.nano .nc{color:#729fcf}.nano .nn{color:#fce94f}
.nano-msg{height:22px;display:flex;align-items:center;justify-content:center;gap:22px;white-space:pre}
.nano-info{background:#d3d7cf;color:#0b0d0e;padding:0 4px}
.nano-q{background:#d3d7cf;color:#0b0d0e;padding:0 6px;margin-right:auto}.nano-r b{background:#d3d7cf;color:#0b0d0e;padding:0 3px;margin-right:6px;font-weight:400}
.nano-pied{display:grid;grid-template-columns:repeat(6,1fr);padding:2px 12px 8px;gap:0}
.nano-pied button{background:none;border:0;color:#d3d7cf;font:inherit;text-align:left;padding:0;cursor:pointer;white-space:pre}
.nano-pied kbd{background:#d3d7cf;color:#0b0d0e;font:inherit;padding:0 2px;margin-right:8px}
`;document.head.appendChild(css);
const el=document.createElement('section');el.className='kvm';el.innerHTML=`<div class="kvm-tete"><div class="kvm-onglets" id="kvm-onglets"></div><div class="kvm-info"><span id="kvm-via"></span><button id="kvm-fermer">Réduire</button></div></div><div class="kvm-ecran" id="kvm-ecran"></div>`;document.body.appendChild(el);
const ecran=el.querySelector('#kvm-ecran');
const sessions=[];let active=null;
function nouvelleSession(id){
 const s={id,pile:[{id,user:etat(id).os==='win'?'Administrateur':'admin',root:false,cwd:etat(id).os==='win'?'C:\\Users\\Administrateur':'/home/admin',psql:null}],lignes:[],hist:[],hi:0,occupe:false,via:'Console locale, clavier et écran de la baie'};
 sessions.push(s);return s;
}
function ouvrirConsole(id){
 let s=sessions.find(x=>x.id===id);const nv=!s;if(!s)s=nouvelleSession(id);active=s;el.classList.add('ouvert');rendreOnglets();
 if(nv)demarrer(s);else rendre();
}
function rendreOnglets(){
 el.querySelector('#kvm-onglets').innerHTML=sessions.map((s,i)=>{const e=objets[s.id].e;const o=etat(s.id).os;return `<button data-i="${i}" class="${s===active?'actif':''}"><i class="${o}">${o==='win'?'WS':'D'}</i><b>${esc(e.nom)}</b><span class="ip">${esc(e.ip)}</span><span class="x" data-f="${i}" title="Fermer la session"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M6 6l12 12M18 6L6 18"/></svg></span></button>`}).join('');
 if(active){const t=top(active);el.querySelector('#kvm-via').textContent=active.pile.length>1?`${objets[t.id].e.nom} par ${t.par} depuis ${objets[active.id].e.nom}`:active.via}
}
el.querySelector('#kvm-onglets').addEventListener('click',e=>{const f=e.target.closest('[data-f]');if(f){const s=sessions.splice(+f.dataset.f,1)[0];if(active===s)active=sessions[0]||null;if(!active){el.classList.remove('ouvert');return}rendreOnglets();rendre();return}const b=e.target.closest('button');if(!b)return;active=sessions[+b.dataset.i];rendreOnglets();rendre()});
el.querySelector('#kvm-fermer').addEventListener('click',()=>el.classList.remove('ouvert'));
const top=s=>s.pile[s.pile.length-1];
async function demarrer(s){
 const e=objets[s.id].e,o=etat(s.id).os;s.occupe=true;
 if(o==='win'){ecran.className='kvm-ecran win';ecran.innerHTML=`<div class="kvm-demarre win"><div><div class="av"><svg width="44" height="44" viewBox="0 0 24 24" fill="#cfe2ff"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7z"/></svg></div><h3>Administrateur</h3><p>${esc(e.nom)}, Windows Server 2022 Standard</p><p style="margin-top:4px">Ouverture de session</p><div class="kvm-barre"><i></i></div></div></div>`;await pause(1100);
  s.lignes.push(['Windows PowerShell\nCopyright (C) Microsoft Corporation. Tous droits réservés.\n\nInstallez la dernière version de PowerShell pour de nouvelles fonctionnalités et améliorations ! https://aka.ms/PSWindows\n','']);
 }else{ecran.className='kvm-ecran deb';ecran.innerHTML='';
  s.lignes.push([`Debian GNU/Linux 12 ${e.nom} tty1\n\n${e.nom} login: admin\nPassword:\nLinux ${e.nom} 6.1.0-28-amd64 #1 SMP PREEMPT_DYNAMIC Debian 6.1.119-1 x86_64\n\nThe programs included with the Debian GNU/Linux system are free software.\nDebian GNU/Linux comes with ABSOLUTELY NO WARRANTY, to the extent\npermitted by applicable law.\nLast login: Sun Dec 13 07:58:12 2026 from 10.20.99.5\n`,'']);
  rendre(true);await pause(350);
 }
 s.occupe=false;rendre();
}
function invite(s){
 const t=top(s),o=etat(t.id).os,e=objets[t.id].e;
 if(t.psql)return [[`telemetrie=${t.psql.su?'#':'>'} `,'']];
 if(t.py)return [[t.py.tampon?'... ':'>>> ','']];
 if(o==='win')return [[`PS ${t.cwd}> `,'']];
 const ch=t.cwd===(t.root?'/root':'/home/'+t.user)?'~':t.cwd;
 return [[`${t.root?'root':t.user}@${e.nom}`,'vu'],[':',''],[ch,'bl'],[t.root?'# ':'$ ','']];
}
function rendre(sansSaisie){
 if(!active)return;const s=active;const o=etat(top(s).id).os;ecran.className='kvm-ecran '+o;
 let h=s.lignes.map(([t,c])=>c?`<span class="${c}">${esc(t)}</span>`:esc(t)).join('');
 if(!s.occupe&&!sansSaisie)h+=`<div class="ligne-saisie">${invite(s).map(([t,c])=>c?`<span class="${c}">${esc(t)}</span>`:esc(t)).join('')}<input id="kvm-saisie" spellcheck="false" autocomplete="off" aria-label="Commande"></div>`;
 ecran.innerHTML=h;ecran.scrollTop=ecran.scrollHeight;const i=ecran.querySelector('#kvm-saisie');if(i&&!s.nano)i.focus();
 nanoMontrer();
}
ecran.addEventListener('click',()=>{if(getSelection().toString())return;ecran.querySelector('#kvm-saisie')?.focus()});
ecran.addEventListener('keydown',async e=>{
 const i=e.target;if(i.id!=='kvm-saisie'||!active)return;const s=active;
 if(e.key==='ArrowUp'){e.preventDefault();if(s.hi>0){s.hi--;i.value=s.hist[s.hi]}return}
 if(e.key==='ArrowDown'){e.preventDefault();if(s.hi<s.hist.length-1){s.hi++;i.value=s.hist[s.hi]}else{s.hi=s.hist.length;i.value=''}return}
 if(e.key==='Tab'){e.preventDefault();completer(s,i);return}
 if(e.key==='l'&&e.ctrlKey){e.preventDefault();s.lignes=[];rendre();return}
 if(e.key==='c'&&e.ctrlKey&&!getSelection().toString()){e.preventDefault();const py=top(s).py;s.lignes.push(...invite(s),[i.value+'^C\n','']);if(py){py.tampon='';s.lignes.push(['KeyboardInterrupt\n',''])}i.value='';rendre();return}
 if(e.key==='d'&&e.ctrlKey&&top(s).py&&!i.value){e.preventDefault();s.lignes.push(...invite(s),['\n','']);top(s).py=null;rendre();return}
 if(e.key!=='Enter')return;e.preventDefault();
 const v=i.value;s.lignes.push(...invite(s),[v+'\n','']);if(v.trim()){s.hist.push(v);}s.hi=s.hist.length;
 s.occupe=true;rendre(true);
 try{await executer(s,v)}catch(err){out(s,'Erreur interne du simulateur, '+err.message+'\n','rg')}
 s.occupe=false;sauver();rendreOnglets();rendre();X.apres&&X.apres();
});
function out(s,t,c=''){s.lignes.push([t,c]);if(s.lignes.length>1500)s.lignes.splice(0,300)}
async function lent(s,lignes,ms=60){for(const l of lignes){out(s,(Array.isArray(l)?l[0]:l)+'\n',Array.isArray(l)?l[1]:'');rendre(true);await pause(ms)}}
const CMD_DEB=['apt','apt-get','cat','cd','clear','dpkg','echo','exit','fail2ban-client','grep','head','help','hostname','hostnamectl','id','ip','jobs','journalctl','kill','last','ls','lynis','man','nano','nc','nohup','passwd','ping','pip','ps','psql','pwd','python3','reboot','sed','ss','ssh','sudo','systemctl','tail','uname','ufw','whoami'];
const CMD_WIN=['Clear-Host','Disable-LocalUser','Expand-Archive','Get-ADDomain','Get-ChildItem','Get-Content','Get-Help','Get-HotFix','Get-LocalUser','Get-MpComputerStatus','Get-NetFirewallProfile','Get-NetFirewallRule','Get-NetIPAddress','Get-Service','Get-SmbServerConfiguration','Get-WinEvent','Get-WindowsFeature','Get-WindowsUpdate','Install-ADDSForest','Install-Module','Install-WindowsFeature','Install-WindowsUpdate','Invoke-WebRequest','New-NetFirewallRule','Remove-NetFirewallRule','Restart-Computer','Restart-Service','Set-ItemProperty','Get-ItemProperty','Set-MpPreference','Set-NetFirewallProfile','Set-Service','Set-SmbServerConfiguration','Start-Service','Stop-Service','Test-NetConnection','Uninstall-WindowsFeature','Update-MpSignature','exit','hostname','ipconfig','msiexec','mstsc','ping','psql','ssh','whoami'];
function completer(s,i){
 const t=top(s),o=etat(t.id).os;const v=i.value;const m=v.match(/(\S*)$/);const mot=m[1];const debut=v.slice(0,v.length-mot.length);
 let cands=[];
 if(!debut.trim()||/^sudo\s+$/.test(debut))cands=o==='win'?CMD_WIN:CMD_DEB;
 else{const st=etat(t.id);if(o==='deb'){cands=[...Object.keys(st.fich),...Object.keys(DEB),...Object.keys(st.svc),'install','remove','update','upgrade','status','start','stop','restart','enable','disable','allow','deny','default','incoming'];cands.push(...Object.values(objets).map(x=>x.e.nom))}
  else cands=[...Object.keys(FEAT),...Object.keys(st.svc),'-Name','-IncludeManagementTools','-Profile','-Enabled','-DisplayName','-Direction','-LocalPort','-Protocol','-Action','-Port','-StartupType','-AcceptAll','-DomainName','-Force',...Object.values(objets).map(x=>x.e.nom)]}
 const ok=[...new Set(cands)].filter(c=>c.toLowerCase().startsWith(mot.toLowerCase()));
 if(ok.length===1){i.value=debut+ok[0]+(ok[0].endsWith('/')?'':' ');return}
 if(ok.length>1){let p=ok[0];for(const c of ok)while(!c.toLowerCase().startsWith(p.toLowerCase()))p=p.slice(0,-1);if(p.length>mot.length){i.value=debut+p;return}out(s,invite(s).map(x=>x[0]).join('')+v+'\n');out(s,ok.slice(0,40).join('   ')+'\n','gr');const val=i.value;rendre();ecran.querySelector('#kvm-saisie').value=val}
}
function mots(l){const r=[];let c='',q=null;for(const ch of l){if(q){if(ch===q)q=null;else c+=ch}else if(ch==='"'||ch==="'")q=ch;else if(/\s/.test(ch)){if(c){r.push(c);c=''}}else c+=ch}if(c)r.push(c);return r}
function resoudre(h){h=(h||'').replace(/\.kepler\.local$/,'').toLowerCase();const o=Object.values(objets).find(x=>x.e.nom.toLowerCase()===h||x.e.ip===h);return o?o.e.id:null}
function acces(src,dst,port){
 const s=objets[src].e,d=objets[dst].e;
 if(!relie(src))return {ok:false,motif:`${s.nom} n'est raccordé à aucun commutateur`,code:'net'};
 const a=X.cheminVers(src,dst);
 if(!a)return {ok:false,motif:`Aucun chemin réseau entre ${s.nom} et ${d.nom}`,code:'net'};
 const noms=a.map(i=>objets[i].e.nom);let regle=0;
 if(s.zone!==d.zone){const fw=Object.values(objets).find(o=>o.e.m==='parefeu'&&X.cheminVers(src,o.e.id));if(!fw)return {ok:false,motif:'Aucun pare-feu raccordé, les zones ne communiquent pas',code:'filtre',noms};const r=X.regleFlux(s.zone,d.zone,String(port));if(!r.ok)return {ok:false,motif:`Refusé par le pare-feu ${fw.e.nom}, règle ${r.n}, ${s.zone} vers ${d.zone} sur ${port}`,code:'filtre',noms};regle=r.n}
 const h=hote(dst,port,s.ip);if(!h.ok)return {ok:false,motif:h.motif,code:h.refus?'refus':'filtre',noms};
 return {ok:true,noms,regle};
}
const surReseau=id=>relie(id)&&Object.values(objets).some(o=>o.e.m==='parefeu'&&X.cheminVers(id,o.e.id));
async function executer(s,ligne){
 const t=top(s);
 if(t.psql)return psqlLigne(s,ligne);
 if(t.py)return pyLigne(s,ligne);
 let l=ligne.trim();if(!l)return;
 let filtre=null;const p=l.split('|');if(p.length>1){l=p[0].trim();const f=p.slice(1).join('|').trim();const m=f.match(/^(?:grep|findstr|Select-String)\s+(?:-i\s+)?(?:-Pattern\s+)?["']?([^"']+)["']?/i);if(m)filtre=new RegExp(m[1].trim().replace(/[.*+?^${}()[\]\\]/g,'\\$&'),'i')}
 const avant=s.lignes.length;
 if(etat(t.id).os==='win')await win(s,l);else await deb(s,l);
 if(filtre){const nv=s.lignes.splice(avant).map(x=>x[0]).join('').split('\n').filter(x=>filtre.test(x));out(s,nv.length?nv.join('\n')+'\n':'')}
}
function lireFichier(st,f,cwd){if(!f.startsWith('/'))f=(cwd==='/'?'':cwd)+'/'+f;return [f,st.fich[f]]}
async function deb(s,l){
 const t=top(s),st=etat(t.id),e=objets[t.id].e;
 let env={};let m;while((m=l.match(/^([A-Z_]+)=("[^"]*"|'[^']*'|\S+)\s+/))){env[m[1]]=m[2].replace(/^["']|["']$/g,'');l=l.slice(m[0].length)}
 let fond=false,nohup=false;if(/\s&$/.test(l)){fond=true;l=l.replace(/\s*&$/,'')}if(/^nohup\s+/.test(l)){nohup=true;l=l.replace(/^nohup\s+/,'')}
 let a=mots(l);let sudo=false;
 if(a[0]==='sudo'){if(a[1]==='-i'||a[1]==='su'){t.root=true;t.cwd='/root';return}if(a[1]==='-u'&&a[2]==='postgres'&&a[3]==='psql'){return psqlLocal(s)}sudo=true;a=a.slice(1);l=l.replace(/^sudo\s+/,'')}
 const root=t.root||sudo;
 const nonRoot=()=>{out(s,`${a[0]}: Permission non accordée. Relancez la commande avec sudo.\n`,'rg')};
 let redir=null;const rm=l.match(/^(.*?)\s*(>>?)\s*(\S+)\s*$/);if(rm&&a[0]==='echo'){redir={mode:rm[2],f:rm[3]};a=mots(rm[1])}
 const c=a[0];
 switch(c){
 case 'help':out(s,`Commandes de ce serveur Debian\n\n`,'tit');out(s,`Système       hostname hostnamectl uname whoami id last passwd reboot\nFichiers      ls cd pwd cat head tail grep sed echo nano\nRéseau        ip ping ss nc ssh\nServices      systemctl journalctl\nPaquets       apt apt-get dpkg\nSécurité      ufw fail2ban-client lynis\nBase          psql, ou sudo -u postgres psql sur le serveur de base\nPython        python3 pip, scripts en arrière-plan avec nohup et &, ps kill jobs\n\nLes outils Python de l'équipe se trouvent dans /home/admin/outils, lisez LISEZ_MOI.txt.\n\nAjoutez sudo devant une commande d'administration. man suivi d'une commande donne sa syntaxe.\n`);return;
 case 'man':{const M={apt:'apt update, apt upgrade, apt install PAQUET, apt remove PAQUET, apt list --installed, apt search MOT',systemctl:'systemctl status|start|stop|restart|enable|disable|is-active SERVICE, systemctl enable --now SERVICE, systemctl list-units --type=service',ufw:'ufw status [verbose|numbered], ufw enable, ufw disable, ufw default deny|allow incoming, ufw allow PORT[/tcp], ufw allow from ADRESSE[/MASQUE] to any port PORT, ufw deny PORT, ufw delete N',sed:"sed -i 's/ANCIEN/NOUVEAU/' FICHIER",psql:'psql -h HOTE -U UTILISATEUR -d BASE [-c "REQUETE"]',python3:'python3 FICHIER.py [ARGUMENTS], python3 -c "CODE", python3 seul pour l\'interpréteur, nohup python3 FICHIER.py & pour l\'arrière-plan',nano:'nano FICHIER, puis Ctrl O pour écrire et Ctrl X pour quitter',kill:'kill PID ou kill %N, la liste des PID se lit avec ps',ss:'ss -tlnp, sockets TCP en écoute avec le processus',ip:'ip a, ip route',ssh:'ssh UTILISATEUR@HOTE',passwd:'passwd -l COMPTE verrouille le mot de passe du compte',lynis:'lynis audit system',journalctl:'journalctl -u SERVICE [-n N]','fail2ban-client':'fail2ban-client status [PRISON]',nc:'nc -zv HOTE PORT'};out(s,(M[a[1]]||`Aucune entrée de manuel pour ${a[1]||'rien'}`)+'\n');return}
 case 'clear':s.lignes=[];return;
 case 'whoami':out(s,(t.root?'root':t.user)+'\n');return;
 case 'id':out(s,t.root?'uid=0(root) gid=0(root) groupes=0(root)\n':'uid=1000(admin) gid=1000(admin) groupes=1000(admin),27(sudo),100(users)\n');return;
 case 'hostname':out(s,e.nom+'\n');return;
 case 'pwd':out(s,t.cwd+'\n');return;
 case 'uname':out(s,a[1]==='-a'?`Linux ${e.nom} 6.1.0-28-amd64 #1 SMP PREEMPT_DYNAMIC Debian 6.1.119-1 (2024-11-22) x86_64 GNU/Linux\n`:'Linux\n');return;
 case 'hostnamectl':out(s,` Static hostname: ${e.nom}\n       Icon name: computer-server\n         Chassis: server\nOperating System: Debian GNU/Linux 12 (bookworm)\n          Kernel: Linux 6.1.0-28-amd64\n    Architecture: x86-64\n Hardware Vendor: Orbitale\n  Hardware Model: ${objets[t.id].M.mod}\n`);return;
 case 'last':out(s,`admin    pts/0        10.20.99.5       Sun Dec 13 07:58   still logged in\nadmin    pts/0        10.20.99.5       Sat Dec 12 18:02 - 18:40  (00:38)\nreboot   system boot  6.1.0-28-amd64   Mon Dec  7 09:14   still running\n`);return;
 case 'cd':{const d=a[1]||(t.root?'/root':'/home/admin');let n=d==='~'?(t.root?'/root':'/home/admin'):d.startsWith('/')?d:(t.cwd==='/'?'':t.cwd)+'/'+d;n=n.replace(/\/+$/,'')||'/';if(n.endsWith('/..'))n=n.slice(0,-3).replace(/\/[^/]*$/,'')||'/';const ex=n==='/'||n==='/root'||n==='/home/admin'||Object.keys(st.fich).some(k=>k.startsWith(n+'/'));if(!ex){out(s,`-bash: cd: ${d}: Aucun fichier ou dossier de ce type\n`);return}if(n==='/root'&&!t.root){out(s,'-bash: cd: /root: Permission non accordée\n');return}t.cwd=n;return}
 case 'ls':{const d=(a.find((x,i)=>i>0&&!x.startsWith('-'))||t.cwd).replace(/\/+$/,'');const pre=(d==='/'?'':d)+'/';const ent=new Set();for(const k of Object.keys(st.fich))if(k.startsWith(pre)){const r=k.slice(pre.length).split('/');ent.add(r.length>1?r[0]+'/':r[0])}if(d==='/')['bin','boot','dev','etc','home','opt','root','srv','tmp','usr','var'].forEach(x=>ent.add(x+'/'));out(s,[...ent].sort().join('  ')+(ent.size?'\n':''));return}
 case 'cat':case 'head':case 'tail':{const n=+((a.find(x=>/^(-n?)?\d+$/.test(x))||'').replace(/\D/g,''))||10;const fs=a.slice(1).filter(x=>!x.startsWith('-')&&!/^\d+$/.test(x));if(!fs.length){out(s,`${c}: opérande manquant\n`);return}for(const f of fs){const [k,v]=lireFichier(st,f,t.cwd);if(v===undefined){out(s,`${c}: ${f}: Aucun fichier ou dossier de ce type\n`);continue}if((k.includes('auth.log')||k.includes('pg_hba')||k.includes('sshd_config')&&false)&&!root){out(s,`${c}: ${f}: Permission non accordée\n`);continue}let L=v.split('\n');if(c==='head')L=L.slice(0,n);if(c==='tail')L=L.slice(-n);out(s,L.join('\n')+'\n')}return}
 case 'grep':{const opts=a.filter(x=>x.startsWith('-'));const r=a.slice(1).filter(x=>!x.startsWith('-'));if(r.length<2){out(s,'Utilisation : grep MOTIF FICHIER\n');return}const re=new RegExp(r[0].replace(/[.*+?${}()[\]\\]/g,'\\$&'),opts.includes('-i')?'i':'');for(const f of r.slice(1)){const [k,v]=lireFichier(st,f,t.cwd);if(v===undefined){out(s,`grep: ${f}: Aucun fichier ou dossier de ce type\n`);continue}if(k.includes('auth.log')&&!root){out(s,`grep: ${f}: Permission non accordée\n`);continue}const L=v.split('\n').filter(x=>re.test(x));if(opts.includes('-c'))out(s,L.length+'\n');else if(L.length)out(s,L.join('\n')+'\n')}return}
 case 'sed':{const i=a.indexOf('-i');const ex=a.find((x,k)=>k>0&&/^s(.)/.test(x));const f=a[a.length-1];if(i<0||!ex||f===ex){out(s,"Utilisation : sed -i 's/ANCIEN/NOUVEAU/' FICHIER\n");return}if(!root)return nonRoot();const [k,v]=lireFichier(st,f,t.cwd);if(v===undefined){out(s,`sed: impossible de lire ${f}: Aucun fichier ou dossier de ce type\n`);return}const d=ex[1];const p=ex.slice(2).split(d);if(p.length<2){out(s,`sed: -e expression n°1, caractère ${ex.length}: commande « s » inachevée\n`);return}let re;try{re=new RegExp(p[0].replace(/\\\(/g,'(').replace(/\\\)/g,')'),(p[2]||'').includes('g')?'gm':'m')}catch(err){out(s,'sed: expression régulière invalide\n');return}st.fich[k]=v.replace(re,p[1].replace(/\\(\d)/g,'$$$1').replace(/&/g,'$$&'));return}
 case 'echo':{const txt=a.slice(1).join(' ');if(!redir){out(s,txt+'\n');return}if(!root&&!redir.f.startsWith('/home/admin')&&!redir.f.startsWith('/tmp')){out(s,`-bash: ${redir.f}: Permission non accordée\n`);return}const [k,v]=lireFichier(st,redir.f,t.cwd);st.fich[k]=redir.mode==='>>'&&v!==undefined?v+'\n'+txt:txt;if(k.startsWith('/etc/apt/sources.list.d/')&&/packages\.wazuh\.com/.test(txt))st.depots=[...new Set([...st.depots,'wazuh'])];return}
 case 'passwd':{if(!root)return nonRoot();if(a[1]==='-l'&&a[2]){if(a[2]==='root')st.rootVerrou=1;out(s,`passwd : informations d'expiration du mot de passe modifiées.\n`);return}out(s,'Nouveau mot de passe :\npasswd : mot de passe mis à jour avec succès\n');return}
 case 'ip':{if(/^r/.test(a[1]||'')){out(s,`default via ${e.ip.replace(/\.\d+$/,'.1')} dev ens18 onlink\n${e.ip.replace(/\.\d+$/,'.0')}/24 dev ens18 proto kernel scope link src ${e.ip}\n`);return}const lien=relie(t.id);out(s,`1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN\n    inet 127.0.0.1/8 scope host lo\n2: ens18: <BROADCAST,MULTICAST${lien?',UP,LOWER_UP':''}> mtu 1500 qdisc mq state ${lien?'UP':'DOWN'}\n    link/ether 52:54:00:${(e.ip.split('.')[3]||'0').padStart(2,'0')}:4b:1c brd ff:ff:ff:ff:ff:ff\n    inet ${e.ip}/24 brd ${e.ip.replace(/\.\d+$/,'.255')} scope global ens18\n`);if(!lien)out(s,'',' ');return}
 case 'ping':{const h=a.filter(x=>!x.startsWith('-')&&!/^\d+$/.test(x))[1];const d=resoudre(h);if(!d){out(s,`ping: ${h||''}: Nom ou service inconnu\n`);return}const de=objets[d].e;out(s,`PING ${de.nom} (${de.ip}) 56(84) bytes of data.\n`);rendre(true);const r=acces(t.id,d,'icmp');const ok=r.ok||r.code==='refus'||(objets[t.id].e.zone===de.zone&&X.cheminVers(t.id,d));for(let k=1;k<=4;k++){await pause(260);if(ok)out(s,`64 bytes from ${de.nom} (${de.ip}): icmp_seq=${k} ttl=64 time=0.${2+((k*7)%6)}${k} ms\n`);rendre(true)}out(s,`\n--- ${de.nom} ping statistics ---\n4 packets transmitted, ${ok?4:0} received, ${ok?0:100}% packet loss, time 3004ms\n`);return}
 case 'ss':case 'netstat':{const L=['State   Recv-Q  Send-Q   Local Address:Port    Peer Address:Port  Process'];const pm={ssh:[22,'sshd'],nginx:[443,'nginx'],postgresql:[5432,'postgres'],'inetutils-inetd':[23,'inetutils-inetd'],'telemetrie-ingestion':[8080,'python3'],'telemetrie-tableau':[8080,'python3']};const lk=Object.keys(st.fich).find(x=>x.endsWith('/main/postgresql.conf'));const lv=((st.fich[lk]||'').match(/^\s*listen_addresses\s*=\s*'([^']*)'/m)||[])[1]||'localhost';for(const [n,v] of Object.entries(st.svc)){if(!v.a||!pm[n])continue;L.push(`LISTEN  0       128     ${(n==='postgresql'&&lv!=='*'?'127.0.0.1':'0.0.0.0').padStart(11)}:${String(pm[n][0]).padEnd(6)}       0.0.0.0:*      ${a.join('').includes('p')&&root?`users:(("${pm[n][1]}",pid=${600+pm[n][0]%300},fd=3))`:''}`);if(n==='nginx')L.push(`LISTEN  0       511            0.0.0.0:80            0.0.0.0:*      ${a.join('').includes('p')&&root?'users:(("nginx",pid=812,fd=6))':''}`)}out(s,L.join('\n')+'\n');return}
 case 'nc':{const r=a.filter(x=>!x.startsWith('-'));const d=resoudre(r[1]);if(!d){out(s,`nc: getaddrinfo for host "${r[1]||''}" port ${r[2]||''}: Name or service not known\n`);return}rendre(true);await pause(400);const x=acces(t.id,d,+r[2]);if(x.ok)out(s,`Connection to ${objets[d].e.nom} (${objets[d].e.ip}) ${r[2]} port [tcp/*] succeeded!\n`);else{if(x.code==='filtre')await pause(900);out(s,`nc: connect to ${objets[d].e.nom} (${objets[d].e.ip}) port ${r[2]} (tcp) ${x.code==='refus'?'failed: Connection refused':x.code==='net'?'failed: Network is unreachable':'timed out: Operation now in progress'}\n`)}return}
 case 'systemctl':return systemctl(s,a,root,st);
 case 'journalctl':{const u=a[a.indexOf('-u')+1];if(!root&&!a.includes('-u')){nonRoot();return}if(u==='ssh'||u==='sshd'){out(s,(st.fich['/var/log/auth.log']||'').split('\n').slice(-12).join('\n')+'\n');return}out(s,`Dec 13 07:00:01 ${e.nom} systemd[1]: Started ${u||'systemd-journald'}.service.\n`);return}
 case 'apt':case 'apt-get':return apt(s,a,root,st,env);
 case 'dpkg':{if(a[1]!=='-l'){out(s,'Utilisation : dpkg -l\n');return}out(s,'Souhait=inconnU/Installé/suppRimé/Purgé/H=à garder\n||/ Nom                     Version            Architecture\n+++-=======================-==================-============\n'+st.paquets.sort().map(p=>`ii  ${p.padEnd(24)}${'12.'+(p.length%9)+'-1'.padEnd(1)}`.padEnd(48)+'        amd64').join('\n')+'\n');return}
 case 'ufw':return ufw(s,a,root,st);
 case 'fail2ban-client':{if(!st.paquets.includes('fail2ban')){out(s,'-bash: fail2ban-client : commande introuvable\n');return}if(!root)return nonRoot();if(!st.svc.fail2ban?.a){out(s,'ERROR   Failed to access socket path: /var/run/fail2ban/fail2ban.sock. Is fail2ban running?\n');return}if(a[2]==='sshd'){const n=e.role==='web'?3:0;out(s,`Status for the jail: sshd\n|- Filter\n|  |- Currently failed: ${n?2:0}\n|  |- Total failed: ${n?22:0}\n|  \`- Journal matches:  _SYSTEMD_UNIT=sshd.service + _COMM=sshd\n\`- Actions\n   |- Currently banned: ${n}\n   |- Total banned: ${n}\n   \`- Banned IP list: ${n?'185.220.101.47 45.141.84.12 193.32.162.71':''}\n`);return}out(s,'Status\n|- Number of jail: 1\n`- Jail list: sshd\n');return}
 case 'lynis':{if(!st.paquets.includes('lynis')){out(s,'-bash: lynis : commande introuvable\n');return}if(a[1]!=='audit'){out(s,'Utilisation : lynis audit system\n');return}if(!root){out(s,'[!] Lancé sans privilèges, résultats partiels. Utilisez sudo.\n','ja')}const sc=score(t.id);await lent(s,[['[ Lynis 3.0.8 ]','tit'],'','  Vérification du système d\'exploitation      [ Debian 12 ]','  Démarrage et services                       [ TERMINÉ ]','  Noyau                                       [ TERMINÉ ]','  Utilisateurs, groupes et authentification   [ TERMINÉ ]','  Paquets logiciels                           [ TERMINÉ ]','  Réseau                                      [ TERMINÉ ]','  Pare-feu                                    [ TERMINÉ ]','  SSH                                         [ TERMINÉ ]','  Journalisation et audit                     [ TERMINÉ ]',''],70);const f=sc.controles.filter(x=>!x[2]);out(s,'  Suggestions ('+f.length+')\n','ja');for(const x of f)out(s,`  * ${x[1]} [${x[0]}]\n`);out(s,`\n  Indice de durcissement : ${sc.indice} [${'#'.repeat(Math.round(sc.indice/5)).padEnd(20)}]\n  Tests effectués : 258\n\n`,'tit');return}
 case 'psql':return psqlDistant(s,a);
 case 'ssh':return sshVers(s,a);
 case 'reboot':{if(!root)return nonRoot();out(s,`Broadcast message from root@${e.nom} : The system will reboot now!\n`,'ja');rendre(true);await pause(900);st.reboot=false;s.lignes=[];s.pile=[s.pile[0]];s.pile[0].root=false;s.pile[0].cwd='/home/admin';out(s,`Debian GNU/Linux 12 ${e.nom} tty1\n\n${e.nom} login: admin\nPassword:\nLast login: Sun Dec 13 08:02:44 2026 on tty1\n`);return}
 case 'exit':case 'logout':{if(t.root&&s.pile.length&&!t.distant){t.root=false;t.cwd='/home/admin';out(s,'déconnexion\n');return}if(s.pile.length>1){s.pile.pop();out(s,`déconnexion\nConnection to ${e.nom} closed.\n`);return}out(s,'La console locale reste ouverte. Fermez l\'onglet pour la quitter.\n','gr');return}
 case 'nano':return nanoOuvrir(s,a,root);
 case 'vi':case 'vim':out(s,`vim est installé, mais cette console propose nano. Tapez nano suivi du fichier.\n`,'gr');return;
 case 'python3':return python(s,a,l,root,fond);
 case 'python':out(s,`-bash: python : commande introuvable\n`);return;
 case 'pip':case 'pip3':return pip(s,a,etat(t.id));
 case 'ps':return a.includes('aux')||a.includes('-ef')?psAux(s):ps(s);
 case 'kill':return kill(s,a,root);
 case 'jobs':return jobsCmd(s);
 default:out(s,`-bash: ${c} : commande introuvable\n`);
 }
}
function systemctl(s,a,root,st){
 const v=a[1],now=a.includes('--now');const n=(a.filter(x=>!x.startsWith('-'))[2]||'').replace(/\.service$/,'').replace(/^sshd$/,'ssh');
 if(v==='list-units'||!v){out(s,'  UNIT                           LOAD   ACTIVE SUB     DESCRIPTION\n'+Object.entries(st.svc).map(([k,x])=>`  ${(k+'.service').padEnd(31)}loaded ${x.a?'active  running':'inactive dead   '}`).join('\n')+`\n\n${Object.keys(st.svc).length} loaded units listed.\n`);return}
 if(!n){out(s,`Too few arguments.\n`);return}
 const x=st.svc[n];
 if(!x){out(s,`Unit ${n}.service could not be found.\n`);return}
 if(v==='status'||v==='is-active'){if(v==='is-active'){out(s,(x.a?'active':'inactive')+'\n');return}out(s,`${x.a?'●':'○'} ${n}.service\n     Loaded: loaded (/lib/systemd/system/${n}.service; ${x.d?'enabled':'disabled'}; preset: enabled)\n     Active: `);out(s,x.a?'active (running)':'inactive (dead)',x.a?'vu':'');out(s,` since Sun 2026-12-13 07:00:02 CET\n`);if(n==='wazuh-agent'&&x.a)out(s,`   Manager: ${st.wazuh||'non défini'}\n`);return}
 if(!root){out(s,`Failed to ${v} ${n}.service: Access denied\nSee system logs and 'systemctl status ${n}.service' for details.\n`);return}
 if(v==='start'||v==='restart'||v==='reload'){if(n==='wazuh-agent'&&!st.wazuh){out(s,`Job for wazuh-agent.service failed because the control process exited with error code.\nSee "journalctl -xeu wazuh-agent.service" for details.\n`,'rg');return}x.a=1;if(n==='ssh')X.redessiner&&X.redessiner();return}
 if(v==='stop'){x.a=0;return}
 if(v==='enable'){x.d=1;out(s,`Created symlink /etc/systemd/system/multi-user.target.wants/${n}.service.\n`);if(now){if(n==='wazuh-agent'&&!st.wazuh){out(s,`Job for wazuh-agent.service failed. Manager address not configured.\n`,'rg');return}x.a=1}return}
 if(v==='disable'){x.d=0;out(s,`Removed /etc/systemd/system/multi-user.target.wants/${n}.service.\n`);if(now)x.a=0;return}
 out(s,`Unknown command verb ${v}.\n`);
}
async function apt(s,a,root,st,env){
 const v=a[1];const y=a.includes('-y');const pk=a.slice(2).filter(x=>!x.startsWith('-'));
 const id=top(s).id;
 if(v==='list'&&a.includes('--installed')){out(s,'En train de lister\n'+st.paquets.sort().map(p=>`${p}/stable,now amd64 [installé]`).join('\n')+'\n');return}
 if(v==='search'){const r=Object.keys(DEB).filter(k=>k.includes(pk[0]||''));out(s,r.map(k=>`${k}/stable amd64\n  ${k}`).join('\n')+'\n');return}
 if(!['update','upgrade','full-upgrade','install','remove','purge','autoremove'].includes(v)){out(s,'apt 2.6.1 (amd64)\nUtilisation : apt [options] commande\n');return}
 if(!root){out(s,`E: Impossible d'ouvrir le fichier verrou /var/lib/dpkg/lock-frontend - open (13: Permission non accordée)\nE: Impossible d'obtenir le verrou de dpkg (/var/lib/dpkg/lock-frontend). Avez-vous les droits du superutilisateur ?\n`);return}
 const net=surReseau(id);
 if(v==='update'){if(!net){await lent(s,['Err:1 http://deb.debian.org/debian bookworm InRelease','  Échec temporaire de résolution de « deb.debian.org »','W: Impossible de récupérer http://deb.debian.org/debian/dists/bookworm/InRelease, le serveur n\'est raccordé à aucun réseau'],200);return}const L=['Atteint :1 http://deb.debian.org/debian bookworm InRelease','Réception de :2 http://deb.debian.org/debian bookworm-updates InRelease [55,4 kB]','Réception de :3 http://security.debian.org/debian-security bookworm-security InRelease [48,0 kB]'];if(st.depots.includes('wazuh'))L.push('Réception de :4 https://packages.wazuh.com/4.x/apt stable InRelease [17,3 kB]');L.push('Lecture des listes de paquets, fait','Construction de l\'arbre des dépendances, fait');L.push(st.maj?`${st.maj} paquets peuvent être mis à jour. Exécutez « apt list --upgradable » pour les voir.`:'Tous les paquets sont à jour.');st.majVue=1;await lent(s,L,180);return}
 if(v==='upgrade'||v==='full-upgrade'){if(!net){out(s,'E: Échec de la récupération, le serveur n\'est raccordé à aucun réseau\n');return}if(!st.majVue){out(s,'Lecture des listes de paquets, fait\n0 mis à jour, 0 nouvellement installés, 0 à enlever et 0 non mis à jour.\n','');out(s,'Les listes de paquets sont anciennes. Lancez d\'abord apt update.\n','gr');return}if(!st.maj){out(s,'0 mis à jour, 0 nouvellement installés, 0 à enlever et 0 non mis à jour.\n');return}if(!y){out(s,`${st.maj} mis à jour, 0 nouvellement installés, 0 à enlever et 0 non mis à jour.\nSouhaitez-vous continuer ? [O/n] O\n`)}const names=['openssl','libssl3','linux-image-6.1.0-28-amd64','openssh-server','openssh-client','libc6','tzdata','curl','libcurl4','sudo','systemd','libsystemd0','base-files'];const L=[];for(let i=0;i<Math.min(st.maj,10);i++)L.push(`Paramétrage de ${names[i%names.length]} (${'12.'+(i+3)+'-1+deb12u'+(i%4+1)}) ...`.replace(' ...',''));L.push('Traitement des actions différées (« triggers ») pour man-db','Traitement des actions différées (« triggers ») pour libc-bin');await lent(s,L,90);st.maj=0;st.reboot=true;out(s,'Un redémarrage est nécessaire pour charger le nouveau noyau.\n','ja');return}
 if(v==='install'){if(!pk.length){out(s,'0 mis à jour, 0 nouvellement installés, 0 à enlever et 0 non mis à jour.\n');return}if(!net){out(s,`E: Impossible de récupérer ${pk[0]}, le serveur n'est raccordé à aucun réseau\n`);return}for(const p of pk){if(!DEB[p]||(DEB[p].depot&&!st.depots.includes(DEB[p].depot))||(DEB[p].depot&&!st.majVue)){out(s,`Lecture des listes de paquets, fait\nConstruction de l'arbre des dépendances, fait\nE: Impossible de trouver le paquet ${p}\n`);return}if(p==='wazuh-agent'&&!env.WAZUH_MANAGER){}}
  const nv=pk.filter(p=>!st.paquets.includes(p));if(!nv.length){out(s,`${pk.join(', ')} est déjà la version la plus récente.\n0 mis à jour, 0 nouvellement installés, 0 à enlever et ${st.maj} non mis à jour.\n`);return}
  const L=['Lecture des listes de paquets, fait','Construction de l\'arbre des dépendances, fait','Les NOUVEAUX paquets suivants seront installés :','  '+nv.join(' '),`0 mis à jour, ${nv.length} nouvellement installés, 0 à enlever et ${st.maj} non mis à jour.`];if(!y)L.push('Souhaitez-vous continuer ? [O/n] O');
  for(const p of nv)L.push(`Réception de :1 http://deb.debian.org/debian bookworm/main amd64 ${p} amd64 [${DEB[p].taille}]`);for(const p of nv){L.push(`Sélection du paquet ${p} précédemment désélectionné.`,`Dépaquetage de ${p}`,`Paramétrage de ${p}`)}
  await lent(s,L,70);
  for(const p of nv){st.paquets.push(p);const d=DEB[p];if(d.svc){st.svc[d.svc]={a:d.manuel?0:1,d:d.manuel?0:1};if(!d.manuel)out(s,`Created symlink /etc/systemd/system/multi-user.target.wants/${d.svc}.service.\n`,'gr')}if(p==='wazuh-agent'){if(env.WAZUH_MANAGER){st.wazuh=env.WAZUH_MANAGER;st.fich['/var/ossec/etc/ossec.conf']=`<ossec_config>\n  <client>\n    <server>\n      <address>${env.WAZUH_MANAGER}</address>\n    </server>\n  </client>\n</ossec_config>`}else{st.fich['/var/ossec/etc/ossec.conf']='<ossec_config>\n  <client>\n    <server>\n      <address>MANAGER_IP</address>\n    </server>\n  </client>\n</ossec_config>'}}if(p==='ufw')st.ufw={actif:0,defaut:'deny',regles:[]};if(p==='unattended-upgrades')st.fich['/etc/apt/apt.conf.d/20auto-upgrades']='APT::Periodic::Update-Package-Lists "1";\nAPT::Periodic::Unattended-Upgrade "1";';if(p==='fail2ban')st.fich['/etc/fail2ban/jail.d/defaults-debian.conf']='[sshd]\nenabled = true\nbackend = systemd'}
  return}
 if(v==='remove'||v==='purge'||v==='autoremove'){const r=pk.filter(p=>st.paquets.includes(p));if(!r.length){out(s,v==='autoremove'?'0 mis à jour, 0 nouvellement installés, 0 à enlever et 0 non mis à jour.\n':`Le paquet « ${pk[0]||''} » n'est pas installé, et ne peut donc être supprimé\n`);return}await lent(s,['Lecture des listes de paquets, fait','Les paquets suivants seront ENLEVÉS :','  '+r.join(' '),...r.map(p=>`Suppression de ${p}`)],80);for(const p of r){st.paquets=st.paquets.filter(x=>x!==p);const d=DEB[p];if(d?.svc)delete st.svc[d.svc];if(p==='ufw')st.ufw={actif:0,defaut:'allow',regles:[]}}X.redessiner&&X.redessiner();return}
}
function ufw(s,a,root,st){
 if(!st.paquets.includes('ufw')){out(s,'-bash: ufw : commande introuvable\n');return}
 if(!root){out(s,'ERROR: You need to be root to run this script\n');return}
 const u=st.ufw,v=a[1];
 const ligneR=(r,i)=>`${a[2]==='numbered'?`[${String(i+1).padStart(2)}] `:''}${(r.port?r.port+'/tcp':'Anywhere').padEnd(26)}${(r.action==='allow'?'ALLOW IN':'DENY IN').padEnd(12)}${r.de&&r.de!=='any'?r.de:'Anywhere'}`;
 if(v==='status'){out(s,`Status: ${u.actif?'active':'inactive'}\n`);if(u.actif){if(a[2]==='verbose')out(s,`Logging: on (low)\nDefault: ${u.defaut} (incoming), allow (outgoing), disabled (routed)\n`);out(s,`\nTo                         Action      From\n--                         ------      ----\n${u.regles.map(ligneR).join('\n')}\n`)}return}
 if(v==='enable'){const p22=u.regles.some(r=>(+r.port===22||!r.port)&&r.action==='allow');if(!p22&&u.defaut==='deny')out(s,'Command may disrupt existing ssh connections. Proceed with operation (y|n)? y\n','ja');u.actif=1;out(s,'Firewall is active and enabled on system startup\n');X.redessiner&&X.redessiner();return}
 if(v==='disable'){u.actif=0;out(s,'Firewall stopped and disabled on system startup\n');X.redessiner&&X.redessiner();return}
 if(v==='default'){if(!['deny','allow','reject'].includes(a[2])||a[3]&&a[3]!=='incoming'){if(a[3]==='outgoing'){out(s,`Default outgoing policy changed to '${a[2]}'\n`);return}out(s,'ERROR: Invalid syntax\n');return}u.defaut=a[2]==='allow'?'allow':'deny';out(s,`Default incoming policy changed to '${a[2]}'\n(be sure to update your rules accordingly)\n`);X.redessiner&&X.redessiner();return}
 if(v==='allow'||v==='deny'||v==='reject'){let r;if(a[2]==='from'){const i=a.indexOf('port');r={de:a[3],port:i>0?a[i+1]:'',action:v==='allow'?'allow':'deny'}}else{const pm={ssh:'22',OpenSSH:'22',postgresql:'5432','Nginx Full':'443',https:'443',http:'80'};const p=(pm[a[2]]||a[2]||'').replace(/\/(tcp|udp)$/,'');if(!/^\d+$/.test(p)){out(s,'ERROR: Bad port\n');return}r={de:'any',port:p,action:v==='allow'?'allow':'deny'}}if(!r.de||(r.port&&!/^\d+$/.test(r.port))){out(s,'ERROR: Wrong number of arguments\n');return}u.regles.push(r);out(s,'Rule added\n');X.redessiner&&X.redessiner();return}
 if(v==='delete'){const n=+a[2];if(n>=1&&n<=u.regles.length){u.regles.splice(n-1,1);out(s,'Rule deleted\n');X.redessiner&&X.redessiner();return}const act=a[2],p=(a[3]||'').replace(/\/tcp$/,'');const i=u.regles.findIndex(r=>r.action===act&&r.port===p);if(i<0){out(s,'Could not delete non-existent rule\n');return}u.regles.splice(i,1);out(s,'Rule deleted\n');X.redessiner&&X.redessiner();return}
 if(v==='reset'){st.ufw={actif:0,defaut:'deny',regles:[]};out(s,'Resetting all rules to installed defaults.\n');X.redessiner&&X.redessiner();return}
 out(s,'ERROR: Invalid syntax\n\nUsage: ufw COMMAND\n');
}
async function sshVers(s,a){
 const t=top(s);const arg=a.filter(x=>!x.startsWith('-'))[1]||'';const [u,h]=arg.includes('@')?arg.split('@'):['admin',arg];const d=resoudre(h);
 if(!d){out(s,`ssh: Could not resolve hostname ${h}: Name or service not known\n`);return}
 const de=objets[d].e;rendre(true);await pause(500);
 const x=acces(t.id,d,22);
 if(!x.ok){if(x.code==='filtre')await pause(1200);out(s,`ssh: connect to host ${de.nom} port 22: ${x.code==='refus'?'Connection refused':x.code==='net'?'Network is unreachable':'Connection timed out'}\n`);return}
 const cible=etat(d);
 if(u==='root'){const c=cible.fich['/etc/ssh/sshd_config']||'';if(/^\s*PermitRootLogin\s+no/mi.test(c)){out(s,`root@${de.nom}: Permission denied (publickey).\n`);return}}
 if(cible.os==='deb'){const c=cible.fich['/etc/ssh/sshd_config']||'';if(/^\s*PasswordAuthentication\s+no/mi.test(c)&&!t.cles){out(s,`L'authentification par clé publique a été utilisée, la clé du bastion est déposée sur ${de.nom}.\n`,'gr')}}
 out(s,`${u}@${de.nom}'s password:\nLinux ${de.nom} 6.1.0-28-amd64 #1 SMP PREEMPT_DYNAMIC Debian 6.1.119-1 x86_64\nLast login: Sun Dec 13 07:58:12 2026 from ${objets[t.id].e.ip}\n`);
 s.pile.push({id:d,user:u==='root'?'root':u,root:u==='root',cwd:u==='root'?'/root':'/home/'+u,psql:null,distant:true,par:'SSH'});
}
async function rdpVers(s,a){
 const t=top(s);const m=a.join(' ').match(/\/v:(\S+)/i);const d=resoudre(m?m[1]:'');
 if(!d){out(s,'Connexion Bureau à distance, l\'ordinateur distant est introuvable.\n','rg');return}
 rendre(true);await pause(600);const x=acces(t.id,d,3389);
 if(!x.ok){out(s,`Connexion Bureau à distance, impossible de se connecter à ${objets[d].e.nom}. ${x.motif}.\n`,'rg');return}
 if(etat(d).os!=='win'){out(s,`${objets[d].e.nom} ne propose pas le Bureau à distance.\n`,'rg');return}
 out(s,`Session Bureau à distance ouverte sur ${objets[d].e.nom}. PowerShell lancé dans la session.\n`,'gr');
 s.pile.push({id:d,user:'Administrateur',root:true,cwd:'C:\\Users\\Administrateur',psql:null,distant:true,par:'Bureau à distance'});
}
function psqlArgs(a){const o={};for(let i=1;i<a.length;i++){const k=a[i];if(k==='-h')o.h=a[++i];else if(k==='-U')o.U=a[++i];else if(k==='-d')o.d=a[++i];else if(k==='-c')o.c=a[++i];else if(k==='-p')o.p=a[++i];else if(k.startsWith('--host='))o.h=k.slice(7);else if(!k.startsWith('-'))o.d=o.d||k}return o}
async function psqlDistant(s,a){
 const t=top(s),st=etat(t.id),e=objets[t.id].e;
 if(st.os==='deb'&&!st.paquets.includes('postgresql-client')&&!st.paquets.includes('postgresql')){out(s,'-bash: psql : commande introuvable\n');return}
 if(st.os==='win'&&!st.psql){out(s,"psql : Le terme « psql » n'est pas reconnu comme nom d'applet de commande, fonction, fichier de script ou programme exécutable.\n",'rg');return}
 const o=psqlArgs(a);if(!o.h){if(e.role==='base'){out(s,`psql: error: connection to server on socket "/var/run/postgresql/.s.PGSQL.5432" failed: FATAL:  role "${t.root?'root':'admin'}" does not exist\n`);return}out(s,'psql: error: connection to server on socket "/var/run/postgresql/.s.PGSQL.5432" failed: No such file or directory\n\tIs the server running locally and accepting connections on that socket?\n');return}
 const d=resoudre(o.h);if(!d){out(s,`psql: error: could not translate host name "${o.h}" to address: Name or service not known\n`);return}
 const bid=X.baseId();const bip=bid?objets[bid].e.ip:'';
 if(d!==bid){rendre(true);await pause(400);const x=acces(t.id,d,5432);out(s,`psql: error: connection to server at "${o.h}" (${objets[d].e.ip}), port 5432 failed: ${x.ok||x.code==='refus'?'Connection refused':'Connection timed out'}\n`);return}
 const U=o.U||'admin';rendre(true);await pause(300);
 const x=acces(t.id,bid,5432);
 if(!x.ok){if(x.code==='filtre')await pause(1000);out(s,`psql: error: connection to server at "${o.h}" (${bip}), port 5432 failed: ${x.code==='refus'?'Connection refused\n\tIs the server running on that host and accepting TCP/IP connections?':x.code==='net'?'Network is unreachable':'Connection timed out\n\tIs the server running on that host and accepting TCP/IP connections?'}\n`);return}
 const h=hba(U,e.ip);
 if(!h.ok){out(s,`psql: error: connection to server at "${o.h}" (${bip}), port 5432 failed: FATAL:  no pg_hba.conf entry for host "${e.ip}", user "${U}", database "${o.d||U}", no encryption\n`);return}
 if(!X.comptes.some(c=>c.nom===U)){out(s,`psql: error: connection to server at "${o.h}" (${bip}), port 5432 failed: FATAL:  password authentication failed for user "${U}"\n`);return}
 if((o.d||U)!=='telemetrie'){out(s,`psql: error: connection to server at "${o.h}" (${bip}), port 5432 failed: FATAL:  database "${o.d||U}" does not exist\n`);return}
 const ctx={compte:U,su:false,depuis:{ok:true,src:e}};
 if(o.c){await psqlLigne(s,o.c.endsWith(';')?o.c:o.c+';',ctx);return}
 out(s,`Password for user ${U}:\npsql (${pgMajor}.2 (Debian ${pgMajor}.2-1.pgdg120+1))\nType "help" for help.\n\n`);
 t.psql=ctx;t.tampon='';
}
function psqlLocal(s){const t=top(s);const rl=objets[t.id].e.role;if(rl!=='base'&&rl!=='replique'){out(s,'sudo: psql : commande introuvable\n');return}if(!etat(t.id).svc.postgresql?.a){out(s,'psql: error: connection to server on socket "/var/run/postgresql/.s.PGSQL.5432" failed: No such file or directory\n');return}if(rl==='replique'){out(s,`psql (${pgMajor}.2)\nLa réplique n'est pas encore initialisée, aucune base telemetrie.\n`);return}out(s,`psql (${pgMajor}.2 (Debian ${pgMajor}.2-1.pgdg120+1))\nType "help" for help.\n\n`);t.psql={compte:'postgres',su:true,depuis:{ok:true,src:objets[t.id].e}};t.tampon=''}
async function psqlLigne(s,ligne,ctxDirect){
 const t=top(s);const ctx=ctxDirect||t.psql;const l=ligne.trim();
 if(!ctxDirect){if(l==='\\q'||l==='exit'||l==='quit'){t.psql=null;return}
  if(l==='help'){out(s,'You are using psql, the command-line interface to PostgreSQL.\nType:  \\dt to list tables\n       \\du to list roles\n       \\conninfo for connection info\n       \\q to quit\n       terminate with semicolon to execute query\n');return}
  if(l==='\\conninfo'){out(s,ctx.su?`You are connected to database "telemetrie" as user "postgres" via socket in "/var/run/postgresql" at port "5432".\n`:`You are connected to database "telemetrie" as user "${ctx.compte}" on host "${objets[X.baseId()].e.nom}" (address "${objets[X.baseId()].e.ip}") at port "5432".\n`);return}
  let q=null;if(l==='\\dt')q=`SELECT 'public' AS "Schema", tablename AS "Name", 'table' AS "Type", tableowner AS "Owner" FROM pg_tables WHERE schemaname='public' ORDER BY 2;`;if(l==='\\du')q=`SELECT rolname AS "Role name", CASE WHEN rolsuper THEN 'Superuser' WHEN NOT rolcanlogin THEN 'Cannot login' ELSE '' END AS "Attributes" FROM pg_roles WHERE rolname !~ '^pg_' ORDER BY 1;`;
  if(l.startsWith('\\')&&!q){out(s,`invalid command ${l.split(' ')[0]}\nTry \\? for help.\n`);return}
  if(!q){t.tampon=(t.tampon?t.tampon+'\n':'')+ligne;if(!t.tampon.trim().endsWith(';'))return;q=t.tampon;t.tampon=''}
  return psqlExec(s,q,ctx);
 }
 return psqlExec(s,l,ctx);
}
async function psqlExec(s,q,ctx){
 const r=await X.sql(ctx.compte,q,{depuis:ctx.depuis,su:ctx.su});
 if(r.erreur){out(s,'ERROR:  '+r.erreur+'\n');return}
 const b=r.bloc;if(!b||!b.fields||!b.fields.length){const m=q.trim().split(/\s+/)[0].toUpperCase();out(s,(m==='INSERT'?`INSERT 0 ${r.lignes}`:m==='UPDATE'||m==='DELETE'?`${m} ${r.lignes}`:m==='CREATE'||m==='DROP'||m==='ALTER'?`${m} ${(q.trim().split(/\s+/)[1]||'').toUpperCase()}`:m)+'\n');return}
 const cols=b.fields.map(f=>f.name);const fmt=v=>v===null?'':v instanceof Date?v.toISOString().replace('T',' ').slice(0,19):typeof v==='number'&&!Number.isInteger(v)?String(Math.round(v*1000)/1000):String(v);
 const rows=b.rows.slice(0,40).map(x=>cols.map(c=>fmt(x[c])));const w=cols.map((c,i)=>Math.max(c.length,...rows.map(r=>r[i].length)));
 out(s,' '+cols.map((c,i)=>c.padEnd(w[i])).join(' | ')+'\n'+w.map(n=>'-'.repeat(n+2)).join('+')+'\n'+rows.map(r=>' '+r.map((v,i)=>v.padEnd(w[i])).join(' | ')).join('\n')+(rows.length?'\n':'')+`(${b.rows.length} ${b.rows.length>1?'rows':'row'})${b.rows.length>40?', 40 affichées':''}\n\n`);
}
async function win(s,l){
 const t=top(s),st=etat(t.id),e=objets[t.id].e;
 const a=mots(l);const c=(a[0]||'').toLowerCase();
 const arg=n=>{const i=a.findIndex(x=>x.toLowerCase()==='-'+n.toLowerCase());return i>=0?a[i+1]:undefined};
 const has=n=>a.some(x=>x.toLowerCase()==='-'+n.toLowerCase());
 const pos=()=>a.slice(1).filter((x,i,arr)=>!x.startsWith('-')&&!(i>0&&arr[i-1].startsWith('-')&&!['-includemanagementtools','-force','-acceptall','-autoreboot','-accepteula'].includes(arr[i-1].toLowerCase())));
 const err=(m,cat)=>out(s,`${m}\n    + CategoryInfo          : ${cat||'ObjectNotFound'}\n`,'rg');
 const tableau=(cols,rows)=>{const w=cols.map((c,i)=>Math.max(c.length,...rows.map(r=>String(r[i]).length)));out(s,'\n'+cols.map((c,i)=>c.padEnd(w[i])).join(' ')+'\n'+w.map(n=>'-'.repeat(n)).join(' ')+'\n'+rows.map(r=>r.map((v,i)=>String(v).padEnd(w[i])).join(' ')).join('\n')+'\n\n')};
 const svcNom={TermService:'Services Bureau à distance',LanmanServer:'Serveur',Spooler:'Spouleur d\'impression',WinDefend:'Service Microsoft Defender Antivirus',EventLog:'Journal d\'événements Windows',W3SVC:'Service de publication World Wide Web',DNS:'Serveur DNS',NTDS:'Services de domaine Active Directory',Sysmon64:'Sysmon64',WazuhSvc:'Wazuh',sshd:'OpenSSH SSH Server',DHCPServer:'Serveur DHCP'};
 switch(c){
 case 'help':case 'get-help':out(s,`Commandes de ce serveur Windows Server 2022\n\n`,'tit');out(s,`Système       hostname whoami Get-ComputerInfo Get-HotFix Restart-Computer\nRôles         Get-WindowsFeature Install-WindowsFeature Uninstall-WindowsFeature Install-ADDSForest Get-ADDomain\nServices      Get-Service Start-Service Stop-Service Restart-Service Set-Service\nRéseau        ipconfig Get-NetIPAddress ping Test-NetConnection ssh mstsc\nPare-feu      Get-NetFirewallProfile Set-NetFirewallProfile Get-NetFirewallRule New-NetFirewallRule Remove-NetFirewallRule\nComptes       Get-LocalUser Disable-LocalUser\nDefender      Get-MpComputerStatus Set-MpPreference Update-MpSignature\nPartages      Get-SmbServerConfiguration Set-SmbServerConfiguration\nMises à jour  Install-Module Get-WindowsUpdate Install-WindowsUpdate\nOutils        Invoke-WebRequest Expand-Archive msiexec Get-ChildItem Get-WinEvent Get-ItemProperty Set-ItemProperty\nBase          psql\n\nGet-Help suivi d'une commande donne sa syntaxe.\n`);if(a[1]){const H={'install-windowsfeature':'Install-WindowsFeature -Name NOM [-IncludeManagementTools]','new-netfirewallrule':'New-NetFirewallRule -DisplayName NOM -Direction Inbound -LocalPort PORT -Protocol TCP -Action Allow','set-netfirewallprofile':'Set-NetFirewallProfile -Profile Domain,Public,Private -Enabled True','set-service':'Set-Service -Name NOM -StartupType Disabled|Manual|Automatic','test-netconnection':'Test-NetConnection HOTE -Port PORT','invoke-webrequest':'Invoke-WebRequest -Uri ADRESSE -OutFile FICHIER','msiexec':'msiexec /i FICHIER.msi /q PROPRIETE=VALEUR','install-addsforest':'Install-ADDSForest -DomainName NOM','set-mppreference':'Set-MpPreference -DisableRealtimeMonitoring $false','set-smbserverconfiguration':'Set-SmbServerConfiguration -EnableSMB1Protocol $false -Force','disable-localuser':'Disable-LocalUser -Name NOM','psql':'psql -h HOTE -U UTILISATEUR -d BASE'};s.lignes.pop();s.lignes.pop();out(s,(H[a[1].toLowerCase()]||`Aucune aide pour ${a[1]}`)+'\n')}return;
 case 'cls':case 'clear':case 'clear-host':s.lignes=[];return;
 case 'hostname':out(s,e.nom.toUpperCase()+'\n');return;
 case 'whoami':out(s,`${st.forest?st.forest.split('.')[0]:e.nom.toLowerCase()}\\administrateur\n`);return;
 case 'get-computerinfo':case 'systeminfo':out(s,`\nWindowsProductName            : Windows Server 2022 Standard\nWindowsVersion                : 2009\nOsBuildNumber                 : 20348\nCsName                        : ${e.nom.toUpperCase()}\nCsDomain                      : ${st.forest||'WORKGROUP'}\nCsModel                       : ${objets[t.id].M.mod}\nOsLastBootUpTime              : 07/12/2026 09:14:02\n\n`);return;
 case 'ipconfig':{const lien=relie(t.id);out(s,`\nConfiguration IP de Windows\n\n\nCarte Ethernet Ethernet0 :\n\n`+(lien?`   Suffixe DNS propre à la connexion. . . : kepler.local\n   Adresse IPv4. . . . . . . . . . . . . .: ${e.ip}\n   Masque de sous-réseau. . . . . . . . . : 255.255.255.0\n   Passerelle par défaut. . . . . . . . . : ${e.ip.replace(/\.\d+$/,'.1')}\n\n`:`   Statut du média. . . . . . . . . . . . : Média déconnecté\n\n`));return}
 case 'get-netipaddress':out(s,`\nIPAddress         : ${e.ip}\nInterfaceAlias    : Ethernet0\nAddressFamily     : IPv4\nPrefixLength      : 24\nPrefixOrigin      : Manual\nAddressState      : ${relie(t.id)?'Preferred':'Tentative'}\n\n`);return;
 case 'ping':{const h=pos()[0];const d=resoudre(h);if(!d){out(s,`La requête Ping n'a pas pu trouver l'hôte ${h||''}. Vérifiez le nom et essayez à nouveau.\n`);return}const de=objets[d].e;out(s,`\nEnvoi d'une requête 'Ping'  ${de.nom} [${de.ip}] avec 32 octets de données :\n`);const r=acces(t.id,d,'icmp');const ok=r.ok||r.code==='refus'||(e.zone===de.zone&&X.cheminVers(t.id,d));for(let k=0;k<4;k++){rendre(true);await pause(300);out(s,ok?`Réponse de ${de.ip} : octets=32 temps<1ms TTL=64\n`:`Délai d'attente de la demande dépassé.\n`)}out(s,`\nStatistiques Ping pour ${de.ip}:\n    Paquets : envoyés = 4, reçus = ${ok?4:0}, perdus = ${ok?0:4} (perte ${ok?0:100}%),\n`);return}
 case 'test-netconnection':case 'tnc':{const h=pos()[0];const p=+arg('Port')||0;const d=resoudre(h);if(!d){out(s,`AVERTISSEMENT : Name resolution of ${h} failed\n`,'ja');return}rendre(true);await pause(p?700:400);const x=p?acces(t.id,d,p):{ok:true};if(!x.ok&&p)out(s,`AVERTISSEMENT : TCP connect to (${objets[d].e.ip} : ${p}) failed\n`,'ja');out(s,`\nComputerName     : ${objets[d].e.nom}\nRemoteAddress    : ${objets[d].e.ip}\n${p?`RemotePort       : ${p}\n`:''}InterfaceAlias   : Ethernet0\nSourceAddress    : ${e.ip}\n${p?`TcpTestSucceeded : ${x.ok?'True':'False'}`:`PingSucceeded    : ${acces(t.id,d,'icmp').code!=='net'?'True':'False'}`}\n\n`);return}
 case 'get-windowsfeature':{const f=pos()[0];const L=Object.entries(FEAT).filter(([k])=>!f||k.toLowerCase()===f.toLowerCase().replace(/\*/g,'')||f.includes('*')&&k.toLowerCase().startsWith(f.toLowerCase().replace('*','')));out(s,'\nDisplay Name                                            Name                       Install State\n------------                                            ----                       -------------\n'+L.map(([k,v])=>`${(st.feat.includes(k)?'[X] ':'[ ] ')+v}`.padEnd(56)+k.padEnd(27)+(st.feat.includes(k)?'Installed':'Available')).join('\n')+'\n\n');return}
 case 'install-windowsfeature':case 'add-windowsfeature':{const n=(arg('Name')||pos()[0]||'').split(',').filter(Boolean);if(!n.length){err('Install-WindowsFeature : Impossible de lier l\'argument au paramètre « Name », car il a la valeur Null.','InvalidData');return}const ko=n.find(x=>!FEAT[x]);if(ko){err(`Install-WindowsFeature : ArgumentNotValid: Le nom de rôle, service de rôle ou fonctionnalité n'est pas valide : '${ko}'. Le nom est introuvable.`,'InvalidArgument');return}out(s,'\n');await lent(s,['Démarrage de l\'installation','[oooooooooo                                        ] 20%','[oooooooooooooooooooooooooo                        ] 52%','[ooooooooooooooooooooooooooooooooooooooooooo       ] 86%'],400);for(const x of n)if(!st.feat.includes(x))st.feat.push(x);if(n.includes('DNS'))st.svc.DNS={a:1,d:'Automatic'};if(n.includes('Web-Server'))st.svc.W3SVC={a:1,d:'Automatic'};if(n.includes('DHCP'))st.svc.DHCPServer={a:1,d:'Automatic'};if(n.includes('FS-SMB1'))st.smb1=true;tableau(['Success','Restart Needed','Exit Code','Feature Result'],[['True','No','Success',`{${n.map(x=>FEAT[x]).join(', ')}}`]]);if(n.includes('AD-Domain-Services'))out(s,'AVERTISSEMENT : Pour que ce serveur devienne contrôleur de domaine, promouvez-le avec Install-ADDSForest.\n','ja');X.redessiner&&X.redessiner();return}
 case 'uninstall-windowsfeature':case 'remove-windowsfeature':{const n=(arg('Name')||pos()[0]||'').split(',').filter(Boolean);for(const x of n){st.feat=st.feat.filter(f=>f!==x);if(x==='FS-SMB1')st.smb1=false;if(x==='Web-Server')delete st.svc.W3SVC;if(x==='DNS')delete st.svc.DNS}await lent(s,['Démarrage de la désinstallation','[oooooooooooooooooooooooooooooooooooooooooooo      ] 88%'],400);tableau(['Success','Restart Needed','Exit Code','Feature Result'],[['True',n.includes('FS-SMB1')?'Yes':'No','Success',`{${n.map(x=>FEAT[x]||x).join(', ')}}`]]);if(n.includes('FS-SMB1'))st.reboot=true;X.redessiner&&X.redessiner();return}
 case 'install-addsforest':{if(!st.feat.includes('AD-Domain-Services')){err('Install-ADDSForest : Le terme « Install-ADDSForest » n\'est pas reconnu. Installez d\'abord le rôle AD-Domain-Services.');return}const d=arg('DomainName');if(!d||!d.includes('.')){err('Install-ADDSForest : Le paramètre DomainName doit être un nom de domaine complet, par exemple kepler.local.','InvalidArgument');return}if(st.forest){err('Install-ADDSForest : Ce serveur est déjà contrôleur du domaine '+st.forest,'InvalidOperation');return}out(s,'SafeModeAdministratorPassword : ************\nConfirmer SafeModeAdministratorPassword : ************\n\nLe serveur cible sera configuré en tant que contrôleur de domaine et redémarré à la fin de l\'opération.\nVoulez-vous continuer cette opération ?\n[O] Oui  [T] Oui pour tout  [N] Non  [U] Suspendre  [?] Aide (la valeur par défaut est « O ») : O\n');await lent(s,['Vérification de la configuration requise','Création de la base de données NTDS','Création de la forêt '+d,'Installation du serveur DNS','Configuration du partage SYSVOL','Redémarrage du serveur'],420);st.forest=d;st.feat.includes('DNS')||st.feat.push('DNS');st.svc.DNS={a:1,d:'Automatic'};st.svc.NTDS={a:1,d:'Automatic'};s.lignes=[];out(s,'Windows PowerShell\nCopyright (C) Microsoft Corporation. Tous droits réservés.\n\n');return}
 case 'get-addomain':{if(!st.forest){err('Get-ADDomain : Impossible de trouver un domaine par défaut ou le service Web Active Directory n\'est pas en cours d\'exécution.','ResourceUnavailable');return}const p=st.forest.split('.');out(s,`\nDNSRoot              : ${st.forest}\nNetBIOSName          : ${p[0].toUpperCase()}\nDistinguishedName    : ${p.map(x=>'DC='+x).join(',')}\nDomainMode           : Windows2016Domain\nPDCEmulator          : ${e.nom}.${st.forest}\n\n`);return}
 case 'get-service':case 'gsv':{const n=pos()[0];const L=Object.entries(st.svc).filter(([k])=>!n||k.toLowerCase()===n.toLowerCase()||n.includes('*')&&k.toLowerCase().startsWith(n.toLowerCase().replace('*','')));if(n&&!L.length){err(`Get-Service : Impossible de trouver un service assorti du nom « ${n} ».`);return}tableau(['Status','Name','DisplayName'],L.map(([k,v])=>[v.a?'Running':'Stopped',k,svcNom[k]||k]));return}
 case 'start-service':case 'stop-service':case 'restart-service':{const n=arg('Name')||pos()[0];const v=st.svc[n]||st.svc[Object.keys(st.svc).find(k=>k.toLowerCase()===(n||'').toLowerCase())];if(!v){err(`${a[0]} : Impossible de trouver un service assorti du nom « ${n} ».`);return}if(c==='stop-service')v.a=0;else{if(v.d==='Disabled'){err(`Start-Service : Le service « ${n} » ne peut pas être démarré, car il est désactivé.`,'OpenError');return}v.a=1}X.redessiner&&X.redessiner();return}
 case 'net':{if((a[1]||'').toLowerCase()==='start'&&a[2]){const v=st.svc[a[2]];if(!v){out(s,`Le nom de service n'est pas valide.\n`);return}v.a=1;out(s,`Le service ${svcNom[a[2]]||a[2]} a démarré.\n`);return}out(s,'La syntaxe de cette commande est :\nNET START SERVICE\n');return}
 case 'set-service':{const n=arg('Name')||pos()[0];const v=st.svc[n];if(!v){err(`Set-Service : Le service ${n} est introuvable sur l'ordinateur.`);return}const ty=arg('StartupType');if(ty){if(!/^(Disabled|Manual|Automatic)$/i.test(ty)){err('Set-Service : Valeur de StartupType non valide.','InvalidArgument');return}v.d=ty[0].toUpperCase()+ty.slice(1).toLowerCase()}const stt=arg('Status');if(stt)v.a=/running/i.test(stt)?1:0;return}
 case 'get-netfirewallprofile':tableau(['Name','Enabled','DefaultInboundAction','DefaultOutboundAction'],['Domain','Private','Public'].map(p=>[p,st.fw[p]?'True':'False','NotConfigured','NotConfigured']));return;
 case 'set-netfirewallprofile':{const p=(arg('Profile')||arg('Name')||'Domain,Public,Private').split(',');const en=arg('Enabled');if(en===undefined){return}const v=/true|1/i.test(en)?1:0;for(const x of p){const k=['Domain','Private','Public'].find(z=>z.toLowerCase()===x.trim().toLowerCase());if(!k){err(`Set-NetFirewallProfile : Profil ${x} introuvable.`);return}st.fw[k]=v}X.redessiner&&X.redessiner();return}
 case 'get-netfirewallrule':{const R=[['Bureau à distance - Mode utilisateur (TCP-Entrée)','Inbound','Allow','3389'],['Partage de fichiers et d\'imprimantes (SMB-Entrée)','Inbound','Allow','445'],...st.regles.map(r=>[r.nom,r.dir,r.action,r.port])];tableau(['DisplayName','Direction','Action','LocalPort'],R);return}
 case 'new-netfirewallrule':{const nom=arg('DisplayName')||arg('Name');const p=arg('LocalPort');const ac=arg('Action')||'Allow';const di=arg('Direction')||'Inbound';if(!nom||!p||!/^\d+$/.test(p)){err('New-NetFirewallRule : Paramètres manquants. Indiquez au moins -DisplayName et -LocalPort, avec -Protocol TCP.','InvalidArgument');return}if(!/^(Allow|Block)$/i.test(ac)){err('New-NetFirewallRule : Action doit valoir Allow ou Block.','InvalidArgument');return}st.regles.push({nom,port:p,action:/allow/i.test(ac)?'Allow':'Block',dir:/out/i.test(di)?'Outbound':'Inbound'});out(s,`\nName                  : {${crypto.randomUUID?crypto.randomUUID():Date.now()}}\nDisplayName           : ${nom}\nEnabled               : True\nDirection             : ${/out/i.test(di)?'Outbound':'Inbound'}\nAction                : ${/allow/i.test(ac)?'Allow':'Block'}\nPrimaryStatus         : OK\n\n`);X.redessiner&&X.redessiner();return}
 case 'remove-netfirewallrule':{const nom=arg('DisplayName');const i=st.regles.findIndex(r=>r.nom===nom);if(i<0){err(`Remove-NetFirewallRule : Aucun objet MSFT_NetFirewallRule trouvé avec la propriété « DisplayName » égale à « ${nom} ».`);return}st.regles.splice(i,1);X.redessiner&&X.redessiner();return}
 case 'get-localuser':tableau(['Name','Enabled','Description'],st.users.map(u=>[u,u==='Invité'?(st.invite?'True':'False'):u==='Administrateur'?'True':'False',u==='Administrateur'?'Compte d\'utilisateur d\'administration':u==='Invité'?'Compte d\'utilisateur invité':'Compte système']));return;
 case 'disable-localuser':case 'enable-localuser':{const n=arg('Name')||pos()[0];if(!st.users.includes(n)){err(`${a[0]} : L'utilisateur ${n} est introuvable.`);return}if(n==='Invité'||n==='Guest')st.invite=c==='enable-localuser';return}
 case 'get-mpcomputerstatus':out(s,`\nAMServiceEnabled                : True\nAntivirusEnabled                : True\nAntivirusSignatureLastUpdated   : ${st.sig?'13/12/2026 06:12:40':'02/09/2026 03:40:11'}\nAntivirusSignatureAge           : ${st.sig?0:102}\nRealTimeProtectionEnabled       : ${st.rt?'True':'False'}\nIoavProtectionEnabled           : ${st.rt?'True':'False'}\nBehaviorMonitorEnabled          : ${st.rt?'True':'False'}\n\n`);return;
 case 'set-mppreference':{const v=arg('DisableRealtimeMonitoring');if(v!==undefined)st.rt=/\$?false|0/i.test(v);return}
 case 'update-mpsignature':{if(!surReseau(t.id)){err('Update-MpSignature : Impossible de joindre le serveur de mises à jour. Le serveur n\'est raccordé à aucun réseau.','ConnectionError');return}await lent(s,['Recherche de mises à jour des signatures','Téléchargement de la définition 1.421.880.0'],400);st.sig=true;return}
 case 'get-smbserverconfiguration':out(s,`\nEnableSMB1Protocol              : ${st.smb1?'True':'False'}\nEnableSMB2Protocol              : True\nEncryptData                     : False\nRequireSecuritySignature        : False\n\n`);return;
 case 'set-smbserverconfiguration':{const v=arg('EnableSMB1Protocol');if(v!==undefined){if(!has('Force'))out(s,'Confirmer\nVoulez-vous vraiment effectuer cette action ?\n[O] Oui  [N] Non (la valeur par défaut est « O ») : O\n');st.smb1=/\$?true|1/i.test(v)}return}
 case 'get-hotfix':tableau(['Source','Description','HotFixID','InstalledOn'],[[e.nom.toUpperCase(),'Update','KB5012170','12/08/2026'],[e.nom.toUpperCase(),'Security Update','KB5031364','14/09/2026'],...(st.maj===0?[[e.nom.toUpperCase(),'Security Update',MAJ_WIN[0],'13/12/2026']]:[])]);return;
 case 'install-module':{const n=arg('Name')||pos()[0];if(!n){err('Install-Module : Indiquez le nom du module.','InvalidArgument');return}if(!surReseau(t.id)){err('Install-Module : Impossible de joindre la galerie PowerShell. Le serveur n\'est raccordé à aucun réseau.','ConnectionError');return}if(!/^(PSWindowsUpdate)$/i.test(n)){err(`Install-Module : Aucune correspondance trouvée pour les critères de recherche spécifiés et le nom de module « ${n} ».`);return}if(!has('Force'))out(s,'\nLe fournisseur NuGet est requis pour continuer. Voulez-vous installer NuGet maintenant ?\n[O] Oui  [N] Non (la valeur par défaut est « O ») : O\n\nRéférentiel non approuvé. Voulez-vous vraiment installer les modules à partir de « PSGallery » ?\n[O] Oui  [T] Oui pour tout  [N] Non (la valeur par défaut est « N ») : O\n');await lent(s,['Installation du module PSWindowsUpdate 2.2.1.5'],500);st.mods.push('PSWindowsUpdate');return}
 case 'get-windowsupdate':case 'install-windowsupdate':{if(!st.mods.includes('PSWindowsUpdate')){err(`${a[0]} : Le terme « ${a[0]} » n'est pas reconnu comme nom d'applet de commande. Installez le module PSWindowsUpdate.`);return}if(!surReseau(t.id)){err(`${a[0]} : Impossible de joindre Windows Update.`,'ConnectionError');return}if(!st.maj){out(s,'Aucune mise à jour disponible.\n');return}const L=MAJ_WIN.slice(0,st.maj);if(c==='get-windowsupdate'){tableau(['ComputerName','Status','KB','Size','Title'],L.map((k,i)=>[e.nom.toUpperCase(),'-------',k,(40+i*37)+'MB',i===0?'2026-12 Mise à jour cumulative pour Microsoft server operating system version 21H2':'Mise à jour de sécurité']));return}if(!has('AcceptAll'))out(s,'Confirmer\nVoulez-vous installer ces mises à jour ? [O] Oui  [T] Oui pour tout : T\n');const P=[];for(const k of L)P.push(`${e.nom.toUpperCase()}  Accepted   ${k}`);for(const k of L)P.push(`${e.nom.toUpperCase()}  Downloaded ${k}`);for(const k of L)P.push(`${e.nom.toUpperCase()}  Installed  ${k}`);await lent(s,P,90);st.maj=0;st.reboot=true;out(s,'Redémarrage requis. Exécutez Restart-Computer.\n','ja');return}
 case 'restart-computer':{out(s,'\n');rendre(true);ecran.innerHTML=`<div class="kvm-demarre win"><div><h3>Redémarrage</h3><p>${esc(e.nom)}</p><div class="kvm-barre"><i></i></div></div></div>`;await pause(1600);st.reboot=false;if(s.pile.length>1){s.pile.pop();out(s,`La session Bureau à distance sur ${e.nom} a été fermée par le redémarrage.\n`,'gr');return}s.lignes=[];out(s,'Windows PowerShell\nCopyright (C) Microsoft Corporation. Tous droits réservés.\n\n');return}
 case 'invoke-webrequest':case 'iwr':case 'wget':case 'curl':{const u=arg('Uri')||pos()[0]||'';const f=arg('OutFile');if(!surReseau(t.id)){err(`${a[0]} : Impossible de se connecter au serveur distant`,'InvalidOperation');return}let fic=null;if(/sysinternals\.com.*sysmon\.zip/i.test(u))fic='Sysmon.zip';else if(/packages\.wazuh\.com.*wazuh-agent.*\.msi/i.test(u))fic=u.split('/').pop();else if(/sysmonconfig.*\.xml/i.test(u))fic='sysmonconfig.xml';if(!fic){err(`${a[0]} : Le serveur distant a retourné une erreur : (404) Introuvable.`,'InvalidOperation');return}if(!f){out(s,`\nStatusCode        : 200\nStatusDescription : OK\nRawContentLength  : ${fic.endsWith('msi')?'5481472':'4697210'}\n\n`);return}rendre(true);await pause(700);st.fich.push(f);return}
 case 'expand-archive':{const p=arg('Path')||pos()[0];if(!st.fich.includes(p)&&!st.fich.includes(p?.replace(/^\.\\/,''))){err(`Expand-Archive : Le chemin « ${p} » n'existe pas ou n'est pas un chemin d'accès valide.`);return}if(/sysmon/i.test(p))st.fich.push('Sysmon64.exe','Sysmon.exe','Eula.txt');return}
 case 'get-childitem':case 'dir':case 'ls':out(s,`\n    Répertoire : ${t.cwd}\n\nMode                 LastWriteTime         Length Name\n----                 -------------         ------ ----\nd-r---        07/12/2026     09:14                Desktop\nd-r---        07/12/2026     09:14                Documents\nd-r---        07/12/2026     09:14                Downloads\n${st.fich.map(f=>`-a----        13/12/2026     08:20        ${String(f.endsWith('msi')?5481472:f.endsWith('exe')?4243312:f.endsWith('xml')?122880:4697210).padStart(7)} ${f}`).join('\n')}\n\n`);return;
 case '.\\sysmon64.exe':case 'sysmon64.exe':case '.\\sysmon64':case '.\\sysmon.exe':{if(!st.fich.includes('Sysmon64.exe')){err(`${a[0]} : Le terme « ${a[0]} » n'est pas reconnu comme nom d'applet de commande, fonction, fichier de script ou programme exécutable.`);return}if(!a.some(x=>/^-accepteula$/i.test(x))){out(s,'\nSystem Monitor v15.15 - System activity monitor\nBy Mark Russinovich and Thomas Garnier\n\nLe contrat de licence doit être accepté, ajoutez -accepteula.\n');return}if(!a.some(x=>/^-i$/i.test(x))){out(s,'\nUsage:\n  Install:    Sysmon64.exe -i [<configfile>]\n  Uninstall:  Sysmon64.exe -u\n');return}await lent(s,['','System Monitor v15.15 - System activity monitor','Copyright (C) 2014-2024 Mark Russinovich and Thomas Garnier','',a.some(x=>/\.xml$/i.test(x))?'Loading configuration file with schema version 4.90':'Configuration par défaut, seuls les processus et connexions principaux sont journalisés','Sysmon64 installed.','SysmonDrv installed.','Starting SysmonDrv.','SysmonDrv started.','Starting Sysmon64..','Sysmon64 started.'],120);st.svc.Sysmon64={a:1,d:'Automatic'};return}
 case 'msiexec':case 'msiexec.exe':{const f=(a.find(x=>/\.msi$/i.test(x))||'').replace(/^\.\\/,'');if(!f||!st.fich.includes(f)){out(s,'Impossible d\'ouvrir ce package d\'installation. Vérifiez que le package existe.\n','rg');return}const m=a.find(x=>/^WAZUH_MANAGER=/i.test(x));rendre(true);await pause(1200);st.svc.WazuhSvc={a:0,d:'Automatic'};st.wazuh=m?m.split('=')[1].replace(/['"]/g,''):'';return}
 case 'get-winevent':{const n=+arg('MaxEvents')||10;const L=[];if(e.zone==='Zone exposée'){for(let i=0;i<n;i++)L.push([`13/12/2026 04:${String(10+i).padStart(2,'0')}:2${i%10}`,i%4===3?4624:4625,'Information',i%4===3?'L\'ouverture de session d\'un compte s\'est déroulée correctement.':'Échec d\'ouverture de session d\'un compte. Source 10.20.10.5'])}else L.push(['13/12/2026 07:58:12',4624,'Information','L\'ouverture de session d\'un compte s\'est déroulée correctement.']);tableau(['TimeCreated','Id','LevelDisplayName','Message'],L);return}
 case 'get-itemproperty':{const n=arg('Name');if(/terminal server.*rdp-tcp/i.test(l)){out(s,`\n${n||'UserAuthentication'} : ${st.nla}\nPSPath : Microsoft.PowerShell.Core\\Registry::HKEY_LOCAL_MACHINE\\System\\CurrentControlSet\\Control\\Terminal Server\\WinStations\\RDP-Tcp\n\n`);return}err('Get-ItemProperty : Impossible de trouver le chemin d\'accès, car il n\'existe pas.');return}
 case 'set-itemproperty':{if(/terminal server.*rdp-tcp/i.test(l)&&/userauthentication/i.test(l)){const v=arg('Value');st.nla=+v===1?1:0;return}err('Set-ItemProperty : Impossible de trouver le chemin d\'accès, car il n\'existe pas.');return}
 case 'get-content':case 'type':case 'cat':{const f=arg('Path')||pos()[0];if(f&&/eula/i.test(f)&&st.fich.includes('Eula.txt')){out(s,'Sysinternals Software License Terms\n');return}err(`Get-Content : Impossible de trouver le chemin d'accès « ${f} », car il n'existe pas.`);return}
 case 'psql':case 'psql.exe':return psqlDistant(s,a);
 case 'ssh':return sshVers(s,a);
 case 'mstsc':case 'mstsc.exe':return rdpVers(s,a);
 case 'exit':{if(s.pile.length>1){s.pile.pop();out(s,`Session sur ${e.nom} fermée.\n`,'gr');return}out(s,'La console locale reste ouverte. Fermez l\'onglet pour la quitter.\n','gr');return}
 case 'cd':case 'set-location':return;
 default:err(`${a[0]} : Le terme « ${a[0]} » n'est pas reconnu comme nom d'applet de commande, fonction, fichier de script ou programme exécutable. Vérifiez l'orthographe du nom, ou si un chemin d'accès existe, vérifiez que le chemin d'accès est correct et réessayez.`);
 }
}
const PYV='3.14.2';
let pyFg=null,pidN=4210;const jobs=[];
function moteur(){
 const m={w:new Worker(new URL('pyworker.js',location.href),{type:'module'}),k:0,fins:new Map(),srcId:null,sortie:null,charge:false};
 m.pret=new Promise((ok,ko)=>{m.okP=ok;m.koP=ko});
 m.w.onmessage=async ev=>{const d=ev.data;
  if(d.t==='pret'){m.charge=true;m.okP()}
  else if(d.t==='echec')m.koP(new Error(d.msg));
  else if(d.t==='out'){m.sortie&&m.sortie(d.txt,d.err)}
  else if(d.t==='publier'){X.publier&&X.publier(objets[m.srcId]?.e.nom||'',d.args[0],d.args[1])}
  else if(d.t==='appel'){let val;try{val=await appelPy(m.srcId,d.f,d.args)}catch(e){val={erreur:e.message}}if(!m.mort)m.w.postMessage({t:'rep',n:d.n,val})}
  else if(d.t==='fin'){const f=m.fins.get(d.k);if(f){m.fins.delete(d.k);f(d)}}
 };
 m.w.onerror=e=>{e.preventDefault&&e.preventDefault();m.koP(new Error(e.message||'chargement impossible'))};
 m.envoyer=o=>new Promise(ok=>{const k=++m.k;m.fins.set(k,ok);m.w.postMessage({...o,k})});
 m.arreter=()=>{m.mort=true;m.w.terminate();for(const f of m.fins.values())f({stop:true});m.fins.clear()};
 return m;
}
const lignesJs=b=>{if(!b||!b.fields||!b.fields.length)return [];return b.rows.slice(0,5000).map(r=>{const o={};for(const f of b.fields){let v=r[f.name];if(v instanceof Date)v=v.toISOString();else if(typeof v==='bigint')v=Number(v);o[f.name]=v}return o})};
async function appelPy(src,f,a){
 const se=objets[src]?.e;if(!se)return {reseau:'Le serveur qui porte ce script a été retiré'};
 if(f==='port'){const d=resoudre(a[0]);if(!d)return {inconnu:1};if(d===src)return {ok:ecoute(src,a[1])};const x=acces(src,d,a[1]);if(!x.ok&&x.code==='filtre')await pause(700);else await pause(40);return {ok:x.ok}}
 if(f==='requete'){
  const [q,compte,h]=a;const bid=X.baseId();if(!bid)return {reseau:'Aucun serveur de base PostgreSQL en service'};
  if(h){const d=resoudre(h);if(!d)return {reseau:`Hôte inconnu ${h}`};if(d!==bid){const x=acces(src,d,5432);return {reseau:`${objets[d].e.nom} port 5432, ${x.ok||x.code==='refus'?'connexion refusée':'délai dépassé'}`}}}
  const x=acces(src,bid,5432);if(!x.ok){await pause(x.code==='filtre'?900:60);return {reseau:x.motif}}
  const hb=hba(compte,se.ip);if(!hb.ok)return {reseau:hb.motif};
  if(!X.comptes.some(c=>c.nom===compte))return {reseau:`Authentification refusée pour ${compte}`};
  const r=await X.sql(compte,q,{depuis:{ok:true,src:se}});
  if(r.erreur)return {erreur:r.erreur};
  return {lignes:lignesJs(r.bloc)};
 }
 return {erreur:'appel inconnu'};
}
const lisible=(p,root,user)=>root||!(p.includes('auth.log')||p.includes('pg_hba')||p.startsWith('/root/'));
function ctxPy(t,root){
 root=root||t.root;const st=etat(t.id),e=objets[t.id].e,user=root?'root':t.user;const fichiers={};
 for(const [k,v] of Object.entries(st.fich))if(lisible(k,root,user)&&typeof v==='string')fichiers[k]=v;
 return {root,user,cwd:t.cwd,fichiers,ecrire:root?['/home','/tmp','/root','/etc','/var','/srv','/opt']:['/home','/tmp'],
  serveur:{nom:e.nom,ip:e.ip,zone:e.zone||'',role:e.role||''},
  serveurs:Object.values(objets).filter(o=>osDe(o.e.id)).map(o=>({nom:o.e.nom,ip:o.e.ip,zone:o.e.zone||'',role:o.e.role||''}))};
}
function rendreFichiers(t,ctx,recu){
 if(!recu)return;const st=etat(t.id);const ok=p=>p.startsWith('/home/')||p.startsWith('/tmp/')||ctx.root&&(p in ctx.fichiers||/^\/(root|srv|opt)\//.test(p));
 for(const [p,c] of Object.entries(recu)){if(ctx.fichiers[p]===c)continue;if(ok(p))st.fich[p]=c}
 for(const p of Object.keys(ctx.fichiers))if((p.startsWith('/home/')||p.startsWith('/tmp/'))&&!(p in recu))delete st.fich[p];
 sauver();
}
async function pyMoteur(s){
 if(pyFg&&!pyFg.mort)return pyFg;
 pyFg=moteur();
 if(!pyDejaCharge){out(s,'Préparation de l\'interpréteur Python, quelques secondes la première fois.\n','gr');rendre(true)}
 try{await pyFg.pret;pyDejaCharge=true}catch(err){out(s,'Python ne peut pas démarrer dans ce navigateur, '+err.message+'\n','rg');pyFg=null;return null}
 if(!pyDejaVu){pyDejaVu=true;s.lignes.splice(-1,1)}
 return pyFg;
}
let pyDejaCharge=false,pyDejaVu=false;
async function pyLancer(s,src,nom,argv,root){
 const t=top(s);const m=await pyMoteur(s);if(!m)return;
 const ctx=ctxPy(t,root);m.srcId=t.id;
 let tamp='',minu=null;m.sortie=txt=>{out(s,txt);if(!minu)minu=setTimeout(()=>{minu=null;if(active===s&&s.occupe&&!s.nano)rendre(true)},40)};
 s.pyRun={arreter:()=>{m.arreter();pyFg=null}};
 const r=await m.envoyer({t:'run',src,nom,argv,ctx});
 s.pyRun=null;m.sortie=null;
 if(r.stop){out(s,'^C\nTraceback (most recent call last):\n  File "'+nom+'", line 1, in <module>\nKeyboardInterrupt\n');return}
 rendreFichiers(t,ctx,r.fichiers);
}
async function pyFond(s,src,nom,argv,root){
 const t=top(s),st=etat(t.id);const m=moteur();m.srcId=t.id;const pid=++pidN+Math.floor(Math.random()*7);const num=jobs.filter(j=>j.srv===t.id).length+1;
 const f=(t.cwd==='/'?'':t.cwd)+'/nohup.out';
 const job={pid,num,srv:t.id,cmd:'python3 '+[nom,...argv.slice(1)].join(' '),user:root||t.root?'root':t.user,debut:new Date(),m};jobs.push(job);
 out(s,`[${num}] ${pid}\n`);out(s,`nohup: les sorties sont ajoutées à « nohup.out »\n`,'gr');
 m.sortie=txt=>{const v=(st.fich[f]||'')+txt;st.fich[f]=v.length>60000?v.slice(-50000):v};
 (async()=>{try{await m.pret}catch(err){st.fich[f]=(st.fich[f]||'')+'Python ne peut pas démarrer, '+err.message+'\n';jobs.splice(jobs.indexOf(job),1);return}
  const ctx=ctxPy(t,root);const r=await m.envoyer({t:'run',src,nom,argv,ctx});if(!r.stop){rendreFichiers(t,ctx,r.fichiers);m.arreter()}
  const i=jobs.indexOf(job);if(i>=0)jobs.splice(i,1);sauver()})();
}
async function python(s,a,l,root,fond){
 const t=top(s),st=etat(t.id);
 if(!st.paquets.includes('python3')){out(s,`-bash: ${a[0]} : commande introuvable\n`);return}
 if(a[1]==='-V'||a[1]==='--version'){out(s,`Python ${PYV}\n`);return}
 if(a[1]==='-m'){const md=a[2]||'';if(md==='pip')return pip(s,['pip',...a.slice(3)],st);if(md==='venv'){out(s,`L'environnement virtuel n'est pas proposé sur cette console. Seule la bibliothèque standard de Python est présente.\n`,'gr');return}out(s,`/usr/bin/python3: No module named ${md}\n`);return}
 if(a[1]==='-c'){const src=a[2]||'';if(fond)return pyFond(s,src,'<string>',['-c'],root);return pyLancer(s,src,'<string>',['-c',...a.slice(3)],root)}
 if(!a[1]){if(fond){out(s,`[1]+  Stopped                 python3\n`);return}out(s,`Python ${PYV} (main, Nov 28 2026, 09:41:12) [GCC 12.2.0] on linux\nType "help", "copyright", "credits" or "license" for more information.\n`);const m=await pyMoteur(s);if(!m)return;t.py={tampon:'',root,cle:t.id+':'+(root||t.root?'root':t.user)};return}
 const [k,v]=lireFichier(st,a[1],t.cwd);
 if(v===undefined){out(s,`python3: can't open file '${k}': [Errno 2] No such file or directory\n`);return}
 if(!lisible(k,root)){out(s,`python3: can't open file '${k}': [Errno 13] Permission denied\n`);return}
 if(fond)return pyFond(s,v,k,[a[1],...a.slice(2)],root);
 return pyLancer(s,v,k,[a[1],...a.slice(2)],root);
}
async function pyLigne(s,l){
 const t=top(s),P=t.py;
 if(!P.tampon&&/^\s*(exit|quit)(\(\))?\s*$/.test(l)){t.py=null;return}
 P.tampon=P.tampon?P.tampon+'\n'+l:l;
 if(!P.tampon.trim()){P.tampon='';return}
 const m=await pyMoteur(s);if(!m){t.py=null;return}
 const ctx=ctxPy(t,P.root);m.srcId=t.id;
 if(P.tampon.includes('\n')&&l.trim()!==''){return}
 if(!P.tampon.includes('\n')){const c=await m.envoyer({t:'complet',src:P.tampon,ctx});if(c.complet==='non')return}
 const src=P.tampon;P.tampon='';
 let minu=null;m.sortie=txt=>{out(s,txt);if(!minu)minu=setTimeout(()=>{minu=null;if(active===s&&s.occupe&&!s.nano)rendre(true)},40)};
 s.pyRun={arreter:()=>{m.arreter();pyFg=null}};
 const r=await m.envoyer({t:'ligne',src,cle:P.cle,ctx});
 s.pyRun=null;m.sortie=null;
 if(r.stop){out(s,'^C\nKeyboardInterrupt\n');return}
 rendreFichiers(t,ctx,r.fichiers);
 if(r.etat==='quitter')t.py=null;
}
function pip(s,a,st){
 if(!st.paquets.includes('python3-pip')){out(s,`-bash: ${a[0]} : commande introuvable\n`);return}
 if(a[1]==='install'){out(s,`error: externally-managed-environment\n\n× This environment is externally managed\n╰─> To install Python packages system-wide, try apt install\n    python3-xyz, where xyz is the package you are trying to\n    install.\n\n    If you wish to install a non-Debian-packaged Python package,\n    create a virtual environment using python3 -m venv path/to/venv.\n\nnote: If you believe this is a mistake, please contact your Python installation or OS distribution provider.\nhint: See PEP 668 for the detailed specification.\n`);return}
 if(a[1]==='list'){out(s,'Package    Version\n---------- -------\npip        23.0.1\nsetuptools 66.1.1\nwheel      0.38.4\n');return}
 out(s,`Usage:\n  pip <command> [options]\n`);
}
function ps(s){
 const t=top(s);const L=jobs.filter(j=>j.srv===t.id);
 out(s,'    PID TTY          TIME CMD\n   1187 pts/0    00:00:00 bash\n'+L.map(j=>`${String(j.pid).padStart(7)} pts/0    00:00:0${Math.min(9,Math.floor((Date.now()-j.debut)/60000))} python3`).join('\n')+(L.length?'\n':'')+`${String(pidN+40).padStart(7)} pts/0    00:00:00 ps\n`);
}
function psAux(s){
 const t=top(s);const L=jobs.filter(j=>j.srv===t.id);const e=objets[t.id].e,st=etat(t.id);
 const svc=Object.entries(st.svc).filter(([,v])=>v.a).map(([n],i)=>`root       ${String(400+i*37).padStart(5)}  0.0  0.4  18${i}4  ${String(5000+i*311).padStart(5)} ?        Ss   07:00   0:00 /usr/sbin/${n}`);
 out(s,'USER         PID %CPU %MEM    VSZ   RSS TTY      STAT START   TIME COMMAND\nroot           1  0.0  0.6 167740 12880 ?        Ss   07:00   0:02 /sbin/init\n'+svc.join('\n')+'\n'+L.map(j=>`${j.user.padEnd(10)}${String(j.pid).padStart(6)}  1.2  1.9  48212 38644 pts/0    S    ${j.debut.toTimeString().slice(0,5)}   0:00 ${j.cmd}`).join('\n')+(L.length?'\n':''));
}
function kill(s,a,root){
 const t=top(s);const c=a.filter(x=>!x.startsWith('-')||/^%/.test(x)).slice(1);if(!c.length){out(s,'kill: utilisation : kill [-s sigspec | -n signum | -sigspec] pid | jobspec ...\n');return}
 for(const x of c){const j=x.startsWith('%')?jobs.find(y=>y.srv===t.id&&y.num===+x.slice(1)):jobs.find(y=>y.srv===t.id&&y.pid===+x);if(!j){out(s,`-bash: kill: (${x}) - Aucun processus de ce type\n`);continue}if(j.user==='root'&&!root){out(s,`-bash: kill: (${x}) - Opération non permise\n`);continue}j.m.arreter();jobs.splice(jobs.indexOf(j),1);out(s,`[${j.num}]+  Complété              nohup ${j.cmd}\n`)}
}
function jobsCmd(s){const t=top(s);out(s,jobs.filter(j=>j.srv===t.id).map(j=>`[${j.num}]+  En cours              nohup ${j.cmd} &`).join('\n')+(jobs.some(j=>j.srv===t.id)?'\n':''))}
document.addEventListener('keydown',e=>{if(!el.classList.contains('ouvert')||!active)return;if(e.ctrlKey&&(e.key==='c'||e.key==='C')&&active.pyRun&&!getSelection().toString()){e.preventDefault();active.pyRun.arreter()}},true);
const nano=document.createElement('div');nano.className='nano';nano.innerHTML=`<div class="nano-tete"><span>GNU nano 7.2</span><b id="nano-nom"></b><span id="nano-mod"></span></div><div class="nano-zone"><pre id="nano-hl" aria-hidden="true"></pre><textarea id="nano-txt" spellcheck="false" autocomplete="off" wrap="off" aria-label="Contenu du fichier"></textarea></div><div class="nano-msg" id="nano-msg"></div><div class="nano-pied" id="nano-pied"></div>`;el.appendChild(nano);
const nTxt=nano.querySelector('#nano-txt'),nHl=nano.querySelector('#nano-hl'),nMsg=nano.querySelector('#nano-msg');let nLie=null;
nano.querySelector('#nano-pied').innerHTML=[['G','Aide'],['O','Écrire'],['K','Couper'],['U','Coller'],['C','Position'],['X','Quitter']].map(([k,n])=>`<button data-k="${k.toLowerCase()}"><kbd>^${k}</kbd>${n}</button>`).join('');
const MOTS_PY=new Set('False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield'.split(' '));
const FONC_PY=new Set('print len range open str int float dict list set tuple sorted sum min max abs round enumerate zip isinstance super'.split(' '));
function colorer(txt,chemin){
 const e=x=>x.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
 if(/\.py$/.test(chemin)){return txt.replace(/("""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$)|#[^\n]*|"(?:[^"\\\n]|\\.)*"?|'(?:[^'\\\n]|\\.)*'?|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b|[^"'#\w]+|.)/g,m=>{if(/^(#)/.test(m))return `<i class="nc">${e(m)}</i>`;if(/^["']/.test(m))return `<i class="ns">${e(m)}</i>`;if(/^\d/.test(m))return `<i class="nn">${e(m)}</i>`;if(MOTS_PY.has(m))return `<i class="nk">${e(m)}</i>`;if(FONC_PY.has(m))return `<i class="nf">${e(m)}</i>`;return e(m)})}
 if(/\.(conf|txt|csv)$|sshd_config|sources\.list|hosts$/.test(chemin)||chemin.startsWith('/etc/'))return txt.split('\n').map(l=>/^\s*#/.test(l)?`<i class="nc">${e(l)}</i>`:e(l)).join('\n');
 return e(txt);
}
function nanoPeindre(){nHl.innerHTML=colorer(nTxt.value,nLie?.nano.chemin||'')+'\n ';nHl.scrollTop=nTxt.scrollTop;nHl.scrollLeft=nTxt.scrollLeft;const n=nLie?.nano;if(n){n.texte=nTxt.value;nano.querySelector('#nano-mod').textContent=n.texte!==n.orig?'Modifié':''}}
nTxt.addEventListener('input',nanoPeindre);nTxt.addEventListener('scroll',()=>{nHl.scrollTop=nTxt.scrollTop;nHl.scrollLeft=nTxt.scrollLeft});
function nanoMontrer(){
 const s=active;if(!s||!s.nano){nano.classList.remove('ouvert');nLie=null;return}
 if(nLie!==s){if(nLie&&nLie.nano)nLie.nano.texte=nTxt.value;nLie=s;nTxt.value=s.nano.texte;nano.querySelector('#nano-nom').textContent=s.nano.chemin;nMsg.innerHTML=s.nano.msg||''}
 nano.classList.add('ouvert');nanoPeindre();setTimeout(()=>{if(!nMsg.querySelector('input'))nTxt.focus()},0);
}
function nanoInfo(t){nMsg.innerHTML=`<span class="nano-info">[ ${esc(t)} ]</span>`;if(nLie)nLie.nano.msg=nMsg.innerHTML}
function nanoEcrire(s){
 const n=s.nano,t=top(s);const p=n.chemin;const perm=n.root||p.startsWith('/home/'+t.user+'/')||p.startsWith('/tmp/');
 if(!perm){nanoInfo(`Erreur d'écriture de ${p} : Permission non accordée`);return false}
 const st=etat(t.id);st.fich[p]=n.texte;n.orig=n.texte;sauver();nanoPeindre();nanoInfo(`${n.texte.split('\n').length} lignes écrites`);X.apres&&X.apres();return true;
}
function nanoFermer(s){const n=s.nano;s.nano=null;nLie=null;nano.classList.remove('ouvert');n.fin()}
function nanoQuestion(s,html,touches){nMsg.innerHTML=html;s.nano.question=touches}
function nanoCle(k){
 const s=nLie;if(!s||!s.nano)return;const n=s.nano;
 if(k==='x'){if(n.texte===n.orig)return nanoFermer(s);nanoQuestion(s,`<span class="nano-q">Écrire le tampon modifié ?</span><span class="nano-r"><b>O</b> Oui</span><span class="nano-r"><b>N</b> Non</span><span class="nano-r"><b>^C</b> Annuler</span>`,{o:()=>{if(nanoEcrire(s))nanoFermer(s)},n:()=>nanoFermer(s)});return}
 if(k==='o'){if(nanoEcrire(s));return}
 if(k==='g'){nanoInfo('Ctrl O écrit le fichier, Ctrl X quitte, Ctrl K coupe la ligne, Ctrl U la colle, Ctrl C donne la position');return}
 if(k==='c'){const v=nTxt.value.slice(0,nTxt.selectionStart).split('\n');nanoInfo(`ligne ${v.length}/${nTxt.value.split('\n').length}, colonne ${v[v.length-1].length+1}`);return}
 if(k==='k'){const v=nTxt.value,p=nTxt.selectionStart;const a=v.lastIndexOf('\n',p-1)+1;let b=v.indexOf('\n',p);b=b<0?v.length:b+1;n.coupe=(n.suite?n.coupe:'')+v.slice(a,b);n.suite=true;nTxt.value=v.slice(0,a)+v.slice(b);nTxt.selectionStart=nTxt.selectionEnd=a;nanoPeindre();return}
 if(k==='u'){if(!n.coupe)return;const p=nTxt.selectionStart,v=nTxt.value;const a=v.lastIndexOf('\n',p-1)+1;nTxt.value=v.slice(0,a)+n.coupe+v.slice(a);nTxt.selectionStart=nTxt.selectionEnd=a+n.coupe.length;nanoPeindre();return}
}
nano.addEventListener('keydown',e=>{
 const s=nLie;if(!s||!s.nano)return;const n=s.nano;
 if(n.question){e.preventDefault();const k=e.key.toLowerCase();if(e.ctrlKey&&k==='c'||k==='escape'){n.question=null;nanoInfo('Annulé');nTxt.focus();return}const f=n.question[k];if(f){n.question=null;f()}return}
 if(e.ctrlKey&&!e.altKey&&/^[gokucx]$/i.test(e.key)){e.preventDefault();e.stopPropagation();if(e.key.toLowerCase()!=='k')n.suite=false;nanoCle(e.key.toLowerCase());return}
 n.suite=false;
 if(e.key==='Tab'){e.preventDefault();document.execCommand('insertText',false,'    ');return}
 if(e.key==='Enter'){e.preventDefault();const v=nTxt.value,p=nTxt.selectionStart;const l=v.slice(v.lastIndexOf('\n',p-1)+1,p);const ind=(l.match(/^\s*/)||[''])[0];document.execCommand('insertText',false,'\n'+ind);return}
},true);
nano.querySelector('#nano-pied').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b)return;nanoCle(b.dataset.k);nTxt.focus()});
async function nanoOuvrir(s,a,root){
 const t=top(s),st=etat(t.id);const f=a.filter(x=>!x.startsWith('-'))[1];
 if(!f){out(s,'nano : indiquez le fichier à ouvrir, par exemple nano sonde.py\n','gr');return}
 const [k,v]=lireFichier(st,f,t.cwd);
 let msg='';let texte=v||'';
 if(v!==undefined&&!lisible(k,root)){texte='';msg=`<span class="nano-info">[ Erreur de lecture de ${esc(k)} : Permission non accordée ]</span>`}
 else if(v===undefined)msg='<span class="nano-info">[ Nouveau fichier ]</span>';
 else msg=`<span class="nano-info">[ ${v.split('\n').length} lignes lues ]</span>`;
 await new Promise(fin=>{s.nano={chemin:k,root,texte,orig:texte,msg,fin,coupe:'',suite:false,question:null};nanoMontrer()});
 s.lignes.push(['','']);
}

function oublier(id){delete etats[id];const i=sessions.findIndex(x=>x.id===id);if(i>=0){sessions.splice(i,1);if(active&&active.id===id)active=sessions[0]||null;if(!active)el.classList.remove('ouvert');else{rendreOnglets();rendre()}}sauver()}
function exporter(){return JSON.parse(JSON.stringify(etats))}
function importer(o){for(const k of Object.keys(etats))delete etats[k];Object.assign(etats,o||{});sessions.length=0;active=null;el.classList.remove('ouvert');sauver()}
return {oublier,exporter,importer,relie,ouvrir:ouvrirConsole,etat,osDe,score,hote,hba,acces,dansReseau,fixerPg:v=>{pgMajor=v},fermer:()=>el.classList.remove('ouvert'),ouverte:()=>el.classList.contains('ouvert'),element:el};
}
