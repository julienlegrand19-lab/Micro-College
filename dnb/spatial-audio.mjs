/* V60 — distance-driven footfalls and optional stereo sound. No score or game state writes. */
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export const surfaces=Object.freeze({
 sand:{frequency:760,duration:.095,level:.075,filter:'lowpass'},
 stone:{frequency:1450,duration:.075,level:.067,filter:'bandpass'},
 wood:{frequency:440,duration:.085,level:.072,filter:'bandpass'},
 crystal:{frequency:2400,duration:.065,level:.045,filter:'bandpass'},
 earth:{frequency:530,duration:.11,level:.085,filter:'lowpass'}
});
export function spatialCue(x,listenerX=480,distance=0){
 if(![x,listenerX,distance].every(Number.isFinite))return {pan:0,gain:0};
 return {pan:clamp((x-listenerX)/420,-.85,.85),gain:1/(1+Math.max(0,distance)/220)};
}
export class Footfalls{
 constructor(stride=35){this.stride=Math.max(15,stride);this.reset();}
 reset(){this.last=null;this.acc=0;this.side=0;this.lastSound=-Infinity;}
 update({x,y,t,zone,moving,blocked=false,surface='stone',screenX=x}){
  if(![x,y,t,screenX].every(Number.isFinite)){this.reset();return null;}
  let old=this.last;this.last={x,y,t,zone};
  if(!old||zone!==old.zone||t<=old.t||t-old.t>250||blocked||!moving){this.acc=0;return null;}
  let d=Math.hypot(x-old.x,y-old.y);if(d>50){this.acc=0;return null;}
  this.acc=Math.min(this.stride*2,this.acc+d);
  if(this.acc<this.stride||t-this.lastSound<140)return null;
  this.acc-=this.stride;this.lastSound=t;this.side^=1;
  return {surface:Object.hasOwn(surfaces,surface)?surface:'stone',pan:clamp(spatialCue(screenX).pan+(this.side?.035:-.035),-.85,.85),gain:1};
 }
}
