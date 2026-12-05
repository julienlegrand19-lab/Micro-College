/* Logikron: actual side-scrolling platform gameplay, independent of grading.
 * Coordinates are logical pixels; feet collide with platform tops.
 * Falling never modifies mathematical answers or score. */
export const WIDTH=960,HEIGHT=480,SPEED=240,GRAVITY=1050,JUMP=480;
export const biomes=Object.freeze([
 {name:'Les terres de braise',sky:['#281d3c','#713e49','#e39a63'],far:'#77515d',near:'#48313f',rock:['#9e6751','#62404a','#352a3b'],glow:'#ffac68',crystal:'#ffce93'},
 {name:'Les cimes de givre',sky:['#172d55','#567ba0','#b8dee2'],far:'#7794b0',near:'#466784',rock:['#bad6de','#6a9eb2','#344c70'],glow:'#b3f2ff',crystal:'#d2f9ff'},
 {name:'La faille de Logikron',sky:['#18152f','#47355f','#9a72ad'],far:'#655581',near:'#3c3458',rock:['#a68ac3','#62527f','#302943'],glow:'#cfa0ff',crystal:'#f1d6ff'}
]);
const heights=[[388,358,382,330,365,320],[392,345,365,315,351,306],[390,340,371,322,355,302]];
export function layout(stage){return heights[stage].map((y,i)=>({x:i*250,w:i===0?195:180,y,index:i,crystal:i?{x:i*250+99,y:y-30,index:i-1}:null}))}
export function prefix(state,stage){let i=0;while(i<5&&state.passed.includes(stage+':'+i))i++;return i}
export function firstStage(state){return [0,1,2].find(i=>prefix(state,i)<5)??2}
export function createRunner(stage=0,passed=0){let a=layout(stage)[Math.max(0,Math.min(5,passed))];return {stage,x:a.x+(passed?99:55),y:a.y,vx:0,vy:0,ground:a.index,face:1,falls:0}}
export function restart(r,passed){let old=r.falls;Object.assign(r,createRunner(r.stage,passed));r.falls=old}
export function nearCrystal(r,state){let i=prefix(state,r.stage);if(i===5)return false;let q=layout(r.stage)[i+1].crystal;return r.ground===i+1&&Math.abs(r.x-q.x)<=43&&Math.abs(r.y-q.y-30)<=5}
export function tick(r,input,seconds,passed){
 let dt=Math.max(0,Math.min(.035,seconds||0)),ps=layout(r.stage),dir=(input.right?1:0)-(input.left?1:0);
 if(dir)r.face=dir;r.vx=dir*SPEED;
 if(input.jump&&r.ground!==null){r.vy=-JUMP;r.ground=null}
 const oldY=r.y,oldX=r.x;
 r.x=Math.max(12,Math.min(ps.at(-1).x+ps.at(-1).w-12,r.x+r.vx*dt));
 // A barrier across each unearned crystal prevents bypassing its challenge.
 if(passed<5){let limit=ps[passed+1].x+ps[passed+1].w-13;r.x=Math.min(r.x,limit)}
 if(r.ground!==null){let p=ps[r.ground];if(r.x<p.x+5||r.x>p.x+p.w-5)r.ground=null}
 if(r.ground===null){r.vy+=GRAVITY*dt;r.y+=r.vy*dt;if(r.vy>=0)for(let p of ps){if(oldY<=p.y+1&&r.y>=p.y&&r.x>=p.x+5&&r.x<=p.x+p.w-5){r.y=p.y;r.vy=0;r.ground=p.index;break}}}
 if(r.y>HEIGHT+65){r.falls++;restart(r,passed);return 'fall'}
 return Math.abs(r.x-oldX)>.01?'move':'idle'
}
export function camera(r){return Math.max(0,Math.min(1410-WIDTH+20,r.x-285))}
function rect(c,x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
function poly(c,p,f,s=null){c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=f;c.fill();if(s){c.strokeStyle=s;c.lineWidth=1;c.stroke()}}
function line(c,x,y,X,Y,f,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=f;c.lineWidth=w;c.lineCap='round';c.stroke()}
function ellipse(c,x,y,rx,ry,f){c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=f;c.fill()}
function gradient(c,x,y,X,Y,...stops){let g=c.createLinearGradient(x,y,X,Y);stops.forEach((v,i)=>g.addColorStop(i/(stops.length-1),v));return g}
function glow(c,x,y,r,col){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col+'aa');g.addColorStop(.4,col+'44');g.addColorStop(1,col+'00');ellipse(c,x,y,r,r,g)}
function text(c,s,x,y,color='#fff0ce',size=13){c.fillStyle=color;c.font='bold '+size+'px system-ui';c.textAlign='center';c.fillText(s,x,y)}
function gem(c,x,y,k,col){poly(c,[[x,y-20*k],[x+12*k,y],[x,y+12*k],[x-12*k,y]],col,'#fff2dc');poly(c,[[x,y-20*k],[x,y+12*k],[x-12*k,y]],'#292b5060');line(c,x,y-20*k,x,y+12*k,'#ffffff90',.7)}
export function drawBackground(c,stage,cam,t,reduced=false){const b=biomes[stage];c.save();try{
 rect(c,0,0,960,480,gradient(c,0,0,0,480,...b.sky));glow(c,710-cam*.08,108,155,b.glow);ellipse(c,710-cam*.08,108,30,30,b.crystal+'cc');
 for(let i=0;i<28;i++){let x=(i*173+20-cam*.08+1920)%960,y=18+i*47%165;ellipse(c,x,y,.6+i%3*.45,.6+i%3*.45,'#e9e9d477')}
 for(let layer=0;layer<3;layer++){let step=136-layer*12,offset=cam*(.12+layer*.13),base=200+layer*42;for(let i=-1;i<11;i++){let x=i*step-offset%step,y=base-(42+(i+11)*37%102);poly(c,[[x-step*.6,base+50],[x,y],[x+step*.5,y+29],[x+step,base+55]],layer===0?b.far:layer===1?b.near:b.rock[2]);if(stage===1&&layer<2)poly(c,[[x,y],[x-step*.19,y+28],[x,y+19],[x+step*.16,y+33]],'#c4e3e3a0');if(stage===0&&layer===1&&i%3===0)line(c,x,y+5,x+step*.22,y+54,'#d58b6655',2);if(stage===2&&layer===1&&i%3===1)gem(c,x,y+10,.9,b.glow+'99')}}
 for(let i=0;i<7;i++){let x=(i*197-cam*.16+1920)%960,y=200+(i*29)%80;ellipse(c,x,y,112,16,b.crystal+'12')}
 rect(c,0,408,960,72,gradient(c,0,408,0,480,'#00000000',stage===0?'#ab5146':stage===1?'#27485b':'#36264f'));
 if(!reduced){for(let i=0;i<23;i++){let u=((t*.00011+i*.137)%1+1)%1,x=(i*131+17-cam*.05+960)%960,y=stage===1?40+u*370:445-u*335;c.globalAlpha=Math.sin(u*Math.PI)*.45;ellipse(c,x+Math.sin(u*6+i)*8,y,1+i%3*.4,1+i%3*.4,b.glow)}c.globalAlpha=1}
 }finally{c.restore()}}
