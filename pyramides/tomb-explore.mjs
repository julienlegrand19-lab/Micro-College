/* Pyramids: exploration of a real traversable interior. Grading remains in mini-five. */
import {worldProgress} from './living-nil-v55.mjs';
export const entrance=Object.freeze({id:'sanctuaire',x:860,y:465});
export const spawn=Object.freeze({x:480,y:495});
export const exit=Object.freeze({id:'tomb-exit',name:'Retour au Nil',x:480,y:508});
export const treasure=Object.freeze({id:'tomb-treasure',name:'Coffre des archives',x:480,y:82});
const names=['La chambre des réservoirs','La citerne du Nil','Le conduit des offrandes','La salle hydraulique','Le sceau solaire'];
export const seals=Object.freeze(names.map((name,i)=>Object.freeze({id:'tomb-seal-'+i,name,index:i,x:i%2?595:365,y:440-i*70})));
export const gates=Object.freeze(seals.map(q=>q.y-35));
/* Offset stone partitions make every gallery a small navigable chamber.
 * The open edge alternates; the central gate is still governed only by maths. */
export const partitions=Object.freeze(seals.map((q,i)=>Object.freeze({x:i%2?438:260,y:q.y+30,w:i%2?262:262,h:8})));
export function blockedByPartition(x,y){return partitions.some(r=>x>=r.x-5&&x<=r.x+r.w+5&&Math.abs(y-r.y)<=r.h/2+3)}
export const unlocked=s=>s?.done?.includes('scribe')===true;
export const count=s=>worldProgress(s).sanctuaire;
export function sites(s){let n=count(s);return [exit,...(n===5?[treasure]:[seals[n]])]}
export function passable(x,y,s){if(![x,y].every(Number.isFinite)||x<260||x>700||y<62||y>516||!unlocked(s))return false;return !blockedByPartition(x,y)&&!gates.some((g,i)=>i>=count(s)&&Math.abs(y-g)<12)}
export function route(start,goal,radius,s){
 if(!passable(start.x,start.y,s)||![goal.x,goal.y].every(Number.isFinite))return [];
 const hit=p=>Math.hypot(p.x-goal.x,p.y-goal.y)<=radius+1e-6;
 const clear=(a,b)=>{let n=Math.max(1,Math.ceil(Math.hypot(b.x-a.x,b.y-a.y)/3));for(let i=1;i<=n;i++)if(!passable(a.x+(b.x-a.x)*i/n,a.y+(b.y-a.y)*i/n,s))return false;return true};
 if(hit(start))return [];if(!radius&&passable(goal.x,goal.y,s)&&clear(start,goal))return [goal];
 let nodes=[start],parents=[-1],seen=new Set([start.x+','+start.y]),found=-1;
 for(let i=0;i<nodes.length;i++){let p=nodes[i];if(radius?hit(p):Math.hypot(p.x-goal.x,p.y-goal.y)<=12&&clear(p,goal)){found=i;break}
 for(let [dx,dy] of [[10,0],[-10,0],[0,10],[0,-10]]){let q={x:p.x+dx,y:p.y+dy},k=q.x+','+q.y;if(!seen.has(k)&&clear(p,q)){seen.add(k);nodes.push(q);parents.push(i)}}}
 if(found<0)return [];let raw=[];for(let i=found;i>0;i=parents[i])raw.push(nodes[i]);raw.reverse();if(!radius)raw.push(goal);let out=[],prev=start;for(let i=0;i<raw.length;){let j=raw.length-1;while(j>i&&!clear(prev,raw[j]))j--;out.push(raw[j]);prev=raw[j];i=j+1}return out
}
function rect(c,x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
function line(c,x,y,X,Y,f,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=f;c.lineWidth=w;c.lineCap='round';c.stroke()}
function poly(c,p,f,s=null){c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=f;c.fill();if(s){c.strokeStyle=s;c.lineWidth=1;c.stroke()}}
function ellipse(c,x,y,rx,ry,f,s=null,w=1){c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=f;c.fill();if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke()}}
function grad(c,x,y,X,Y,...v){let g=c.createLinearGradient(x,y,X,Y);v.forEach((s,i)=>g.addColorStop(i/(v.length-1),s));return g}
function halo(c,x,y,r,col){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col+'a0');g.addColorStop(.4,col+'40');g.addColorStop(1,col+'00');ellipse(c,x,y,r,r,g)}
function inscription(c,x,y,i){let col='#dbc18a88';line(c,x,y,x+12,y,col);line(c,x+6,y-4,x+6,y+4,col);if(i%3===0){ellipse(c,x+6,y+10,5,3,'#87704d',col)}else{poly(c,[[x,y+14],[x+6,y+5],[x+12,y+14]],'#87704d',col)}}
export function paintTomb(c){c.save();try{
 rect(c,0,0,960,540,grad(c,0,0,0,540,'#0c1821','#263035','#101a20'));
 rect(c,235,48,490,485,grad(c,235,0,725,540,'#957d56','#715c43','#514b40'));
 // Stepped ashlar walls, with inlaid reliefs and lit recesses.
 for(let y=48,row=0;y<540;row++,y+=29)for(let x=240+(row%2)*30;x<720;x+=60){let k=(row*17+x)%5;rect(c,x,y,59,28,['#857254','#927d5a','#78664e','#9b825d','#817055'][k|0]);line(c,x+1,y+1,x+57,y+1,'#c7ab7770',1)}
 for(let x of [235,700]){rect(c,x,48,25,480,grad(c,x,48,x+25,48,'#493f35','#c0a472','#5e5040'));for(let y=60;y<530;y+=70){rect(c,x-4,y,33,8,'#b49a6d');line(c,x-4,y+1,x+29,y+1,'#f1d8a1',.8)}}
 for(let side of [0,1]){let x=side?725:235;poly(c,[[x,48],[x+(side?104:-104),9],[x+(side?104:-104),535],[x,528]],grad(c,x,0,x+(side?104:-104),0,'#705a43','#263036'),'#4b4136');for(let y=57;y<525;y+=35)line(c,x,y,x+(side?102:-102),y-6,'#a78e5b55');for(let y=90;y<500;y+=70){let X=x+(side?35:-35);rect(c,X-13,y-25,26,34,'#52483b');for(let j=0;j<2;j++)inscription(c,X-6,y-16+j*18,j)}}
 // Floor bands and carved symbols separate five galleries.
 for(let i=0;i<5;i++){let y=seals[i].y,X=seals[i].x;ellipse(c,X,y,77,24,'#675b46','#b7a074',1.5);ellipse(c,X,y,66,19,'#9b815b','#d7bd85',1);for(let j=0;j<8;j++){let a=j*Math.PI/4;line(c,X+Math.cos(a)*49,y+Math.sin(a)*14,X+Math.cos(a)*64,y+Math.sin(a)*19,'#e3c991',1.2)}
  poly(c,[[X-20,y+9],[X,y-14],[X+20,y+9]],'#bba071','#ead5a3');line(c,X,y-14,X,y+9,'#806c4c');
  // Five room-specific reliefs on the opposite side of the seal.
  let bx=i%2?350:610,by=y-5;
  if(i<3){ellipse(c,bx,by,39,14,'#384a49','#bc9e68',2);ellipse(c,bx,by-2,33,10,grad(c,bx-30,by,bx+30,by,'#255c63','#80b9b0','#28565a'));for(let j=0;j<4;j++)line(c,bx-23+j*8,by-3+j%2*4,bx-10+j*8,by-3+j%2*4,'#c4e6d280',.8)}
  else if(i===3){for(let j=0;j<3;j++){let xx=bx-27+j*27;rect(c,xx-7,by-9,14,18,grad(c,xx-7,by,xx+7,by,'#826444','#c3a36a','#795e40'));ellipse(c,xx,by-9,8,4,'#d4b77b')}}
  else {ellipse(c,bx,by,24,12,'#8e6d43','#e4c47f',1.8);ellipse(c,bx,by,11,7,'#e4bf71');for(let j=0;j<12;j++){let a=j*Math.PI/6;line(c,bx+Math.cos(a)*13,by+Math.sin(a)*8,bx+Math.cos(a)*23,by+Math.sin(a)*12,'#e9c47b',1.1)}}for(let x of [292,668]){rect(c,x-20,y-29,40,41,'#61513e');rect(c,x-15,y-24,30,31,'#af9468');for(let j=0;j<3;j++)inscription(c,x-6,y-19+j*10,j)}}
 // Partitions have a solid top and shadow; the visible gap is the real route.
 for(let r of partitions){rect(c,r.x,r.y+4,r.w,5,'#352f2c99');rect(c,r.x,r.y-4,r.w,8,grad(c,r.x,r.y-4,r.x,r.y+4,'#dac08c','#ab8b5e','#6b573e'));for(let x=r.x+15;x<r.x+r.w;x+=28)line(c,x,r.y-3,x,r.y+4,'#755f47',.8);let end=r.x===260?r.x+r.w:r.x;ellipse(c,end,r.y,6,6,'#cfb37a','#f0d8a4')}
 rect(c,260,52,440,13,'#c5a674');rect(c,260,517,440,10,'#b99a66');ellipse(c,480,83,98,27,'#917850','#e4c589',2);
 }finally{c.restore()}}
