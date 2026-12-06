/* Thalès: physical ascent and independent geometry instruments. */
export const levels=Object.freeze([
 {name:'La salle des proportions',accent:'#8de0d6',sky:['#2d5363','#a6c8c0'],stone:['#ddc6a0','#8c8778']},
 {name:'L’observatoire des ombres',accent:'#ffe3a3',sky:['#49768a','#e3c9a1'],stone:['#d9c199','#9c846d']},
 {name:'Le sommet des triangles',accent:'#c9d6f9',sky:['#3b466b','#b0b7cb'],stone:['#d3c8b3','#827e87']}
]);
export function prefix(state,stage){let i=0;while(i<5&&state.passed.includes(stage+':'+i))i++;return i}
export function firstLevel(state){return [0,1,2].find(i=>prefix(state,i)<5)??2}
export function landing(i){return {x:i%2?705:255,y:405-i*54}}
export function createClimber(stage,state){let n=prefix(state,stage);return {stage,from:n,to:n,started:0,moving:false}}
export function ascend(climber,state,t){let n=prefix(state,climber.stage);if(n<=climber.to)return false;climber.from=climber.to;climber.to=n;climber.started=t;climber.moving=true;return true}
export function position(climber,t,reduced=false){let a=landing(climber.from),b=landing(climber.to),u=climber.moving&&!reduced?Math.max(0,Math.min(1,(t-climber.started)/1100)):1;return{x:a.x+(b.x-a.x)*u,y:a.y+(b.y-a.y)*u,moving:u<1,face:b.x>=a.x?1:-1}}
export function canAscend(state,stage){return prefix(state,stage)===5}
export function model(q,v){let a={x:180,y:24},b={x:55,y:190},c={x:305,y:190},m={x:a.x+(b.x-a.x)*q.am/q.ab,y:a.y+(b.y-a.y)*q.am/q.ab},n={x:a.x+(c.x-a.x)*v/q.ac,y:a.y+(c.y-a.y)*v/q.ac};return{a,b,c,m,n}}
function rect(c,x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
function line(c,x,y,X,Y,f,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=f;c.lineWidth=w;c.lineCap='round';c.stroke()}
function ellipse(c,x,y,rx,ry,f,s=null,w=1){c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke()}}
function poly(c,p,f,s=null,w=1){c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke()}}
function grad(c,x,y,X,Y,...v){let g=c.createLinearGradient(x,y,X,Y);v.forEach((s,i)=>g.addColorStop(i/(v.length-1),s));return g}
function glow(c,x,y,r,col){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col+'99');g.addColorStop(1,col+'00');ellipse(c,x,y,r,r,g)}
function text(c,s,x,y,color='#f5ecd8',size=13){c.fillStyle=color;c.font='bold '+size+'px system-ui';c.textAlign='center';c.fillText(s,x,y)}
export function paintTower(c,stage){const s=levels[stage];c.save();try{
 rect(c,0,0,960,480,grad(c,0,0,0,480,...s.sky));ellipse(c,stage===1?145:818,95,34,34,'#fce5b8aa');
 for(let i=0;i<8;i++){let x=i*150-55,y=177+(i*47)%85;poly(c,[[x-90,480],[x,y],[x+110,y+70],[x+230,480]],i%2?'#849a95':'#6d8d89')}
 // Open tower cutaway, with distant landscape visible between masonry pillars.
 rect(c,115,48,730,414,grad(c,115,48,845,462,s.stone[1],'#bdad93',s.stone[1]));
 for(let i=0;i<7;i++){let x=136+i*104;rect(c,x,59,86,390,'#435962');for(let y=70;y<450;y+=67){rect(c,x+8,y,70,44,grad(c,x,y,x+70,y+44,'#758f92','#b9cac0'));line(c,x+43,y,x+43,y+44,'#516e73',2);line(c,x+8,y+22,x+78,y+22,'#516e73',2)}}
 for(let x of [115,824]){rect(c,x,48,21,414,grad(c,x,48,x+21,48,s.stone[0],s.stone[1]));for(let y=60;y<450;y+=27)line(c,x,y,x+21,y,'#786e62',.8)}
 for(let i=0;i<6;i++){let p=landing(i);rect(c,p.x-76,p.y,152,13,grad(c,p.x-76,p.y,p.x-76,p.y+13,s.stone[0],s.stone[1]));line(c,p.x-76,p.y,p.x+76,p.y,'#eee1bc',1.8);
 for(let x of [p.x-69,p.x+69]){rect(c,x-4,p.y-31,8,31,'#82755e');ellipse(c,x,p.y-31,5,3,'#e1c49b')}
 }
 text(c,'OBSERVATOIRE DE THALÈS',480,466,'#f3e7c7',12);
 }finally{c.restore()}}
