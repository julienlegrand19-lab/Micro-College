/* V54.3 — original historical-fiction scenes. Only rendering, never simulation.
All buildings occupy existing collision footprints; static scenery is cached at 2x. */
import {paintNil,cacheBuildings} from '../shared/world-atlas-v54.mjs';
const T=Math.PI*2;
const rand=seed=>()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
function rect(c,x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
function line(c,x,y,X,Y,f,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=f;c.lineWidth=w;c.lineCap='round';c.stroke()}
function poly(c,p,f,s=null,w=1){c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke()}}
function el(c,x,y,rx,ry,f,s=null,w=1){c.beginPath();c.ellipse(x,y,rx,ry,0,0,T);if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke()}}
function grad(c,x,y,X,Y,...v){let g=c.createLinearGradient(x,y,X,Y);v.forEach((s,i)=>g.addColorStop(i/(v.length-1),s));return g}
function glow(c,x,y,r,col){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col+'90');g.addColorStop(1,col+'00');el(c,x,y,r,r,g)}
function arch(c,x,y,w,h,f,edge){c.beginPath();c.moveTo(x,y+h);c.lineTo(x,y+w*.5);c.quadraticCurveTo(x,y,x+w/2,y);c.quadraticCurveTo(x+w,y,x+w,y+w*.5);c.lineTo(x+w,y+h);c.closePath();c.fillStyle=f;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=1.4;c.stroke()}}
function dome(c,x,y,w,h,f){c.beginPath();c.moveTo(x-w/2,y);c.bezierCurveTo(x-w/2,y-h*.65,x-w*.24,y-h*.91,x,y-h);c.bezierCurveTo(x+w*.24,y-h*.91,x+w/2,y-h*.65,x+w/2,y);c.closePath();c.fillStyle=f;c.fill();}
function column(c,x,y,w,h,col){rect(c,x,y,w,h,grad(c,x,0,x+w,0,col[0],col[1],col[2]));rect(c,x-2,y-3,w+4,4,col[1]);rect(c,x-3,y+h-2,w+6,4,col[0]);for(let k=1;k<3;k++)line(c,x+k*w/3,y+3,x+k*w/3,y+h-4,col[0]+'44',.6)}
function vessel(c,x,y,s){c.save();try{c.translate(x,y);c.scale(s,s);poly(c,[[-25,0],[24,-3],[17,7],[-18,7]],'#72513a');line(c,0,1,0,-34,'#967048',2);poly(c,[[1,-34],[1,-3],[22,-6]],'#f2dfb6');line(c,-19,10,19,10,'#c8e7d488',1)}finally{c.restore()}}
function tiles(c,seed,palette,y0,style){let r=rand(seed);for(let y=y0,row=0;y<540;row++){let h=style==='brick'?12+y*.016:17+y*.022,w=style==='brick'?h*1.65:h*2.35;for(let x=-w+(row%2)*w/2;x<960;x+=w){let X=x+r()*1.5,Y=y+r();let col=palette[Math.floor(r()*palette.length)];poly(c,[[X,Y],[X+w-1,Y+.5],[X+w-1,Y+h-1],[X+.5,Y+h-1]],col,'#514c4533',.65);line(c,X+1,Y+1,X+w-3,Y+1,'#fff2d842',.7)}y+=h}}
function border(c,x,y,w,h,col){rect(c,x,y,w,h,col);for(let j=0;j<w/12;j++){let X=x+j*12;poly(c,[[X,y+h/2],[X+6,y+2],[X+11,y+h/2],[X+6,y+h-2]],'#d0b779');}}
function star(c,x,y,r,col,edge){let p=[];for(let i=0;i<16;i++){let a=i*T/16,rr=i%2?r*.49:r;p.push([x+rr*Math.cos(a),y+rr*Math.sin(a)*.67])}poly(c,p,col,edge,.8)}
function cypress(c,x,y,s,col){c.save();try{c.translate(x,y);c.scale(s,s);el(c,6,2,15,4,'#243b3544');rect(c,-2,-33,4,33,'#795a43');dome(c,0,-8,24,55,col);line(c,-4,-14,-2,-49,'#b1b38c55')}finally{c.restore()}}
function alex(c){let r=rand(5431);rect(c,0,0,960,540,grad(c,0,0,0,540,'#18314f','#75a8b2','#b6b5a6'));glow(c,755,31,94,'#e6e5c4');el(c,755,31,17,17,'#f5e9d2');
for(let i=0;i<100;i++){let x=r()*960,y=r()*65;el(c,x,y,.3+r()*.7,.6,'#e0f0ea88')}
rect(c,0,64,960,60,grad(c,0,64,0,124,'#306881','#77b0ba'));for(let i=0;i<125;i++){let x=r()*960,y=65+r()*58;line(c,x,y,x+7+r()*19,y,'#bce3db66',.7)}
for(let x of [100,270,565,726])vessel(c,x,109,.72);
for(let [x,y,w,h] of [[864,91,67,31],[872,60,51,31],[880,30,35,30],[886,8,22,22]]){rect(c,x,y,w,h,grad(c,x,0,x+w,0,'#a49482','#eadcba','#b2ac98'));rect(c,x-3,y-2,w+6,4,'#f5e4bd')}
glow(c,897,13,35,'#ffd581');el(c,897,13,4,6,'#fff4bf');rect(c,0,124,960,416,'#b6b3a5');tiles(c,5431,['#b6b8ad','#c9c4b2','#d7d0bc','#9da8a7'],124,'slab');
rect(c,0,120,960,8,'#e9d8b8');line(c,0,130,960,130,'#827f70',2);
for(let [x,y] of [[480,260],[480,485]]){for(let [rx,ry] of [[83,48],[72,40],[56,31]])el(c,x,y,rx,ry,null,'#426e7e99',1.8);for(let i=0;i<24;i++){let a=i*T/24;line(c,x+Math.cos(a)*72,y+Math.sin(a)*40,x+Math.cos(a)*80,y+Math.sin(a)*46,'#967c54',1)}star(c,x,y,26,'#d7c18d','#718e92')}
for(let x of [18,945])for(let y of [286,474])cypress(c,x,y,.85,'#496d61');
}
function baghdad(c){let r=rand(5432);rect(c,0,0,960,540,grad(c,0,0,0,540,'#5d8195','#efcc99','#b78e6a'));glow(c,166,35,104,'#ffd2a0');el(c,166,35,24,24,'#ffe5ac');
for(let i=0;i<12;i++){let x=i*84,y=91+i%3*7;rect(c,x,y-31,78,40,'#b38d6c');dome(c,x+38,y-31,62,32,grad(c,x,0,x+78,0,'#477f83','#9cbca3','#436c70'));for(let j=0;j<3;j++)arch(c,x+11+j*22,y-14,10,19,'#7a6752');}
for(let x of [38,900]){rect(c,x,10,17,102,grad(c,x,0,x+17,0,'#b49067','#f0c797','#a17b5d'));rect(c,x-5,30,27,5,'#e2bf8c');dome(c,x+8,12,24,13,'#538d86')}
rect(c,0,116,960,424,'#c8a47a');tiles(c,5432,['#d5b58d','#bf9a76','#e0c49d','#c9ac85'],116,'brick');
for(let y=125;y<540;y+=96)for(let x=0;x<960;x+=120){let X=x+(Math.floor(y/96)%2)*60;star(c,X+30,y+22,15,'#2c7d7a55','#a9906c66');}
for(let y of [132,515])border(c,0,y,960,9,'#3d777a');for(let [x,y] of [[480,270],[480,478]]){el(c,x,y,86,44,'#e3ce9d','#99734e',2);el(c,x,y,74,37,'#538e8a','#b99762',2);for(let i=0;i<8;i++){let a=i*T/8;star(c,x+Math.cos(a)*48,y+Math.sin(a)*24,13,'#e2d6a6','#a79064')}star(c,x,y,22,'#d6b36f','#f3e7c1')}
for(let x of [21,939])for(let y of [297,485]){c.save();c.translate(x,y);rect(c,-2,-43,5,43,'#9b7952');for(let i=0;i<9;i++){let a=i*T/9;poly(c,[[0,-42],[Math.cos(a)*28,-55+Math.sin(a)*11],[Math.cos(a)*18,-43+Math.sin(a)*8]],i%2?'#517b57':'#9baa72')}c.restore()}
}
function pisa(c){rect(c,0,0,960,540,grad(c,0,0,0,540,'#8eb6bf','#e3caa5','#a6a18b'));
for(let i=0;i<9;i++){let x=i*112;poly(c,[[x-60,72],[x+42,15+i%3*10],[x+133,72]],i%2?'#879d91':'#a3aea0')}
rect(c,0,73,960,51,grad(c,0,73,0,124,'#729ca3','#a0beb3'));for(let i=0;i<95;i++){let x=i*137%960,y=76+i*17%45;line(c,x,y,x+10+i%13,y,'#d7e5cd77',.8)}
for(let x of [55,350,745])vessel(c,x,110,1);
for(let i=0;i<9;i++){let x=i*110,y=84-(i%3)*8;rect(c,x,y-30,100,35,grad(c,x,0,x+100,0,'#e3d2b1','#b99b80'));poly(c,[[x-2,y-30],[x+50,y-49],[x+102,y-30]],'#a76a50');for(let j=0;j<4;j++)arch(c,x+8+j*22,y-22,10,17,'#667776')}
rect(c,0,124,960,416,'#bcb8a0');tiles(c,5433,['#b7b49e','#c5bca3','#a9ae9d','#cfc4a9','#d3c5a5'],124,'brick');
for(let y of [139,509]){rect(c,0,y,960,8,'#9a8b73');line(c,0,y+1,960,y+1,'#e0d1b3')}
for(let x of [18,940])for(let y of [277,467])cypress(c,x,y,.8,'#526f53');
}
function euclid(c){let r=rand(5434);rect(c,0,0,960,540,grad(c,0,0,0,540,'#9fc2cc','#f0dfc0','#c1bbb0'));glow(c,245,30,100,'#fff2c7');el(c,245,30,23,23,'#fff4d2');
for(let i=0;i<6;i++){let x=i*170;poly(c,[[x-50,96],[x+60,32+i%2*14],[x+165,96]],i%2?'#a1b6bb':'#b2c3c0')}
for(let x=0;x<960;x+=120){rect(c,x,69,116,47,'#d4cbb8');poly(c,[[x-4,69],[x+58,45],[x+120,69]],'#e5dac4','#a5a18e');for(let j=0;j<5;j++)column(c,x+8+j*22,73,9,38,['#b3ac9a','#f7eed8','#b9b7ac']);}
rect(c,0,116,960,424,'#d3cbbb');tiles(c,5434,['#e1d8c6','#c9c6bb','#eae1d0','#bebeb5'],116,'slab');
for(let i=0;i<320;i++){let x=r()*960,y=120+r()*420;line(c,x,y,x+2+r()*8,y+.5,'#888c9022',.7)}
for(let [x,y] of [[480,265],[480,475]]){rect(c,x-80,y-42,160,84,'#c5a77c');rect(c,x-76,y-38,152,76,'#668b96');rect(c,x-71,y-33,142,66,'#e8dcc0');let k=22;for(let j=0;j<3;j++)for(let i=0;i<6;i++){let X=x-66+i*k,Y=y-33+j*k;poly(c,[[X,Y],[X+k,Y],[X+k,Y+k]],(i+j)%2?'#a7b6ac':'#7396a0');poly(c,[[X,Y],[X,Y+k],[X+k,Y+k]],'#d0b783');}poly(c,[[x-18,y+18],[x-18,y-18],[x+18,y+18]],null,'#516e82',2)}
for(let x of [18,942])for(let y of [285,475])cypress(c,x,y,.8,'#70907a');
}
const painters={thales:paintNil,alexandria:alex,baghdad,pisa,euclid};
export function paintCivilization(c,id){if(!Object.hasOwn(painters,id))throw RangeError('civilisation');c.save();try{painters[id](c)}finally{c.restore()}}
function facade(c,id,o,i){let {x,y,w,h}=o,base=y+h;
 el(c,x+w*.55,base+4,w*.54,9,'#28313933');
 const col={alexandria:['#b8ab94','#f4e3bf','#a6aaa2'],baghdad:['#b28960','#e7c59b','#aa886b'],pisa:['#ac927a','#e8d2b1','#b29b82'],euclid:['#bab5a7','#f7efdb','#bcbdb3']}[id];
 rect(c,x,y,w,h,grad(c,x,y,x+w,base,col[1],col[0]));for(let yy=y+10;yy<base;yy+=11){line(c,x,yy,x+w,yy,col[0]+'88',.7);for(let xx=x+((yy/11|0)%2)*9;xx<x+w;xx+=20)line(c,xx,yy,xx,Math.min(base,yy+11),col[0]+'66',.65)}
 if(id==='baghdad'){dome(c,x+w/2,y,w*.87,34,grad(c,x,0,x+w,0,'#346f78','#8fbab0','#3d7277'));line(c,x,y,x+w,y,'#d4b87b',3);border(c,x,y+5,w,8,'#44868a');for(let j=0;j<3;j++)arch(c,x+5+j*(w-10)/3,y+20,Math.min(14,(w-15)/4),Math.min(30,h-24),'#4d675d','#e1c8a2');}
 else if(id==='pisa'){poly(c,[[x-4,y],[x+w*.48,y-28],[x+w+4,y]],grad(c,x,y-28,x+w,y,'#b87955','#805247'),'#8d6450');for(let k=0;k<5;k++)line(c,x+k*w/5,y,x+w*.48+(k-2)*3,y-23,'#e4ad7755',1);for(let j=0;j<3;j++)arch(c,x+5+j*(w-10)/3,y+11,Math.min(14,(w-15)/4),Math.min(32,h-19),'#536f71','#e8d4b2');}
 else {poly(c,[[x-4,y],[x+w/2,y-27],[x+w+4,y]],id==='euclid'?'#dcd0b8':'#859ba0','#a4a08b');poly(c,[[x+5,y-3],[x+w/2,y-20],[x+w-5,y-3]],'#f0e2c4');rect(c,x,y,w,5,col[1]);rect(c,x+4,y+9,w-8,h-12,id==='euclid'?'#9ca8a7':'#6a7b7f');let count=Math.max(3,Math.floor(w/23));for(let j=0;j<count;j++)column(c,x+7+j*(w-21)/(count-1),y+8,7,h-13,col);}
 let dw=Math.min(23,w*.28),dh=Math.min(31,h*.56),dx=x+(w-dw)/2,dy=base-dh;
 if(id==='baghdad'||id==='pisa')arch(c,dx,dy,dw,dh,'#464a48',col[1]);else rect(c,dx,dy,dw,dh,'#526365');
 rect(c,x,base-3,w,3,col[1]);if(i===2&&id==='alexandria'){el(c,x+w*.5,y-10,9,9,'#b49a68','#f1dcad');line(c,x+w*.5,y-17,x+w*.5,y-3,'#e8dbb7')}
}
export function bakeCivilization(id,createCanvas){const cv=createCanvas();cv.width=1920;cv.height=1080;let g=cv.getContext('2d');g.scale(2,2);paintCivilization(g,id);return cv}
export function bakeArchitecture(id,obstacles,createCanvas){if(id==='thales')return cacheBuildings('pyramides',createCanvas);return obstacles.map((o,i)=>{let top=39,pad=8,bottom=12,cv=createCanvas();cv.width=(o.w+2*pad)*2;cv.height=(o.h+top+bottom)*2;let g=cv.getContext('2d');g.scale(2,2);g.translate(-o.x+pad,-o.y+top);g.save();try{facade(g,id,o,i)}finally{g.restore()}return {...o,id:id+'-54-'+i,facade:true,depth:o.y+o.h,sprite:cv,drawX:o.x-pad,drawY:o.y-top,drawW:o.w+2*pad,drawH:o.h+top+bottom}})}
