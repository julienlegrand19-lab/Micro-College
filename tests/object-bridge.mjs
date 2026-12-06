import assert from 'node:assert/strict';
import {HeroMotion} from '../dnb/temporal-core/hero-motion.mjs';
import {pickupFrame,localToWorld,CONTACT_MS,PICKUP_MS} from '../dnb/temporal-core/object-bridge.mjs';
import {collectIngredient,cleanIngredients,ingredients} from '../alchimiste/alchemy-craft.mjs';
import {readFile} from 'node:fs/promises';import vm from 'node:vm';
let n=0,maxError=0;
const length=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
for(const q of ingredients)for(const face of [-1,1])for(const offset of [-40,0,40]){
 const actor={x:q.x+offset,y:q.y+12},m=new HeroMotion();
 const rig=m.sample({t:1000,x:actor.x,y:actor.y,face,world:'alchimiste',zone:'valombre',moving:false});
 const event={start:1000,x:q.x,y:q.y-16,color:q.color};
 const original=rig.arms[0],first=pickupFrame(event,1000,rig,actor);
 assert.equal(first.x,event.x);assert.equal(first.y,event.y);
 assert.deepEqual(first.rig.legs,rig.legs);
 let prev=first;
 for(let age=1;age<PICKUP_MS;age++){
  const f=pickupFrame(event,1000+age,rig,actor),arm=f.rig.arms[0];
  assert.ok([f.x,f.y,f.alpha,f.size].every(Number.isFinite));
  assert.ok(f.alpha>=0&&f.alpha<=1&&f.size>0);
  assert.ok(Math.abs(length(arm.shoulder,arm.elbow)-length(original.shoulder,original.elbow))<1e-8);
  assert.ok(Math.abs(length(arm.elbow,arm.wrist)-length(original.elbow,original.wrist))<1e-8);
  assert.equal(f.rig.arms[1],rig.arms[1]);assert.equal(f.rig.legs,rig.legs);
  assert.ok(Math.hypot(f.x-prev.x,f.y-prev.y)<2);
  if(f.attached){const anchor=localToWorld(arm.wrist,f.rig,actor);let err=Math.hypot(f.x-anchor.x,f.y-anchor.y);maxError=Math.max(maxError,err);assert.ok(err<1e-9);n++;}
  prev=f;n+=7;
 }
 assert.equal(pickupFrame(event,1000+PICKUP_MS,rig,actor),null);
 assert.equal(pickupFrame(event,1340,rig,actor,{reduced:true}),null);
 assert.equal(pickupFrame(event,1340,rig,actor,{blocked:true}),null);
 const state={done:[q.mission],ingredients:[]};assert.equal(collectIngredient(state,q.id),true);assert.equal(collectIngredient(state,q.id),false);assert.deepEqual(cleanIngredients(state),[q.id]);n+=6;
}
const root={};vm.runInNewContext(await readFile('dnb/hero-art-120.js','utf8'),root);
const m=new HeroMotion(),actor={x:200,y:300},rig=m.sample({t:1000,...actor,face:1,world:'alchimiste',zone:'valombre',moving:false});
const shot=pickupFrame({start:1000,x:230,y:284,color:'#a5efba'},1340,rig,actor);
for(let character of ['knight','mage','scout','ranger','knight-f','mage-f','scout-f','ranger-f']){
 let depth=0;const g={addColorStop(){}};const c={save(){depth++},restore(){depth--;assert.ok(depth>=0)},createLinearGradient(){return g},createRadialGradient(){return g}};
 for(let k of ['beginPath','closePath','fill','stroke','ellipse','moveTo','lineTo','translate','scale','rotate','quadraticCurveTo','bezierCurveTo'])c[k]=(...a)=>assert.ok(a.every(Number.isFinite));
 root.AstreonHero120.hero(c,{character,rigPose:shot.rig,personalPreview:true});assert.equal(depth,0);n++;
}
console.log(n+' contrôles ObjectBridge : contact au poignet, continuité, longueurs, appuis, inventaire ; écart maximal au point d’attache '+maxError.toFixed(8));
