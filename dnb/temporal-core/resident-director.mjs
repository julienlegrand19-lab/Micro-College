/* RPM V0.39 — deterministic scene-local resident direction, independent of renderer. */
import {behavior} from './behavior_v161.mjs';
import {SecondaryMotion,capeOffsets} from './secondary-motion.mjs';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const roles={eleve_rouge:1,eleve_vert:.65,daphne:.55,Ancien:.32,Artisan:.45,Marchand:.85};
export class ResidentDirector{
 constructor(){this.states=new Map()}
 reset(){this.states.clear()}
 sample(actor,hero,t,{dialog=false,partner=null,speaking=false,reduced=false}={}){
  const key=actor.id??'visitor-'+actor.phase;
  if(![actor.x,actor.y,hero.x,hero.y,t].every(Number.isFinite))throw new TypeError('invalid resident frame');
  let s=this.states.get(key);
  if(!s||t<s.t||t-s.t>1000)s={t,face:actor.face===-1?-1:1,attention:0,near:false,secondary:new SecondaryMotion()};
  const dt=clamp(t-s.t,0,50),distance=Math.hypot(hero.x-actor.x,hero.y-actor.y);
  s.near=distance<(s.near?120:88);
  const attention=dialog||s.near,target=attention?hero:partner;
  let dx=target?target.x-actor.x:0;
  if(Math.abs(dx)>9)s.face=dx<0?-1:1;else if(!target&&actor.face)s.face=actor.face;
  const alpha=reduced?1:1-Math.exp(-dt/120);
  s.attention+=((attention?1:0)-s.attention)*alpha;
  s.t=t;this.states.set(key,s);
  const role=Object.hasOwn(roles,actor.actor)?actor.actor:'Marchand',offset=Number.isFinite(actor.phase)?actor.phase:0,cue=behavior(role,(t/1000+offset)%6);
  const talk=!!speaking&&!attention||!!dialog,look=target?clamp((target.y-actor.y)/70,-1,1):0;
  let secondary=capeOffsets(s.secondary.sample({t,x:actor.x,y:actor.y,face:s.face,world:'crotone',zone:'market',moving:!!actor.moving,dialog},{reduced}));return {secondary,face:s.face,attention:s.attention,near:s.near,talking:talk,lookAt:target||null,look,gesture:reduced?0:cue.gesture*roles[role]*(1-.65*s.attention)+.24*s.attention,nod:reduced?0:cue.nod*(1-.5*s.attention)+.5*s.attention,cape:reduced?0:cue.cape};
 }
}
export class Patrols{
 constructor(){this.states=new Map()}
 reset(){this.states.clear()}
 sample(list,hero,t,passable,reduced=false){
  return list.map((a,i)=>{
   let key='visitor-'+i,s=this.states.get(key),home={x:280+i*76,y:430+(i%2)*18};
   if(!s||t<s.t||t-s.t>1000)s={...home,t,face:i%2?1:-1};
   let dt=clamp(t-s.t,0,50);s.t=t;let close=Math.hypot(s.x-hero.x,s.y-hero.y)<58,dx=a.x-s.x,dy=a.y-s.y,d=Math.hypot(dx,dy),moving=false;
   if(!reduced&&!close&&d>.7){let step=Math.min(d,dt*.035),x=s.x+dx/d*step,y=s.y+dy/d*step;if(passable(x,y)&&Math.hypot(x-hero.x,y-hero.y)>=40){s.x=x;s.y=y;moving=step>0;if(Math.abs(dx)>1)s.face=Math.sign(dx)}}
   this.states.set(key,s);return {...a,id:key,x:s.x,y:s.y,moving,face:s.face,lookAt:close?hero:null};
  });
 }
}
