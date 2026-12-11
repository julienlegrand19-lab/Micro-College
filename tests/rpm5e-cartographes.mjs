import assert from 'node:assert/strict';
import {question,newRun,current,answer,score,restore,check} from '../rpm5e/cartographes-rules.mjs';
import {mesh,project,net} from '../rpm5e/cartographes-manip.mjs';
import {cartographesInterior} from '../rpm5e/cartographes-art.mjs';
let n=0,solids=0,views=0,points=0;
for(let seed=0;seed<512;seed++){let s=newRun(seed);for(let i=0;i<15;i++){const q=current(s);assert.deepEqual(q,question(Math.floor(i/5),i%5,seed));
if(q.type==='choice'){assert.equal(new Set(q.options.map(o=>o.text)).size,q.options.length);assert.equal(q.options.filter(o=>o.id===q.answer).length,1);}
if(q.type==='point'){assert.ok(check(q,q.answer));assert.ok(!check(q,'9;9'));points++;}
if(q.solid){const m=mesh(q.solid),f=net(q.solid);assert.ok(m.vertices.every(v=>v.every(Number.isFinite)));assert.ok(m.faces.every(p=>p.every(k=>k>=0&&k<m.vertices.length)));assert.equal(f.bases??f.discs,2);if(q.solid.kind==='triangle')assert.equal(m.faces.length,5);if(q.solid.kind==='box')assert.equal(m.faces.length,6);for(let k=0;k<8;k++){const p=project(q.solid,k*Math.PI/4);assert.equal(p.length,m.faces.length);assert.ok(p.every(v=>!v.points.includes('NaN')));views++;}solids++;}
if(i===0){const wrong=answer(s,q.answer+1);assert.equal(wrong.ok,false);s=wrong.state;}s=answer(s,q.answer).state;assert.deepEqual(restore(s),s);n++;}assert.ok(s.done);assert.equal(score(s),18.7);}
for(const id of ['maproom','prism','cylinder']){const a=cartographesInterior(id),b=cartographesInterior(id,true);assert.notEqual(a,b);assert.ok(a.includes('data-restored="false"'));assert.ok(b.includes('data-restored="true"'));}
console.log('CARTOGRAPHES_RULES_OK : '+n+' défis, '+solids+' solides, '+views+' projections, '+points+' placements.');
