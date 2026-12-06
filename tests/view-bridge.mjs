import assert from 'node:assert/strict';
import {TurnMotion,viewProjection,TURN_MS} from '../dnb/temporal-core/turn-motion.mjs';
import {HeroMotion} from '../dnb/temporal-core/hero-motion.mjs';
import vm from 'node:vm';import {readFile} from 'node:fs/promises';
let n=0,minWidth=1;
for(let v=-1;v<=1.00001;v+=.005){const p=viewProjection(v);assert.ok(p.width>=.84-1e-10&&p.width<=1);assert.ok(p.front>=0&&p.front<=1);assert.deepEqual(p.groundAnchor,[0,0]);n+=3;}
assert.equal(viewProjection(0).front,1);assert.equal(viewProjection(1).front,0);assert.equal(viewProjection(-1).front,0);
for(let start of [-1,1])for(let step of [5,10,16,33,50]){
 const m=new TurnMotion();let q=m.sample({face:start},0),peak=0;
 for(let t=0;t<400;t+=step){const p=m.sample({face:-start},step);assert.ok(Math.abs(p.yaw-q.yaw)<=75);assert.ok(p.width>=.84-1e-10);assert.ok(Math.abs(p.width-q.width)<.13);peak=Math.max(peak,p.front);minWidth=Math.min(minWidth,p.width);q=p;n+=3;}
 assert.equal(q.face,-start);assert.equal(q.turning,false);assert.equal(q.width,1);assert.ok(peak>.85);
 let reduced=m.sample({face:start},step,true);assert.equal(reduced.face,start);assert.equal(reduced.width,1);
}
const m=new TurnMotion();m.sample({face:1},0);let q=m.sample({face:-1},60);const reverse=m.sample({face:1},0);assert.equal(q.yaw,reverse.yaw);assert.equal(q.width,reverse.width);
const root={};vm.runInNewContext(await readFile('dnb/hero-art-120.js','utf8'),root);
const motion=new HeroMotion(),base={x:200,y:300,t:1000,face:1,world:'test',zone:'map',moving:false};const pose=motion.sample(base);
for(let character of ['knight','mage','scout','ranger','knight-f','mage-f','scout-f','ranger-f'])for(let yaw of [-1,-.5,0,.5,1]){
 let depth=0;const g={addColorStop(){}};const c={save(){depth++},restore(){depth--;assert.ok(depth>=0)},createLinearGradient(...a){assert.ok(a.every(Number.isFinite));return g},createRadialGradient(...a){assert.ok(a.every(Number.isFinite));return g}};
 for(let k of ['beginPath','closePath','fill','stroke','ellipse','moveTo','lineTo','translate','scale','rotate','quadraticCurveTo','bezierCurveTo'])c[k]=(...a)=>assert.ok(a.every(Number.isFinite));
 root.AstreonHero120.hero(c,{character,rigPose:{...pose,...viewProjection(yaw),face:yaw<0?-1:1},personalPreview:true});assert.equal(depth,0);n++;
}
console.log(n+' contrôles ViewRig : orientation, largeur minimale '+minWidth.toFixed(3)+', ancre de sol, demi-tours réversibles et avatars');
