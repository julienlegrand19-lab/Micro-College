// R15: exercise production Worker routing using the exact built files, without D1.
import assert from 'node:assert/strict';
import {readFile,readdir,stat} from 'node:fs/promises';
import {resolve,extname,join} from 'node:path';
const root=resolve('dist-officiel'),src=await readFile(join(root,'_worker.js'),'utf8');
const {default:worker}=await import('data:text/javascript;base64,'+Buffer.from(src).toString('base64'));
const origin='https://candidate.test';let redirects=false,dbAccess=0;
const env={get DB(){dbAccess++;throw Error('Le mode libre ne doit pas solliciter D1');},ASSETS:{async fetch(req){
 const u=new URL(req.url),p=u.pathname;
 if(redirects&&p==='/dnb/chronolithe')return Response.redirect(origin+'/dnb/chronolithe.html',308);
 const f=resolve(root,'.'+p);
 if(f!==root&&!f.startsWith(root+'/'))return new Response('Forbidden',{status:403});
 for(const path of p.endsWith('/')?[join(f,'index.html')]:[f,f+'.html',join(f,'index.html')]){
  try{const b=await readFile(path);return new Response(req.method==='HEAD'?null:b,{headers:{'Content-Type':({'.html':'text/html; charset=utf-8','.js':'application/javascript','.mjs':'application/javascript','.css':'text/css','.svg':'image/svg+xml','.webp':'image/webp'})[extname(path)]||'application/octet-stream'}});}catch{}
 }
 return new Response('Not found',{status:404});
}}};
const get=(p,method='GET')=>worker.fetch(new Request(origin+p,{method,redirect:'manual'}),env);
const pages=['alexandria-rpm','alexandria-temple','baghdad-rpm','baghdad-temple','chronolithe','crotone-rpm','euclid-rpm','euclid-temple','pisa-rpm','pisa-temple','pythagore','temporal-practice','thales-rpm','thales-temple','vesper-rpm'];
let checked=0;
for(const name of pages){
 const url='/libre/dnb/'+name+'.html',r=await get(url);assert.equal(r.status,200,url);const h=await r.text();
 assert.ok(h.includes('campaign-replay-r04.js'),url);assert.ok(!h.includes('/*RPM_BOOTSTRAP*/'));assert.ok(!h.includes('/college?compte=1'));
 assert.ok(r.headers.get('Content-Security-Policy').includes("connect-src 'none'"));
 for(const m of h.matchAll(/<script[^>]+src=["']([^"']+)["']/g)){
  const asset=new URL(m[1],origin+url);assert.equal(asset.origin,origin);assert.equal((await get(asset.pathname)).status,200,asset.pathname);checked++;
 }
 assert.equal((await get(url,'HEAD')).status,200);checked+=2;
}
for(const [path,expected] of [['/libre/dnb/','/libre/dnb/chronolithe.html'],['/libre/dnb/chronolithe','/libre/dnb/chronolithe.html'],['/libre/pyramides','/libre/pyramides/']]){
 const r=await get(path);assert.equal(r.status,302);assert.equal(new URL(r.headers.get('location')).pathname,expected);checked++;
}
redirects=true;const c=await get('/libre/dnb/chronolithe.html');assert.equal(c.status,200);assert.ok((await c.text()).includes('/* mode libre */'));redirects=false;checked++;
for(const p of ['/', '/libre/pyramides/','/libre/alchimiste/','/remediation/royaume/campagne.html?libre=1',...['signes','pythagore','thales','decimaux','fractions','scratch'].map(id=>'/arcades/?jeu='+id)]){
 assert.equal((await get(p)).status,200,p);checked++;
}
assert.ok((await (await get('/libre/dnb/college-rpm.js')).text()).includes('rpm-libre-v1:dnb:'));
assert.equal((await get('/libre/dnb/chronolithe.html','POST')).status,405);assert.equal((await get('/libre/dnb/no-such-page.html')).status,404);assert.equal(dbAccess,0);
const portal=await readFile(join(root,'college.html'),'utf8');for(const id of ['historyDashboard','historyRows','historyDetail','refreshHistory'])assert.ok(portal.includes('id="'+id+'"'));
const files=await readdir(root);for(const forbidden of ['migrations','tests','.git','.env'])assert.ok(!files.includes(forbidden));
console.log('R15_HTTP_OK : '+checked+' accès, quinze pages DNB, redirections Cloudflare simulées, scripts, HEAD, mode libre sans D1');
