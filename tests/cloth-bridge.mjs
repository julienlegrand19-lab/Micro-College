import assert from 'node:assert/strict';
import {SecondaryMotion,capeOffsets,springStep} from '../dnb/temporal-core/secondary-motion.mjs';
import {HeroMotion} from '../dnb/temporal-core/hero-motion.mjs';
import {readFile} from 'node:fs/promises';import vm from 'node:vm';
let n=0,peak=0;
const channels=['cape','hem','hair','accessory'];
let one=springStep(0,0,.7,.04,19),half=springStep(0,0,.7,.02,19),two=springStep(half.value,half.velocity,.7,.02,19);
assert.ok(Math.abs(one.value-two.value)<1e-12);assert.ok(Math.abs(one.velocity-two.velocity)<1e-12);
for(const step of [8,16,33,50])for(const direction of [-1,1]){
 const m=new SecondaryMotion(),base={world:'test',zone:'map',y:100,face:direction};
 let x=100,previous=null;
 for(let t=0;t<=4200;t+=step){
  const moving=t<1100||t>=1800&&t<2500,face=t<1800?direction:-direction;
  if(moving)x+=face*step*.16;
  const p=m.sample({...base,t,x,face,moving}),q=capeOffsets(p);
  for(const k of channels){assert.ok(Number.isFinite(p[k])&&Math.abs(p[k])<=1+1e-9);if(previous)assert.ok(Math.abs(p[k]*face-previous.p[k]*previous.face)<.6);n+=2;}
  assert.ok(Math.abs(q.mid)<=4&&Math.abs(q.tip)<=9&&Math.abs(q.hair)<=1.8&&Math.abs(q.pouch)<=.14);n++;
  previous={p,face};peak=Math.max(peak,Math.abs(q.tip));
 }
 for(const k of channels)assert.ok(Math.abs(previous.p[k])<.005);
 let reduced=m.sample({...base,t:4210,x,face:direction,moving:true},{reduced:true});for(let k of channels)assert.equal(reduced[k],0);
 let teleport=m.sample({...base,t:4220,x:x+200,face:direction,moving:true});for(let k of channels)assert.equal(teleport[k],0);
}
assert.ok(peak>1);
const m=new HeroMotion(),base={world:'test',zone:'map',y:100,face:1,moving:true};let pose;for(let i=0;i<80;i++)pose=m.sample({...base,t:1000+16*i,x:100+i*2.4});
const root={};vm.runInNewContext(await readFile('dnb/hero-art-120.js','utf8'),root);
for(const character of ['knight','mage','scout','ranger','knight-f','mage-f','scout-f','ranger-f'])for(let direction of [-1,1]){
 let depth=0;const g={addColorStop(){}};const c={save(){depth++},restore(){depth--;assert.ok(depth>=0)},createLinearGradient(...a){assert.ok(a.every(Number.isFinite));return g},createRadialGradient(...a){assert.ok(a.every(Number.isFinite));return g}};
 for(let k of ['beginPath','closePath','fill','stroke','ellipse','moveTo','lineTo','translate','scale','rotate','quadraticCurveTo','bezierCurveTo'])c[k]=(...a)=>assert.ok(a.every(Number.isFinite));
 root.AstreonHero120.hero(c,{character,rigPose:{...pose,face:direction,secondary:{mid:direction*4,tip:direction*9,hair:direction*1.8,pouch:direction*.14}},personalPreview:true});assert.equal(depth,0);n++;
}
console.log(n+' contrôles ClothRig : amortissement, changement de direction, arrêt, remise à zéro, mouvement réduit et rendu des avatars ; amplitude max '+peak.toFixed(3));
