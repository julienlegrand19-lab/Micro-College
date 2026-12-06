/* RPM V62.8 — bounded narrative shot schedule.
 * Source principle: Astréon astreon117/camera.py, 7674d3d767162513aba2d770ec8aa6ed9c535b11.
 * A local real-time adaptation: no offline video, no lock on input.
 */
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const smooth=v=>{const x=clamp(v,0,1);return x*x*(3-2*x)};
const point=p=>p&&Number.isFinite(p.x)&&Number.isFinite(p.y);
export const shotSpecs=Object.freeze({
 arrival:Object.freeze({duration:1850,hold:950,in:350,out:550,zoom:1.24,kicker:'NOUVELLE ÉTAPE'}),
 restored:Object.freeze({duration:1550,hold:800,in:260,out:490,zoom:1.27,kicker:'MÉCANISME RESTAURÉ'}),
 pickup:Object.freeze({duration:1050,hold:550,in:180,out:320,zoom:1.18,kicker:'INGRÉDIENT RÉCUPÉRÉ'})
});
export class NarrativeShots{
 constructor(){this.clear();}
 clear(){this.event=null;}
 start(kind,t,zone,anchor,label){
  const spec=shotSpecs[kind];if(!spec||!Number.isFinite(t)||!point(anchor))return false;
  this.event={kind,start:t,zone,anchor:{x:anchor.x,y:anchor.y},label:String(label??'').slice(0,90)};return true;
 }
 sample(t,{hero,zone,manual=false,dialog=false,reduced=false}={}){
  const e=this.event;if(!e)return null;
  if(manual||dialog||reduced||zone!==e.zone||!point(hero)||!Number.isFinite(t)||t<e.start||Math.hypot(hero.x-e.anchor.x,hero.y-e.anchor.y)>160){this.clear();return null;}
  const spec=shotSpecs[e.kind],age=t-e.start;
  if(age>=spec.duration){this.clear();return null;}
  const strength=smooth(age/spec.in)*smooth((spec.duration-age)/spec.out);
  const drift=smooth(age/spec.duration);
  return {kind:e.kind,label:e.label,kicker:spec.kicker,strength,zoom:1+(spec.zoom-1)*strength,
   x:hero.x*.68+e.anchor.x*.32,y:hero.y*.68+e.anchor.y*.32-32-7*drift,
   bars:Math.round(13*strength)};
 }
}
export function drawNarrativeTitle(c,shot,w=960,h=540){
 if(!shot||shot.strength<=.015)return;
 c.save();try{
  c.globalAlpha=shot.strength*.86;c.fillStyle='#101c2a';
  c.fillRect(0,0,w,shot.bars);c.fillRect(0,h-shot.bars,w,shot.bars);
  if(shot.label){
   const y=shot.bars+10;
   c.fillStyle='#142336ee';c.fillRect(w/2-160,y,320,49);
   c.textAlign='center';c.fillStyle='#e7c98b';c.font='600 10px system-ui';c.fillText(shot.kicker,w/2,y+15);
   c.fillStyle='#fff0d4';c.font='600 16px Georgia';c.fillText(shot.label,w/2,y+36,300);
  }
 }finally{c.restore();}
}
