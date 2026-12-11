import assert from 'node:assert/strict';
import {question,newRun,current,answer,score,restore,cost,reduction,realCm} from '../rpm5e/marchand-rules.mjs';
import {marchandInterior} from '../rpm5e/marchand-art.mjs';
let n=0,trades=0,discounts=0,routes=0;const percentages=new Set();
for(let seed=0;seed<512;seed++){let s=newRun(seed);for(let i=0;i<15;i++){const q=current(s);assert.deepEqual(q,question(Math.floor(i/5),i%5,seed));
if(q.type==='choice')assert.equal(new Set(q.options.map(o=>o.text)).size,q.options.length);else assert.ok(Number.isFinite(q.answer));
if(q.trade){assert.equal(cost(q.trade.cents,2*q.trade.initial),2*cost(q.trade.cents,q.trade.initial));trades++;}
if(q.discount){const {price,p}=q.discount;const cut=reduction(price,p);assert.equal(cut*100,price*p);assert.equal(q.answer,i===5?cut/100:(price-cut)/100);percentages.add(p);discounts++;}
if(q.route){assert.equal(realCm(q.route.cm,q.route.scale),q.route.cm*q.route.scale);routes++;}
if(i===2){const t=q.table;assert.equal(q.options.find(o=>o.id===q.answer).text==='Oui',Math.abs(t.ys[0]*t.xs[1]-t.ys[1]*t.xs[0])<1e-8);}
if(i===0){const wrong=answer(s,q.answer+1);assert.equal(wrong.ok,false);s=wrong.state;}s=answer(s,String(q.answer).replace('.',',')).state;assert.deepEqual(restore(s),s);n++;}assert.ok(s.done);assert.equal(score(s),18.7);}
assert.equal(percentages.size,8);assert.throws(()=>reduction(101,5));
for(const id of ['market','discount','scale']){const a=marchandInterior(id),b=marchandInterior(id,true);assert.notEqual(a,b);assert.ok(a.includes('data-restored="false"'));assert.ok(b.includes('data-restored="true"'));}
console.log('MARCHAND_RULES_OK : '+n+' défis, '+trades+' tarifs, '+discounts+' remises, '+routes+' cartes.');
