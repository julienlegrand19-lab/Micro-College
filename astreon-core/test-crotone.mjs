import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {calibrate,pose,FLOOR,stations,closest,answer} from './crotone-model.mjs';
const p=calibrate(JSON.parse(readFileSync(new URL('./gait_v160.json',import.meta.url))));
let max=0,slip=0,checks=0,poses=0;
for(const face of [-1,1]){
 let prev=null;
 for(let i=0;i<2000;i++){
  const q=i/200,x=face*q*p.stride,g=pose(p,q,x,FLOOR,face);
  for(let j=0;j<2;j++){
   const f=g.legs[j];
   if(f.planted)assert.ok(Math.abs(f.pivot[1]-FLOOR)<1e-8);
   if(prev&&prev.legs[j].planted&&f.planted&&Math.abs(prev.legs[j].pitch)<1e-8&&Math.abs(f.pitch)<1e-8){slip=Math.max(slip,Math.abs(f.pivot[0]-prev.legs[j].pivot[0]));checks++;}
  }
  prev=g;
  for(const settle of [0,.25,.5,.75,1]){const z=pose(p,q,x,FLOOR,face,settle);poses++;for(const l of z.legs)max=Math.max(max,l.error);}
 }
}
assert.ok(max<1e-6);assert.ok(slip<1e-6);
for(const s of stations)assert.equal(closest(s.x).id,s.id);
assert.equal(closest(60),null);
for(const x of ['5','5,0','5.00'])assert.ok(answer(x));
for(const x of ['4','5abc','','5/1'])assert.ok(!answer(x));
console.log(JSON.stringify({poses,legs:poses*2,plantChecks:checks,maxError:max,slip}));
