import {finishGround,finishBuildings} from './temporal-scene-finish.mjs';
/* Alexandria V0.28 — fictional geometric academy, original vector art. */
import {obstacles} from './temporal-euclid.mjs';
function rect(c,x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
function ell(c,x,y,w,h,f){c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);c.fillStyle=f;c.fill()}
function poly(c,p,f){c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=f;c.fill()}
function line(c,x,y,X,Y,f,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=f;c.lineWidth=w;c.stroke()}
function grad(c,x,y,X,Y,...v){let g=c.createLinearGradient(x,y,X,Y);v.forEach((s,i)=>g.addColorStop(i/(v.length-1),s));return g}
export function euclidArt(c){
 rect(c,0,0,960,540,grad(c,0,0,0,540,'#91bacb','#d8d9c4','#d2bc98'));
 ell(c,210,35,28,28,'#fff2c9');
 for(let i=0;i<11;i++){let x=i*93,y=99+(i%3)*6;rect(c,x,y-25,85,32,'#a7b3b0');poly(c,[[x-3,y-25],[x+40,y-46],[x+88,y-25]],'#8da5ac')}
 rect(c,0,110,960,430,grad(c,0,110,960,540,'#c7c7b5','#dfc8a4','#bda98f'));
 for(let row=0;row<14;row++)for(let col=-1;col<20;col++){let x=col*52+row%2*26,y=126+row*30;rect(c,x+1,y+1,50,28,['#c8c0aa','#ded1b5','#bcb7aa','#d6c6a9'][(row+col+20)%4]);line(c,x+2,y+2,x+49,y+2,'#fbedd65c')}
 // Flat mosaic in the plaza: decorative, no new collision.
 rect(c,410,266,140,130,'#8e9b9b');rect(c,414,270,132,122,'#e1cc9f');rect(c,420,276,120,110,'#667e8a');
 for(let j=0;j<5;j++)for(let i=0;i<5;i++){let x=423+i*23,y=279+j*21;rect(c,x,y,22,20,(i+j)%2?'#b8b59b':'#d7c89f')}
 poly(c,[[480,279],[535,331],[480,382],[425,331]],'#869c99');poly(c,[[480,297],[516,331],[480,365],[444,331]],'#e4d8b8');
 for(let [i,o] of obstacles.entries()){
 let {x,y,w,h}=o;
 ell(c,x+w*.4,y+h+9,w*.65,14,'#56616b37');rect(c,x,y,w,h,grad(c,x,y,x+w,y+h,'#efe5cf','#bcb39e','#d1c2a8'));
 poly(c,[[x+w,y],[x+w+12,y-8],[x+w+12,y+h-8],[x+w,y+h]],'#899093');
 rect(c,x-4,y+h-5,w+8,7,'#a79c8a');rect(c,x-5,y+h-9,w+10,5,'#e4d9c3');
 rect(c,x-4,y-2,w+8,8,'#b8aa96');rect(c,x-6,y-5,w+12,4,'#eee4d0');
 poly(c,[[x-7,y-5],[x+w/2,y-27],[x+w+7,y-5]],i%2?'#7b979d':'#b0a18a');
 poly(c,[[x+2,y-7],[x+w/2,y-21],[x+w-2,y-7]],'#d5c7ad');
 for(let j=0;j<Math.max(3,Math.floor(w/24));j++){let count=Math.max(3,Math.floor(w/24)),xx=x+9+j*(w-26)/(count-1);rect(c,xx,y+7,9,h-17,grad(c,xx,0,xx+9,0,'#a99d87','#f4e8cf','#b1a798'));for(let k=1;k<=2;k++)line(c,xx+k*3,y+10,xx+k*3,y+h-12,'#8b8b792b');rect(c,xx-2,y+5,13,4,'#e4d7bf')}
 }
 for(let x of [36,924])for(let y of [265,460]){ell(c,x+7,y+3,18,6,'#735e3b45');rect(c,x-10,y-12,20,12,'#b6ad98');rect(c,x-4,y-37,7,25,'#826444');ell(c,x,y-35,19,17,'#63865f');ell(c,x-7,y-42,14,12,'#8ba278')}

finishGround(c,'euclid',{blocked:(x,y)=>obstacles.some(o=>x>=o.x-7&&x<=o.x+o.w+15&&y>=o.y-32&&y<=o.y+o.h+6)});finishBuildings(c,'euclid',obstacles);
}
export function instrumentArt(c,q,done){c.save();c.translate(q.x,q.y);ell(c,6,7,43,12,'#423b3850');rect(c,-35,-30,70,30,'#93896e');rect(c,-39,-34,78,7,'#e1cba0');rect(c,-29,-82,58,47,'#4e6467');let colors=done?['#76b09a','#9ccab1','#9ccab1','#c4dcac']:['#d2b37b','#8aa9a2','#8aa9a2','#bc866d'];if(q.shape==='sum'){rect(c,-25,-78,29,25,colors[0]);rect(c,6,-78,15,25,colors[1]);rect(c,-25,-51,29,12,colors[2]);rect(c,6,-51,15,12,colors[3])}else{rect(c,-25,-78,46,39,colors[0]);rect(c,7,-78,14,39,'#4e6467');if(q.shape==='difference')rect(c,-25,-50,46,11,'#4e6467');else rect(c,7,-65,14,26,colors[0]);}ell(c,0,-94,5,5,done?'#86dab7':'#f7d99b');c.restore()}
