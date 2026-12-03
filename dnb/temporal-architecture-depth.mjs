/* RPM V0.43 — architectural overlays with explicit depth anchors.
 * The collision rectangles remain authoritative; overlays stay within them. */
import {palettes,rng} from './temporal-scene-finish.mjs';
export function architectureLayers(world,obstacles){if(!palettes[world])return [];return obstacles.filter(o=>[o.x,o.y,o.w,o.h].every(Number.isFinite)&&o.w>=40&&o.h>=25).map((o,i)=>({...o,id:world+'-facade-'+i,world,depth:o.y+o.h,facade:true,seed:palettes[world].seed+i*89}))}
function rect(c,x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
function line(c,x,y,X,Y,f,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=f;c.lineWidth=w;c.stroke()}
function poly(c,p,f){c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=f;c.fill()}
function arch(c,x,y,w,h,p){c.beginPath();c.moveTo(x,y+h);c.lineTo(x,y+w*.5);c.quadraticCurveTo(x+w*.5,y-w*.15,x+w,y+w*.5);c.lineTo(x+w,y+h);c.closePath();c.fillStyle=p.shade;c.fill();c.strokeStyle=p.light+'a0';c.lineWidth=1.6;c.stroke();line(c,x+w*.5,y+w*.42,x+w*.5,y+h,p.stone+'88',.8)}
export function drawFacade(c,o){let p=palettes[o.world];if(!p)return;c.save();c.beginPath();c.rect(o.x,o.y,o.w,o.h);c.clip();c.translate(o.x,o.y);let w=o.w,h=o.h,r=rng(o.seed);
let g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,p.light);g.addColorStop(.4,p.stone);g.addColorStop(1,p.stone);rect(c,0,0,w,h,g);
rect(c,0,0,w,5,p.shade+'70');rect(c,0,5,w,2,p.light+'b0');
for(let y=9;y<h-5;y+=9){line(c,0,y,w,y,p.shade+'24',.7);for(let x=(Math.floor(y/9)%2)*8;x<w;x+=17)line(c,x,y,x,y+9,p.shade+'1a',.6)}
for(let i=0;i<Math.floor(w*h/100);i++){let x=r()*w,y=r()*h;line(c,x,y,x+1+r()*3,y+.4,p.shade+'18',.6)}
let dw=Math.min(22,w*.25),dh=Math.min(32,h*.67),dx=(w-dw)/2,dy=h-dh-3;
if(o.world==='euclid'||o.world==='alexandria'){rect(c,dx-2,dy-1,dw+4,dh+1,p.shade+'dd');for(let x of [7,w-14]){let col=c.createLinearGradient(x,0,x+7,0);col.addColorStop(0,p.shade+'a0');col.addColorStop(.5,p.light);col.addColorStop(1,p.stone);rect(c,x,8,7,h-13,col);rect(c,x-2,7,11,4,p.light);rect(c,x-2,h-7,11,3,p.light)}}
else if(o.world==='baghdad'){arch(c,dx,dy,dw,dh,p);for(let x=5;x<w-5;x+=9)poly(c,[[x,9],[x+3,12],[x,15],[x-3,12]],p.accent);}
else {rect(c,dx,dy,dw,dh,p.shade);for(let x=dx+3;x<dx+dw;x+=5)line(c,x,dy+2,x,h-4,p.stone+'99',.7);if(o.world==='pisa'){for(let x of [8,w-19])arch(c,x,12,10,Math.min(16,h*.35),p)}else{for(let x of [8,w-19]){rect(c,x,12,10,10,p.shade+'b0');line(c,x+5,12,x+5,22,p.light+'99')}}}
rect(c,0,h-4,w,4,p.shade+'44');line(c,0,h-4,w,h-4,p.light+'88');c.restore()}
export function depthOrder(items){return [...items].sort((a,b)=>(a.depth??a.y)-(b.depth??b.y)||Number(!!a.facade)-Number(!!b.facade))}
