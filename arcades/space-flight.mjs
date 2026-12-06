/* Planète Décimale — top-down flight, docking and safe checkpoints.
 * Flight is independent of the mathematical score; all fifteen questions are preserved. */
export const W=960,H=480,MAX_SPEED=185,SHIP_RADIUS=14;
export const sectors=Object.freeze([
 {name:'Orbite d’Alpha',sky:['#08152d','#1b3c58'],planet:['#426b83','#8ab9c5','#122d46'],accent:'#9dddfb',spawn:[90,365],beacons:[[230,345],[420,180],[590,325],[760,158],[865,350]],rocks:[[310,230,25],[490,340,30],[645,205,27],[805,270,24]]},
 {name:'Ceinture d’astéroïdes',sky:['#17132f','#402d54'],planet:['#987d9b','#e2bd9b','#352447'],accent:'#d9b7f4',spawn:[85,245],beacons:[[230,135],[385,345],[550,145],[725,335],[865,155]],rocks:[[160,275,29],[310,220,36],[465,230,31],[625,245,34],[805,265,30],[570,390,19],[710,115,22]]},
 {name:'Station orbitale',sky:['#081c2e','#164954'],planet:['#518c91','#add9c3','#173744'],accent:'#b1f3df',spawn:[90,355],beacons:[[235,315],[380,140],[550,330],[725,155],[865,320]],rocks:[[320,235,27],[470,260,32],[625,190,25],[785,280,29]]}
]);
export function prefix(state,stage){let i=0;while(i<5&&state.passed.includes(stage+':'+i))i++;return i}
export function firstSector(state){return [0,1,2].find(i=>prefix(state,i)<5)??2}
export function beacon(stage,i){const v=sectors[stage].beacons[i];return v?{x:v[0],y:v[1],index:i}:null}
export function rocks(stage,t=0,reduced=false){return sectors[stage].rocks.map(([x,y,r],i)=>({x:x+(reduced?0:Math.sin(t*.00065+i)*6),y:y+(reduced?0:Math.cos(t*.0008+i)*5),r,index:i}))}
export function checkpoint(stage,n){const p=n?sectors[stage].beacons[n-1]:sectors[stage].spawn;return {x:p[0],y:p[1]}}
export function createShip(stage=0,passed=0){return {stage,...checkpoint(stage,passed),vx:0,vy:0,angle:-Math.PI/2,bumps:0,thrust:0,goal:null}}
export function restart(ship,passed){let old=ship.bumps;Object.assign(ship,createShip(ship.stage,passed));ship.bumps=old}
export function speed(ship){return Math.hypot(ship.vx,ship.vy)}
export function nearDock(ship,state){let b=beacon(ship.stage,prefix(state,ship.stage));return !!b&&Math.hypot(ship.x-b.x,ship.y-b.y)<=36&&speed(ship)<=38}
export function setGoal(ship,x,y){if(![x,y].every(Number.isFinite))return false;ship.goal={x:Math.max(28,Math.min(W-28,x)),y:Math.max(55,Math.min(H-28,y))};return true}
export function tick(ship,input,seconds,passed,t=0,reduced=false){
 let dt=Math.max(0,Math.min(.035,seconds||0));let dx=(input.right?1:0)-(input.left?1:0),dy=(input.down?1:0)-(input.up?1:0);
 if(dx||dy||input.brake)ship.goal=null;
 if(ship.goal){let d=Math.hypot(ship.goal.x-ship.x,ship.goal.y-ship.y);if(d<=8){ship.goal=null;input={...input,brake:true}}else {dx=(ship.goal.x-ship.x)/d*Math.min(1,d/48);dy=(ship.goal.y-ship.y)/d*Math.min(1,d/48)}}
 let norm=Math.max(1,Math.hypot(dx,dy));dx/=norm;dy/=norm;
 let drag=Math.exp(-dt*(input.brake?12:dx||dy?2.5:5.5));
 ship.vx=ship.vx*drag+dx*520*dt;ship.vy=ship.vy*drag+dy*520*dt;
 let v=speed(ship);if(v>MAX_SPEED){ship.vx*=MAX_SPEED/v;ship.vy*=MAX_SPEED/v;v=MAX_SPEED}
 let oldX=ship.x,oldY=ship.y;ship.x=Math.max(22,Math.min(W-22,ship.x+ship.vx*dt));ship.y=Math.max(50,Math.min(H-22,ship.y+ship.vy*dt));
 if(ship.x!==oldX+ship.vx*dt)ship.vx=0;if(ship.y!==oldY+ship.vy*dt)ship.vy=0;
 ship.thrust=Math.min(1,Math.hypot(dx,dy));
 if(v>6)ship.angle=Math.atan2(ship.vy,ship.vx);
 for(let a of rocks(ship.stage,t,reduced)){if(Math.hypot(ship.x-a.x,ship.y-a.y)<a.r+SHIP_RADIUS){ship.bumps++;restart(ship,passed);return 'collision'}}
 return 'flight';
}
function rect(c,x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
function poly(c,p,f,s=null,w=1){c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke()}}
function line(c,x,y,X,Y,f,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=f;c.lineWidth=w;c.lineCap='round';c.stroke()}
function ellipse(c,x,y,rx,ry,f,s=null,w=1){c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke()}}
function grad(c,x,y,X,Y,...stops){let g=c.createLinearGradient(x,y,X,Y);stops.forEach((v,i)=>g.addColorStop(i/(stops.length-1),v));return g}
function halo(c,x,y,r,col){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col+'99');g.addColorStop(.4,col+'38');g.addColorStop(1,col+'00');ellipse(c,x,y,r,r,g)}
function text(c,s,x,y,color='#e7f2ef',size=13){c.fillStyle=color;c.font='bold '+size+'px system-ui';c.textAlign='center';c.fillText(s,x,y)}
export function paintSpace(c,stage){let s=sectors[stage];c.save();try{
 rect(c,0,0,W,H,grad(c,0,0,W,H,...s.sky));
 halo(c,730,105,275,s.accent);halo(c,120,400,165,'#666ba8');
 for(let i=0;i<230;i++){let x=(i*173.7+stage*51)%W,y=(i*91.3+stage*31)%H,r=.35+i%7*.18;ellipse(c,x,y,r,r,i%6===0?'#d9f0e9':'#adc6d785')}
 let px=stage===1?150:790,py=stage===1?440:-45,r=stage===1?160:175;
 halo(c,px,py,r+60,s.accent);let g=c.createRadialGradient(px-r*.45,py-r*.35,0,px,py,r);s.planet.forEach((v,i)=>g.addColorStop(i/2,v));ellipse(c,px,py,r,r,g);
 for(let i=0;i<6;i++){let yy=py-r+30+i*46,w=Math.sqrt(Math.max(0,r*r-(yy-py)**2));if(w>8)ellipse(c,px,yy,w*.92,6+i%3*3,'#d7e8d01a')}
 if(stage===1){c.save();c.translate(px,py);c.rotate(-.27);ellipse(c,0,0,r*1.6,r*.35,null,'#d7c7af77',5);ellipse(c,0,0,r*1.75,r*.4,null,'#a2a3c84d',2);c.restore()}
 // Subdued navigation grid, behind all objects.
 for(let x=0;x<W;x+=60)line(c,x,48,x,H,'#a9d8e40b',.7);for(let y=60;y<H;y+=60)line(c,0,y,W,y,'#a9d8e40b',.7);
 }finally{c.restore()}}
