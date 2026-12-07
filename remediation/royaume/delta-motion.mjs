/* A5 — visual-only adapter to the verified RPM/Astréon local IK bridge.
 * Platform physics, facing of projectiles, and hitboxes are owned by the game. */
import {HeroMotion} from '../../dnb/temporal-core/hero-motion.mjs';
import {solveLeg} from '../../dnb/temporal-core/core.mjs';
import {hipPosition} from '../../dnb/temporal-core/body-bridge.mjs';
import {armPose} from '../../dnb/temporal-core/upper-motion.mjs';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export class DeltaMotion{
 constructor(){this.core=new HeroMotion();this.reset();}
 reset(){this.core.reset();this.last=null;this.air=0;this.lift=0;this.landingAge=Infinity;this.impact=0;this.speed=0;}
 sample(s,{reduced=false}={}){
  if(!s||![s.t,s.x,s.y,s.face,s.vy].every(Number.isFinite))return null;
  let prev=this.last;
  if(!prev||prev.world!==s.world||s.t<prev.t||s.t-prev.t>250||Math.hypot(s.x-prev.x,s.y-prev.y)>55){this.reset();prev=null;}
  const dt=prev?clamp(s.t-prev.t,0,50):0;
  this.last={...s};
  const airborne=!s.grounded,goal=airborne?1:0;
  const landed=!!prev&&!prev.grounded&&s.grounded;
  if(landed){this.landingAge=0;this.impact=clamp(Math.abs(prev.vy)/320,.25,1);}
  else this.landingAge+=dt;
  const u=clamp(this.landingAge/260,0,1),compression=reduced||airborne||u>=1?0:Math.sin(Math.PI*u)**2*this.impact;
  const desired=prev&&s.moving&&!s.dialog?clamp(Math.abs(s.x-prev.x)/Math.max(dt,1)*5,0,1):0;
  this.speed=reduced?0:this.speed+(desired-this.speed)*(1-Math.exp(-dt/110));
  // Airborne feet follow bounded local offsets; no ground support is inferred in flight.
  const a=reduced||!prev?1:1-Math.exp(-dt/(airborne?60:45));this.air+=(goal-this.air)*a;
  this.lift+=((airborne?clamp(-s.vy/340,-1,1):0)-this.lift)*a;
  // Contact belongs to the physics: do not leave the feet floating after landing.
  if(landed){this.air=0;this.lift=0;}
  const rig=this.core.sample({...s,zone:'platform',moving:!!s.moving&&s.grounded,attack:!!s.attack,shield:!!s.shield,dialog:!!s.dialog},{reduced});
  if(!rig)return null;
  const air=this.air; if(air>1e-4||compression>1e-4||landed){
   rig.bob*=1-air;
   rig.body={...rig.body,shift:rig.body.shift*(1-air),lean:rig.body.lean*(1-air),lower:rig.body.lower*(1-air)+2.4*compression};
   rig.legs=rig.legs.map(leg=>{
    const side=leg.side,hip=hipPosition(side,rig.body),fx=(landed||compression>.001?side*6+clamp(leg.fx-side*6,-3,3):leg.fx)*(1-air)+(side*6+side*(4+this.lift*1.5))*air,fy=(landed||compression>.001?0:leg.fy)*(1-air)-(side===1?7:4)*air-(this.lift+1)*1.5*air;
    const k=solveLeg([hip,[hip[0]+1,hip[1]+16],[hip[0],hip[1]+28]],[fx,fy-7-rig.bob]);
    return {...leg,hip:k.hip,knee:k.knee,ankle:k.ankle,fx:k.ankle[0],fy:k.ankle[1]+7,groundY:k.ankle[1]+7+rig.bob,error:k.error,planted:!airborne&&air<.02&&leg.planted};
   });
   // The support arm stabilizes the leap; the casting arm keeps its target.
   if(!s.dialog&&!s.shield)rig.arms=rig.arms.map(arm=>arm.side===-1?armPose(-1,{swing:rig.swing,guard:rig.guard,cast:rig.cast,gesture:Math.max(.55*air,.35*compression)}):arm);
  }
  if(airborne)for(const leg of rig.legs)leg.planted=false;
  // Never turn the visual casting direction away from an actual projectile.
  if(s.attack||s.shield){rig.face=s.face<0?-1:1;rig.front=0;rig.width=1;}
  return {...rig,airborne,airBlend:air,landingCompression:compression,runBlend:this.speed};
 }
}
// Deterministic victory choreography: feet stay on the ground, staff hand remains held.
export function victoryPose(time,{reduced=false}={}){const t=Number.isFinite(time)?Math.max(0,time):0,clamp01=x=>clamp(x,0,1),ease=x=>{x=clamp01(x);return x*x*(3-2*x);},raise=reduced?.7:ease(t/450)*(1-.3*ease((t-1800)/850)),wave=reduced?0:Math.sin(t/160)*raise*.12;
 const base=new HeroMotion().sample({world:'victory',zone:'victory',t:0,x:0,y:0,face:1,moving:false,dialog:false,attack:false,shield:false},{reduced:true});
 const arms=[armPose(-1,{gesture:.8*raise,beat:.5*raise,indexExtension:0}),armPose(1,{cast:.88*raise+wave})];
 return {...base,arms,cast:raise,front:.48,face:1,width:1,headPitch:-4*raise,bob:0,secondary:{mid:-.8*raise,tip:-2*raise,hair:.3*raise,pouch:0}};
}
const motion=new DeltaMotion();
if(typeof window!=='undefined')window.DeltaAvatarMotion={reset:()=>motion.reset(),victory:(t)=>victoryPose(t,{reduced:window.matchMedia?.('(prefers-reduced-motion: reduce)').matches===true}),sample:(s)=>motion.sample(s,{reduced:window.matchMedia?.('(prefers-reduced-motion: reduce)').matches===true})};
