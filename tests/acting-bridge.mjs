import assert from 'node:assert/strict';
import {ActingBridge,EYE_LEAD_MS,gazeTarget} from '../dnb/temporal-core/acting-bridge.mjs';
import {CharacterLife} from '../shared/character-life.mjs';
import {HeroMotion} from '../dnb/temporal-core/hero-motion.mjs';
const a=new ActingBridge();a.sample(0,{x:0,y:0});
a.sample(100,{x:1,y:.7});
let eyes=a.sample(180,{x:1,y:.7});assert.ok(eyes.gaze>0);assert.equal(eyes.headYaw,0);
assert.equal(a.sample(100+EYE_LEAD_MS,{x:1,y:.7}).headYaw,0);
assert.ok(a.sample(360,{x:1,y:.7}).headYaw>0);
const b=new ActingBridge();let n=0,last=null;
for(let t=0;t<=3600;t+=16){let q=b.sample(t,{x:t<500?0:t<1600?1:t<2700?-1:0,y:.5},{moving:true});
 assert.ok(Math.abs(q.gaze)<=.35+1e-10&&Math.abs(q.headYaw)<=12+1e-10&&Math.abs(q.headPitch)<=5+1e-10);
 assert.equal(q.shoulderYaw,0);assert.ok(q.feetUnchanged);n+=3;
 if(last){assert.ok(Math.abs(q.headYaw-last.headYaw)<2);n++;}last=q;
}
let reduced=b.sample(3650,{x:1,y:1},{reduced:true});assert.equal(reduced.headYaw,0);assert.equal(reduced.headPitch,0);assert.equal(reduced.gaze,.35);
assert.deepEqual(gazeTarget(0,0,{x:-100,y:100},-1),{x:100/105,y:1});
let c=new CharacterLife();for(let t=0;t<1000;t+=16){let q=c.sample('guide',t,{x:100,y:100,hero:{x:140,y:115},dialog:true});assert.ok(Number.isFinite(q.headYaw));n++;}
let m=new HeroMotion(),ref=new HeroMotion();for(let i=0;i<100;i++){const s={t:1000+16*i,x:100,y:100,face:1,moving:false,world:'test',zone:'map'};const x=m.sample({...s,target:{x:160,y:120}}),y=ref.sample(s);assert.deepEqual(x.legs,y.legs);n++;}
console.log(n+' contrôles transfert Astréon : anticipation 140 ms, orientation bornée, continuité et appuis inchangés');
