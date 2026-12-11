import assert from 'node:assert/strict';
import {question,newRun,current,answer,score,restore,accepts,normalize,compare,add,sub} from '../rpm5e/archipel-rules.mjs';
import {archipelInterior} from '../rpm5e/archipel-art.mjs';
let n=0,fractions=0,comparisons=0;const kinds=new Set();
for(let seed=0;seed<512;seed++){let s=newRun(seed);for(let i=0;i<15;i++){
 const q=current(s);assert.deepEqual(q,question(Math.floor(i/5),i%5,seed));
 if(q.type==='fraction'){const [a,b]=q.target;assert.ok(a>=0&&a<=2*b&&b<=24);assert.deepEqual(normalize(a,b),q.target);assert.ok(accepts(q,a*3+'/'+b*3));assert.ok(!accepts(q,a+'/0'));assert.ok(!accepts(q,'0.5'));assert.ok(!accepts(q,(a+1)+'/'+b));fractions++;
 if(i>=5&&i<10)assert.deepEqual(add(...q.operands),q.target);if(i>=10)assert.deepEqual(sub(...q.operands),q.target);
 }else{const sign=compare(...q.operands);assert.equal(q.answer,sign<0?'lt':sign>0?'gt':'eq');kinds.add(q.answer);comparisons++;}
 if(i===0){const wrong=answer(s,'999/1');assert.equal(wrong.ok,false);s=wrong.state;}
 s=answer(s,q.answer).state;assert.deepEqual(restore(s),s);n++;
 }assert.ok(s.done);assert.equal(score(s),18.7);}
assert.equal(kinds.size,3);
for(const id of ['port','bridge','lighthouse']){const a=archipelInterior(id),b=archipelInterior(id,true);assert.ok(a.includes('data-restored="false"'));assert.ok(b.includes('data-restored="true"'));assert.notEqual(a,b);assert.ok(!/NaN|Infinity|<script/.test(a+b));}
console.log('ARCHIPEL_RULES_OK : '+n+' défis générés, '+fractions+' fractions exactes, '+comparisons+' comparaisons, 512 parcours.');