function asteroid(c,a,t,reduced){c.save();try{c.translate(a.x,a.y);c.rotate(reduced?a.index*.7:t*.00012+a.index);let p=[];for(let i=0;i<10;i++){let th=i*Math.PI/5,r=a.r*(.79+(i*7+a.index*3)%5*.045);p.push([Math.cos(th)*r,Math.sin(th)*r])}
 poly(c,p,grad(c,-a.r,-a.r,a.r,a.r,'#b1a39d','#736b75','#3a4055'),'#b4b1b8',1);for(let i=0;i<3;i++){let x=(i-1)*a.r*.39,y=(i%2-.5)*a.r*.55;ellipse(c,x,y,a.r*.2,a.r*.14,'#38425288','#d3c4b744',.7)}
 }finally{c.restore()}}
function station(c,b,s,active,done,t,reduced){let pulse=reduced?0:Math.sin(t*.004+b.index);c.save();try{c.translate(b.x,b.y);if(active)halo(c,0,0,67,s.accent);let col=done?'#a3ebbb':active?s.accent:'#607e94';
 ellipse(c,0,0,32,32,null,col,active?2:1);ellipse(c,0,0,26,26,null,col+'66',1);
 for(let i=0;i<4;i++){let a=i*Math.PI/2+(reduced?0:t*.00025);line(c,Math.cos(a)*25,Math.sin(a)*25,Math.cos(a)*34,Math.sin(a)*34,col,2)}
 poly(c,[[-14,-9],[-6,-16],[9,-14],[17,0],[9,14],[-9,14],[-17,0]],grad(c,-17,-17,17,17,'#b7d0d5','#4a6478','#23354c'),col,1.1);rect(c,-8,-5,16,10,col+'aa');
 if(active)ellipse(c,0,0,5+pulse,5+pulse,'#e7fffb');text(c,done?'✓':String(b.index+1),0,-40,col,14);
 }finally{c.restore()}}
