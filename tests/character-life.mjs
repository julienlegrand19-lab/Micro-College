import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {CharacterLife} from '../shared/character-life.mjs';
const a=new CharacterLife();
assert.equal(a.sample('mentor',1000,{x:10,y:15,hero:{x:400,y:15},face:-1}).near,false);
let v=a.sample('mentor',1032,{x:10,y:15,hero:{x:75,y:15},active:true,face:-1});
assert.equal(v.near,true);assert.equal(v.face,1);
for(let t=1050;t<5000;t+=17){
 v=a.sample('mentor',t,{x:10,y:15,hero:{x:75,y:15},active:true,dialog:true});
 for(const k of ['gesture','nod','mouth','expression','blink','breath','gaze'])assert.ok(Number.isFinite(v[k]),k);
 assert.ok(v.gesture>=0&&v.gesture<=.88);
}
a.react('mentor','success',5050);
assert.equal(a.sample('mentor',5090,{x:10,y:15,hero:{x:75,y:15}}).mood,'success');
assert.equal(a.sample('mentor',9000,{x:10,y:15}).mood,'neutral');
a.react('mentor','retry',9200);
assert.equal(a.sample('mentor',9210).mood,'retry');
const reduced=a.sample('mentor',9240,{dialog:true,reduced:true});
for(const k of ['gesture','blink','mouth','nod','breath'])assert.equal(reduced[k],0,k);
assert.equal(a.sample('mentor',500,{x:0,y:0}).mood,'neutral');
assert.throws(()=>a.sample('mentor',NaN),TypeError);
assert.throws(()=>a.react('mentor','anger',500),TypeError);
for(const path of ['dnb/hero-art-120.js','arcades/expedition.mjs','pyramides/mini.mjs','alchimiste/mini.mjs'])assert.ok((await readFile(path,'utf8')).includes('actorCue'),path);
console.log('PERSONNAGES_VIVANTS_OK');
