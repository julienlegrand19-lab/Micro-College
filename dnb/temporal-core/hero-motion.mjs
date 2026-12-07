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
// A19: speed-sensitive local gait, continuous stance/swing and controlled stop.
// World-space locking is not implied: movement coordinates belong to each game.
export function gaitEnvelope(speed){
 const v=clamp(finite(speed)?speed:0,0,1);
 return {stride:30+12*v,duty:.72-.10*v,lift:3.1+1.7*v};
}
export function naturalFoot(phase,amplitude,speed){
 const p=((phase%1)+1)%1,a=clamp(amplitude,0,1),g=gaitEnvelope(speed);
 if(p<g.duty)return {offset:(6-12*p/g.duty)*a,lift:0,planted:true};
 const u=(p-g.duty)/(1-g.duty),ease=u*u*(3-2*u);
 return {offset:(-6+12*ease)*a,lift:g.lift*Math.sin(Math.PI*u)**2*a,planted:false};
}
export class HeroMotion{
 constructor(){this.upper=new UpperMotion();this.turn=new TurnMotion();this.secondary=new SecondaryMotion();this.body=new BodyBridge();this.reset()}
 reset(){this.last=null;this.phase=0;this.blend=0;this.guard=0;this.cast=0;this.speed=0;this.stopAge=Infinity;this.stopFeet=null;this.upper.reset();this.turn.reset();this.secondary.reset();this.body.reset()}
 sample(s,{reduced=false}={}){
  if(!s||![s.t,s.x,s.y,s.face].every(finite))return null;
  let previous=this.last,dt=previous?clamp(s.t-previous.t,0,50):0,dist=previous?Math.hypot(s.x-previous.x,s.y-previous.y):0;
  if(!previous||s.world!==previous.world||s.zone!==previous.zone||s.t<previous.t||s.t-previous.t>250||dist>55){this.reset();dt=0;dist=0}
  this.last={...s};
  if(reduced){this.phase=0;this.blend=0;this.speed=0;this.stopFeet=null;this.stopAge=Infinity;this.guard=s.shield&&!s.dialog?1:0;this.cast=s.attack&&!s.dialog?1:0}
  else{
   const active=!!s.moving&&!s.dialog&&dist>.0001,desired=active?clamp(dist/Math.max(1,dt)*4,0,1):0,alpha=1-Math.exp(-dt/(active?115:90));
   // Capture current local foot targets at stop, not a phase that can snap to neutral.
   if(!active&&!this.stopFeet&&this.blend>.002){
    this.stopFeet=[-1,1].map(side=>naturalFoot(this.phase+(side===1?.5:0),this.blend,this.speed));
    this.stopAge=0;
   }
   this.speed+=(desired-this.speed)*alpha;
   this.blend+=((active?Math.max(.20,this.speed):0)-this.blend)*alpha;
   if(active){this.stopFeet=null;this.stopAge=Infinity;this.phase=(this.phase+dist/gaitEnvelope(this.speed).stride)%1;}
   else if(this.stopFeet){this.stopAge+=dt;if(this.stopAge>=260){this.stopFeet=null;this.blend=0;this.speed=0;this.phase=0;}}
   else if(this.blend<.002){this.blend=0;this.speed=0;this.phase=0;}
   let a=1-Math.exp(-dt/55);this.guard+=((s.shield&&!s.dialog?1:0)-this.guard)*a;this.cast+=((s.attack&&!s.dialog&&!s.shield?1:0)-this.cast)*a;
  }
  let orientation=this.turn.sample(s,dt,reduced);let phase=this.phase*Math.PI*2,amp=this.blend*(1-.5*orientation.turnAmount),bob=reduced?0:-Math.abs(Math.sin(phase))*amp*.8;
  const feet=[-1,1].map((side,i)=>{
   let foot=naturalFoot(this.phase+(side===1?.5:0),amp,this.speed);
   if(this.stopFeet){
    const from=this.stopFeet[i],u=clamp(this.stopAge/(from.planted?260:155),0,1),ease=u*u*(3-2*u);
    // Finish the airborne step first, then bring the stance foot back to rest.
    const lift=from.lift*(1-ease);
    foot={offset:from.offset*(1-ease),lift,planted:from.planted||u>=1};
   }
   return {...foot,side,fx:side*6+foot.offset,fy:-foot.lift};
  });
  const body=limitBody(this.body.sample(feet,amp,dt,{reduced}),feet,bob);
  const legs=feet.map(foot=>{
   const {side,fx,fy}=foot,[x,y]=hipPosition(side,body);
   let k=solveLeg([[x,y],[x+1,y+16],[x,y+28]], [fx,fy-7-bob],0);
   return {side,hip:k.hip,knee:k.knee,ankle:k.ankle,fx:k.ankle[0],fy:k.ankle[1]+7,groundY:k.ankle[1]+7+bob,error:k.error,planted:foot.planted||amp===0}
  });
  let pose={legs,body,swing:Math.sin(phase)*8*amp*.85+body.opposition*1.2,bob,guard:this.guard,cast:this.cast,blend:amp,locomotionSpeed:this.speed,settling:!!this.stopFeet};return {...pose,...orientation,secondary:capeOffsets(this.secondary.sample({...s,face:orientation.face},{reduced})),...this.upper.sample({...s,face:orientation.face},pose,dt,reduced)};
 }
}
export function attachHeroMotion(bridge,root=globalThis){
 const hero=root.AstreonHero120;if(!hero||typeof hero.hero!=='function'||hero.rpmMotion35)return false;
 const original=hero.hero,motion=new HeroMotion();hero.hero=function(c,o={}){const s=bridge.motion;if(!s)return original.call(this,c,o);let pose=motion.sample(s,{reduced:root.matchMedia?.('(prefers-reduced-motion: reduce)').matches===true});if(pose)hero.rpmLastPose={face:pose.face,width:pose.width,turning:pose.turning,goal:pose.goal,bob:pose.bob,secondary:pose.secondary,arms:pose.arms.map(a=>({side:a.side,wrist:[...a.wrist]}))};return original.call(this,c,pose?{...o,face:pose.face,rigPose:pose}:o)};hero.rpmMotion35=true;hero.rpmMotion37=true;return true
}