function shipArt(c,ship,t,reduced,accent){c.save();try{c.translate(ship.x,ship.y);c.rotate(ship.angle);
 const flame=ship.thrust>.05?18+(reduced?0:Math.sin(t*.025)*6):5;halo(c,-20,0,30,accent);
 poly(c,[[-15,-6],[-15-flame,0],[-15,6]],grad(c,-15-flame,0,-13,0,'#5e83d900','#66d7ff','#efffff'));
 poly(c,[[4,-8],[-13,-22],[-19,-18],[-13,-6],[-13,6],[-19,18],[-13,22],[4,8]],grad(c,0,-22,0,22,'#adc7d0','#566d8b','#34405d'),'#a9ccd8');
 poly(c,[[22,0],[6,-10],[-14,-9],[-21,0],[-14,9],[6,10]],grad(c,-4,-10,6,10,'#eef5e5','#8db2c4','#445a77'),'#d0e4e6',1.2);
 ellipse(c,5,0,7,5,grad(c,1,-5,8,4,'#c7ffff','#64b9e8','#25496e'),'#d9f7f5');line(c,-15,-6,-6,-6,accent,2);line(c,-15,6,-6,6,accent,2);
 }finally{c.restore()}}
export function drawFlight(c,ship,state,t,reduced=false){const s=sectors[ship.stage],n=prefix(state,ship.stage);c.save();try{
 let goal=beacon(ship.stage,n);
 if(goal){c.save();c.setLineDash([5,12]);line(c,ship.x,ship.y,goal.x,goal.y,s.accent+'44',1);c.restore()}
 for(let a of rocks(ship.stage,t,reduced))asteroid(c,a,t,reduced);
 for(let i=0;i<5;i++)station(c,beacon(ship.stage,i),s,i===n,i<n,t,reduced);
 if(ship.goal){ellipse(c,ship.goal.x,ship.goal.y,8,8,null,'#e1f4ef88',1);line(c,ship.goal.x-12,ship.goal.y,ship.goal.x+12,ship.goal.y,'#e1f4ef66');line(c,ship.goal.x,ship.goal.y-12,ship.goal.x,ship.goal.y+12,'#e1f4ef66')}
 shipArt(c,ship,t,reduced,s.accent);
 rect(c,0,0,W,48,'#0a1426e6');line(c,0,47,W,47,s.accent+'66');
 text(c,s.name.toUpperCase(),190,29,s.accent,16);text(c,'BALISES '+n+' / 5',480,29,'#e6f4f3',15);text(c,'VITESSE '+Math.round(speed(ship)),790,29,'#e6f4f3',15);
 if(goal&&nearDock(ship,state)){text(c,'ARRIMAGE POSSIBLE',480,467,'#c2ffdf',16)}
 }finally{c.restore()}}
