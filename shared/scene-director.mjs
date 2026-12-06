/* A bounded, non-blocking camera. The inverse projection preserves pointer targeting.
 * Scene coordinates remain authoritative: no movement, scoring or persistence changes. */
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const finite=Number.isFinite;
const smooth=v=>{v=clamp(v,0,1);return v*v*(3-2*v)};
const point=p=>p&&finite(p.x)&&finite(p.y);
export class SceneDirector{
 constructor(w=960,h=540){this.w=w;this.h=h;this.reset();}
 reset(){this.last=null;this.zoom=1;this.cx=this.w/2;this.cy=this.h/2;this.frame={zoom:1,tx:0,ty:0,kind:'wide',strength:0};}
 sample(t,{hero,target=null,manual=false,dialog=false,reduced=false,zone='',successAt=0,narrative=null}={}){
  if(!finite(t)||!point(hero)){this.reset();return this.frame;}
  const old=this.last;
  if(reduced||dialog||!old||old.zone!==zone||t<old.t||t-old.t>500){this.reset();}
  const dt=this.last?clamp(t-this.last.t,0,50):0;
  this.last={t,zone};
  if(reduced||dialog)return this.frame;
  const distance=point(target)?Math.hypot(hero.x-target.x,hero.y-target.y):Infinity;
  let amount=0,kind='wide',cx=this.w/2,cy=this.h/2;
  if(!manual&&narrative&&[narrative.strength,narrative.zoom,narrative.x,narrative.y].every(finite)){
   amount=clamp(narrative.strength,0,1);kind='narrative';cx=narrative.x;cy=narrative.y;
  }else if(!manual&&distance<210){
   amount=smooth((210-distance)/150);kind=target.id==='golem'||target.id==='sanctuaire'?'guardian':target.id==='tomb-treasure'?'treasure':'encounter';
   cx=(hero.x+target.x)/2;cy=(hero.y+target.y)/2-36;
  }else if(!manual&&successAt>0&&t>=successAt&&t-successAt<1700){
   const age=t-successAt;amount=.7*smooth(age/220)*smooth((1700-age)/450);kind='reward';cx=hero.x;cy=hero.y-35;
  }
  const cap=kind==='guardian'||kind==='treasure'?1.34:1.24;
  const targetZoom=kind==='narrative'?clamp(narrative.zoom,1,1.34):1+(cap-1)*amount,alpha=1-Math.exp(-dt/130);
  this.zoom+=(targetZoom-this.zoom)*alpha;
  this.cx+=(cx-this.cx)*alpha;this.cy+=(cy-this.cy)*alpha;
  if(amount===0&&this.zoom<1.002){this.zoom=1;this.cx=this.w/2;this.cy=this.h/2;}
  const tx=clamp(this.w/2-this.cx*this.zoom,this.w*(1-this.zoom),0);
  const ty=clamp(this.h/2-this.cy*this.zoom,this.h*(1-this.zoom),0);
  this.frame={zoom:this.zoom,tx,ty,kind,strength:amount};return this.frame;
 }
 project(x,y){const {zoom,tx,ty}=this.frame;return{x:x*zoom+tx,y:y*zoom+ty};}
 unproject(x,y){const {zoom,tx,ty}=this.frame;return{x:(x-tx)/zoom,y:(y-ty)/zoom};}
 render(c,draw){const {zoom,tx,ty}=this.frame;c.save();try{c.translate(tx,ty);c.scale(zoom,zoom);draw();}finally{c.restore();}}
}
export function drawSceneTitle(c,frame,target,w=960){
 if(!target||!frame||frame.strength<.35||!['guardian','treasure'].includes(frame.kind))return;
 c.save();try{
  const a=clamp((frame.strength-.35)/.5,0,1);
  c.globalAlpha=a*.92;c.fillStyle='#132133';c.fillRect(w/2-145,12,290,44);
  c.fillStyle='#e7c98b';c.textAlign='center';c.font='600 10px system-ui';
  c.fillText(frame.kind==='guardian'?'RENCONTRE DU GARDIEN':'CHAMBRE DU TRÉSOR',w/2,27);
  c.font='600 16px Georgia';c.fillStyle='#fff0d4';c.fillText(String(target.person||target.name||''),w/2,45,272);
 }finally{c.restore();}
}
