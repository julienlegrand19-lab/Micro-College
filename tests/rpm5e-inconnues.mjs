import assert from 'node:assert/strict';
import {question,newRun,current,answer,score,restore} from '../rpm5e/inconnues-rules.mjs';
import {balanceStep,machineResult} from '../rpm5e/inconnues-manip.mjs';
import {inconnuesInterior} from '../rpm5e/inconnues-art.mjs';
let n=0,balances=0,machines=0,steps=0;
for(let seed=0;seed<512;seed++){let s=newRun(seed);for(let i=0;i<15;i++){const q=current(s);assert.deepEqual(q,question(Math.floor(i/5),i%5,seed));
if(q.type==='choice'){assert.equal(new Set(q.options.map(o=>o.text)).size,q.options.length);assert.equal(q.options.filter(o=>o.id===q.answer).length,1);}
if(q.balance){let p=q.balance;assert.equal(p.k*q.answer+p.offset,p.total);while(p.offset){p=balanceStep(p,'remove');assert.equal(p.k*q.answer+p.offset,p.total);steps++;}p=balanceStep(p,'divide');assert.deepEqual(p,{k:1,offset:0,total:q.answer});balances++;}
if(q.machine){assert.equal(machineResult(q.machine.a,q.machine.b,0),q.machine.b);assert.equal(machineResult(q.machine.a,q.machine.b,3),3*q.machine.a+q.machine.b);machines++;}
if(i===0){const wrong=answer(s,'wrong');assert.equal(wrong.ok,false);s=wrong.state;}s=answer(s,q.answer).state;assert.deepEqual(restore(s),s);n++;}assert.ok(s.done);assert.equal(score(s),18.7);}
for(const id of ['machine','scriptorium','balance']){const a=inconnuesInterior(id),b=inconnuesInterior(id,true);assert.notEqual(a,b);assert.ok(a.includes('data-restored="false"'));assert.ok(b.includes('data-restored="true"'));}
console.log('INCONNUES_RULES_OK : '+n+' défis, '+balances+' équations, '+machines+' machines, '+steps+' transformations équilibrées.');
