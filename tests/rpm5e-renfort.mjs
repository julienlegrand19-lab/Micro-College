import assert from 'node:assert/strict';import {topics,drill,correct} from '../rpm5e/renfort-rules.mjs';import {objectives,itemObjective} from '../rpm5e/objectives.mjs';
const ids=new Set();let n=0;
for(const [k,items] of Object.entries(objectives)){assert.equal(items.length,15);for(let i=0;i<15;i++){const o=itemObjective(k,Math.floor(i/5),i%5);assert.ok(o.label.length>8);ids.add(o.id);}}
assert.equal(ids.size,150);
for(const [id] of topics)for(let seed=0;seed<256;seed++){const q=drill(id,seed);assert.deepEqual(q,drill(id,seed));assert.ok(q.hint&&q.why);assert.ok(correct(q,q.answer));assert.ok(!correct(q,''));if(q.type==='choice'){assert.equal(new Set(q.options.map(String)).size,q.options.length);assert.equal(q.options.filter(v=>String(v)===String(q.answer)).length,1);}else{assert.ok(Number.isFinite(q.answer));assert.ok(!correct(q,q.answer+1));}n++;}
console.log('RENFORT_OK : '+n+' exercices générés, '+topics.length+' objectifs supplémentaires, '+ids.size+' identifiants historiques.');
