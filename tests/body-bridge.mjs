import assert from 'node:assert/strict';
import {supportWeights,hipPosition,BodyBridge} from '../dnb/temporal-core/body-bridge.mjs';
import {HeroMotion,gaitFoot} from '../dnb/temporal-core/hero-motion.mjs';
import {readFile} from 'node:fs/promises';import vm from 'node:vm';
let n=0,maxFoot=0,maxShift=0,maxLean=0;
assert.deepEqual(supportWeights([{lift:0},{lift:0}]),[.5,.5]);
assert.ok(supportWeights([{lift:0},{lift:4}])[0]>.99);
const bridge=new BodyBridge();
for(let i=0;i<1000;i++){
 const phase=i/100,feet=[gaitFoot(phase),gaitFoot(phase+.5)],b=bridge.sample(feet,1,16);
 assert.ok(Math.abs(b.weights.reduce((a,x)=>a+x,0)-1)<1e-10);
 assert.ok(Math.abs(b.shift)<=1.35+1e-9&&Math.abs(b.lean)<=.036+1e-9);
 assert.ok(b.lower>=0&&b.lower<=.5);n+=3;
}
for(let direction of [-1,1])for(let step of [8,16,33,50])for(let axis of ['x','y']){
 const m=new HeroMotion();let previous;
 for(let i=0;i<240;i++){
  const moving=i<150,d=direction*Math.min(i,150)*step*.14;
  const pose=m.sample({t:1000+i*step,x:100+(axis==='x'?d:0),y:100+(axis==='y'?d:0),world:'test',zone:'map',face:direction,moving});
  if(previous){assert.ok(Math.abs(pose.body.shift-previous.body.shift)<=1.36);n++;}
  previous=pose;maxShift=Math.max(maxShift,Math.abs(pose.body.shift));maxLean=Math.max(maxLean,Math.abs(pose.body.lean));
  for(let leg of pose.legs){
   assert.deepEqual(leg.hip,hipPosition(leg.side,pose.body));
   assert.ok(leg.error<.011);assert.ok(leg.groundY<=.011);
   if(leg.planted){maxFoot=Math.max(maxFoot,Math.abs(leg.groundY));assert.ok(Math.abs(leg.groundY)<.011);n++;}
   assert.ok(Math.abs(Math.hypot(leg.knee[0]-leg.hip[0],leg.knee[1]-leg.hip[1])-Math.hypot(1,16))<1e-7);n+=4;
  }
 }
 assert.equal(previous.blend,0);assert.equal(previous.body.shift,0);assert.equal(previous.body.lean,0);
 const reduced=m.sample({t:13000,x:0,y:0,world:'test',zone:'map',face:direction,moving:true},{reduced:true});assert.equal(reduced.body.shift,0);assert.equal(reduced.body.lean,0);
}
assert.ok(maxShift>.2&&maxLean>.003);
const root={};vm.runInNewContext(await readFile('dnb/hero-art-120.js','utf8'),root);
let m=new HeroMotion(),pose;for(let i=0;i<40;i++)pose=m.sample({t:1000+i*16,x:100+i*2.4,y:100,face:1,moving:true,world:'test',zone:'map'});
for(let character of ['knight','mage','scout','ranger','knight-f','mage-f','scout-f','ranger-f']){
 let depth=0;const g={addColorStop(){}};const c={save(){depth++},restore(){depth--;assert.ok(depth>=0)},createLinearGradient(){return g},createRadialGradient(){return g}};
 for(let k of ['beginPath','closePath','fill','stroke','ellipse','moveTo','lineTo','translate','scale','rotate','quadraticCurveTo','bezierCurveTo'])c[k]=(...a)=>assert.ok(a.every(Number.isFinite));
 root.AstreonHero120.hero(c,{character,rigPose:pose,personalPreview:true});assert.equal(depth,0);n++;
}
console.log(n+' contrôles BodyBridge ; erreur verticale appui '+maxFoot.toFixed(6)+' ; déplacement bassin max '+maxShift.toFixed(3)+' unité locale ; inclinaison max '+(maxLean*180/Math.PI).toFixed(3)+' degrés');
