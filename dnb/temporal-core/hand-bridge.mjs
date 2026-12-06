/* RPM V62.2 — 2D adaptation of Astréon character_3d/fingers.py.
 * Source c04b69d3e237e781bba04c0ecb33a77c0aab1c4f.
 * Wrist-local coordinates, four joint positions per digit, fixed segment lengths.
 * No 3D collision, no actual contact solver or imported mesh. */
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const finite=Number.isFinite;
export const DIGITS=Object.freeze([
 Object.freeze({name:'thumb',offset:-2.0,base:-.65,length:2.65,radius:.73}),
 Object.freeze({name:'index',offset:-1.76,base:1.55,length:2.8,radius:.57}),
 Object.freeze({name:'middle',offset:-.58,base:1.72,length:3.22,radius:.60}),
 Object.freeze({name:'ring',offset:.65,base:1.6,length:2.92,radius:.56}),
 Object.freeze({name:'little',offset:1.80,base:1.28,length:2.35,radius:.48})
]);
export const ease=v=>{const t=clamp(v,0,1);return t*t*t*(10-15*t+6*t*t);};
export function handPose(closure=0,indexExtension=0,side=1){
 if(![closure,indexExtension].every(finite)||![-1,1].includes(side))throw new TypeError('invalid hand');
 const c=clamp(closure,0,1),point=clamp(indexExtension,0,1);
 return {wrist:[0,0],closure:c,indexExtension:point,side,digits:DIGITS.map(d=>{
  const thumb=d.name==='thumb',flex=d.name==='index'?c*(1-point):c,baseAngle=thumb?-.85+.58*c:d.offset*.055;
  let x=d.offset,y=d.base,points=[[x*side,y]],lengths=[.44,.34,.22].map(f=>f*d.length);
  for(let i=0;i<3;i++){
   // Local phalanx angle grows with closure. Thumb opposes the other fingers.
   const angle=baseAngle+(thumb?.55:1)*[.18,.76,1.45][i]*flex;
   x+=Math.sin(angle)*lengths[i];y+=Math.cos(angle)*lengths[i];points.push([x*side,y]);
  }
  return {name:d.name,radius:d.radius,points,lengths};
 })};
}
// A small bounded cache keeps repeated poses cheap on tablets.
const cache=new Map();
export function cachedHandPose(closure=0,indexExtension=0,side=1){
 if(![closure,indexExtension].every(finite)||![-1,1].includes(side))throw new TypeError('invalid hand');
 let c=Math.round(clamp(closure,0,1)*32),p=Math.round(clamp(indexExtension,0,1)*16),key=side+':'+c+':'+p;
 if(!cache.has(key)){
  if(cache.size>=128)cache.delete(cache.keys().next().value);
  let pose=handPose(c/32,p/16,side);
  for(let d of pose.digits){d.points.forEach(Object.freeze);Object.freeze(d.points);Object.freeze(d.lengths);Object.freeze(d);}
  Object.freeze(pose.digits);Object.freeze(pose.wrist);cache.set(key,Object.freeze(pose));
 }
 return cache.get(key);
}
// Source reach.py: a lift followed by a short explanatory beat, then return.
export function explanatoryBeat(age){
 if(!finite(age)||age<0)return 0;
 return ease(age/180)*(1-ease((age-180)/260));
}
