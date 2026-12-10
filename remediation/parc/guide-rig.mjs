// Parc adapter, using the original Astréon solver and timing curve without modification.
import {solveLeg,targetGaze} from './astreon-core/core.mjs';
import {pulse} from './astreon-core/behavior_v161.mjs';
const rest=[[42,12],[56,39],[65,68]];
export const GUIDE_DURATION=2.4;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
export function guidePose(phase,time=0){
 const t=clamp(Number.isFinite(time)?time:0,0,GUIDE_DURATION);
 const gesture=phase==='hint'?pulse(t,0,.72,1.9):phase==='success'?pulse(t,0,.85,2.4):0;
 const reach=phase==='hint'?[95,27]:[90,-9];
 const end=[65+(reach[0]-65)*gesture,68+(reach[1]-68)*gesture];
 const arm=solveLeg(rest,end);
 const aim=[120,phase==='success'?-70:-21];
 const gaze=targetGaze([0,-52],aim,0,35);
 const shift=phase==='idle'?0:clamp(1.7*gesture*(1-.35*Math.abs(gaze)),0,1.7);
 const nod=(phase==='success'?pulse(t,.3,1.1,2.2):phase==='hint'?pulse(t,.05,.6,1.55):0)*4;
 return {arm,gaze:shift,nod,gesture};
}
// QP08: blend a conversational gesture in native units, using the same joint solver.
export function conversationalArm(strength=0,style='explain'){
 const g=clamp(Number.isFinite(strength)?strength:0,0,1);
 const reach=style==='question'?[82,35]:style==='emphasis'?[90,25]:[87,42];
 const end=[65+(reach[0]-65)*g,68+(reach[1]-68)*g];
 return {arm:solveLeg(rest,end),gesture:g};
}
export function armPath(pose){return [pose.arm.hip,pose.arm.knee,pose.arm.ankle].map((p,i)=>(i?'L':'M')+p.map(x=>x.toFixed(3)).join(' ')).join('');}
export function applyGuidePose(root,pose){
 if(!root)return;
 for(const el of root.querySelectorAll('[data-astreon-arm]'))el.setAttribute('d',armPath(pose));
 for(const el of root.querySelectorAll('[data-astreon-hand]'))el.setAttribute('transform','translate('+pose.arm.ankle.map(x=>x.toFixed(3)).join(' ')+')');
 for(const el of root.querySelectorAll('[data-astreon-pupils]'))el.setAttribute('transform','translate('+pose.gaze.toFixed(3)+' 0)');
 for(const el of root.querySelectorAll('[data-astreon-head]'))el.setAttribute('transform','rotate('+pose.nod.toFixed(3)+' 0 -18)');
}
export function makeGuideMotion({draw,request,cancel,now,reduced}){
 let handle=null,generation=0;
 function stop(){generation++;if(handle!==null)cancel(handle);handle=null;}
 function play(phase){stop();const token=generation;draw(guidePose(phase,0));if(phase==='idle'||reduced())return;
 const start=now();const frame=()=>{handle=null;if(token!==generation)return;if(reduced()){draw(guidePose(phase,GUIDE_DURATION));return;}const t=(now()-start)/1000;draw(guidePose(phase,t));if(t<GUIDE_DURATION)handle=request(frame);};handle=request(frame);}
 return {play,stop};
}
