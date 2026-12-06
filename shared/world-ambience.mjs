/* Decorative environmental lighting. Validated progress is read, never written.
 * No global flash, shake, hitbox, new objectives, network or audio. */
export const ambienceThemes=Object.freeze({
 signes:{cold:'#493363',warm:'#bda2ef',shade:'#211c39',weather:'mist',dir:[-.6,.27]},
 pythagore:{cold:'#71655f',warm:'#f6d395',shade:'#3b2b26',weather:'dust',dir:[.62,.24]},
 thales:{cold:'#57767b',warm:'#d5ebbf',shade:'#223c43',weather:'mist',dir:[-.45,.26]},
 decimaux:{cold:'#202d64',warm:'#8dd9f5',shade:'#141e38',weather:'stars',dir:[.2,.15]},
 fractions:{cold:'#3a696f',warm:'#ffe0a2',shade:'#23444b',weather:'sea',dir:[.56,.22]},
 scratch:{cold:'#423451',warm:'#98e2c3',shade:'#242238',weather:'grid',dir:[-.38,.18]},
 pyramides:{cold:'#aa926e',warm:'#ffe2a2',shade:'#503825',weather:'dust',dir:[-.62,.28]},
 alchimiste:{cold:'#55706c',warm:'#d9ecc0',shade:'#263b39',weather:'mist',dir:[.43,.25]},
 tomb:{cold:'#5e4d44',warm:'#f6d28e',shade:'#312a28',weather:'dust',dir:[.24,.3]}
});
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export function progressRatio(state,missions,{free=true}={}){
 const done=Array.isArray(state?.done)?new Set(state.done).size:0;
 const passed=free&&Array.isArray(state?.passed)?new Set(state.passed).size:0;
 return clamp(Math.max(done*5,passed)/Math.max(1,missions*5),0,1);
}
export function ambienceFrame(world,progress,t,reduced=false){
 const theme=ambienceThemes[world]||ambienceThemes.pyramides,p=clamp(Number.isFinite(progress)?progress:0,0,1);
 const time=reduced||!Number.isFinite(t)?0:Math.max(0,t),phase=time/24000;
 return {theme,progress:p,time,veil:.095*(1-p)+.018,warmth:.025+.085*p,
  haze:(1-p)*(.065+.008*Math.sin(phase*Math.PI*2)),dir:[theme.dir[0]*(.87+.13*Math.cos(phase)),theme.dir[1]],reduced};
}
function ellipse(c,x,y,rx,ry,color,angle=0){c.beginPath();c.ellipse(x,y,rx,ry,angle,0,Math.PI*2);c.fillStyle=color;c.fill();}
export function castAmbientShadow(c,x,y,h,frame){
 if(!frame||![x,y,h].every(Number.isFinite)||h<=0)return;
 const [dx,dy]=frame.dir,reach=h*(.55+.18*frame.progress);
 c.save();try{
 c.globalAlpha=.16;ellipse(c,x+dx*reach,y+dy*reach,h*.39,h*.105,frame.theme.shade,Math.atan2(dy,dx));
 c.globalAlpha=.26;ellipse(c,x,y+1,h*.22,h*.075,frame.theme.shade);
 }finally{c.restore();}
}
export function paintAmbience(c,frame,w=960,h=540){
 const {theme,progress,time,veil,warmth,haze,reduced}=frame;
 c.save();try{
  // Restrained color grade; text remains legible even when drawn before this layer.
  c.globalAlpha=veil;c.fillStyle=theme.cold;c.fillRect(0,0,w,h);
  const x=w*(.5-frame.dir[0]*.5),y=h*.15;
  const g=c.createRadialGradient(x,y,0,x,y,w*.8);g.addColorStop(0,theme.warm);g.addColorStop(1,theme.warm+'00');
  c.globalAlpha=warmth;c.fillStyle=g;c.fillRect(0,0,w,h);
  if(theme.weather==='mist'){
   c.globalAlpha=haze;
   for(let i=0;i<3;i++){let cx=w*(.18+i*.34)+Math.sin(time*.00012+i)*36,cy=h*(.48+i*.16);
    const f=c.createRadialGradient(cx,cy,0,cx,cy,w*.28);f.addColorStop(0,theme.warm);f.addColorStop(1,theme.warm+'00');
    c.fillStyle=f;c.fillRect(0,cy-h*.18,w,h*.36);}
  }else if(theme.weather==='sea'){
   // Gentle bands of light, not a physical water reflection.
   c.globalAlpha=.045+.055*progress;
   for(let i=0;i<8;i++){const xx=w*(.18+i*.09),yy=h*(.52+i*.046);ellipse(c,xx+Math.sin(time*.0005+i)*8,yy,14+i*2,1.1,theme.warm);}
  }else if(theme.weather==='dust'||theme.weather==='stars'){
   const count=theme.weather==='stars'?12:8;
   c.globalAlpha=theme.weather==='stars'?.15+.1*progress:.11*(1-progress);
   for(let i=0;i<count;i++){const xx=(w*(i*.618%1)+time*.007)%w,yy=h*(.15+(i*.317%1)*.65);ellipse(c,xx,yy,.6+i%3*.45,.6,theme.warm);}
  }else if(theme.weather==='grid'){
   c.globalAlpha=.035+.035*progress;c.fillStyle=theme.warm;
   for(let i=0;i<6;i++)c.fillRect(0,h*(.18+i*.13),w,1);
  }
 }finally{c.restore();}
}
