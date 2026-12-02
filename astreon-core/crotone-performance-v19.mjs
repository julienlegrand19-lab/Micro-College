/* V1.9 local presentation controls, independent of IK and game state.
 * Profile-to-profile turns are deliberately stylized, not true 3D or HD poses. */
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const finite=(v,f=0)=>Number.isFinite(v)?v:f;
const ease=u=>u*u*(3-2*u);
export function createPerformance(face=1){
 const f=face<0?-1:1;
 return {face:f,from:f,target:f,elapsed:.24,look:0,nod:0,gesture:0,cape:0,brow:0,breath:0,blink:0,time:0};
}
export function advancePerformance(s,input,dt,reduced=false){
 dt=clamp(finite(dt),0,.05);
 const f=input.face<0?-1:1;
 const turnDuration=.24;
 if(f!==s.target){s.from=s.face;s.target=f;s.elapsed=0;}
 s.elapsed=Math.min(turnDuration,s.elapsed+dt);
 const turning=s.elapsed<turnDuration;
 // Change the drawing direction only at the midpoint. Width never collapses to zero.
 const u=ease(s.elapsed/turnDuration);
 s.face=reduced?f:(u<.5?s.from:s.target);
 const width=reduced?1:1-.24*Math.sin(Math.PI*u);
 if(reduced){s.elapsed=turnDuration;s.from=s.target=f;s.face=f;s.look=clamp(finite(input.look),-1,1);s.nod=s.gesture=s.cape=s.brow=s.breath=s.blink=0;return {...s,width:1,turning:false};}
 s.time+=dt;
 const blend=(key,value,speed)=>{s[key]+=(value-s[key])*(1-Math.exp(-dt*speed));};
 const speaking=!!input.speaking,listening=!!input.listening;
 const cue=input.cue||{};
 blend('look',clamp(finite(input.look),-1,1),12);
 blend('gesture',clamp(finite(cue.gesture),0,1)*(speaking?1:listening?.12:.35),8);
 blend('nod',clamp(finite(cue.nod),0,1)*(speaking?.65:listening?1:.4),7);
 blend('cape',clamp(finite(cue.cape),-1,1),5);
 blend('brow',speaking?.55:listening?.2:0,9);
 s.breath=Math.sin(s.time*2*Math.PI*.28)*.65;
 const phase=(s.time+finite(input.blinkOffset))%4.7;
 s.blink=Math.max(0,1-Math.abs(phase-4.45)/.095);
 return {...s,width,turning};
}
export function conversationTarget(stations,actor,active,playerX,scene){
 if(!active)return {x:playerX,y:220};
 const speaker=stations.find(s=>s.id===active.actor);
 if(!speaker)return {x:playerX,y:220};
 if(speaker.id!==actor.id)return {x:speaker.x,y:220};
 const group=scene==='market'?['huile','pain']:scene==='pupils'?['nikos','leon','daphne']:[];
 const partners=stations.filter(s=>group.includes(s.id)&&s.id!==actor.id);
 const partner=partners.sort((a,b)=>Math.abs(a.x-actor.x)-Math.abs(b.x-actor.x))[0];
 return {x:partner?.x??playerX,y:220};
}
