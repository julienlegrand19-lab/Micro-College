import {finishGround,finishBuildings} from './temporal-scene-finish.mjs';
/* Egypt V0.20 environment, static world art. Historical fiction rather than reconstruction. */
import {egyptObstacles,river} from './temporal-egypt.mjs';
function rect(c,x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
function ell(c,x,y,w,h,f){c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);c.fillStyle=f;c.fill()}
function poly(c,p,f,s){c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=f;c.fill();if(s){c.strokeStyle=s;c.lineWidth=.8;c.stroke()}}
function line(c,x,y,X,Y,f,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=f;c.lineWidth=w;c.stroke()}
function grad(c,x,y,X,Y,...v){let g=c.createLinearGradient(x,y,X,Y);v.forEach((s,i)=>g.addColorStop(i/(v.length-1),s));return g}
export function egyptArt(c){rect(c,0,0,960,540,grad(c,0,0,0,540,'#94b9b8','#e7c894','#c59b63'));ell(c,812,48,31,31,'#f9e3ac');poly(c,[[0,99],[130,67],[270,98],[390,58],[550,102],[730,67],[960,92],[960,160],[0,160]],'#c8ac83');rect(c,0,120,960,420,grad(c,0,120,960,540,'#e1c08b','#d3ac75','#b88e5d'));let seed=173;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};for(let i=0;i<1800;i++){let x=rand()*960,y=120+rand()*420;ell(c,x,y,.6+rand()*2,.45,rand()<.5?'#805c3930':'#ffedbd40')}
for(let [x,y,w,h] of [[155,147,252,131],[342,130,148,91],[604,128,175,96]]){poly(c,[[x-w/2,y],[x,y-h],[x+5,y]],'#d5b080','#ac895d');poly(c,[[x,y-h],[x+w/2,y],[x+5,y]],'#a97e50');for(let i=1;i<10;i++){let u=i/10;line(c,x-w/2*u,y-h+h*u,x+w/2*u,y-h+h*u,'#edcc9d65')}}
rect(c,river.left-13,120,river.right-river.left+26,420,'#a8a679');rect(c,river.left,120,river.right-river.left,420,grad(c,river.left,120,river.right,540,'#578d93','#81b6b0','#477f8b'));for(let i=0;i<100;i++){let x=river.left+rand()*62,y=120+rand()*420;line(c,x,y,x+7+rand()*9,y+2,'#c7e9d74d')}
for(let [a,b] of river.crossings){rect(c,river.left-16,a,river.right-river.left+32,b-a,'#9b7952');for(let y=a;y<b;y+=9){rect(c,river.left-18,y,river.right-river.left+36,7,'#c5a674');line(c,river.left-16,y+1,river.right+16,y+1,'#eed0a0')}line(c,river.left-17,a,river.right+17,a,'#6d563e',3);line(c,river.left-17,b,river.right+17,b,'#6d563e',3)}
for(const [i,o] of egyptObstacles.entries()){let {x,y,w,h}=o;ell(c,x+w*.55,y+h+8,w*.59,14,'#74583840');rect(c,x,y,w,h,grad(c,x,y,x+w,y+h,'#e1c296','#bc925f'));poly(c,[[x+w,y],[x+w+12,y-9],[x+w+12,y+h-9],[x+w,y+h]],'#94724e');poly(c,[[x-5,y],[x+8,y-15],[x+w+12,y-15],[x+w+5,y]],i%2?'#b59a6d':'#d0b383','#9b7a56');for(let k=0;k<6;k++)line(c,x+3,y+10+k*7,x+w-2,y+10+k*7,'#a7845a55');rect(c,x+w*.45,y+h-25,17,25,'#71543d');for(let j of [9,w-23]){rect(c,x+j,y+11,13,12,'#8e795b');line(c,x+j+6,y+11,x+j+6,y+23,'#d7c098')}}
for(let [x,y] of [[42,300],[415,150],[540,170],[903,304],[42,492],[890,502],[403,490],[551,480]]){ell(c,x+7,y+3,18,6,'#735e3b45');line(c,x,y,x-5,y-37,'#826444',4);for(let i=0;i<8;i++){let a=i*Math.PI/4;poly(c,[[x-5,y-37],[x-5+Math.cos(a)*20,y-37+Math.sin(a)*9],[x-5+Math.cos(a+.2)*7,y-35+Math.sin(a+.2)*7]],i%2?'#768854':'#91a469')}}
for(let y=145;y<510;y+=40)for(let x of [river.left-8,river.right+8]){for(let j=0;j<4;j++)line(c,x+j*2-3,y,x+j*2-5,y-8-rand()*7,'#7c9057',1.3)}

finishGround(c,'thales',{blocked:(x,y)=>egyptObstacles.some(o=>x>=o.x-7&&x<=o.x+o.w+15&&y>=o.y-32&&y<=o.y+o.h+6)||x>=river.left-15&&x<=river.right+15});finishBuildings(c,'thales',egyptObstacles);
}
export function waterMotion(c,t,reduced=false){if(reduced)return;c.save();for(let i=0;i<16;i++){let y=120+((t/85+i*29)%420);if(river.crossings.some(([a,b])=>y>=a-3&&y<=b+3))continue;let x=river.left+8+(i*19)%45;line(c,x,y,x+8,y+1,'#e5f2d955',1)}c.restore()}