function label(c,s,x,y,color='#ffe8b5'){c.font='bold 12px system-ui';c.textAlign='center';let w=c.measureText(s).width+14;rect(c,x-w/2,y-13,w,18,'#15242bec');c.fillStyle=color;c.fillText(s,x,y)}
export function paintTombLive(c,s,t,reduced=false,opened=false){c.save();try{
 let n=count(s);
 for(let i=0;i<5;i++){let y=gates[i],open=i<n;rect(c,260,y-12,440,24,'#3e3a32');rect(c,260,y-13,440,3,'#d7b87f');rect(c,260,y+10,440,3,'#65563f');
  if(!open){for(let x=270;x<700;x+=23){rect(c,x,y-9,17,18,grad(c,x,0,x+17,0,'#9c7d52','#e7c68b','#806746'));line(c,x+2,y-7,x+2,y+7,'#f7dfa1',.7)}rect(c,457,y-10,46,20,'#5d503e');ellipse(c,480,y,7,7,'#b2a17b','#edce85');}
  else {rect(c,260,y-10,30,20,'#b69b6b');rect(c,670,y-10,30,20,'#b69b6b');line(c,290,y,670,y,'#b2d8ab',1.1);ellipse(c,275,y,4,4,'#c6ebae');ellipse(c,685,y,4,4,'#c6ebae')}
 }
 for(let i=0;i<5;i++){let y=seals[i].y,lit=i<=n;for(let x of [305,655]){rect(c,x-2,y-23,4,18,'#71543b');rect(c,x-6,y-26,12,4,'#bd9561');if(lit){let a=reduced?0:Math.sin(t*.006+i+x);halo(c,x,y-33,38,'#ffb65f');poly(c,[[x-5,y-25],[x-7,y-35],[x+a*3,y-45],[x+6,y-34],[x+4,y-25]],'#ffc071');poly(c,[[x-2,y-26],[x,y-38],[x+3,y-26]],'#fff0ae')}}}
 if(n<5){let q=seals[n];halo(c,q.x,q.y,36,'#ffda83');ellipse(c,q.x,q.y-2,11,8,'#f7db97','#fff1c8',1);label(c,q.name,q.x,q.y+24)}
 else {halo(c,480,76,72,'#e8c573');rect(c,454,71,52,20,'#9e6d3e');poly(c,[[450,70],[457,59],[503,59],[510,70]],opened?'#d9b670':'#d6a858','#f4d893');rect(c,476,70,8,12,'#f3d37d');label(c,opened?'Archives retrouvées':'Ouvrir le coffre',480,110,'#baf2c4')}
 label(c,'↶ Retour au Nil',480,509);
 }finally{c.restore()}}
