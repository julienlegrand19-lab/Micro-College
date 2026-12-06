/* RPM V62.7 — continuous two-sided orientation with a frontal transition.
 * Ground-anchor principle: Astréon engine/turnaround_v154.py.
 * Existing RPM art only: no import of the candidate film turnaround sprites.
 * Not a full 360-degree atlas. */
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const smooth=v=>{const x=clamp(v,0,1);return x*x*(3-2*x);};
export const TURN_MS=220;
export function facingGoal(s,previous=1){
 const face=s.face<0?-1:1;
 if(s.dialog&&!s.attack&&!s.shield&&s.target&&[s.x,s.target.x].every(Number.isFinite)){
  const dx=s.target.x-s.x;
  if(Math.abs(dx)>=12)return dx<0?-1:1;
  return previous<0?-1:1;
 }
 return face;
}
export function viewProjection(value){
 if(!Number.isFinite(value))throw new TypeError('invalid view');
 const v=clamp(value,-1,1),amount=1-Math.abs(v),front=smooth(amount);
 return {width:1-.16*front,front,turnAmount:amount,yaw:90*v,groundAnchor:[0,0]};
}
export class TurnMotion{
 constructor(){this.reset()}
 reset(){this.value=null;this.goal=1;this.face=1;this.from=1;this.elapsed=0;this.duration=TURN_MS}
 sample(s,dt,reduced=false){
  if(!Number.isFinite(dt)||!Number.isFinite(s?.face))throw new TypeError('invalid orientation');
  const goal=facingGoal(s,this.goal);
  if(this.value===null||reduced||s.attack||s.shield){this.value=goal;this.from=goal;this.elapsed=0;this.duration=0}
  else{
   if(goal!==this.goal){this.from=this.value;this.elapsed=0;this.duration=Math.max(80,TURN_MS*Math.abs(goal-this.from)/2);}
   this.elapsed=Math.min(this.duration,this.elapsed+clamp(dt,0,50));
   this.value=this.duration===0?goal:this.from+(goal-this.from)*smooth(this.elapsed/this.duration);
  }
  this.goal=goal;this.face=this.value===0?this.face:this.value<0?-1:1;
  const projection=viewProjection(this.value);
  return {face:this.face,...projection,turning:projection.turnAmount>1e-6||this.face!==this.goal,goal:this.goal};
 }
}
