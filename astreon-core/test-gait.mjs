import assert from 'node:assert/strict';
import {geometry} from './gait.mjs';
let prev=null,plantChecks=0,maxError=0,maxLengthError=0;
for(let i=0;i<=2000;i++){
 const g=geometry(i/200);
 for(let j=0;j<2;j++){
  const p=g.legs[j];maxError=Math.max(maxError,p.error);
  for(const [a,b] of [[p.hip,p.knee],[p.knee,p.ankle]])maxLengthError=Math.max(maxLengthError,Math.abs(Math.hypot(a[0]-b[0],a[1]-b[1])-Math.hypot(5,38)));
  if(prev&&g.feet[j].planted&&prev.feet[j].planted){assert.ok(Math.abs(p.ankle[0]-prev.legs[j].ankle[0])<1e-6);plantChecks++;}
 }prev=g;
}
assert.ok(maxError<1e-6);assert.ok(maxLengthError<1e-6);
console.log(JSON.stringify({poses:2001,legs:4002,plantChecks,maxError,maxLengthError}));