export function drawCourse(c,r,state,t,reduced=false){
 const cam=camera(r),b=biomes[r.stage],n=prefix(state,r.stage);drawBackground(c,r.stage,cam,t,reduced);c.save();try{c.translate(-cam,0);
 for(let p of layout(r.stage)){let {x,y,w,index}=p;poly(c,[[x,y],[x+w,y],[x+w-9,y+33],[x+w*.74,y+75],[x+w*.48,y+65],[x+w*.3,y+99],[x+10,y+44]],gradient(c,x,y,x+w,y+80,...b.rock),b.rock[2]);poly(c,[[x,y],[x+12,y-8],[x+w-10,y-8],[x+w,y],[x+w-8,y+7],[x+8,y+7]],b.rock[0],b.crystal+'99');for(let i=0;i<Math.floor(w/18);i++){let X=x+8+i*18;line(c,X,y+12,X+8,y+25+i%3*7,b.rock[2]+'99',.8)}
  if(index>0){let q=p.crystal,done=index-1<n,active=index-1===n;let bob=reduced?0:Math.sin(t*.004+index)*4;ellipse(c,q.x,p.y-2,20,5,'#18253999');if(active)glow(c,q.x,q.y+bob,43,b.glow);gem(c,q.x,q.y+bob,active?1.05:.75,done?'#a1deb4':active?b.crystal:'#777487');if(active){text(c,'DÉFI '+index+' / 5',q.x,q.y-32,b.crystal,12)}else if(done)text(c,'✓',q.x,q.y+4,'#193b37',13);
   if(active){let X=x+w-12;for(let k=0;k<4;k++)line(c,X-3,p.y-5-k*15,X+5,p.y-12-k*15,b.glow+'a0',2)}}
 }
 c.restore();c.save();text(c,b.name,480,31,b.crystal,20);text(c,'Cristaux : '+n+' / 5',480,51,'#f1e7d4',12);if(nearCrystal(r,state))text(c,'INTERAGIR POUR RÉSOUDRE',r.x-cam,Math.max(80,r.y-112),b.crystal,12);
 }finally{c.restore()}}
