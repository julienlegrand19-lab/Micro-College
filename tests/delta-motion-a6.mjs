import assert from 'node:assert/strict';import {DeltaMotion,victoryPose} from '../remediation/royaume/delta-motion.mjs';
let n=0;for(const reduced of [false,true])for(const direction of [-1,1]){const m=new DeltaMotion();let max=0,land=null;for(let i=0;i<180;i++){const air=i>=20&&i<65,dt=16.667,t=i*dt,vy=air?(i-42)*14:0;const rig=m.sample({world:'a6',t,x:direction*Math.min(i,120)*2,y:air?-Math.sin((i-20)/45*Math.PI)*80:0,face:direction,vy,grounded:!air,moving:i<120,attack:false,shield:false},{reduced});assert.ok(rig.landingCompression>=0&&rig.landingCompression<=1);assert.ok(rig.runBlend>=0&&rig.runBlend<=1);if(i===65){land=rig;assert.equal(rig.airBlend,0);assert.ok(rig.legs.every(l=>Math.abs(l.groundY)<.2));}if(i>=65&&i<84)max=Math.max(max,rig.landingCompression);if(i>95)assert.equal(rig.landingCompression,0);n++;}assert.ok(land);assert.ok(reduced?max===0:max>.4);}
for(const reduced of [false,true])for(let t=0;t<=4200;t+=20){const pose=victoryPose(t,{reduced});assert.ok(pose.arms.every(a=>a.hand.digits.length===5&&a.wrist.every(Number.isFinite)));assert.ok(pose.legs.every(l=>Math.abs(l.groundY)<.01));n++;}console.log('DELTA_MOTION_A6_OK : '+n+' poses, réception au sol, amorti, victoire et mouvement réduit');
 // A19: speed-sensitive gait and stop transition, tested at three frame rates.
 import {HeroMotion,gaitEnvelope,naturalFoot} from '../dnb/temporal-core/hero-motion.mjs';
 assert.ok(gaitEnvelope(0).duty>gaitEnvelope(1).duty);
 assert.ok(gaitEnvelope(0).lift<gaitEnvelope(1).lift);
 for(const speed of [0,.5,1])for(let i=0;i<100;i++){
  const p=naturalFoot(i/100,1,speed);
  assert.ok(p.lift>=0&&p.lift<=gaitEnvelope(speed).lift+1e-8);
  assert.ok(Math.abs(p.offset)<=6+1e-8);
  if(p.planted)assert.equal(p.lift,0);
 }
 let a19=0,maxError=0;
 for(const hz of [30,60,120])for(const direction of [-1,1])for(const rate of [.08,.32]){
  const m=new HeroMotion(),dt=1000/hz;
  let previous=null,settled=false,stopSeen=false,peakSpeed=0;
  for(let i=0;i<=Math.ceil(1900/dt);i++){
   const t=i*dt,moving=t<1100;
   const rig=m.sample({world:'a19',zone:'test',t,x:direction*Math.min(t,1100)*rate,y:0,face:direction,moving});
   assert.ok(rig.locomotionSpeed>=0&&rig.locomotionSpeed<=1);
   peakSpeed=Math.max(peakSpeed,rig.locomotionSpeed);
   assert.ok(rig.legs.every(l=>[l.fx,l.fy,l.error,...l.hip,...l.knee,...l.ankle].every(Number.isFinite)));
   for(const l of rig.legs){
    assert.ok(Math.abs(Math.hypot(l.hip[0]-l.knee[0],l.hip[1]-l.knee[1])-Math.hypot(1,16))<1e-7);
    maxError=Math.max(maxError,l.error);
   }
   if(!moving&&rig.settling)stopSeen=true;
   if(t>1450){assert.equal(rig.settling,false);assert.equal(rig.blend,0);assert.ok(rig.legs.every(l=>l.planted&&Math.abs(l.groundY)<.01));settled=true;}
   if(previous&&t>1100&&t<1400)assert.ok(rig.legs.every((l,j)=>Math.hypot(l.fx-previous.legs[j].fx,l.groundY-previous.legs[j].groundY)<5));
   previous=rig;a19++;
  }
  assert.ok(stopSeen&&settled);assert.ok(rate>.1?peakSpeed>.8:peakSpeed<.4);
  const reduced=m.sample({world:'a19',zone:'test',t:2000,x:direction*90,y:0,face:direction,moving:true},{reduced:true});assert.equal(reduced.blend,0);
 }
 console.log('AVATAR_A19_OK : '+a19+' poses temporelles, 30/60/120 Hz, deux allures, arrêt, IK ; erreur cible max '+maxError.toFixed(3));
