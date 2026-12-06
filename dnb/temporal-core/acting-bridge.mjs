/* RPM transfer from Astréon V16.2 interaction and 3D Acting Dynamics.
 * Sources: e247d960988bd861ea0b181fec7b06977f690fb1:astreon_core/interaction_v162.mjs
 * 42f533914a132ba532394366ac9bc0f85ddc1bce:character_3d/acting.py
 * Real-time 2D adaptation. No GLB, Python, mesh deformation or camera tracking dependency.
 * Eye transition begins 140 ms ahead of the neck-pivot head transition. */
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export const EYE_LEAD_MS=140;
export function ease(value){const t=clamp(value,0,1);return t*t*t*(10-15*t+6*t*t);}
const mix=(a,b,u)=>a+(b-a)*u;
export function gazeTarget(x,y,target,face=1){
 if(!target||![x,y,target.x,target.y].every(Number.isFinite))return {x:0,y:0};
 return {x:clamp((target.x-x)*(face<0?-1:1)/105,-1,1),y:clamp((target.y-y)/100,-1,1)};
}
export class ActingBridge{
 constructor(){this.reset();}
 reset(){this.last=null;this.goal={x:0,y:0};this.eyes={x:0,y:0};this.head={x:0,y:0};this.change=null;}
 sample(t,goal,{reduced=false,moving=false}={}){
  if(![t,goal?.x,goal?.y].every(Number.isFinite))throw new TypeError('invalid acting cue');
  if(this.last!==null&&(t<this.last||t-this.last>1000))this.reset();
  const next={x:clamp(goal.x,-1,1),y:clamp(goal.y,-1,1)};
  const dt=this.last===null?0:clamp(t-this.last,0,50);this.last=t;
  if(reduced){this.change=null;this.goal=next;this.eyes={...next};this.head={x:0,y:0};return this.pose(moving);}
  if(Math.hypot(next.x-this.goal.x,next.y-this.goal.y)>.16){
   this.change={at:t,eyes:{...this.eyes},head:{...this.head}};this.goal=next;
  }else if(!this.change){this.goal=next;}
  if(this.change){
   const q=this.change,age=t-q.at,e=ease(age/160),h=ease((age-EYE_LEAD_MS)/520);
   for(const k of ['x','y']){this.eyes[k]=mix(q.eyes[k],this.goal[k],e);this.head[k]=mix(q.head[k],this.goal[k],h);}
   if(age>=EYE_LEAD_MS+520)this.change=null;
  }else{
   const a=1-Math.exp(-dt/110),h=1-Math.exp(-dt/260);
   for(const k of ['x','y']){this.eyes[k]=mix(this.eyes[k],this.goal[k],a);this.head[k]=mix(this.head[k],this.goal[k],h);}
  }
  return this.pose(moving);
 }
 pose(moving=false){return {gaze:this.eyes.x*.35,gazeY:this.eyes.y*.20,headYaw:this.head.x*12,headPitch:this.head.y*5,shoulderYaw:moving?0:this.head.x*3.5,feetUnchanged:true};}
}
