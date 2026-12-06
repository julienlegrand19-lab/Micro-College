/* RPM V62.6 — bounded real-time secondary animation.
 * The garment-junction principle is adapted in hero-art-120.js from
 * Astréon character_3d/wardrobe.py at 3051976d2fdb2b7f82383b2754e54d852cba7f82.
 * The damped response below is a local 2D design, not imported cloth physics. */
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const finite=Number.isFinite;
export function springStep(value,velocity,target,seconds,omega){
 if(![value,velocity,target,seconds,omega].every(finite)||seconds<0||omega<=0)throw new TypeError('invalid spring');
 target=clamp(target,-1,1);
 const displacement=value-target,c=velocity+omega*displacement,decay=Math.exp(-omega*seconds);
 const next=target+(displacement+c*seconds)*decay,v=(velocity-omega*c*seconds)*decay;
 const x=clamp(next,-1,1);
 return {value:Math.abs(x)<.0001&&Math.abs(v)<.001?0:x,velocity:x!==next||Math.abs(x)<.0001&&Math.abs(v)<.001?0:v};
}
export class SecondaryMotion{
 constructor(){this.reset()}
 reset(){this.last=null;this.speed=0;this.cape=0;this.hem=0;this.hair=0;this.accessory=0;this.vx=0;this.vy=0;this.vel={cape:0,hem:0,hair:0,accessory:0}}
 sample(s,{reduced=false}={}){
  if(!s||![s.t,s.x,s.y,s.face].every(finite))return null;
  let previous=this.last,dt=previous?s.t-previous.t:0,dx=previous?s.x-previous.x:0,dy=previous?s.y-previous.y:0;
  if(!previous||s.world!==previous.world||s.zone!==previous.zone||dt<0||dt>250||Math.hypot(dx,dy)>55){this.reset();dt=0;dx=0;dy=0;previous=null}
  this.last={...s};
  if(reduced){this.reset();this.last={...s};return this.pose()}
  const seconds=clamp(dt,0,50)/1000,face=s.face<0?-1:1;
  // Store garment state in screen-space. On a turn it is projected into the
  // new facing only at output; the inertia itself does not reset or reverse.
  const active=!!s.moving&&!s.dialog;
  const rawX=active?clamp(dx/Math.max(1,dt)*5,-1,1):0,rawY=active?clamp(dy/Math.max(1,dt)*5,-1,1):0;
  const a=1-Math.exp(-seconds/.085),oldX=this.vx;
  this.vx+=(rawX-this.vx)*a;this.vy+=(rawY-this.vy)*a;
  const acceleration=clamp((this.vx-oldX)/Math.max(.001,seconds)*.07,-1,1);
  this.speed+=(clamp(Math.hypot(rawX,rawY),0,1)-this.speed)*a;
  const wind=s.zone==='market'?.15*Math.sin(s.t/850):0;
  const step=(key,target,omega)=>{const q=springStep(this[key],this.vel[key],target,seconds,omega);this[key]=q.value;this.vel[key]=q.velocity;};
  step('cape',-.72*this.vx-.24*acceleration+wind,19);
  step('hem',this.cape-.16*this.vx-.21*acceleration,13);
  step('hair',-.45*this.vx-.11*acceleration+.6*wind,26);
  step('accessory',-.52*this.vx-.20*acceleration+.12*this.vy,18);
  return this.pose(face);
 }
 pose(face=1){const project=v=>v===0?0:v*face;return {cape:project(this.cape),hem:project(this.hem),hair:project(this.hair),accessory:project(this.accessory),speed:this.speed}}
}
/* Fixed shoulder anchors; amplitudes increase toward free ends. */
export function capeOffsets(p){return {mid:clamp(p?.cape||0,-1,1)*4,tip:clamp(p?.hem||0,-1,1)*9,hair:clamp(p?.hair||0,-1,1)*1.8,pouch:clamp(p?.accessory||0,-1,1)*.14}}
