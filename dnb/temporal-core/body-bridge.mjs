/* RPM V62.3 — real-time 2D adaptation of Astréon character_3d/body_dynamics.py.
 * Source 1cf604aacfcfcbf03f14ce19f48442be26031050: weight_signals, coordinate, pose_frame.
 * A local support proxy, not a measured 3D center of mass, ZMP or capture point.
 * The renderer and IK share the same pelvis pivot. Foot targets never move here. */
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const finite=Number.isFinite;
const reach=Math.hypot(1,16)+Math.hypot(1,12)-.0002;
export function supportWeights(feet){
 if(!Array.isArray(feet)||feet.length!==2||!feet.every(f=>finite(f.lift)))throw new TypeError('invalid support');
 const cost=feet.map(f=>(Math.max(0,f.lift)/1.26)**2),min=Math.min(...cost),w=cost.map(v=>Math.exp(min-v)),sum=w[0]+w[1];
 return w.map(v=>v/sum);
}
export function hipPosition(side,body){
 const x=side*6;return [body.shift+x*Math.cos(body.lean),-34+body.lower+x*Math.sin(body.lean)];
}
export function limitBody(body,feet,bob){
 // The IK solver remains responsible for the final joint pose. Shrink the
 // correction only when the original target would exceed the limb lengths.
 for(let scale of [1,.75,.5,.25,0]){
  let q={...body,shift:body.shift*scale,lean:body.lean*scale,lower:body.lower*scale};
  if(feet.every((f,i)=>{const [x,y]=hipPosition(i===0?-1:1,q);return Math.hypot(f.fx-x,f.fy-7-bob-y)<=reach;}))return q;
 }
 return {...body,shift:0,lean:0,lower:0};
}
export class BodyBridge{
 constructor(){this.reset();}
 reset(){this.shift=0;this.lean=0;this.lower=0;this.opposition=0;}
 sample(feet,amplitude,dt,{reduced=false}={}){
  const weights=supportWeights(feet),amp=clamp(amplitude,0,1),transfer=weights[1]-weights[0];
  const stride=clamp((feet[0].offset-feet[1].offset)/12,-1,1);
  if(reduced||amp===0){this.reset();return {shift:0,lean:0,lower:0,opposition:0,weights};}
  const a=1-Math.exp(-clamp(dt,0,50)/95);
  this.shift+=(transfer*amp*1.35-this.shift)*a;
  this.lean+=((-transfer*.018-stride*.018)*amp-this.lean)*a;
  this.lower+=((.25+.25*Math.abs(transfer))*amp-this.lower)*a;
  this.opposition+=(stride*amp-this.opposition)*a;
  return {shift:this.shift,lean:this.lean,lower:this.lower,opposition:this.opposition,weights};
 }
}
