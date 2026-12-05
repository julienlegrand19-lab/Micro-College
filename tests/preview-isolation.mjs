import assert from 'node:assert/strict';
import {readFile,access} from 'node:fs/promises';
const source=await readFile('dist-preview/_worker.js','utf8');
const {default:worker}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
let touches=0;
const env={ASSETS:{async fetch(req){let p=new URL(req.url).pathname;if(p.endsWith('/'))p+='index.html';if(!p.split('/').at(-1).includes('.'))p+='.html';try{return new Response(await readFile('dist-preview'+p),{status:200});}catch{return new Response('not found',{status:404});}}},get DB(){touches++;throw Error('DB interdite');},get COLLEGE_PEPPER(){touches++;throw Error('Secret interdit');}};
let n=0;async function check(p,status,method='GET'){const res=await worker.fetch(new Request('https://laboratoire.example'+p,{method}),env);assert.equal(res.status,status,p);n++;return res;}
for(const p of ['/college','/college.html','/api/college/health','/api/college/login','/api/college/admin/students','/dnb-classe','/%63ollege','/api/college/rpm/save'])await check(p,403);
await check('/api/college/login',403,'POST');await check('/arcades/',405,'POST');
await check('/dnb/chronolithe.html',302);await check('/pyramides/',302);await check('/alchimiste/',302);
const home=await (await check('/',200)).text();assert.ok(home.includes('Version de prévisualisation'));assert.ok(!home.includes('href="/college"'));
for(const p of ['/libre/dnb/chronolithe.html','/libre/pyramides/','/libre/alchimiste/','/arcades/?jeu=signes','/arcades/?jeu=pythagore','/arcades/?jeu=thales','/arcades/?jeu=decimaux','/arcades/?jeu=fractions','/arcades/?jeu=scratch'])await check(p,200);
await check('/libre/dnb/college-rpm.js',200);
await check('/shared/bilan.mjs',200);
for(const p of ['/libre/shared/scene-light.mjs','/libre/shared/bilan.mjs','/libre/shared/bilan.css','/libre/dnb/crotone-rpm.html','/libre/dnb/crotone-rpm.mjs'])await check(p,200);
await check('/libre/shared/college.html',404);
await check('/libre/shared/unknown.mjs',404);
await assert.rejects(access('dist-preview/college.html'));assert.equal(touches,0);
console.log(n+' contrôles HTTP simulés réussis; zéro accès DB/secret');
