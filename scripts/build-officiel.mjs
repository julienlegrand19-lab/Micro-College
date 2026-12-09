import {cp,mkdir,readFile,writeFile,rm,readdir} from 'node:fs/promises';import {join} from 'node:path';const out='dist-officiel';
await rm(out,{recursive:true,force:true});await mkdir(out);
for(const p of ['index.html','accueil.css','college.html','college.js','college.css','_worker.js','catalogue','arcades','dnb','pyramides','alchimiste','shared','remediation'])await cp(p,join(out,p),{recursive:true});
const worker=await readFile(join(out,'_worker.js'),'utf8');if(!/export default\s*\{/.test(worker)||worker.includes('Espace collège désactivé sur le laboratoire.'))throw Error('Worker officiel manquant');
await writeFile(join(out,'_routes.json'),JSON.stringify({version:1,include:['/*'],exclude:[]},null,2)+'\n');
await writeFile(join(out,'version.txt'),'Fabrique des Jeux Maths — V150 R15 — candidat sécurisé P15\nCommit '+(process.env.GITHUB_SHA||'local')+'\nConserver les liaisons D1 et variables existantes. Production déclarée migrée 004–012 : ne rejouer aucune migration. Vérifier la configuration existante avant publication. Migrations historiques hors ZIP site. Aucune migration appliquée.\n');
async function walk(dir){for(const e of await readdir(dir,{withFileTypes:true})){if(e.name.startsWith('.env')||e.name==='.git'||e.name==='migrations'||e.name==='tests')throw Error('Fichier interne '+e.name);if(e.isDirectory())await walk(join(dir,e.name));}}await walk(out);
console.log('SITE_OFFICIEL_OK : '+(await readdir(out)).join(', '));
