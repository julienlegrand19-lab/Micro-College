// Astréon V16.0 foot geometry + original two-segment solver. Local pixels, y down.
// A short, non-blocking establishing shot. The mathematical stage is never moved.
import {footGeometry} from './astreon-core/gait_v160.mjs';
import {solveLeg} from './astreon-core/core.mjs';
import {setAttr} from './guide-render-budget.mjs';
export const WALK_DURATION=3.2;
const profile={stride:44,stance_fraction:.68,swing_height:9,heel_roll_deg:7,toe_roll_deg:-10,roll_fraction:.08};
const scale=1.05,initialCycle=.08,cyclesTotal=2;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const fmt=x=>x.toFixed(3);
const coords=p=>p.map(fmt).join(' ');
export function walkPose(time=0){
 const u=clamp(Number.isFinite(time)?time/WALK_DURATION:0,0,1);
 // Smooth approach and stop. A single shared phase drives root and both foot targets.
 const q=initialCycle+cyclesTotal*(u*u*(3-2*u)),x=390+(q-initialCycle)*profile.stride*scale;
 const legs=[-15,15].map((hipX,i)=>{
  const geometry=footGeometry(q,i*.5,profile,{hipX,groundY:139,footWidth:23,footHeight:13});
  const rest=[[hipX,79],[hipX+6,108],[hipX+2,138]],leg=solveLeg(rest,geometry.ankle,geometry.pitch);
  return {...leg,pitch:geometry.pitch,planted:geometry.foot.planted,worldContact:[x+geometry.pivot[0]*scale,313+geometry.pivot[1]*scale],phase:q+i*.5};
 });
 return {x,y:313,scale,legs,progress:u};
}
export function legPath(leg){return 'M'+coords(leg.hip)+'L'+coords(leg.knee)+'L'+coords(leg.ankle);}
export function footTransform(leg){return 'translate('+coords(leg.ankle)+') rotate('+fmt(-leg.pitch)+')';}
export function walkArt(anatomy={leg:19,trouser:'#304451',highlight:'#a9b5b3'}){const pose=walkPose();return pose.legs.map((leg,i)=>'<g data-walk-leg="'+i+'"><path data-walk-segment="outline" d="'+legPath(leg)+'" fill="none" stroke="#152832" stroke-width="'+(anatomy.leg+4)+'" stroke-linecap="round" stroke-linejoin="round"/><path data-walk-segment="cloth" d="'+legPath(leg)+'" fill="none" stroke="'+(i?anatomy.highlight:anatomy.trouser)+'" stroke-width="'+anatomy.leg+'" stroke-linecap="round" stroke-linejoin="round"/><path data-walk-segment="seam" d="'+legPath(leg)+'" fill="none" stroke="#a9b5b3" stroke-opacity=".2" stroke-width="2" stroke-linecap="round"/><g data-walk-foot transform="'+footTransform(leg)+'"><path d="M-5 -2Q1 -6 8 0L17 4Q20 5 18 10H-5Q-8 9 -5 -2Z" fill="#192a35" stroke="#101c27" stroke-width="1.4"/><path d="M-5 9H18" stroke="#738584" stroke-width="2" stroke-linecap="round"/></g></g>').join('');}
export function applyWalkPose(root,pose){
 const actor=root?.querySelector('[data-astreon-walk]');if(!actor)return;
 setAttr(actor,'transform','translate('+fmt(pose.x)+' '+fmt(pose.y)+') scale('+((pose.sign??1)*pose.scale)+' '+pose.scale+')');
 for(const [i,leg] of pose.legs.entries()){const g=actor.querySelector('[data-walk-leg="'+i+'"]');if(!g)continue;const d=legPath(leg);for(const p of g.querySelectorAll('[data-walk-segment]'))setAttr(p,'d',d);setAttr(g.querySelector('[data-walk-foot]'),'transform',footTransform(leg));}
 setAttr(actor,'data-walk-progress',pose.progress.toFixed(3));
}
export function makeWalkMotion({draw,request,cancel,now,reduced}){
 let handle=null,serial=0;
 function stop(){serial++;if(handle!==null)cancel(handle);handle=null;}
 function finish(){stop();draw(walkPose(WALK_DURATION));}
 function play(){stop();if(reduced()){finish();return;}const token=serial,start=now();draw(walkPose());const frame=()=>{handle=null;if(token!==serial)return;if(reduced()){finish();return;}const t=(now()-start)/1000;draw(walkPose(t));if(t<WALK_DURATION)handle=request(frame);};handle=request(frame);}
 return {play,stop,finish};
}