function stair(c,a,b,open,col){let dy=b.y-a.y,dx=b.x-a.x;for(let i=0;i<15;i++){let u=i/15,x=a.x+dx*u,y=a.y+dy*u;if(open){rect(c,x-Math.abs(dx)/30,y,Math.abs(dx)/15+3,7,'#c7ab7b');line(c,x-Math.abs(dx)/30,y,x+Math.abs(dx)/30,y,'#eddbad',1.4)}else if(i%2===0){line(c,x-8,y,x+8,y,'#b7d5d240',1.2)}}if(open){line(c,a.x,a.y-26,b.x,b.y-26,'#d7c096',2);for(let i=0;i<6;i++){let u=i/5,x=a.x+dx*u,y=a.y+dy*u;line(c,x,y,x,y-26,'#a38c67',1.5)}}}
export function drawTower(c,climber,state,t,reduced=false){let s=levels[climber.stage],n=prefix(state,climber.stage);c.save();try{
 for(let i=0;i<5;i++){let a=landing(i),b=landing(i+1);stair(c,a,b,i<n,s.accent);let x=a.x+(i%2?-49:49),y=a.y-28,col=i<n?'#c3efbd':i===n?s.accent:'#b3aba1';rect(c,x-13,y-12,26,34,'#384b52');ellipse(c,x,y,12,12,null,col,1.4);line(c,x-8,y,x+8,y,col,1.6);line(c,x,y-8,x,y+8,col,1.6);if(i===n)glow(c,x,y,28,s.accent);text(c,i<n?'✓':String(i+1),x,y-19,col,11)}
 let p=landing(5);ellipse(c,p.x,p.y-25,24,24,null,s.accent,2);if(n===5)glow(c,p.x,p.y-25,50,s.accent);
 rect(c,0,0,960,48,'#182c3cf0');line(c,0,47,960,47,s.accent+'88');text(c,s.name.toUpperCase(),235,29,s.accent,16);text(c,'MÉCANISMES '+n+' / 5',680,29,'#f1e8d5',15);
 }finally{c.restore()}}
export function attachInstrument(root,q,onValue){
 let wrap=document.createElement('section');wrap.className='thales-workshop';
 let cv=document.createElement('canvas');cv.className='thales-instrument';cv.width=720;cv.height=470;cv.setAttribute('role','img');cv.setAttribute('aria-label','Triangle ABC et traverse MN réglable, schéma non à l’échelle.');
 let info=document.createElement('p');info.className='thales-measures';info.textContent='AM = '+q.am+' · AB = '+q.ab+' · AC = '+q.ac;
 let label=document.createElement('label');label.textContent='Longueur AN : ';let input=document.createElement('input');input.type='text';input.inputMode='decimal';input.maxLength=16;input.setAttribute('aria-label','Longueur AN');input.placeholder='À calculer';label.append(input);
 let tools=document.createElement('div');tools.className='thales-tools';let shown=null;
 function update(){let raw=input.value.trim().replace(',','.');let v=/^[0-9]+(?:[.][0-9]+)?$/.test(raw)?Number(raw):null;shown=Number.isFinite(v)&&v>0&&v<q.ac?v:null;onValue(shown);paint()}
 function paint(){let c=cv.getContext('2d');c.save();c.scale(2,2);rect(c,0,0,360,235,grad(c,0,0,360,235,'#15333f','#243e47'));for(let x=10;x<360;x+=20)line(c,x,0,x,235,'#a3d8d313',.6);for(let y=10;y<235;y+=20)line(c,0,y,360,y,'#a3d8d313',.6);
 let {a,b,c:d,m,n}=model(q,shown??q.ac*.52);poly(c,[[a.x,a.y],[b.x,b.y],[d.x,d.y]],'#324e5677','#e7d6ac',2);ellipse(c,m.x,m.y,4,4,'#e8c89a');if(shown!==null){ellipse(c,n.x,n.y,4,4,'#a5e5dd');line(c,m.x,m.y,n.x,n.y,'#a5e5dd',3);text(c,'N',n.x+13,n.y+5,'#c2f6ec',13)}else{text(c,'N à positionner',253,222,'#b4d2d3',11)}
 text(c,'A',a.x,a.y-8);text(c,'B',b.x-12,b.y+12);text(c,'C',d.x+12,d.y+12);text(c,'M',m.x-13,m.y,'#f5d6a5',13);c.restore()}
 // The numerical entry is mandatory; the schematic is not an angle gauge or answer oracle.
 input.addEventListener('input',update);tools.append(label);wrap.append(info,cv,tools);root.append(wrap);paint();
}
