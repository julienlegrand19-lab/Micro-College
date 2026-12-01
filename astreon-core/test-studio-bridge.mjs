import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {solveLeg,targetGaze} from './core.mjs';
import {footGeometry} from './gait_v160.mjs';
import {behavior} from './behavior_v161.mjs';
import {legacyProvider,installProvider,resetProvider,getProvider,rigSolve,rigGaze,rigFoot,rigBehavior} from './studio-bridge.mjs';
import {pose,calibrate} from './crotone-model.mjs';
const p=calibrate(JSON.parse(readFileSync(new URL('./gait_v160.json',import.meta.url))));
let n=0;
for(let i=0;i<1000;i++)for(const face of [-1,1])for(const settle of [0,.5,1]){
 const args=[p,i/100,100+face*i/10,320,face,settle];
 resetProvider();const a=pose(...args);
 installProvider({...legacyProvider,id:'test-fixture',solveLeg,targetGaze,footGeometry,behavior});
 assert.deepEqual(pose(...args),a);n++;
}
resetProvider();
for(const name of ['eleve_rouge','eleve_vert','daphne','Ancien','Artisan','Marchand'])for(let i=0;i<241;i++)assert.deepEqual(rigBehavior(name,i/30),behavior(name,i/30));
for(const candidate of [null,{...legacyProvider,contract:2},{...legacyProvider,solveLeg:()=>({})},{...legacyProvider,targetGaze:()=>2},{...legacyProvider,footGeometry:()=>({})},{...legacyProvider,behavior:()=>({gesture:2,nod:0,cape:0})}]){
 assert.throws(()=>installProvider(candidate));assert.equal(getProvider(),legacyProvider);
}
let calls=0;installProvider({...legacyProvider,id:'test-fixture',solveLeg(...a){calls++;return solveLeg(...a)}});calls=0;pose(p,.2,160);assert.equal(calls,2);resetProvider();
console.log({poses:n,provider:getProvider().id});
