/* RPM V0.35 — local renderer adapter using the existing shared 2D IK solver.
 * Not Studio Core V125. All dimensions are local to the legacy hero sprite. */
import {solveLeg} from './core.mjs';
import {UpperMotion} from './upper-motion.mjs';
import {TurnMotion} from './turn-motion.mjs';
import {SecondaryMotion,capeOffsets} from './secondary-motion.mjs';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const finite=Number.isFinite;
export class HeroMotion{
 constructor(){this.upper=new UpperMotion();this.turn=new TurnMotion();this.secondary=new SecondaryMotion();this.reset()}
 reset(){this.last=null;this.phase=0;this.blend=0;this.guard=0;this.cast=0;this.speed=0;this.upper.reset();this.turn.reset();this.secondary.reset()}
 sample(s,{reduced=false}={}){
  if(!s||![s.t,s.x,s.y,s.face].every(finite))return null;
  let previous=this.last,dt=previous?clamp(s.t-previous.t,0,50):0,dist=previous?Math.hypot(s.x-previous.x,s.y-previous.y):0;
  if(!previous||s.world!==previous.world||s.zone!==previous.zone||s.t<previous.t||s.t-previous.t>250||dist>55){this.reset();dt=0;dist=0}
  this.last={...s};
  if(reduced){this.phase=0;this.blend=0;this.guard=s.shield&&!s.dialog?1:0;this.cast=s.attack&&!s.dialog?1:0}
  else{
   let active=!!s.moving&&!s.dialog,desired=active?clamp(dist/Math.max(1,dt)*4,0,1):0,alpha=1-Math.exp(-dt/85);
   this.speed+=(desired-this.speed)*alpha;this.blend+=((active?Math.max(.35,this.speed):0)-this.blend)*alpha;
   if(active)this.phase=(this.phase+dist/42)%1;
   let a=1-Math.exp(-dt/55);this.guard+=((s.shield&&!s.dialog?1:0)-this.guard)*a;this.cast+=((s.attack&&!s.dialog&&!s.shield?1:0)-this.cast)*a;
  }
  let orientation=this.turn.sample(s,dt,reduced);let phase=this.phase*Math.PI*2,amp=this.blend*(1-.5*orientation.turnAmount),legs=[-1,1].map(side=>{
   let q=phase+(side===1?Math.PI:0),x=side*6,fx=x+Math.sin(q)*6*amp,fy=-Math.max(0,Math.cos(q))*4*amp;
   let k=solveLeg([[x,-34],[x+1,-18],[x,-6]], [fx,fy-7],0);
   return {side,hip:k.hip,knee:k.knee,ankle:k.ankle,fx:k.ankle[0],fy:k.ankle[1]+7,error:k.error}
  });
  let pose={legs,swing:Math.sin(phase)*8*amp,bob:reduced?0:-Math.abs(Math.sin(phase))*amp*.8,guard:this.guard,cast:this.cast,blend:amp};return {...pose,...orientation,secondary:capeOffsets(this.secondary.sample({...s,face:orientation.face},{reduced})),...this.upper.sample({...s,face:orientation.face},pose,dt,reduced)};
 }
}
export function attachHeroMotion(bridge,root=globalThis){
 const hero=root.AstreonHero120;if(!hero||typeof hero.hero!=='function'||hero.rpmMotion35)return false;
 const original=hero.hero,motion=new HeroMotion();hero.hero=function(c,o={}){const s=bridge.motion;if(!s)return original.call(this,c,o);let pose=motion.sample(s,{reduced:root.matchMedia?.('(prefers-reduced-motion: reduce)').matches===true});if(pose)hero.rpmLastPose={face:pose.face,width:pose.width,turning:pose.turning,goal:pose.goal,bob:pose.bob,secondary:pose.secondary,arms:pose.arms.map(a=>({side:a.side,wrist:[...a.wrist]}))};return original.call(this,c,pose?{...o,face:pose.face,rigPose:pose}:o)};hero.rpmMotion35=true;hero.rpmMotion37=true;return true
}
