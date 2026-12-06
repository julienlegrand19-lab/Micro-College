import assert from 'node:assert/strict';
import {handPose,cachedHandPose,explanatoryBeat,DIGITS} from '../dnb/temporal-core/hand-bridge.mjs';
import {armPose,presentationArms} from '../dnb/temporal-core/upper-motion.mjs';
let n=0;
for(const side of [-1,1])for(let i=0;i<=40;i++)for(let j=0;j<=10;j++){
 const h=handPose(i/40,j/10,side);
 assert.deepEqual(h.wrist,[0,0]);assert.equal(h.digits.length,5);n+=2;
 for(let d of h.digits){assert.equal(d.points.length,4);n++;
  for(let k=0;k<3;k++){
   let a=d.points[k],b=d.points[k+1];
   assert.ok([...a,...b].every(Number.isFinite));assert.ok(Math.abs(Math.hypot(b[0]-a[0],b[1]-a[1])-d.lengths[k])<1e-8);n+=2;
  }
 }
}
const closed=handPose(1,0),point=handPose(1,1);
for(let d of closed.digits){const p=point.digits.find(q=>q.name===d.name);if(d.name==='index')assert.notDeepEqual(d.points,p.points);else assert.deepEqual(d,p);n++}
assert.equal(cachedHandPose(.5,.25),cachedHandPose(.5,.25));assert.ok(Object.isFrozen(cachedHandPose(.5,.25).digits[0].points[0]));
assert.equal(explanatoryBeat(0),0);assert.equal(explanatoryBeat(180),1);assert.equal(explanatoryBeat(440),0);
for(let i=0;i<100;i++){
 const a=presentationArms(i/100,.2,.6),b=presentationArms(0,.2);
 assert.deepEqual(a[1].wrist,b[1].wrist);
 for(let arm of a){assert.ok(arm.heldHand.closure>=.84);assert.equal(arm.heldHand.indexExtension,0);assert.equal(arm.hand.digits.length,5);n+=3;}
}
assert.throws(()=>handPose(NaN),TypeError);
console.log(n+' contrôles HandRig 2D : cinq doigts, longueurs, flexion isolée, prise fermée, cache et geste du bras libre');
