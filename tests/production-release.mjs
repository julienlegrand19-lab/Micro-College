import assert from 'node:assert/strict';import {readFile} from 'node:fs/promises';import {resolve,sep} from 'node:path';
const source=await readFile('dist-production/_worker.js','utf8');const {default:worker}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
const root=resolve('dist-production'),env={ASSETS:{async fetch(req){let p=new URL(req.url).pathname;if(p.endsWith('/'))p+='index.html';if(!p.split('/').at(-1).includes('.'))p+='.html';const f=resolve(root,'.'+p);if(!f.startsWith(root+sep))return new Response('not found',{status:404});try{return new Response(await readFile(f),{status:200})}catch{return new Response('not found',{status:404})}}},get DB(){throw Error('DB fictive non configurée')}};
const get=p=>worker.fetch(new Request('https://test.example'+p),env);
for(const p of ['/','/college','/college.js','/remediation/','/remediation/royaume/campagne.html','/remediation/royaume/pyramides.html','/remediation/royaume/competences.mjs','/libre/shared/bilan.mjs','/libre/shared/scene-light.mjs','/arcades/?jeu=signes','/libre/dnb/chronolithe.html','/libre/pyramides/','/libre/alchimiste/'])assert.equal((await get(p)).status,200,p);
assert.equal((await get('/libre/shared/college.html')).status,404);assert.equal((await get('/migrations/004-competences-rpm.sql')).status,404);
assert.ok((await(await get('/')).text()).includes('href="/college"'));
assert.equal((await get('/college')).headers.get('Cache-Control'),'no-store');
console.log('PRODUCTION_ROUTES_OK : portail, jeux libres, ressources partagées et isolation des migrations.');