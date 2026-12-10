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
