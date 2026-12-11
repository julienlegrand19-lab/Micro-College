// R5.29: deterministic and bounded scene motion; no external resources.
export function atmosphere(t,calm=false){
 const time=calm?0:Math.max(0,Number.isFinite(t)?t:0);
 const drift=Array.from({length:18},(_,i)=>{const u=(time/11000+i/18)%1;return {x:284+u*31+Math.sin(u*5+i)*4,y:182-u*65,r:3+u*9,alpha:.14*Math.sin(Math.PI*u)};});
 const water=Array.from({length:24},(_,i)=>{const y=438+(i*19%89),x=600+(i*13%76)+(y-438)*.3;return {x:x+Math.sin(time/1400+i)*3,y,w:8+i%6*4,alpha:.12+.14*(.5+.5*Math.sin(time/1900+i))};});
 return {drift,water};
}
export function paintSoleane(c,t,calm){
 const {drift,water}=atmosphere(t,calm);c.save();
 for(const p of drift){c.fillStyle='#d5c9b3';c.globalAlpha=p.alpha;c.beginPath();c.ellipse(p.x,p.y,p.r,p.r*.63,0,0,Math.PI*2);c.fill();}
 c.strokeStyle='#e3dbb3';c.lineWidth=1;c.lineCap='round';
 for(const p of water){c.globalAlpha=p.alpha;c.beginPath();c.moveTo(p.x,p.y);c.quadraticCurveTo(p.x+p.w/2,p.y-1.6,p.x+p.w,p.y);c.stroke();}
 c.restore();
}
export function contactShadow(c,x,y,scale){
 c.save();c.fillStyle='#142d33';for(const [rx,ry,alpha] of [[14,5,.12],[10,3.8,.18],[6,2.4,.22]]){c.globalAlpha=alpha;c.beginPath();c.ellipse(x,y+1,rx*scale,ry*scale,0,0,Math.PI*2);c.fill();}c.restore();
}
