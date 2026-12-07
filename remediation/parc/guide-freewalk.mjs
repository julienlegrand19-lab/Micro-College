// Continuous walking on the exploration lane; no grading, rewards or mission-state changes.
import {footGeometry} from './astreon-core/gait_v160.mjs';
import {solveLeg} from './astreon-core/core.mjs';
import {collideX} from './guide-obstacles.mjs';
import {GROUND_Y,verticalState,verticalStep,launchJump} from './guide-platforms.mjs';
const scale=.8,stride=38,profile={stride,stance_fraction:.68,swing_height:8,heel_roll_deg:7,toe_roll_deg:-10,roll_fraction:.08};
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
export function nearby(sites,x){const i=sites.findIndex(s=>Math.abs(s.x-x)<=30);return i<0?null:i;}
export function freeState(x){return {x,travel:0,sign:1,...verticalState()};}
export function advance(s,direction,dt,min,max,gates=[]){
 if(![-1,1].includes(direction)||!Number.isFinite(dt)||dt<=0)return s;
 const x=collideX(s.x,clamp(s.x+direction*105*Math.min(dt,.1),min,max),gates);
 return {...s,x,sign:direction,travel:(direction===s.sign?s.travel:0)+Math.abs(x-s.x)};
}
export function freePose(s,walking=true){
 const q=.08+(walking?s.travel/(stride*scale):0);
 const legs=[-15,15].map((hipX,i)=>{const rest=[[hipX,79],[hipX+6,108],[hipX+2,138]];if(!s.grounded){const tuck=Math.max(0,1-Math.abs(s.vy)/290),ankle=[hipX+(i?10:-7)*tuck,130-(i?12:20)*tuck],pitch=(i?-6:9)*tuck;return {...solveLeg(rest,ankle,pitch),pitch};}const f=footGeometry(q,i*.5,profile,{hipX,groundY:139,footWidth:23,footHeight:13});return {...solveLeg(rest,f.ankle,f.pitch),pitch:f.pitch};});
 return {x:s.x,y:326.8+(s.footY-GROUND_Y),scale,sign:s.sign,legs,progress:0,airborne:!s.grounded};
}
// Substep integration keeps the physics stable even if a frame arrives late.
export function stepFree(s,direction,dt,min,max,gates=[],platforms=[]){
 let remaining=Math.min(.1,Math.max(0,Number.isFinite(dt)?dt:0));
 while(remaining>1e-9){const step=Math.min(remaining,1/120),moved=advance(s,direction,step,min,max,gates);s={...moved,...verticalStep(s,moved.x,step,platforms),x:moved.x,sign:moved.sign,travel:moved.travel};remaining-=step;}
 return s;
}
export function makeFreeWalk({draw,request,cancel,now,min,max,reduced,obstacles=()=>[],platforms=()=>[]}){
 let h=null,token=0,state=freeState(min),moving=0,last=0;
 function render(){draw(state,freePose(state,!!moving&&state.grounded&&!reduced()));}
 function cancelLoop(){token++;if(h!==null)cancel(h);h=null;}
 function ensureLoop(){if(h!==null)return;const serial=token;last=now();const frame=()=>{h=null;if(serial!==token)return;const t=now(),before=state.x,dt=(t-last)/1000;state=stepFree(state,moving,dt,min,max,obstacles(),platforms());last=t;if(moving&&(state.x===min&&moving===-1||state.x===max&&moving===1||dt>0&&state.x===before))moving=0;render();if(moving||!state.grounded)h=request(frame);};h=request(frame);}
 function stop(){moving=0;if(state.grounded)cancelLoop();else ensureLoop();render();}
 function halt(){moving=0;cancelLoop();state={...state,...verticalState()};render();}
 function reset(x){cancelLoop();moving=0;state=freeState(clamp(x,min,max));render();}
 function start(direction){if(![-1,1].includes(direction)||moving===direction)return;moving=direction;ensureLoop();}
 function jump(){if(!state.grounded)return false;state=launchJump(state);ensureLoop();render();return true;}
 return {reset,start,stop,halt,jump,state:()=>({...state})};
}
