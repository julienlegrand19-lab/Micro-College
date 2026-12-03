/* RPM V0.41 — bounded, time-based secondary motion for layered 2D art.
 * No native cloth simulation or mesh collision is claimed. */
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const finite=Number.isFinite;
export class SecondaryMotion{
 constructor(){this.reset()}
 reset(){this.last=null;this.speed=0;this.cape=0;this.hem=0;this.hair=0;this.accessory=0}
 sample(s,{reduced=false}={}){
  if(!s||![s.t,s.x,s.y,s.face].every(finite))return null;
  let previous=this.last,dt=previous?s.t-previous.t:0,dx=previous?s.x-previous.x:0,dy=previous?s.y-previous.y:0;
  if(!previous||s.world!==previous.world||s.zone!==previous.zone||dt<0||dt>250||Math.hypot(dx,dy)>55){this.reset();dt=0;dx=0;dy=0}
  this.last={...s};
  if(reduced){this.speed=this.cape=this.hem=this.hair=this.accessory=0;return this.pose()}
  let seconds=clamp(dt,0,50)/1000,local=clamp(dx*(s.face<0?-1:1)/Math.max(1,dt)*5,-1,1),vertical=clamp(dy/Math.max(1,dt)*5,-1,1);
  let speed=s.moving&&!s.dialog?clamp(Math.hypot(dx,dy)/Math.max(1,dt)*5,0,1):0;
  let wind=s.zone==='market'?.20*Math.sin(s.t/850):0;
  const smooth=(value,target,tau)=>value+(target-value)*(1-Math.exp(-seconds/tau));
  this.speed=smooth(this.speed,speed,.10);
  this.cape=smooth(this.cape,clamp(-local*.82+wind,-1,1),.18);
  this.hem=smooth(this.hem,clamp(this.cape+.16*vertical,-1,1),.13);
  this.hair=smooth(this.hair,clamp(-local*.45+wind*.7,-1,1),.09);
  this.accessory=smooth(this.accessory,clamp(-local*.6+vertical*.2,-1,1),.14);
  return this.pose()
 }
 pose(){return {cape:this.cape,hem:this.hem,hair:this.hair,accessory:this.accessory,speed:this.speed}}
}
/* Cape shoulder anchors and hem move at different amplitudes. */
export function capeOffsets(p){return {mid:clamp(p?.cape||0,-1,1)*4,tip:clamp(p?.hem||0,-1,1)*9,hair:clamp(p?.hair||0,-1,1)*1.8,pouch:clamp(p?.accessory||0,-1,1)*.14}}
