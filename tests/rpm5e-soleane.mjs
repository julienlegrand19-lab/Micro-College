import assert from 'node:assert/strict';
import {stations,question,accepts,newRun,current,answer,score,restore,competencies} from '../rpm5e/rules.mjs';
const seen=new Set();let n=0;
for(let seed=0;seed<512;seed++){
 let run=newRun(seed);
 for(let i=0;i<15;i++){
  const q=current(run);assert.ok(q.prompt&&q.hint&&q.why);assert.ok(q.skills.every(k=>competencies[k]));
  if(q.type==='choice'){assert.equal(q.options.filter(o=>o.id===q.answer).length,1);assert.equal(new Set(q.options.map(o=>o.text)).size,q.options.length);}
  else {assert.ok(Number.isFinite(q.answer));assert.ok(accepts(q,String(q.answer).replace('.',',')));assert.ok(!accepts(q,'Infinity'));assert.ok(!accepts(q,'1e2'));}
  assert.deepEqual(q,question(Math.floor(i/5),i%5,seed));
  const result=answer(run,q.answer);assert.ok(result.ok);run=result.state;assert.deepEqual(restore(run),run);n++;
  seen.add(q.prompt+':'+q.answer);
 }
 assert.equal(run.done,true);assert.equal(score(run),20);assert.equal(run.first.length,15);
 assert.equal(answer(run,'bad').state,run);
}
let trial=newRun(123);
const q=current(trial),wrong=q.type==='number'?q.answer+1:'wrong';
trial=answer(trial,wrong).state;assert.equal(trial.index,0);assert.equal(trial.first.length,1);assert.equal(trial.first[0].correct,false);
trial=answer(trial,wrong).state;assert.equal(trial.first.length,1);
trial=answer(trial,q.answer).state;assert.equal(trial.index,1);assert.equal(trial.first.length,1);assert.equal(trial.first[0].correct,false);
while(!trial.done)trial=answer(trial,current(trial).answer).state;
assert.equal(score(trial),18.7);assert.equal(restore({...trial,station:2}),null);
console.log('RPM5E_RULES_OK : '+n+' défis générés, '+seen.size+' situations distinctes, 512 parcours complets, note et reprise contrôlées.');

// R5.5b-c: exact conservation, range boundaries, tooth count and existing answer authority.
const {hydraulicModel,gearOutline}=await import('../rpm5e/mechanisms.mjs');
let hydraulicCases=0,gearCases=0;
for(let seed=0;seed<512;seed++){
 for(const i of [0,1,2,4]){
  const q=question(1,i,seed),h=q.hydraulic,v=h.kind==='divide'?q.answer:Math.round(q.answer*10),m=hydraulicModel(h,v);
  assert.ok(m&&m.used>=0&&m.fill>=0&&m.fill<=1);
  assert.equal(m.used+m.remaining-m.overflow,h.capacity);
  assert.equal(m.overflow,0);
  if(i===2){assert.ok(m.remaining<h.unit);assert.ok(hydraulicModel(h,v+1).overflow>0);}
  else assert.equal(m.remaining,0);
  assert.equal(hydraulicModel(h,-1),null);assert.equal(hydraulicModel(h,.5),null);hydraulicCases++;
 }
 for(const i of [1,2,3]){
  const q=question(2,i,seed);for(const option of q.options){const n=Number(option.text),d=gearOutline(n);assert.equal((d.match(/L/g)||[]).length,4*n-1);assert.ok(!d.includes('NaN'));gearCases++;}
 }
}
console.log('RPM5E_MECHANISMS_OK : '+hydraulicCases+' réglages hydrauliques exacts, '+gearCases+' engrenages à dents géométriquement définies.');

// R5.8: deterministic, standalone art with no mathematical authority or external resources.
const {interiorArt}=await import('../rpm5e/interiors.mjs');
for(const id of ['forge','locks','tower']){
 const dormant=interiorArt(id,false),restored=interiorArt(id,true);
 assert.equal(dormant,interiorArt(id,false));assert.notEqual(dormant,restored);
 for(const art of [dormant,restored]){
  assert.ok(art.startsWith('<svg')&&art.endsWith('</svg>'));
  assert.ok(art.includes('data-interior="'+id+'"'));
  assert.ok(art.includes('data-room-motion='));
  assert.ok(!/<(?:script|image|animate)\b|NaN|Infinity/.test(art));
 }
 assert.ok(dormant.includes('data-restored="false"'));assert.ok(restored.includes('data-restored="true"'));
}
assert.equal(interiorArt('unknown'),'');
console.log('RPM5E_INTERIORS_OK : trois décors, six états déterministes, ressources autonomes.');
