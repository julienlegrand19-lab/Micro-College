import assert from 'node:assert/strict';
import {question,newRun,current,answer,score,restore,check,reflect,possible,triangleVertex} from '../rpm5e/batisseurs-rules.mjs';
import {batisseursInterior} from '../rpm5e/batisseurs-art.mjs';
let n=0,sym=0,tri=0,proofs=0;
for(let seed=0;seed<512;seed++){let s=newRun(seed);for(let i=0;i<15;i++){const q=current(s);assert.deepEqual(q,question(Math.floor(i/5),i%5,seed));
if(q.type==='choice'){assert.equal(new Set(q.options.map(o=>o.text)).size,q.options.length);assert.equal(q.options.filter(o=>o.id===q.answer).length,1);}
if(q.symmetry){const {p,o}=q.symmetry,t=reflect(p,o);assert.equal(q.answer,t.join(';'));assert.deepEqual(reflect(t,o),p);assert.ok(t.every(x=>Math.abs(x)<=5));assert.ok(check(q,t.join(';')));sym++;}
if(q.triangle){const {a,b,c}=q.triangle,v=triangleVertex(a,b,c);assert.equal(!!v,possible(a,b,c));assert.equal(q.options.find(o=>o.id===q.answer).text.startsWith('Oui'),!!v);if(v){assert.ok(Math.abs(Math.hypot(...v)-c)<1e-8);assert.ok(Math.abs(Math.hypot(v[0]-a,v[1])-b)<1e-8);}tri++;}
if(q.type==='proof'){assert.equal(q.steps.length,3);for(const step of q.steps){assert.equal(new Set(step.options.map(o=>o.text)).size,step.options.length);}assert.ok(check(q,'0;0;0'));assert.ok(!check(q,'0;1;0'));proofs++;}
if(i===0){const wrong=answer(s,'wrong');assert.equal(wrong.ok,false);s=wrong.state;}s=answer(s,q.answer).state;assert.deepEqual(restore(s),s);n++;}assert.ok(s.done);assert.equal(score(s),18.7);}
for(const id of ['mirror','triangle','quad']){const a=batisseursInterior(id),b=batisseursInterior(id,true);assert.notEqual(a,b);assert.ok(a.includes('data-restored="false"'));assert.ok(b.includes('data-restored="true"'));}
console.log('BATISSEURS_RULES_OK : '+n+' défis, '+sym+' symétries, '+tri+' triangles, '+proofs+' démonstrations.');
