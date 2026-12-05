/* RPM V0.37 — bounded two-sided turn for the legacy 2D silhouette.
 * This is a stylized projection, not a native front/back turnaround atlas. */
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export const TURN_MS=180;
export function facingGoal(s,previous=1){
 const face=s.face<0?-1:1;
 if(s.dialog&&!s.attack&&!s.shield&&s.target&&[s.x,s.target.x].every(Number.isFinite)){
  const dx=s.target.x-s.x;
  if(Math.abs(dx)>=12)return dx<0?-1:1;
  return previous<0?-1:1;
 }
 return face;
}
export class TurnMotion{
 constructor(){this.reset()}
 reset(){this.value=null;this.goal=1;this.face=1}
 sample(s,dt,reduced=false){
  if(!Number.isFinite(dt)||!Number.isFinite(s?.face))throw new TypeError('invalid orientation');
  this.goal=facingGoal(s,this.goal);
  if(this.value===null||reduced||s.attack||s.shield)this.value=this.goal;
  else this.value=clamp(this.value+clamp(this.goal-this.value,-2*clamp(dt,0,50)/TURN_MS,2*clamp(dt,0,50)/TURN_MS),-1,1);
  this.face=this.value===0?this.face:this.value<0?-1:1;
  const amount=1-Math.abs(this.value),width=.30+.70*Math.abs(this.value);
  return {face:this.face,width,turning:amount>1e-6||this.face!==this.goal,goal:this.goal,turnAmount:amount};
 }
}
