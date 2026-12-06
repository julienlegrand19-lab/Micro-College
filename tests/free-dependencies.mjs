import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const source=await readFile('dist-preview/_worker.js','utf8');
const {default:worker}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
const origin='https://laboratoire.example';
const env={ASSETS:{async fetch(req){let p=new URL(req.url).pathname;if(p.endsWith('/'))p+='index.html';if(!p.split('/').at(-1).includes('.'))p+='.html';try{return new Response(await readFile('dist-preview'+p),{status:200});}catch{return new Response('not found',{status:404})}}},get DB(){throw Error('DB interdite')}};
const visited=new Set();let checks=0;
async function inspect(url){
 if(visited.has(url))return;visited.add(url);
 const response=await worker.fetch(new Request(url),env);assert.equal(response.status,200,url);checks++;
 const content=await response.text();
 const isPage=/\.html$|\/$/.test(new URL(url).pathname);
 const references=isPage?[...content.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["']/gi),...content.matchAll(/<link\b[^>]*\bhref=["']([^"']+\.css)["']/gi)]:[...content.matchAll(/(?:\bfrom\s*|\bimport\s*)(["'])([^"']+)\1/g)].map(m=>[m[0],m[2]]);
 for(const [,path] of references){if(!/^(?:\.\.?\/|\/)/.test(path)&&!isPage)continue;const resolved=new URL(path,url);if(resolved.origin!==origin)continue;await inspect(resolved.href)}
}
for(const page of ['chronolithe','crotone-rpm','thales-rpm','alexandria-rpm','baghdad-rpm','pisa-rpm','euclid-rpm','vesper-rpm','thales-temple','alexandria-temple','baghdad-temple','pisa-temple','euclid-temple','temporal-practice','pythagore'])await inspect(origin+'/libre/dnb/'+page+'.html');
for(const page of ['/libre/pyramides/','/libre/alchimiste/','/arcades/'])await inspect(origin+page);
assert.ok(visited.has(origin+'/libre/shared/scene-light.mjs'),'import éclairage libre');
await inspect(origin+'/shared/dnb-mission.css');
assert.ok(visited.has(origin+'/libre/dnb/mission-presentation.mjs'),'interface mission DNB');
console.log(checks+' pages et dépendances statiques vérifiées via le Worker isolé');
