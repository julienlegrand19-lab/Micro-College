import assert from 'node:assert/strict';import vm from 'node:vm';import {readFile} from 'node:fs/promises';const ctx=vm.createContext({});vm.runInContext(await readFile('remediation/royaume/delta-college.js','utf8'),ctx);const requests=[];const client=ctx.DeltaCollege.makeClient(async(url,opt)=>{requests.push({url,opt});return {ok:true,json:async()=>url.endsWith('state')?{scope:'test',revision:4,identifiant:'E01',avatar:{character:'ranger-f'},appearance:{outfit:'#577151'},progress:{lastWorld:0,records:{},runs:{},questionHistory:{0:['a:b']}}}:{revision:JSON.parse(opt.body).revision+1}}});const s=await client.open();assert.equal(s.name,'E01');assert.equal(s.avatar.character,'ranger-f');assert.equal(s.initial.questionHistory[0][0],'a:b');const p={lastWorld:0,records:{},runs:{}};await Promise.all([s.write('relatifs',p),s.write('relatifs',p)]);await s.flush();assert.deepEqual(requests.slice(1).map(r=>JSON.parse(r.opt.body).revision),[4,5]);assert.ok(requests.every(r=>r.opt.credentials==='same-origin'));s.close();await assert.rejects(s.write('relatifs',p));console.log('DELTA_CLIENT_OK : file de sauvegarde séquentielle et fermeture');
 // R13 — client endpoints remain scoped to the current authenticated session.
 const calls13=[];
 const c13=ctx.DeltaCollege.makeClient(async(url,opt)=>{
  const body=opt.body?JSON.parse(opt.body):null;calls13.push({url,opt,body});
  return {ok:true,json:async()=>url.endsWith('delta/state')?{scope:'scope13',revision:7,identifiant:'E02',avatar:{character:'ranger'},appearance:{},progress:null}:url.endsWith('/rune')?{question:{label:'(+2) + (+3)',v:5,r13:{world:0,level:0,gate:0,index:0,operation:'+',seed:123,signature:'signature'}}}:{good:true,correct:true}};
 });
 const s13=await c13.open(),q13=await s13.rune({world:0,level:0,gate:0,index:0,operation:'+',history:[]});
 assert.equal(q13.v,5);assert.equal(calls13.at(-1).body.scope,'scope13');
 await s13.runeAnswer(q13.r13,5);assert.equal(calls13.at(-1).body.seed,123);assert.equal(calls13.at(-1).body.answer,5);assert.equal(calls13.at(-1).body.scope,'scope13');
 await s13.skill(3);assert.ok(calls13.at(-1).url.endsWith('delta/defi?world=3&scope=scope13'));
 await s13.skillAnswer(3,'r13-3-1','ticket',['+','5','5']);assert.equal(calls13.at(-1).body.scope,'scope13');assert.deepEqual(calls13.at(-1).body.answer,['+','5','5']);
 assert.ok(calls13.every(c=>c.opt.credentials==='same-origin'));s13.close();await assert.rejects(s13.rune({}));await assert.rejects(s13.skill(0));
 console.log('R13_DELTA_CLIENT_OK : quatre routes, paramètres signés, scope et fermeture du compte');
