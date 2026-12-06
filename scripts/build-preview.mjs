import { cp, mkdir, readFile, writeFile, rm, readdir } from 'node:fs/promises';
import { join } from 'node:path';
const out='dist-preview';
if(process.env.CF_PAGES_BRANCH && process.env.CF_PAGES_BRANCH!=='rpm-preview-site') throw Error('Déploiement interdit sur cette branche');
await rm(out,{recursive:true,force:true});await mkdir(out);
for(const p of ['accueil.css','catalogue','arcades','dnb','pyramides','alchimiste','shared','remediation']) await cp(p,join(out,p),{recursive:true});
let home=await readFile('index.html','utf8');
home=home.replace(/<a class="school-link"[^>]*>.*?<\/a>/s,'<span class="school-link">LABORATOIRE · TEST</span>')
 .replace(/<div class="school-call">.*?<\/div><a href="\/college">.*?<\/a><\/div>/s,'<div class="school-call"><div><strong>Version de prévisualisation</strong><small>Mode libre uniquement. Aucun compte élève, aucun résultat transmis au collège.</small></div></div>')
 .replace(/<section class="teacher">.*?<\/section>/s,'')
 .replace(/<a href="\/college">.*?<\/a>/gs,'')
 .replace('Sinon, joue librement !','Tester les aventures !')
 .replace('<title>La Fabrique des Jeux Maths</title>','<title>Laboratoire — La Fabrique des Jeux Maths</title>');
if(home.includes('href="/college"')||!home.includes('Version de prévisualisation'))throw Error('Accueil test non isolé');
await writeFile(join(out,'index.html'),home);
const source=await readFile('_worker.js','utf8');
if((source.match(/export default\s*\{/g)||[]).length!==1)throw Error('Contrat Worker modifié : contrôler le filtre de prévisualisation');
const wrapper=`
export default {async fetch(req,env){
 const u=new URL(req.url);
 let path;
 try{path=decodeURIComponent(u.pathname);}catch{return new Response('URL invalide',{status:400});}
 const blocked=/^\\/(?:api(?:\\/|$)|college(?:[.\\/]|$)|dnb-classe(?:[.\\/]|$))/i;
 if(blocked.test(path))return new Response('Espace collège désactivé sur le laboratoire.',{status:403,headers:{'Cache-Control':'no-store','X-Robots-Tag':'noindex, nofollow'}});
 if(!['GET','HEAD'].includes(req.method))return new Response('Méthode refusée',{status:405});
 if(/^\\/(?:dnb|pyramides|alchimiste)(?:\\/|$)/.test(path)&&! /\\.(?:js|mjs|svg|webp|css)$/.test(path)){
   u.pathname='/libre'+path;return Response.redirect(u,302);
 }
 // Deliberately pass only static assets, never DB or secrets, even if bound by mistake.
 // Relative imports from /libre/dnb or /libre/pyramides resolve under /libre/shared.
 // Expose only the known static shared directory, with no database or secret access.
 if(/^\\/libre\\/shared\\/[a-zA-Z0-9_-]+\\.(?:mjs|js|css)$/.test(path)){
   u.pathname=path.slice('/libre'.length);
   req=new Request(u,req);
 }
 const response=await originalWorker.fetch(req,{ASSETS:env.ASSETS});
 const headers=new Headers(response.headers);headers.set('X-Robots-Tag','noindex, nofollow');
 return new Response(response.body,{status:response.status,headers});
}};
`;
await writeFile(join(out,'_worker.js'),source.replace(/export default\s*\{/,'const originalWorker={')+'\n'+wrapper);
await writeFile(join(out,'robots.txt'),'User-agent: *\nDisallow: /\n');
console.log('Prévisualisation libre isolée : '+(await readdir(out)).join(', '));
