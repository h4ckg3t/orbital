const racine=new URL('../pyodide/',self.location.href).href;
await import(racine+'pyodide.js');
let py=null,attente=new Map(),n=0,dec=new TextDecoder(),decE=new TextDecoder();
function appel(f,args){return new Promise((ok,ko)=>{const k=++n;attente.set(k,{ok,ko});postMessage({t:'appel',n:k,f,args})})}
const RUNNER=`
import sys, os, ast, json, inspect, traceback, asyncio, types
import orbital_js

class ErreurBase(Exception):
    pass

ErreurBase.__module__ = 'orbital'

def _mod():
    m = types.ModuleType('orbital')
    m.__doc__ = 'Outils de la salle serveur'
    m.ErreurBase = ErreurBase
    async def requete(sql, compte, hote=None):
        r = json.loads(await orbital_js.appel('requete', json.dumps([sql, compte, hote])))
        if r.get('reseau'):
            raise ConnectionError(r['reseau'])
        if r.get('erreur'):
            raise ErreurBase(r['erreur'])
        return r['lignes']
    async def port_ouvert(hote, port):
        r = json.loads(await orbital_js.appel('port', json.dumps([str(hote), int(port)])))
        if r.get('inconnu'):
            raise ValueError('hôte inconnu ' + str(hote))
        return bool(r['ok'])
    def serveur():
        return dict(_CTX['serveur'])
    def serveurs():
        return [dict(x) for x in _CTX['serveurs']]
    def publier(titre, texte=''):
        orbital_js.publier(json.dumps([str(titre)[:60], str(texte)[:160]]))
    m.requete = requete
    m.port_ouvert = port_ouvert
    m.serveur = serveur
    m.serveurs = serveurs
    m.publier = publier
    return m

_CTX = {}
_REPL = {}
sys.modules['orbital'] = _mod()

class _Run(ast.NodeTransformer):
    def visit_Call(self, n):
        self.generic_visit(n)
        f = n.func
        if isinstance(f, ast.Attribute) and f.attr == 'run' and isinstance(f.value, ast.Name) and f.value.id == 'asyncio' and len(n.args) == 1:
            return ast.copy_location(ast.Await(n.args[0]), n)
        return n

def _ecrire(fichiers):
    for p, c in fichiers.items():
        os.makedirs(os.path.dirname(p), exist_ok=True)
        with open(p, 'w', encoding='utf-8') as f:
            f.write(c)

def _relire(racines):
    r = {}
    for d in racines:
        for b, _, fs in os.walk(d):
            for x in fs:
                p = os.path.join(b, x)
                try:
                    if os.path.getsize(p) > 200000:
                        continue
                    with open(p, encoding='utf-8') as f:
                        r[p] = f.read()
                except Exception:
                    pass
    return r

_ECRITS = set()

def _preparer(ctx):
    global _CTX
    _CTX = json.loads(ctx)
    import shutil
    for p in list(_ECRITS):
        try:
            os.remove(p)
        except Exception:
            pass
    _ECRITS.clear()
    for d in ['/home', '/tmp', '/root', '/srv', '/opt']:
        shutil.rmtree(d, ignore_errors=True)
    for d in ['/home/' + _CTX['user'], '/tmp', '/root']:
        os.makedirs(d, exist_ok=True)
    _ecrire(_CTX['fichiers'])
    _ECRITS.update(_CTX['fichiers'].keys())
    os.makedirs(_CTX['cwd'], exist_ok=True)
    os.chdir(_CTX['cwd'])
    os.environ['HOME'] = '/root' if _CTX['user'] == 'root' else '/home/' + _CTX['user']
    os.environ['USER'] = _CTX['user']

def _trace(e, nom):
    tb = e.__traceback__
    while tb is not None and tb.tb_frame.f_code.co_filename != nom:
        tb = tb.tb_next
    lignes = traceback.format_exception(type(e), e, tb)
    sys.stderr.write(''.join(x for x in lignes if not x.lstrip().startswith('File "<exec>"')))

def _compiler(src, nom, mode='exec'):
    arbre = ast.parse(src, nom, mode)
    arbre = ast.fix_missing_locations(_Run().visit(arbre))
    return compile(arbre, nom, mode, flags=ast.PyCF_ALLOW_TOP_LEVEL_AWAIT)

async def _executer(code, g):
    r = eval(code, g)
    if code.co_flags & inspect.CO_COROUTINE:
        r = await r
    return r

async def _lancer(src, nom, argv):
    sys.argv = list(argv)
    g = {'__name__': '__main__', '__file__': nom, '__builtins__': __builtins__}
    rc = 0
    try:
        await _executer(_compiler(src, nom), g)
    except SystemExit as e:
        if e.code is None:
            rc = 0
        elif isinstance(e.code, int):
            rc = e.code
        else:
            print(e.code, file=sys.stderr)
            rc = 1
    except BaseException as e:
        _trace(e, nom)
        rc = 1
    sys.stdout.flush()
    sys.stderr.flush()
    return rc

async def _ligne(cle, src):
    g = _REPL.setdefault(cle, {'__name__': '__main__', '__builtins__': __builtins__})
    try:
        try:
            code = _compiler(src, '<stdin>', 'eval')
            v = await _executer(code, g)
            if v is not None:
                print(repr(v))
                g['_'] = v
        except SyntaxError:
            await _executer(_compiler(src, '<stdin>', 'exec'), g)
    except SystemExit:
        return 'quitter'
    except BaseException as e:
        _trace(e, '<stdin>')
    sys.stdout.flush()
    sys.stderr.flush()
    return ''

def _complet(src):
    import codeop
    try:
        return 'oui' if codeop.compile_command(src, '<stdin>', 'single') is not None else 'non'
    except SyntaxError:
        return 'oui'
`;
async function charger(){
 py=await loadPyodide({indexURL:racine});
 py.setStdout({write:b=>{postMessage({t:'out',txt:dec.decode(b,{stream:true})});return b.length}});
 py.setStderr({write:b=>{postMessage({t:'out',txt:decE.decode(b,{stream:true}),err:1});return b.length}});
 py.setStdin({stdin:()=>{throw new Error('Entrée clavier indisponible')}});
 py.registerJsModule('orbital_js',{appel:(f,a)=>appel(f,JSON.parse(a)).then(r=>JSON.stringify(r)),publier:a=>{postMessage({t:'publier',args:JSON.parse(a)})}});
 await py.runPythonAsync(RUNNER);
}
const prets=charger().then(()=>postMessage({t:'pret'}),e=>postMessage({t:'echec',msg:String(e&&e.message||e)}));
onmessage=async ev=>{
 const m=ev.data;
 if(m.t==='rep'){const a=attente.get(m.n);if(a){attente.delete(m.n);a.ok(m.val)}return}
 await prets;if(!py)return;
 try{
  py.globals.get('_preparer')(JSON.stringify(m.ctx));
  let rc=0,etat='';
  if(m.t==='run')rc=await py.globals.get('_lancer')(m.src,m.nom,py.toPy(m.argv));
  if(m.t==='ligne')etat=await py.globals.get('_ligne')(m.cle,m.src);
  if(m.t==='complet'){postMessage({t:'fin',k:m.k,complet:py.globals.get('_complet')(m.src)});return}
  const r=py.globals.get('_relire')(py.toPy(m.ctx.ecrire));const fich=r.toJs({dict_converter:Object.fromEntries});r.destroy();
  postMessage({t:'fin',k:m.k,rc,etat,fichiers:fich});
 }catch(e){postMessage({t:'out',txt:String(e&&e.message||e)+'\n',err:1});postMessage({t:'fin',k:m.k,rc:1,fichiers:null})}
};
