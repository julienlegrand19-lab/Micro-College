import assert from 'node:assert/strict';
import {question,newRun,current,answer,score,restore,check,sum,mean} from '../rpm5e/observatoire-rules.mjs';
import {drawOutcome,simulate} from '../rpm5e/observatoire-manip.mjs';
import {observatoireInterior} from '../rpm5e/observatoire-art.mjs';
let n=0,fractions=0,experiments=0,draws=0;
for(let seed=0;seed<512;seed++){let s=newRun(seed);for(let i=0;i<15;i++){const q=current(s);assert.deepEqual(q,question(Math.floor(i/5),i%5,seed));
if(q.type==='fraction'){const [a,b]=q.target;assert.ok(check(q,2*a+'/'+2*b));assert.ok(!check(q,a+'/0'));assert.ok(!check(q,(a+1)+'/'+b));fractions++;}
if(q.data){assert.ok(q.data.counts.every(v=>v>0));if(i===0||i===4)assert.equal(sum(q.data.counts),30);if(i===7)assert.equal(mean(q.data.counts),q.answer);}
if(q.experiment&&q.experiment.kind!=='data'){const w=q.experiment.weights,total=sum(w);let k=0;const out=simulate(w,w.map(()=>0),total*4,()=>((k++%total)+.5)/total);assert.deepEqual(out,w.map(v=>v*4));draws+=total*4;experiments++;}
if(i===0){const wrong=answer(s,'wrong');assert.equal(wrong.ok,false);s=wrong.state;}s=answer(s,q.answer).state;assert.deepEqual(restore(s),s);n++;}assert.ok(s.done);assert.equal(score(s),18.7);}
assert.throws(()=>drawOutcome([1,1],1));assert.throws(()=>drawOutcome([0,1],0));
for(const id of ['archive','charts','chance']){const a=observatoireInterior(id),b=observatoireInterior(id,true);assert.notEqual(a,b);assert.ok(a.includes('data-restored="false"'));assert.ok(b.includes('data-restored="true"'));}
console.log('OBSERVATOIRE_RULES_OK : '+n+' défis, '+fractions+' fractions exactes, '+experiments+' expériences, '+draws+' tirages déterministes contrôlés.');
