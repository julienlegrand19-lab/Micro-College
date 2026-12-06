import assert from 'node:assert/strict';
import {HeroMotion,gaitFoot} from '../dnb/temporal-core/hero-motion.mjs';
let n=0;
for(let i=0;i<1000;i++){
 const p=i/1000,f=gaitFoot(p),other=gaitFoot(p+.5);
 assert.ok(f.planted||other.planted,'double aerial phase');n++;
 assert.ok(f.lift>=0&&f.lift<=4.8+1e-8);n++;
 if(f.planted){assert.equal(f.lift,0);n++;}
}
assert.ok(Math.abs(gaitFoot(.62-1e-7).offset-gaitFoot(.62+1e-7).offset)<1e-4);
assert.ok(Math.abs(gaitFoot(1-1e-7).offset-gaitFoot(0).offset)<1e-4);
const m=new HeroMotion(),base={face:1,y:200,world:'test',zone:'map'};
let prev=null;
for(let i=0;i<120;i++){
 const t=1000+i*16,x=100+Math.min(i,60)*2.4,moving=i<60;
 const f=m.sample({...base,t,x,moving});
 for(const l of f.legs){assert.ok([l.fx,l.fy,l.error].every(Number.isFinite));assert.ok(l.error<.01);n+=2;}
 if(i>=61){assert.ok(f.blend<=prev.blend+1e-8);n++;}
 prev=f;
}
assert.equal(prev.blend,0);
assert.equal(prev.swing,0);
const stop=m.sample({...base,t:3000,x:244,moving:true},{reduced:true});
assert.equal(stop.blend,0);
assert.equal(stop.swing,0);
const turn=m.sample({...base,t:3016,x:244,moving:false,face:-1},{reduced:true});
assert.equal(turn.face,-1);
console.log(n+' contrôles locomotion : appuis, continuité, arrêt progressif, limites IK, mouvement réduit');
