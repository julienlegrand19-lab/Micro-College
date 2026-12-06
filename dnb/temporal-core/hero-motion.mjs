/* RPM V0.35 — local renderer adapter using the existing shared 2D IK solver.
 * Not Studio Core V125. All dimensions are local to the legacy hero sprite. */
import {solveLeg} from './core.mjs';
import {UpperMotion} from './upper-motion.mjs';
import {TurnMotion} from './turn-motion.mjs';
import {SecondaryMotion,capeOffsets} from './secondary-motion.mjs';
import {BodyBridge,hipPosition,limitBody} from './body-bridge.mjs';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const finite=Number.isFinite;
// Continuous support and swing cycle. Coordinates are local to the visual rig.
// This does not claim exact world-space foot locking.
export function gaitFoot(phase,amplitude=1){
 const p=((phase%1)+1)%1,a=clamp(amplitude,0,1),duty=.62;
 if(p<duty)return {offset:(6-12*p/duty)*a,lift:0,planted:true};
 const u=(p-duty)/(1-duty),ease=u*u*(3-2*u);
 return {offset:(-6+12*ease)*a,lift:4.8*Math.sin(Math.PI*u)**2*a,planted:false};
}
export class HeroMotion{
 constructor(){this.upper=new UpperMotion();this.turn=new TurnMotion();this.secondary=new SecondaryMotion();this.body=new BodyBridge();this.reset()}
 reset(){this.last=null;this.phase=0;this.blend=0;this.guard=0;this.cast=0;this.speed=0;this.upper.reset();this.turn.reset();this.secondary.reset();this.body.reset()}
 sample(s,{reduced=false}={}){
  if(!s||![s.t,s.x,s.y,s.face].every(finite))return null;
  let previous=this.last,dt=previous?clamp(s.t-previous.t,0,50):0,dist=previous?Math.hypot(s.x-previous.x,s.y-previous.y):0;
  if(!previous||s.world!==previous.world||s.zone!==previous.zone||s.t<previous.t||s.t-previous.t>250||dist>55){this.reset();dt=0;dist=0}
  this.last={...s};
  if(reduced){this.phase=0;this.blend=0;this.guard=s.shield&&!s.dialog?1:0;this.cast=s.attack&&!s.dialog?1:0}
  else{
   let active=!!s.moving&&!s.dialog,desired=active?clamp(dist/Math.max(1,dt)*4,0,1):0,alpha=1-Math.exp(-dt/(active?100:75));
   this.speed+=(desired-this.speed)*alpha;this.blend+=((active?Math.max(.25,this.speed):0)-this.blend)*alpha;
   if(active)this.phase=(this.phase+dist/42)%1;
   else if(this.blend<.002){this.blend=0;this.speed=0;this.phase=0;}
   let a=1-Math.exp(-dt/55);this.guard+=((s.shield&&!s.dialog?1:0)-this.guard)*a;this.cast+=((s.attack&&!s.dialog&&!s.shield?1:0)-this.cast)*a;
  }
  let orientation=this.turn.sample(s,dt,reduced);let phase=this.phase*Math.PI*2,amp=this.blend*(1-.5*orientation.turnAmount),bob=reduced?0:-Math.abs(Math.sin(phase))*amp*.8;
  const feet=[-1,1].map(side=>{const foot=gaitFoot(this.phase+(side===1?.5:0),amp);return {...foot,side,fx:side*6+foot.offset,fy:-foot.lift};});
  const body=limitBody(this.body.sample(feet,amp,dt,{reduced}),feet,bob);
  const legs=feet.map(foot=>{
   const {side,fx,fy}=foot,[x,y]=hipPosition(side,body);
   let k=solveLeg([[x,y],[x+1,y+16],[x,y+28]], [fx,fy-7-bob],0);
   return {side,hip:k.hip,knee:k.knee,ankle:k.ankle,fx:k.ankle[0],fy:k.ankle[1]+7,groundY:k.ankle[1]+7+bob,error:k.error,planted:foot.planted||amp===0}
  });
  let pose={legs,body,swing:Math.sin(phase)*8*amp*.85+body.opposition*1.2,bob,guard:this.guard,cast:this.cast,blend:amp};return {...pose,...orientation,secondary:capeOffsets(this.secondary.sample({...s,face:orientation.face},{reduced})),...this.upper.sample({...s,face:orientation.face},pose,dt,reduced)};
 }
}
export function attachHeroMotion(bridge,root=globalThis){
 const hero=root.AstreonHero120;if(!hero||typeof hero.hero!=='function'||hero.rpmMotion35)return false;
 const original=hero.hero,motion=new HeroMotion();hero.hero=function(c,o={}){const s=bridge.motion;if(!s)return original.call(this,c,o);let pose=motion.sample(s,{reduced:root.matchMedia?.('(prefers-reduced-motion: reduce)').matches===true});if(pose)hero.rpmLastPose={face:pose.face,width:pose.width,turning:pose.turning,goal:pose.goal,bob:pose.bob,secondary:pose.secondary,arms:pose.arms.map(a=>({side:a.side,wrist:[...a.wrist]}))};return original.call(this,c,pose?{...o,face:pose.face,rigPose:pose}:o)};hero.rpmMotion35=true;hero.rpmMotion37=true;return true
}
