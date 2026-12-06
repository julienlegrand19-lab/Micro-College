/* RPM V62.5 — portable adaptation of Astréon V9.4 and V9.9.1.
 * Source 7674d3d767162513aba2d770ec8aa6ed9c535b11,
 * facial/mouth_v94.py and facial/face_v991.py.
 * Continuous single-contour mouth geometry; no audio alignment or pixel remapping.
 */
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const smooth=v=>{let u=clamp(v,0,1);return u*u*(3-2*u);};
export const VISEMES=Object.freeze({
 closed:[0,.8,0],rest:[.12,.8,0],wide:[.68,1,.6],round:[.72,.45,0],
 open:[1,.8,.25],narrow:[.38,.8,.45]
});
const values=shape=>VISEMES[shape]||VISEMES.rest;
const closed=()=>({open:0,width:.8,teeth:0,shape:'closed'});
const mix=(a,b,u)=>a+(b-a)*u;
export function coarticulate(track,time){
 if(!track?.cues?.length||!Number.isFinite(time)||time<0||time>=track.duration)return closed();
 const cues=track.cues;
 let l=0,r=cues.length-1;while(l<r){let m=(l+r)>>1;if(cues[m].end<=time)l=m+1;else r=m;}
 const c=cues[l],v=values(c.shape);if(c.shape==='closed')return closed();
 const prev=cues[l-1],next=cues[l+1],before=time-c.at,after=c.end-time;
 let out=[...v];
 // Shared boundary geometry for adjacent voiced cues; exact closures remain protected.
 if(before<18&&prev&&prev.shape!=='closed'){
  const p=values(prev.shape),u=.5+.5*smooth(before/18);out=v.map((a,i)=>mix(p[i],a,u));
 }else if(after<18&&next&&next.shape!=='closed'){
  const n=values(next.shape),u=.5*(1-smooth(after/18));out=v.map((a,i)=>mix(a,n[i],u));
 }
 const envelope=(prev&&prev.shape!=='closed'?1:smooth(before/18))*(next&&next.shape!=='closed'?1:smooth(after/18));
 return {open:out[0]*envelope,width:mix(.8,out[1],envelope),teeth:out[2]*envelope,shape:c.shape};
}
export function blinkEnvelope(t,seed=0,reduced=false){
 if(reduced||![t,seed].every(Number.isFinite))return 0;
 const cycle=3100+Math.abs(seed)%1900,at=((t+Math.abs(seed)%cycle)%cycle+cycle)%cycle;
 if(at>=155)return 0;
 return at<55?smooth(at/55):1-smooth((at-55)/100);
}
export function expressionChannels(expression=0,attention=0){
 const e=clamp(Number.isFinite(expression)?expression:0,-1,1),a=clamp(Number.isFinite(attention)?attention:0,0,1);
 return {smile:Math.max(0,e),concern:Math.max(0,-e),browLift:clamp(.65*Math.max(0,e)+.18*a,0,.8),
  browPinch:Math.max(0,-e)*.65,cheek:Math.max(0,e)*.2};
}
