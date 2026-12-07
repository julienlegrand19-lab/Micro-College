/* A5 — visual-only adapter to the verified RPM/Astréon local IK bridge.
 * Platform physics, facing of projectiles, and hitboxes are owned by the game. */
import {HeroMotion} from '../../dnb/temporal-core/hero-motion.mjs';
import {solveLeg} from '../../dnb/temporal-core/core.mjs';
import {hipPosition} from '../../dnb/temporal-core/body-bridge.mjs';
import {armPose} from '../../dnb/temporal-core/upper-motion.mjs';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export class DeltaMotion{
 constructor(){this.core=new HeroMotion();this.reset();}
 reset(){this.core.reset();this.last=null;this.air=0;this.lift=0;}
 sample(s,{reduced=false}={}){
  if(!s||![s.t,s.x,s.y,s.face,s.vy].every(Number.isFinite))return null;
  const prev=this.last,dt=prev?clamp(s.t-prev.t,0,50):0;
  if(!prev||prev.world!==s.world||s.t<prev.t||s.t-prev.t>250||Math.hypot(s.x-prev.x,s.y-prev.y)>55)this.reset();
  this.last={...s};
  const airborne=!s.grounded,goal=airborne?1:0;
  // Airborne feet follow bounded local offsets; no ground support is inferred in flight.
  const a=reduced||!prev?1:1-Math.exp(-dt/(airborne?60:45));this.air+=(goal-this.air)*a;
  this.lift+=((airborne?clamp(-s.vy/340,-1,1):0)-this.lift)*a;
  const rig=this.core.sample({...s,zone:'platform',moving:!!s.moving&&s.grounded,attack:!!s.attack,shield:!!s.shield,dialog:!!s.dialog},{reduced});
  if(!rig)return null;
  const air=this.air; if(air>1e-4){
   rig.bob*=1-air;
   rig.body={...rig.body,shift:rig.body.shift*(1-air),lean:rig.body.lean*(1-air),lower:rig.body.lower*(1-air)};
   rig.legs=rig.legs.map(leg=>{
    const side=leg.side,hip=hipPosition(side,rig.body),fx=leg.fx*(1-air)+(side*6+side*(4+this.lift*1.5))*air,fy=leg.fy*(1-air)-(side===1?7:4)*air-(this.lift+1)*1.5*air;
    const k=solveLeg([hip,[hip[0]+1,hip[1]+16],[hip[0],hip[1]+28]],[fx,fy-7-rig.bob]);
    return {...leg,hip:k.hip,knee:k.knee,ankle:k.ankle,fx:k.ankle[0],fy:k.ankle[1]+7,groundY:k.ankle[1]+7+rig.bob,error:k.error,planted:!airborne&&air<.02&&leg.planted};
   });
   // The support arm stabilizes the leap; the casting arm keeps its target.
   if(!s.dialog&&!s.shield)rig.arms=rig.arms.map(arm=>arm.side===-1?armPose(-1,{swing:rig.swing,guard:rig.guard,cast:rig.cast,gesture:.55*air}):arm);
  }
  if(airborne)for(const leg of rig.legs)leg.planted=false;
  // Never turn the visual casting direction away from an actual projectile.
  if(s.attack||s.shield){rig.face=s.face<0?-1:1;rig.front=0;rig.width=1;}
  return {...rig,airborne,airBlend:air};
 }
}
const motion=new DeltaMotion();
if(typeof window!=='undefined')window.DeltaAvatarMotion={reset:()=>motion.reset(),sample:(s)=>motion.sample(s,{reduced:window.matchMedia?.('(prefers-reduced-motion: reduce)').matches===true})};
