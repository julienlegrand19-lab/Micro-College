import assert from 'node:assert/strict';
import {HeroMotion} from '../dnb/temporal-core/hero-motion.mjs';
import {armPose,presentationArms} from '../dnb/temporal-core/upper-motion.mjs';
import {CharacterLife} from '../shared/character-life.mjs';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
let n=0,plantError=0;
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
for(const dir of [-1,1])for(const axis of ['x','y']){
 const m=new HeroMotion();
 for(let i=0;i<240;i++){
  const moving=i<150,s=dir*Math.min(i,150)*2.1,pose=m.sample({t:1000+i*16,x:480+(axis==='x'?s:0),y:270+(axis==='y'?s:0),face:dir,world:'test',zone:'map',moving});
  for(const l of pose.legs){
   assert.ok(Math.abs(dist(l.hip,l.knee)-Math.hypot(1,16))<1e-6);
   assert.ok(Math.abs(dist(l.knee,l.ankle)-Math.hypot(1,12))<1e-6);
   if(l.planted){plantError=Math.max(plantError,Math.abs(l.groundY));assert.ok(Math.abs(l.groundY)<.011);n++;}
   assert.ok(l.groundY<=.011);n+=3;
  }
 }
}
for(let g=0;g<=1;g+=.025){
 for(let side of [-1,1]){
  const a=armPose(side,{gesture:g,listen:.3});
  assert.ok(Math.abs(dist(a.shoulder,a.elbow)-Math.hypot(7,9))<1e-6);
  assert.ok(Math.abs(dist(a.elbow,a.wrist)-Math.hypot(3,11))<1e-6);
  assert.ok(a.grip>=0&&a.grip<=1);n+=3;
 }
}
const life=new CharacterLife();life.setDialogue('pnj','Bonjour, bravo !',1000);
let peak=0,last=null;
for(let t=1000;t<=6500;t+=16){
 let cue=life.sample('pnj',t,{dialog:true});
 peak=Math.max(peak,cue.gesture);
 if(last){assert.ok(Math.abs(cue.gesture-last.gesture)<.12);n++}
 last=cue;
}
assert.ok(peak>.1);assert.ok(last.gesture<.001);assert.ok(Math.abs(last.nod)<.001);assert.equal(last.mouth,0);
const calm=life.sample('pnj',6520,{dialog:true,reduced:true});assert.equal(calm.gesture,0);assert.deepEqual(calm.arms,presentationArms(0,0));
const root={};vm.runInNewContext(await readFile('dnb/hero-art-120.js','utf8'),root);
for(const character of ['knight','mage','scout','ranger','knight-f','mage-f','scout-f','ranger-f']){
 let depth=0,ops=0;const g={addColorStop(){}};const c={save(){depth++},restore(){depth--;assert.ok(depth>=0)},createLinearGradient(){return g},createRadialGradient(){return g}};
 for(let k of ['beginPath','closePath','fill','stroke','ellipse','moveTo','lineTo','translate','scale','rotate','quadraticCurveTo','bezierCurveTo'])c[k]=(...a)=>{assert.ok(a.every(Number.isFinite));ops++};
 root.AstreonHero120.hero(c,{character,personalPreview:true,actorCue:{gesture:.7,arms:presentationArms(.7,0),nod:.1,blink:0,mouth:.3},time:1000});assert.equal(depth,0);assert.ok(ops>100);n+=2;
}
console.log(n+' contrôles V62 : longueur des segments, appuis verticaux, gestes amortis et huit avatars ; erreur verticale maximale '+plantError.toFixed(5)+' unité locale');
