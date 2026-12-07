import assert from 'node:assert/strict';import {DeltaMotion} from '../remediation/royaume/delta-motion.mjs';
let n=0,maxErr=0;const len=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
for(const reduced of [false,true])for(const direction of [-1,1]){const motion=new DeltaMotion();for(let i=0;i<420;i++){
const jumping=i>=90&&i<170,phase=(i-90)/80,attack=i>=120&&i<140,shield=i>=220&&i<245,x=direction*Math.min(i,260)*2,y=jumping?-95*Math.sin(phase*Math.PI):0,vy=jumping?-320*Math.cos(phase*Math.PI):0;
const input={world:'delta-test',t:i*16.667,x,y,face:i<280?direction:-direction,vy,grounded:!jumping,moving:i<260,attack,shield,dialog:i>=330&&i<360};
const before=JSON.stringify(input),rig=motion.sample(input,{reduced});assert.equal(JSON.stringify(input),before);assert.ok(rig.airBlend>=0&&rig.airBlend<=1);assert.equal(rig.legs.length,2);assert.equal(rig.arms.length,2);
for(const l of rig.legs){assert.ok([l.fx,l.fy,l.error,...l.hip,...l.knee,...l.ankle].every(Number.isFinite));assert.ok(Math.abs(len(l.hip,l.knee)-Math.hypot(1,16))<1e-7);assert.ok(Math.abs(len(l.knee,l.ankle)-Math.hypot(1,12))<1e-7);if(jumping)assert.equal(l.planted,false);maxErr=Math.max(maxErr,l.error);}
for(const arm of rig.arms){assert.ok(arm.hand.digits.length===5&&arm.heldHand.digits.length===5);assert.ok(Math.abs(len(arm.shoulder,arm.elbow)-Math.hypot(7,9))<1e-7);assert.ok(Math.abs(len(arm.elbow,arm.wrist)-Math.hypot(3,11))<1e-7);}
if(attack||shield)assert.equal(rig.face,input.face);if(reduced&&jumping)assert.equal(rig.airBlend,1);n++;}
motion.reset();const p=motion.sample({world:'delta-test',t:0,x:0,y:0,face:1,vy:0,grounded:true,moving:false},{reduced});assert.equal(p.airBlend,0);
}console.log('DELTA_MOTION_A5_OK : '+n+' poses, longueurs IK conservées, doigts, sauts, orientation de combat, écart cible max '+maxErr.toFixed(3));