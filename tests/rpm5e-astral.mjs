import assert from 'node:assert/strict';
import {question,newRun,current,answer,score,restore,power} from '../rpm5e/astral-rules.mjs';
import {constructionModel} from '../rpm5e/astral-manip.mjs';
import {astralInterior} from '../rpm5e/astral-art.mjs';
const squares=new Set();let n=0,models=0;
for(let seed=0;seed<512;seed++){let s=newRun(seed);for(let i=0;i<15;i++){const q=current(s);assert.deepEqual(q,question(Math.floor(i/5),i%5,seed));assert.ok(Number.isInteger(q.answer)&&q.answer>=0);if(i===0)squares.add(q.construction.side);if(q.construction){const h=q.construction,side=h.side??q.answer,m=constructionModel(side,h.dimension);assert.equal(m.total,side**h.dimension);assert.equal(m.tiles*m.layers,m.total);if(h.mode==='inspect')assert.equal(m.total,q.answer);models++;}if(i===0){const wrong=answer(s,q.answer+1);assert.equal(wrong.ok,false);s=wrong.state;}s=answer(s,q.answer).state;assert.deepEqual(restore(s),s);n++;}assert.ok(s.done);assert.equal(score(s),18.7);}
assert.equal(squares.size,13);assert.equal(power(10,3),1000);
for(const id of ['square','cube','orbit']){const a=astralInterior(id),b=astralInterior(id,true);assert.notEqual(a,b);assert.ok(a.includes('data-restored="false"'));assert.ok(b.includes('data-restored="true"'));}
console.log('ASTRAL_RULES_OK : '+n+' défis, '+models+' constructions, treize carrés, 512 parcours.');
