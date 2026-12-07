// Continuous walking on the exploration lane; no grading, rewards or mission-state changes.
import {footGeometry} from './astreon-core/gait_v160.mjs';
import {solveLeg} from './astreon-core/core.mjs';
import {collideX} from './guide-obstacles.mjs';
const scale=.8,stride=38,profile={stride,stance_fraction:.68,swing_height:8,heel_roll_deg:7,toe_roll_deg:-10,roll_fraction:.08};
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
export function nearby(sites,x){const i=sites.findIndex(s=>Math.abs(s.x-x)<=30);return i<0?null:i;}
export function freeState(x){return {x,travel:0,sign:1};}
export function advance(s,direction,dt,min,max,gates=[]){
 if(![-1,1].includes(direction)||!Number.isFinite(dt)||dt<=0)return s;
 const x=collideX(s.x,clamp(s.x+direction*105*Math.min(dt,.1),min,max),gates);
 return {x,sign:direction,travel:(direction===s.sign?s.travel:0)+Math.abs(x-s.x)};
}
export function freePose(s,walking=true){
 const q=.08+(walking?s.travel/(stride*scale):0);
 const legs=[-15,15].map((hipX,i)=>{const f=footGeometry(q,i*.5,profile,{hipX,groundY:139,footWidth:23,footHeight:13});return {...solveLeg([[hipX,79],[hipX+6,108],[hipX+2,138]],f.ankle,f.pitch),pitch:f.pitch};});
 return {x:s.x,y:326.8,scale,sign:s.sign,legs,progress:0};
}
export function makeFreeWalk({draw,request,cancel,now,min,max,reduced,obstacles=()=>[]}){
 let h=null,token=0,state=freeState(min),moving=0;
 function stop(){token++;if(h!==null)cancel(h);h=null;moving=0;draw(state,freePose(state,false));}
 function reset(x){stop();state=freeState(clamp(x,min,max));draw(state,freePose(state,false));}
 function start(direction){if(![-1,1].includes(direction)||moving===direction)return;stop();moving=direction;const serial=token;let last=now();const frame=()=>{h=null;if(serial!==token)return;const t=now();const before=state.x;state=advance(state,direction,(t-last)/1000,min,max,obstacles());last=t;draw(state,freePose(state,!reduced()));if(state.x===min&&direction===-1||state.x===max&&direction===1||state.x===before&&t>0&&obstacles().some(g=>!g.open&&Math.abs(g.x-state.x)<=28)){stop();return;}h=request(frame);};h=request(frame);}
 return {reset,start,stop,state:()=>({...state})};
}
