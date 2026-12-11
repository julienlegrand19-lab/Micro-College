import assert from 'node:assert/strict';
import {question,newRun,current,answer,score,restore} from '../rpm5e/niveria-rules.mjs';
import {accepts} from '../rpm5e/rules.mjs';
import {niveriaInterior} from '../rpm5e/niveria-art.mjs';
let n=0;const signs=new Set(),comparisons=new Set();
for(let seed=0;seed<512;seed++){let s=newRun(seed);for(let i=0;i<15;i++){const q=current(s);assert.deepEqual(q,question(Math.floor(i/5),i%5,seed));if(q.type==='number'){assert.ok(Number.isInteger(q.answer*2));assert.ok(q.answer>=-20&&q.answer<=23);assert.ok(accepts(q,String(q.answer).replace('.',',')));signs.add(Math.sign(q.answer));}else{assert.ok(q.options.some(o=>o.id===q.answer));comparisons.add(q.answer);}
if(i===0){const wrong=answer(s,q.answer+1);assert.equal(wrong.ok,false);s=wrong.state;assert.equal(s.first.length,1);}
s=answer(s,q.answer).state;assert.deepEqual(restore(s),s);n++;}assert.ok(s.done);assert.equal(score(s),18.7);}
assert.equal(signs.size,3);assert.equal(comparisons.size,3);
for(const id of ['refuge','ascenseur','grotte']){const a=niveriaInterior(id),b=niveriaInterior(id,true);assert.ok(a.includes('data-restored="false"'));assert.ok(b.includes('data-restored="true"'));assert.notEqual(a,b);assert.ok(!/NaN|Infinity|<script/.test(a+b));}
console.log('NIVERIA_RULES_OK : '+n+' défis générés, 512 parcours, trois signes et trois comparaisons, reprise et score.');
