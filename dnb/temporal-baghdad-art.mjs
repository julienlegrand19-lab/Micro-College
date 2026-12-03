import {finishGround,finishBuildings} from './temporal-scene-finish.mjs';
/* Original vector scene for fictional ninth-century Baghdad. */
import {obstacles} from './temporal-baghdad.mjs';
function rect(c,x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
function ell(c,x,y,w,h,f){c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);c.fillStyle=f;c.fill()}
function poly(c,p,f){c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=f;c.fill()}
function line(c,x,y,X,Y,f,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=f;c.lineWidth=w;c.stroke()}
function grad(c,x,y,X,Y,...v){let g=c.createLinearGradient(x,y,X,Y);v.forEach((s,i)=>g.addColorStop(i/(v.length-1),s));return g}
export function baghdadArt(c){rect(c,0,0,960,540,grad(c,0,0,960,540,'#e1ba7d','#e3c9a0','#b28b60'));rect(c,0,0,960,124,grad(c,0,0,0,124,'#73a7b0','#d3cdb3'));ell(c,806,37,23,23,'#f8e6ab');for(let i=0;i<13;i++){let x=i*76,y=92+(i%3)*8;rect(c,x,y-28,67,48,'#bb9d76');if(i%3===0){ell(c,x+33,y-28,25,20,'#688e87');rect(c,x+30,y-53,6,9,'#b79562')}for(let j=0;j<3;j++)rect(c,x+9+j*20,y-12,7,17,'#7f715a')}
for(let row=0;row<14;row++)for(let col=-1;col<20;col++){let x=col*52+row%2*26,y=126+row*30;rect(c,x+1,y+1,50,28,['#c6af8a','#d7c19a','#bda27e','#d1b58a'][(row+col+20)%4]);line(c,x+2,y+2,x+49,y+2,'#f3e5c240')}
for(let [i,o] of obstacles.entries()){let {x,y,w,h}=o;ell(c,x+w*.55,y+h+8,w*.64,14,'#5e493333');rect(c,x,y,w,h,grad(c,x,y,x+w,y+h,'#e2cb9e','#b19369'));poly(c,[[x+w,y],[x+w+12,y-9],[x+w+12,y+h-9],[x+w,y+h]],'#8f7755');rect(c,x-4,y-8,w+8,10,'#b9996b');if(i!==3){ell(c,x+w/2,y-9,w*.33,23,i%2?'#7c9786':'#529091');rect(c,x+w/2-2,y-35,4,9,'#d7b574')}for(let j=0;j<3;j++){let xx=x+12+j*(w-30)/3;rect(c,xx,y+14,11,26,'#6d7565');ell(c,xx+5.5,y+14,5.5,8,'#6d7565')}rect(c,x+w*.43,y+h-25,w*.19,25,'#77634c');for(let j=0;j<w/12;j++)rect(c,x+j*12,y+4,6,5,j%2?'#3f8586':'#d5bb78')}
for(let [x,y] of [[45,275],[910,415],[620,480],[410,480]]){ell(c,x+8,y+5,22,9,'#6a4f3340');line(c,x,y,x-5,y-50,'#9b7952',5);for(let i=0;i<9;i++){let a=i*Math.PI*2/9;poly(c,[[x-5,y-50],[x-5+Math.cos(a)*25,y-50+Math.sin(a)*13],[x-5+Math.cos(a+.28)*7,y-50+Math.sin(a+.28)*7]],i%2?'#768c57':'#9baf71')}}
finishGround(c,'baghdad',{blocked:(x,y)=>obstacles.some(o=>x>=o.x-7&&x<=o.x+o.w+15&&y>=o.y-32&&y<=o.y+o.h+6)});finishBuildings(c,'baghdad',obstacles);
}
export function instrumentArt(c,q,done){c.save();c.translate(q.x,q.y);ell(c,8,7,38,12,'#423b3850');rect(c,-32,-26,64,28,'#937552');rect(c,-35,-30,70,8,'#d6b985');if(q.id==='courtyard'||q.id==='workshop'){rect(c,-28,-66,56,36,'#455e61');for(let i=0;i<4;i++){let x=-27+(i%2)*28,y=-65+Math.floor(i/2)*18;rect(c,x,y,27,17,done?'#71a48d':['#9e7b5b','#c9aa76','#83a49b','#d8c6a0'][i])}}else{for(let j=0;j<3;j++){rect(c,-26+j*17,-62,15,32,'#d3b88b');for(let i=0;i<4;i++)line(c,-23+j*17,-55+i*5,-14+j*17,-55+i*5,'#8a6e4c')}}ell(c,0,-77,5,5,done?'#86dab7':'#f7d99b');c.restore()}
