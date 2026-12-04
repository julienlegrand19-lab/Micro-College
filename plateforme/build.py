"""Build the only currently authorized classroom game from GitHub source."""
import json, re, shutil, subprocess, sys
from pathlib import Path, PurePosixPath

root = Path(__file__).resolve().parents[1]
base = root / 'plateforme' / 'socle'
source = root / 'dnb'
out = root / 'dist-college'
portal = ('_worker.js', 'college.css', 'college.html', 'college.js', 'index.html')
bootstrap = '<meta name="referrer" content="no-referrer"><script>/*RPM_BOOTSTRAP*/</script><script src="college-rpm.js"></script>'
if not (base / 'manifest.json').is_file():
    sys.exit('Import initial requis : déposer les fichiers du socle V30 dans plateforme/socle/.')
manifest = json.loads((base / 'manifest.json').read_text(encoding='utf-8'))
if manifest['active_games'] != ['dnb']:
    sys.exit('Nouveau jeu : prévoir contrôle d’accès, sauvegarde et tests avant activation.')
files = manifest['dnb_files']
assert len(files) == len(set(files)) and 'chronolithe.html' in files
if out.exists(): shutil.rmtree(out)
out.mkdir()
for name in portal: shutil.copyfile(base / name, out / name)
worker = (base / '_worker.js').read_text(encoding='utf-8')
for name in files:
    path = PurePosixPath(name)
    assert not path.is_absolute() and '..' not in path.parts and path.suffix in ('.html', '.js', '.mjs', '.svg', '.webp'), name
    src = source / name
    assert src.is_file() and not src.is_symlink(), name
    dest = out / 'dnb' / name
    dest.parent.mkdir(parents=True, exist_ok=True)
    if path.suffix == '.html':
        assert json.dumps(name) in worker, 'Page non autorisée : ' + name
        text = src.read_text(encoding='utf-8')
        assert text.count('<head>') == 1 and '/*RPM_BOOTSTRAP*/' not in text, name
        text = text.replace('<head>', '<head>' + bootstrap, 1)
        if name == 'chronolithe.html':
            text = text.replace('<a href="./">← Royaume d’Astréon</a>', '<a href="/college?compte=1">← Mon compte</a>')
        dest.write_text(text, encoding='utf-8')
    elif name == 'temporal-common-ui.mjs':
        text = src.read_text(encoding='utf-8')
        old = "import {attachTutor} from './temporal-mizou.mjs';\nattachTutor();"
        assert text.count(old) == 1, 'Réexaminer le tutorat externe avant publication.'
        dest.write_text(text.replace(old, '// Assistant externe désactivé dans le pilote collège.', 1), encoding='utf-8')
    else:
        shutil.copyfile(src, dest)
shutil.copyfile(base / 'college-rpm.js', out / 'dnb' / 'college-rpm.js')
for f in (out / 'dnb').rglob('*'):
    if f.suffix not in ('.html', '.js', '.mjs') or f.name == 'temporal-mizou.mjs': continue
    for k in re.findall(r'''['"](astreon-[a-zA-Z0-9_-]+)['"]''', f.read_text(encoding='utf-8')):
        assert json.dumps(k) in worker, 'Clé de sauvegarde inconnue : ' + k
js = "import {challenges} from './dnb/temporal-competencies.mjs';import {families} from './dnb/temporal-practice-bank.mjs';console.log(JSON.stringify({challenges:Object.fromEntries(Object.values(challenges).map(c=>[c.id,{skill:c.primary.slice(0,2),direct:c.evidence==='partial-response'}])),practice:families.map(f=>f.id)}));"
observed = json.loads(subprocess.check_output(['node','--input-type=module','-e',js], cwd=out, text=True))
assert observed['challenges'] == json.loads(re.search(r'const RPM_CHALLENGES = (.*);',worker).group(1)), 'Réviser le référentiel des preuves.'
assert observed['practice'] == json.loads(re.search(r'const RPM_PRACTICE_FAMILIES = new Set\((.*)\);',worker).group(1)), 'Réviser les familles d’entraînement.'
subprocess.run(['node','--input-type=module','--check'],input=worker,text=True,check=True)
subprocess.run(['node','--check',str(out/'college.js')],check=True)
subprocess.run(['node','--experimental-sqlite',str(base/'test-dashboard.mjs'),str(out)],check=True)
print(f'V{manifest["version"]} : {len(list(f for f in out.rglob("*") if f.is_file()))} fichiers préparés dans {out.name}.')
