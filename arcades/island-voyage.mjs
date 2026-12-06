/* Île des fractions : navigation à voile et escales de commerce.
 * The chart and cargo interactions never modify the grading model. */
export const W=960,H=480,RADIUS=16;
export const charts=Object.freeze([
 {name:'Archipel des corsaires',water:['#174b63','#399a97','#19566b'],land:'#d7c18d',accent:'#f6d994',spawn:[80,355],islands:[[205,150,86,66],[480,300,105,73],[775,135,90,68]],ports:[[215,250],[380,125],[480,410],[665,300],[870,245]],wind:[1,-.3]},
 {name:'Lagune des vivres',water:['#245e70','#5daaa2','#2b6879'],land:'#d9ce9d',accent:'#e3dfa4',spawn:[80,125],islands:[[250,310,104,75],[500,135,100,63],[765,335,91,75]],ports:[[175,205],[375,405],[510,240],[685,145],[880,260]],wind:[-.4,1]},
 {name:'Récifs du coffre des marées',water:['#192f52','#347b86','#254d6b'],land:'#e0bd85',accent:'#ffd9a1',spawn:[80,365],islands:[[210,140,84,66],[490,300,104,78],[790,150,100,72]],ports:[[190,250],[375,125],[510,422],[650,250],[875,270]],wind:[.8,.6]}
]);
export function prefix(state,stage){let i=0;while(i<5&&state.passed.includes(stage+':'+i))i++;return i}
export function firstChart(state){return [0,1,2].find(i=>prefix(state,i)<5)??2}
export function port(stage,i){const a=charts[stage].ports[i];return a?{x:a[0],y:a[1],index:i}:null}
export function checkpoint(stage,n){const p=n?charts[stage].ports[n-1]:charts[stage].spawn;return{x:p[0],y:p[1]}}
export function createBoat(stage=0,passed=0){return{stage,...checkpoint(stage,passed),angle:0,speed:0,sail:false,route:[],groundings:0}}
export function navigable(stage,x,y,extra=0){return [x,y].every(Number.isFinite)&&x>=24+extra&&x<=936-extra&&y>=65+extra&&y<=456-extra&&charts[stage].islands.every(([a,b,rx,ry])=>((x-a)/(rx+RADIUS+extra))**2+((y-b)/(ry+RADIUS+extra))**2>1)}
export function clearWater(stage,a,b,extra=0){let n=Math.max(1,Math.ceil(Math.hypot(a.x-b.x,a.y-b.y)/3));for(let i=0;i<=n;i++)if(!navigable(stage,a.x+(b.x-a.x)*i/n,a.y+(b.y-a.y)*i/n,extra))return false;return true}
export function chartRoute(stage,start,goal){
 if(!navigable(stage,start.x,start.y)||!navigable(stage,goal.x,goal.y))return [];
 if(clearWater(stage,start,goal,3))return[{x:goal.x,y:goal.y}];
 // Route with generous clearance, then simplify only along verified water segments.
 let nodes=[{x:start.x,y:start.y}],parents=[-1],seen=new Set([start.x+','+start.y]),found=-1;
 for(let i=0;i<nodes.length;i++){let p=nodes[i];if(clearWater(stage,p,goal,3)){found=i;break}
 for(let [dx,dy] of [[15,0],[-15,0],[0,15],[0,-15]]){let q={x:p.x+dx,y:p.y+dy},k=q.x+','+q.y;if(!seen.has(k)&&clearWater(stage,p,q,3)){seen.add(k);nodes.push(q);parents.push(i)}}}
 if(found<0)return[];let raw=[{x:goal.x,y:goal.y}];for(let i=found;i>0;i=parents[i])raw.push(nodes[i]);raw.reverse();let out=[],prev=start;
 for(let i=0;i<raw.length;){let j=raw.length-1;while(j>i&&!clearWater(stage,prev,raw[j],3))j--;out.push(raw[j]);prev=raw[j];i=j+1}return out
}
export function setCourse(boat,x,y){let route=chartRoute(boat.stage,boat,{x,y});if(!route.length)return false;boat.route=route;boat.sail=true;return true}
export function nearPort(boat,state){let q=port(boat.stage,prefix(state,boat.stage));return !!q&&Math.hypot(boat.x-q.x,boat.y-q.y)<=36&&boat.speed<=25}
export function anchor(boat){boat.sail=false;boat.route=[];boat.speed=0}
export function tick(boat,input,dt,passed){
 dt=Math.max(0,Math.min(.04,dt||0));if(input.anchor){anchor(boat);return 'anchored'}
 let turn=(input.right?1:0)-(input.left?1:0);if(turn){boat.route=[];boat.angle+=turn*2.35*dt}
 if(input.raise)boat.sail=true;if(input.lower){boat.sail=false;boat.route=[]}
 let target=boat.route[0];
 if(target){
  let dx=target.x-boat.x,dy=target.y-boat.y,d=Math.hypot(dx,dy),step=Math.min(d,150*dt);
  // Chart mode follows the plotted safe segments. Manual sailing uses rudder and wind.
  if(d<=step+.01){boat.x=target.x;boat.y=target.y;boat.route.shift();if(!boat.route.length)anchor(boat);return 'sailing'}
  boat.angle=Math.atan2(dy,dx);boat.speed=150;boat.x+=dx/d*step;boat.y+=dy/d*step;return 'sailing'
 }
 let wind=charts[boat.stage].wind,alignment=(Math.cos(boat.angle)*wind[0]+Math.sin(boat.angle)*wind[1])/Math.hypot(...wind),wanted=boat.sail?95+40*alignment:0;
 boat.speed+=(wanted-boat.speed)*(1-Math.exp(-dt*3));if(boat.speed<.5)boat.speed=0;
 let x=boat.x+Math.cos(boat.angle)*boat.speed*dt,y=boat.y+Math.sin(boat.angle)*boat.speed*dt;
 if(!navigable(boat.stage,x,y)){boat.groundings++;Object.assign(boat,checkpoint(boat.stage,passed));anchor(boat);return 'grounded'}
 boat.x=x;boat.y=y;return 'sailing'
}
function ellipse(c,x,y,rx,ry,fill,stroke=null,w=1){c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke()}}
function poly(c,p,f,s=null,w=1){c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke()}}
function line(c,x,y,X,Y,f,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=f;c.lineWidth=w;c.lineCap='round';c.stroke()}
function rect(c,x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
function grad(c,x,y,X,Y,...v){let g=c.createLinearGradient(x,y,X,Y);v.forEach((s,i)=>g.addColorStop(i/(v.length-1),s));return g}
function text(c,s,x,y,color='#fff0cc',size=13){c.fillStyle=color;c.font='bold '+size+'px system-ui';c.textAlign='center';c.fillText(s,x,y)}
function palm(c,x,y,s){c.save();try{c.translate(x,y);c.scale(s,s);ellipse(c,5,4,12,4,'#405e4650');line(c,0,0,4,-24,'#8e6945',4);for(let i=0;i<7;i++){let a=i*Math.PI*2/7,dx=Math.cos(a)*17,dy=Math.sin(a)*8;poly(c,[[4,-24],[4+dx*.5,-28+dy],[4+dx,-18+dy],[4+dx*.5,-22+dy]],i%2?'#477b59':'#719b62','#3f745360',.6)}}finally{c.restore()}}
function island(c,stage,i,r){let [x,y,rx,ry]=r,s=charts[stage];ellipse(c,x,y+5,rx+19,ry+15,'#96d0be44');ellipse(c,x,y+3,rx+10,ry+9,'#bce3d480');ellipse(c,x,y,rx,ry,grad(c,x-rx,y-ry,x+rx,y+ry,'#f3d9a1',s.land,'#b38f63'),'#f7e5af',1.8);
 ellipse(c,x-4,y-8,rx*.74,ry*.69,grad(c,x-rx,y-ry,x+rx,y+ry,'#8eaa6b','#638d64','#49785e'));
 for(let k=0;k<8;k++){let a=k*2.4+i,rr=.15+(k%4)*.14;let px=x+Math.cos(a)*rx*rr,py=y+Math.sin(a)*ry*rr;palm(c,px,py,.65+(k%3)*.17)}
 // Wharf and little warehouse on the island, outside the water route.
 let X=x+rx*.46,Y=y+ry*.28;rect(c,X-13,Y-10,26,21,'#b98b60');poly(c,[[X-17,Y-10],[X,Y-23],[X+17,Y-10]],'#965d46','#e1b182');rect(c,X-4,Y,8,11,'#60483c');
 if(stage===2){for(let j=0;j<4;j++){let a=j*1.6;ellipse(c,x+Math.cos(a)*rx*.8,y+Math.sin(a)*ry*.8,7,5,'#8e8477')}}
}
export function paintChart(c,stage){const s=charts[stage];c.save();try{rect(c,0,0,W,H,grad(c,0,0,W,H,...s.water));for(let i=0;i<290;i++){let x=i*137%960,y=58+i*73%420;line(c,x,y,x+8+i%14,y,'#b7dfd025',.8)}s.islands.forEach((r,i)=>island(c,stage,i,r));}finally{c.restore()}}
function dock(c,p,active,done,treasure,t,reduced){c.save();try{c.translate(p.x,p.y);let col=done?'#c2edb7':active?'#ffe2a0':'#b9d1c5';ellipse(c,0,0,30,22,'#15526570',col,active?2:1);ellipse(c,0,0,24,17,null,col+'77',1);rect(c,-13,-5,26,12,grad(c,-13,-5,13,7,'#d9b786','#9f7854'));for(let i=-9;i<13;i+=6)line(c,i,-5,i,7,'#795a43',.8);
 if(treasure){rect(c,-8,-14,16,10,'#96633e');poly(c,[[-9,-14],[-7,-18],[7,-18],[9,-14]],'#e0b56d','#f4daa6');rect(c,-2,-14,4,6,'#ffe8a6')}
 else{line(c,0,-6,0,-22,'#e1cf9d',1.7);poly(c,[[0,-22],[12,-18+(reduced?0:Math.sin(t*.005)*2)],[0,-14]],col)}
 text(c,done?'✓':treasure?'COFFRE':String(p.index+1),0,-31,col,12);
 }finally{c.restore()}}
function boatArt(c,b,t,reduced){c.save();try{c.translate(b.x,b.y);c.rotate(b.angle);
 if(b.speed>3){for(let i=0;i<4;i++){let x=-22-i*10+(reduced?0:Math.sin(t*.008+i)*2);line(c,x,-5-i*2,x-9,-10-i*2,'#d6f1e58a',1.4);line(c,x,5+i*2,x-9,10+i*2,'#d6f1e58a',1.4)}}
 ellipse(c,-2,3,26,13,'#0c394f80');poly(c,[[26,0],[12,-12],[-16,-12],[-25,-5],[-25,5],[-16,12],[12,12]],grad(c,0,-12,0,12,'#e2bd82','#a7774d','#71513a'),'#f0d7a3',1.5);
 for(let i=-14;i<=15;i+=7)line(c,i,-9,i,9,'#795f45',.65);
 line(c,-1,-11,-1,11,'#55483b',2);if(b.sail||b.speed>2){let f=reduced?0:Math.sin(t*.004)*2;poly(c,[[-5,-18],[9+f,0],[-5,18],[-9,0]],grad(c,-9,-18,9,18,'#fff2d6','#d7c7a2','#f6e5bb'),'#9f8c67');line(c,-5,-18,-5,18,'#7c6649',1.1)}else{line(c,-5,-12,-5,12,'#e7d4ac',5)}
 rect(c,-20,-6,8,8,'#b9966b');rect(c,-19,-5,6,6,'#d6b87d');
 }finally{c.restore()}}
export function drawVoyage(c,b,state,t,reduced=false){let s=charts[b.stage],n=prefix(state,b.stage);c.save();try{
 for(let i=0;i<30;i++){let x=(i*173+(reduced?0:t*.008))%960,y=65+i*47%400;if(navigable(b.stage,x,y))line(c,x,y,x+9+i%9,y,'#bce9dd55',1)}
 let prev=b;for(let p of b.route){line(c,prev.x,prev.y,p.x,p.y,'#f5dfa380',1.5);ellipse(c,p.x,p.y,3,3,'#f5dfa3');prev=p}
 for(let i=0;i<5;i++)dock(c,port(b.stage,i),i===n,i<n,b.stage===2&&i===4,t,reduced);
 boatArt(c,b,t,reduced);
 rect(c,0,0,W,48,'#153343f2');line(c,0,47,W,47,'#ecd39f70');
 text(c,s.name.toUpperCase(),230,29,s.accent,15);text(c,'ESCALES '+n+' / 5',545,29,'#eaf6e0',14);
 text(c,b.sail?'VOILE HAUTE':'VOILE BASSE',795,29,'#ead7ad',13);if(nearPort(b,state))text(c,'ESCALE POSSIBLE',480,468,'#fff0bb',16);
 }finally{c.restore()}}
export function attachCargo(root,total,onSelect){
 let selected=new Set();let wrap=document.createElement('section');wrap.className='cargo-workshop';
 let title=document.createElement('div');title.className='cargo-label';title.textContent='Entrepôt du quai';
 let yard=document.createElement('div');yard.className='cargo-yard';
 let hold=document.createElement('div');hold.className='cargo-hold';
 let heading=document.createElement('div');heading.className='cargo-label';heading.textContent='Cale du navire';
 let count=document.createElement('output');count.className='cargo-count';count.setAttribute('aria-live','polite');
 let reset=document.createElement('button');reset.type='button';reset.textContent='Décharger tout';
 function render(focus){yard.replaceChildren();hold.replaceChildren();
 for(let i=0;i<total;i++){let b=document.createElement('button');b.type='button';b.className='cargo-crate';b.dataset.crate=String(i);b.textContent=String(i+1);let loaded=selected.has(i);b.setAttribute('aria-label',(loaded?'Décharger':'Charger')+' la caisse '+(i+1));b.onclick=()=>{loaded?selected.delete(i):selected.add(i);render(i);onSelect(new Set(selected))};(loaded?hold:yard).append(b)}
 count.textContent=selected.size+' / '+total+' caisses chargées';reset.disabled=!selected.size;if(focus!==undefined)wrap.querySelector('[data-crate="'+focus+'"]')?.focus()}
 reset.onclick=()=>{selected.clear();render();onSelect(new Set())};wrap.append(title,yard,heading,hold,count,reset);root.append(wrap);render();return{get count(){return selected.size}}
}
