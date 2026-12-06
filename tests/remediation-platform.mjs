import assert from 'node:assert/strict';import {topics} from '../remediation/catalogue.mjs';import {platformQuestions,crystalAnswer} from '../remediation/platform-bank.mjs';import * as L from '../arcades/logikron-platform.mjs';
let n=0;
for(const t of topics){
 const qs=platformQuestions(t.id),stage=t.domain==='Géométrie'?1:t.domain==='Calcul'?2:0,s={stage,passed:[]},r=L.createRunner(stage,0),ps=L.layout(stage);assert.equal(qs.length,5);assert.equal(new Set(qs.map(q=>q.text)).size,5);
 for(let i=0;i<5;i++){
  const p=ps[i],q=ps[i+1];let spins=0;
  while(r.x<p.x+p.w-20&&spins++<250)L.tick(r,{right:true},1/120,i);
  assert.equal(r.ground,i);L.tick(r,{right:true,jump:true},1/120,i);spins=0;
  while((r.ground===null||r.ground===i)&&spins++<200)L.tick(r,{right:true},1/120,i);
  assert.equal(r.ground,i+1);spins=0;
  while(Math.abs(r.x-q.crystal.x)>2&&spins++<250)L.tick(r,{right:r.x<q.crystal.x,left:r.x>q.crystal.x},1/120,i);
  assert.ok(L.nearCrystal(r,s));assert.equal(crystalAnswer(s,t.id,'incorrect'),false);assert.equal(s.passed.length,i);assert.equal(crystalAnswer(s,t.id,String(qs[i].answer)),true);assert.equal(s.passed.length,i+1);n++;
 }
 assert.equal(crystalAnswer(s,t.id,'0'),false);assert.equal(L.prefix(s,stage),5);
}
console.log(n+' cristaux testés : 16 notions, sauts, erreurs sans progression, réussite et fin du parcours');
