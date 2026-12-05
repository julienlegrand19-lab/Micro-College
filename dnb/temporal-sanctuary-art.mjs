/* RPM V0.47 — seven original sanctuary interiors; decorative only. */
import {rng} from './temporal-scene-finish.mjs';
import {torchPower} from './temporal-lighting.mjs';
export const halls={
 crotone:{seed:127,wall:'#34454b',floor:'#6f7a72',dark:'#172b35',trim:'#c6b37c',light:'#f2bb6d',motif:'meander'},
 thales:{seed:173,wall:'#786748',floor:'#aa9066',dark:'#362f29',trim:'#d6ba7b',light:'#ffd18a',motif:'sandstone'},
 alexandria:{seed:721,wall:'#273c60',floor:'#394c70',dark:'#101e39',trim:'#b3d4e5',light:'#add9ff',motif:'stars'},
 baghdad:{seed:827,wall:'#426c69',floor:'#9e8d69',dark:'#233b3d',trim:'#d8bc81',light:'#b4e5d7',motif:'mosaic'},
 pisa:{seed:1103,wall:'#67564b',floor:'#9c8b78',dark:'#352b2b',trim:'#dfbc86',light:'#f6ce9a',motif:'vault'},
 euclid:{seed:307,wall:'#77858a',floor:'#b1b5ad',dark:'#354752',trim:'#e2d7b6',light:'#e6edf0',motif:'geometry'},
 vesper:{seed:817,wall:'#3d3155',floor:'#514466',dark:'#191327',trim:'#bda2db',light:'#d7b2ff',motif:'chronolith'}
};
function rect(c,x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
function line(c,x,y,X,Y,f,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=f;c.lineWidth=w;c.stroke()}
function poly(c,p,f,s){c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=1.2;c.stroke()}}
function ellipse(c,x,y,rx,ry,f,s){c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=1.2;c.stroke()}}
function grad(c,x,y,X,Y,...v){let g=c.createLinearGradient(x,y,X,Y);v.forEach((s,i)=>g.addColorStop(i/(v.length-1),s));return g}
export function dungeonHall(c,id){let p=halls[id];if(!p)throw new RangeError('unknown sanctuary');let random=rng(p.seed);c.save();
 rect(c,0,0,960,540,grad(c,0,0,0,540,p.dark,p.wall,p.dark));
 // Side galleries, behind the authoritative 265–695 corridor.
 for(let x of [70,785])for(let y of [86,230,374]){rect(c,x,y,105,104,p.dark);rect(c,x+3,y+3,99,98,p.wall);poly(c,[[x+8,y+96],[x+52,y+13],[x+96,y+96]],p.dark+'cc',p.trim+'66');rect(c,x+9,y+96,87,4,p.trim+'88')}
 rect(c,265,65,430,455,p.dark);
 for(let row=0;row<14;row++){let y=65+row*34,h=Math.min(32,520-y);if(h<=0)continue;for(let col=-1;col<10;col++){let x=265+col*48+(row%2)*24,L=Math.max(x,265),R=Math.min(x+46,695);if(R<=L)continue;rect(c,L,y,R-L,h,p.floor);rect(c,L,y,R-L,h,random()<.5?'#00000012':'#ffffff09');line(c,L+1,y+1,R-1,y+1,p.trim+'44');for(let j=0;j<4;j++){let a=L+random()*(R-L),b=y+random()*h;line(c,a,b,Math.min(R,a+2+random()*4),b,p.dark+'22',.6)}}}
 // Frieze and the floor border; flat motifs do not obstruct navigation.
 for(let y=74;y<510;y+=22)for(let x of [274,686]){
 if(p.motif==='stars'){poly(c,[[x,y-5],[x+2,y-2],[x+5,y],[x+2,y+2],[x,y+5],[x-2,y+2],[x-5,y],[x-2,y-2]],p.trim+'99')}
 else if(p.motif==='mosaic'||p.motif==='geometry'||p.motif==='chronolith'){poly(c,[[x,y-7],[x+7,y],[x,y+7],[x-7,y]],p.trim+'88');poly(c,[[x,y-3],[x+3,y],[x,y+3],[x-3,y]],p.wall)}
 else {line(c,x-4,y-5,x+4,y-5,p.trim+'88',2);line(c,x+4,y-5,x+4,y+4,p.trim+'88',2);line(c,x+4,y+4,x-2,y+4,p.trim+'88',2)}}
 for(let y of [112,265,414]){ellipse(c,480,y,77,32,null,p.trim+'64');ellipse(c,480,y,62,25,null,p.trim+'35');if(p.motif==='sandstone'||p.motif==='meander'){poly(c,[[443,y+17],[480,y-18],[517,y+17]],null,p.trim+'65')}
 else if(p.motif==='vault'){for(let i=0;i<5;i++)ellipse(c,450+i*15,y,6,6,p.trim+'30',p.trim+'70')}
 else {for(let i=0;i<6;i++){let a=i*Math.PI/3;line(c,480,y,480+Math.cos(a)*61,y+Math.sin(a)*24,p.trim+'40')}}}
 for(let x of [222,706]){rect(c,x,54,32,466,grad(c,x,0,x+32,0,p.dark,p.wall,p.trim,p.wall,p.dark));for(let y=74;y<516;y+=58){rect(c,x-5,y,42,8,p.wall);line(c,x-4,y,x+36,y,p.trim,1.4);rect(c,x+4,y+10,24,42,p.dark+'66');if(p.motif==='mosaic'){for(let j=0;j<5;j++)line(c,x+5+j*5,y+14,x+5+j*5,y+47,p.trim+'88',1.4)}
 else if(p.motif==='sandstone'){poly(c,[[x+16,y+14],[x+24,y+26],[x+16,y+40],[x+8,y+26]],null,p.trim)}
 else if(p.motif==='vault'){c.beginPath();c.moveTo(x+7,y+44);c.lineTo(x+7,y+29);c.quadraticCurveTo(x+16,y+10,x+25,y+29);c.lineTo(x+25,y+44);c.strokeStyle=p.trim;c.lineWidth=1.5;c.stroke()}
 else {for(let j=0;j<3;j++)line(c,x+7+j*8,y+15,x+7+j*8,y+47,p.trim+'88',1.4)}}}
 for(let x of [237,722])for(let y of [100,200,300,400,500]){rect(c,x-7,y-7,14,16,p.dark);line(c,x-7,y+8,x+7,y+8,p.trim,2);ellipse(c,x,y-4,4,7,p.light)}
 // Raised doorway and crown, above the walkable area.
 rect(c,390,16,180,48,p.wall);rect(c,399,22,162,43,p.dark);poly(c,[[382,22],[480,0],[578,22]],p.wall,p.trim);line(c,390,26,570,26,p.trim,3);
 for(let i=0;i<7;i++){let x=420+i*20;poly(c,[[x,38],[x+6,44],[x,50],[x-6,44]],p.trim+'88')}
 c.restore()}
export function sanctuaryLights(c,id,t,reduced=false){let p=halls[id];if(!p)return;c.save();for(let x of [237,722])for(let y of [100,200,300,400,500]){let power=torchPower(t,x+y,reduced);let g=c.createRadialGradient(x,y,0,x,y,96);g.addColorStop(0,p.light+'39');g.addColorStop(1,p.light+'00');c.globalAlpha=power*.7;rect(c,x-96,y-96,192,192,g);c.globalAlpha=1;ellipse(c,x,y-4,3.8,7*power,p.light)}c.restore()}
