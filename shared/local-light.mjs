/* V61: bounded point-light model, cached light textures and soft projected contact shadows.
 * Light locations use existing landmarks; no gameplay coordinates are altered. */
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const finite=Number.isFinite;
const lamp=(x,y,r,color,strength)=>({x,y,r,color,strength});
export const villageLamps=Object.freeze({
 pyramides:Object.freeze([lamp(775,42,270,'#ffe4b2',.24),lamp(779,460,100,'#f5cb78',.23)]),
 alchimiste:Object.freeze([[225,290],[342,278],[466,370],[674,395],[858,356],[170,452]].map(([x,y])=>lamp(x,y-38,96,'#ffca85',.38)))
});
export function localLights(world,{progress=0,active=null,hero=null,t=0,reduced=false,lit=0}={}){
 const p=clamp(finite(progress)?progress:0,0,1),time=reduced||!finite(t)?0:t;
 let out=(villageLamps[world]||[]).map((l,i)=>({...l,strength:l.strength*(.75+.25*p)*(reduced?1:.96+.04*Math.sin(time*.0014+i))}));
 if(world==='tomb')for(let i=0;i<clamp(lit,0,5);i++){let y=440-i*70-33;out.push(lamp(305,y,86,'#ffbe72',.38),lamp(655,y,86,'#ffbe72',.38));}
 if(active&&[active.x,active.y].every(finite))out.push(lamp(active.x,active.y-30,95,world==='alchimiste'?'#9ae7ba':'#ffe1a0',.32));
 if(hero&&world==='tomb'&&[hero.x,hero.y].every(finite))out.push(lamp(hero.x,hero.y-25,105,'#ffd9a2',.25));
 return out.slice(0,12);
}
export function actorLighting(lights,x,y){
 let total=0,best=0,color='#ffffff',direction=1;
 for(let l of lights){
  const u=clamp(1-Math.hypot(x-l.x,y-28-l.y)/l.r,0,1),w=u*u*l.strength;
  total+=w;
  if(w>best){best=w;color=l.color;direction=l.x<x?-1:1;}
 }
 return {amount:clamp(total,0,.42),color,direction};
}
export function tintMaterial(hex,lighting){
 if(!lighting||!/^#[0-9a-f]{6}$/i.test(hex)||!/^#[0-9a-f]{6}$/i.test(lighting.color)||!finite(lighting.amount))return hex;
 const k=clamp(lighting.amount,0,.42)*.55;
 return '#'+[1,3,5].map(i=>Math.round(parseInt(hex.slice(i,i+2),16)*(1-k)+parseInt(lighting.color.slice(i,i+2),16)*k).toString(16).padStart(2,'0')).join('');
}
export function softShadow(c,x,y,h,frame){
 if(![x,y,h].every(finite)||h<=0||!frame)return;
 const [dx,dy]=frame.dir,reach=h*(.55+.18*frame.progress);
 c.save();try{
 c.translate(x+dx*reach,y+dy*reach);c.rotate(Math.atan2(dy,dx));c.scale(1,.27);
 const g=c.createRadialGradient(0,0,0,0,0,h*.48);g.addColorStop(0,frame.theme.shade+'50');g.addColorStop(.5,frame.theme.shade+'28');g.addColorStop(1,frame.theme.shade+'00');c.fillStyle=g;c.fillRect(-h*.48,-h*.48,h*.96,h*.96);
 }finally{c.restore();}
 c.save();try{c.translate(x,y+1);c.scale(1,.28);let g=c.createRadialGradient(0,0,0,0,0,h*.25);g.addColorStop(0,frame.theme.shade+'60');g.addColorStop(1,frame.theme.shade+'00');c.fillStyle=g;c.fillRect(-h*.25,-h*.25,h*.5,h*.5);}finally{c.restore();}
}
export class LightTextures{
 constructor(createCanvas){this.createCanvas=createCanvas;this.cache=new Map();}
 get(color){if(this.cache.has(color))return this.cache.get(color);if(this.cache.size>=16)this.cache.delete(this.cache.keys().next().value);
 const s=this.createCanvas();s.width=s.height=128;const c=s.getContext('2d');const g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,color);g.addColorStop(.35,color+'80');g.addColorStop(1,color+'00');c.fillStyle=g;c.fillRect(0,0,128,128);this.cache.set(color,s);return s;}
 draw(c,lights){c.save();try{c.globalCompositeOperation='screen';for(let l of lights){c.globalAlpha=clamp(l.strength,0,.45);c.drawImage(this.get(l.color),l.x-l.r,l.y-l.r,l.r*2,l.r*2);}}finally{c.restore();}}
}
// Only the non-interactive skyline is displaced. No buildings, labels or floor move.
export function skylineOffset(heroX,reduced=false){return reduced||!finite(heroX)?0:clamp((480-heroX)/75,-6,6);}
export function drawParallaxSky(c,bg,heroX,height=540,reduced=false){
 c.drawImage(bg,0,0,960,height);const dx=skylineOffset(heroX,reduced);if(!dx)return;
 c.save();try{c.beginPath();c.rect(0,0,960,110);c.clip();c.drawImage(bg,0,0,960,110,-6+dx,0,972,110);}finally{c.restore();}
}
