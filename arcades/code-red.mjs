/* Code Rouge: programmable maintenance robot, 3 sectors, 5 security gates each.
 * The existing executeRobot function remains the source of grading. */
export const sectors=Object.freeze([
 {name:'Sas de sécurité',accent:'#8edce9',wall:'#354c61',bg:'#142638',label:'CONTRÔLE DES ACCÈS'},
 {name:'Salle des serveurs',accent:'#a6e8ac',wall:'#364f50',bg:'#152c35',label:'RÉSEAU INTERNE'},
 {name:'Noyau central',accent:'#f2a4d5',wall:'#504362',bg:'#251e39',label:'RÉACTEUR'}
]);
export const moves=Object.freeze({U:[0,-1],D:[0,1],L:[-1,0],R:[1,0]});
export const names=Object.freeze({U:'Haut',D:'Bas',L:'Gauche',R:'Droite'});
export function prefix(state,stage){let i=0;while(i<5&&state.passed.includes(stage+':'+i))i++;return i}
export function firstSector(state){return [0,1,2].find(i=>prefix(state,i)<5)??2}
export function expandBlocks(blocks){let out=[];for(let b of blocks){if(!Object.hasOwn(moves,b.dir)||!Number.isInteger(b.count)||b.count<1||b.count>9||out.length+b.count>40)return null;for(let i=0;i<b.count;i++)out.push(b.dir)}return out}
export function appendBlock(blocks,dir,count){let next=[...blocks,{dir,count}];return expandBlocks(next)===null?blocks:next}
export function inspectStep(stage,commands){
 let [x,y]=stage.start,path=[[x,y]],fault=null;
 for(let [index,dir] of commands.entries()){let d=moves[dir];if(!Object.hasOwn(moves,dir)){fault={index,kind:'instruction',x,y};break}
 let X=x+d[0],Y=y+d[1];
 if(X<0||X>4||Y<0||Y>4){fault={index,kind:'bord',x:X,y:Y};break}
 if(stage.walls.some(p=>p[0]===X&&p[1]===Y)){fault={index,kind:'mur',x:X,y:Y};break}
 x=X;y=Y;path.push([x,y])}
 return{ok:!fault&&x===stage.goal[0]&&y===stage.goal[1],path,fault}
}
export function createRun(stage,state){let n=prefix(state,stage);return {stage,from:n,to:n,started:0,walking:false}}
export function advanceRun(run,state,t){let n=prefix(state,run.stage);if(n<=run.to)return false;run.from=run.to;run.to=n;run.started=t;run.walking=true;return true}
export function runPosition(run,t,reduced=false){let p=run.walking&&!reduced?Math.max(0,Math.min(1,(t-run.started)/750)):1;return 90+142*(run.from+(run.to-run.from)*p)}
function rect(c,x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
function line(c,x,y,X,Y,f,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=f;c.lineWidth=w;c.lineCap='round';c.stroke()}
function ellipse(c,x,y,rx,ry,f,s=null,w=1){c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke()}}
function poly(c,p,f,s=null,w=1){c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke()}}
function grad(c,x,y,X,Y,...v){let g=c.createLinearGradient(x,y,X,Y);v.forEach((s,i)=>g.addColorStop(i/(v.length-1),s));return g}
function glow(c,x,y,r,col){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col+'99');g.addColorStop(1,col+'00');ellipse(c,x,y,r,r,g)}
function text(c,s,x,y,color='#e8f4ec',size=13){c.fillStyle=color;c.font='bold '+size+'px system-ui';c.textAlign='center';c.fillText(s,x,y)}
export function drawBot(c,x,y,scale,t,reduced=false,accent='#8edce9',moving=false){c.save();try{
 c.translate(x,y);c.scale(scale,scale);ellipse(c,0,0,23,7,'#08162299');
 const b=reduced||!moving?0:Math.sin(t*.015)*1.5;c.translate(0,b);
 for(let side of [-1,1]){rect(c,side*15-5,-24,10,23,grad(c,side*15-5,0,side*15+5,0,'#1b2b3f','#7796a7','#34475c'));for(let i=0;i<4;i++)line(c,side*15-4,-20+i*5,side*15+4,-20+i*5,'#b3c9cc88',1)}
 poly(c,[[-16,-32],[16,-32],[21,-21],[16,-7],[-16,-7],[-21,-21]],grad(c,-20,-32,20,-7,'#cfdee0','#7696a6','#34445d'),'#a3c8d0');
 rect(c,-8,-24,16,10,'#203346');glow(c,0,-19,10,accent);rect(c,-5,-22,10,6,accent);
 poly(c,[[-13,-49],[12,-49],[16,-44],[16,-33],[-16,-33],[-16,-44]],grad(c,-15,-49,15,-32,'#d7e5df','#789eac','#526279'),'#c8dadd');
 rect(c,-11,-44,22,8,'#162a3e');for(let x of [-6,6]){glow(c,x,-40,8,accent);rect(c,x-2,-42,4,4,accent)}line(c,8,-49,12,-56,'#acbdc6',1.8);ellipse(c,12,-57,2,2,accent);
 }finally{c.restore()}}
export function paintBase(c,stage){const s=sectors[stage];c.save();try{
 rect(c,0,0,960,480,grad(c,0,0,960,480,'#0e1728',s.bg,'#101c31'));
 // Tall ribbed industrial wall, bevelled floor and recessed machinery.
 for(let i=0;i<8;i++){let x=i*120;rect(c,x+3,64,114,126,grad(c,x,64,x+120,190,'#536579',s.wall,'#1a2636'));rect(c,x+9,72,100,110,'#101f2d');for(let j=0;j<6;j++){let y=84+j*14;rect(c,x+15,y,88,9,grad(c,x+15,y,x+103,y,'#2d4252','#5c7883','#253643'));rect(c,x+22+(j%3)*16,y+2,8,3,s.accent+'bb')}}
 poly(c,[[0,190],[960,190],[960,480],[0,480]],grad(c,0,190,0,480,'#304250','#172635','#0f2030'));
 for(let y=210;y<480;y+=42)line(c,0,y,960,y,'#9dbbc522',1);
 for(let x=-480;x<1440;x+=110)line(c,480+(x-480)*.56,190,x,480,'#9dbbc522',1);
 rect(c,0,258,960,103,'#122434');line(c,0,258,960,258,'#b4d0d050',2);line(c,0,361,960,361,'#b4d0d050',2);
 for(let i=0;i<44;i++){let x=i*23;poly(c,[[x,350],[x+10,350],[x+1,360],[x-9,360]],'#bd9c6244')}
 for(let i=0;i<5;i++){let x=160+i*142;rect(c,x-13,192,26,174,grad(c,x-13,192,x+13,192,'#263949','#9aabb5','#3a4b60'));rect(c,x-20,192,40,9,'#a8b6b9');rect(c,x-20,357,40,9,'#556a79');rect(c,x-8,207,16,24,'#1d3345')}
 // Reactor at the end of the corridor.
 rect(c,854,96,82,92,'#263d52');ellipse(c,895,137,30,30,'#152a3a',s.accent+'88',3);ellipse(c,895,137,19,19,'#41596b',s.accent,1.3);
 }finally{c.restore()}}
export function drawBase(c,run,state,t,reduced=false){let s=sectors[run.stage],n=prefix(state,run.stage);c.save();try{
 for(let i=0;i<5;i++){let x=160+i*142,opened=i<n,col=opened?'#9ae6b2':i===n?s.accent:'#ee899a';
 rect(c,x-8,211,16,9,col);glow(c,x,215,22,col);
 if(!opened){for(let j=0;j<5;j++){let y=241+j*23;line(c,x-4,y,x+4,y,'#e56d8e',2);glow(c,x,y,14,'#e56d8e')}rect(c,x-7,235,14,114,'#e7688b22');line(c,x,238,x,346,'#f5a1b9',2)}
 else{rect(c,x-7,239,14,16,'#92d7b3');rect(c,x-7,333,14,16,'#92d7b3')}
 text(c,opened?'OUVERT':'SAS '+(i+1),x,386,col,12);
 }
 if(n<5){let x=160+n*142,p=reduced?0:Math.sin(t*.005)*3;glow(c,x,238,30,s.accent);poly(c,[[x,224+p],[x+6,234+p],[x,242+p],[x-6,234+p]],s.accent)}
 drawBot(c,runPosition(run,t,reduced),318,1.15,t,reduced,s.accent,run.walking&&t-run.started<750);
 glow(c,895,137,32,s.accent);ellipse(c,895,137,9+(reduced?0:Math.sin(t*.003)*2),9+(reduced?0:Math.sin(t*.003)*2),s.accent);
 rect(c,0,0,960,48,'#0c1828f5');line(c,0,47,960,47,s.accent+'66');
 text(c,'CODE ROUGE',120,29,s.accent,16);text(c,s.label,480,29,'#e0e9eb',15);text(c,'SAS '+n+' / 5',810,29,'#e0e9eb',15);
 }finally{c.restore()}}
export function drawGrid(c,q,at,path=[],fault=null,t=0,reduced=false,stage=0){const s=sectors[stage];c.save();try{
 rect(c,0,0,420,420,grad(c,0,0,420,420,'#112233',s.bg));
 for(let y=0;y<5;y++)for(let x=0;x<5;x++){let X=20+x*76,Y=20+y*76,wall=q.walls.some(p=>p[0]===x&&p[1]===y),goal=q.goal[0]===x&&q.goal[1]===y;
 rect(c,X,Y,70,70,grad(c,X,Y,X+70,Y+70,wall?'#556273':goal?'#365d56':'#304756',wall?'#253045':goal?'#24443f':'#203243'));
 if(wall){for(let i=0;i<5;i++)line(c,X+8,Y+12+i*11,X+62,Y+12+i*11,'#8097a555',2);rect(c,X+4,Y+4,62,4,'#a3b4ba55')}
 else{line(c,X+5,Y+5,X+65,Y+5,'#c6e2d322',1);if(goal){glow(c,X+35,Y+35,30,s.accent);ellipse(c,X+35,Y+35,22,22,null,s.accent,2);rect(c,X+25,Y+22,20,25,'#173044');rect(c,X+28,Y+25,14,10,s.accent);text(c,'BUT',X+35,Y+61,s.accent,11)}}
 }
 for(let i=1;i<path.length;i++){let a=path[i-1],b=path[i];line(c,55+a[0]*76,55+a[1]*76,55+b[0]*76,55+b[1]*76,s.accent+'70',3)}
 if(fault&&fault.x>=0&&fault.x<5&&fault.y>=0&&fault.y<5){let x=55+fault.x*76,y=55+fault.y*76;glow(c,x,y,35,'#f29a9b');line(c,x-11,y-11,x+11,y+11,'#ffd3cb',3);line(c,x+11,y-11,x-11,y+11,'#ffd3cb',3)}
 drawBot(c,55+at[0]*76,79+at[1]*76,.9,t,reduced,s.accent,false);
 }finally{c.restore()}}
export function attachProgram(root,q,stage,onCommands){
 const make=(tag,cls,txt)=>{let e=document.createElement(tag);if(cls)e.className=cls;if(txt)e.textContent=txt;return e};
 let blocks=[],at=q.start,trace=[],fault=null,locked=false;
 const layout=make('section','code-workshop'),cv=make('canvas','code-grid');cv.width=cv.height=840;cv.setAttribute('role','img');cv.setAttribute('aria-label','Grille 5 par 5. Départ : colonne '+(q.start[0]+1)+', ligne '+(q.start[1]+1)+'. But : colonne '+(q.goal[0]+1)+', ligne '+(q.goal[1]+1)+'. Murs : '+q.walls.map(p=>'colonne '+(p[0]+1)+', ligne '+(p[1]+1)).join(' ; '));
 const panel=make('div','code-panel'),h=make('h3',null,'Programme du robot'),program=make('div','code-blocks'),count=make('output','code-count');count.setAttribute('aria-live','polite');
 const row=make('div','code-repeat'),label=make('label',null,'Répéter '),sel=make('select');sel.setAttribute('aria-label','Nombre de répétitions');for(let i=1;i<=9;i++){let o=make('option',null,String(i));o.value=String(i);sel.append(o)}label.append(sel,document.createTextNode(' fois'));row.append(label);
 const buttons=make('div','code-directions'),tools=make('div','code-tools'),status=make('p','code-result');status.setAttribute('role','status');
 function button(label,fn,host){let b=make('button',null,label);b.type='button';b.onclick=()=>{if(!locked)fn()};host.append(b);return b}
 for(let dir of ['U','L','D','R'])button(({U:'↑',L:'←',D:'↓',R:'→'}[dir])+' '+names[dir],()=>{let next=appendBlock(blocks,dir,Number(sel.value));if(next===blocks){status.textContent='Limite : 40 déplacements.';return}blocks=next;edited()},buttons);
 button('Effacer le dernier bloc',()=>{blocks.pop();edited()},tools);button('Vider',()=>{blocks=[];edited()},tools);
 function draw(){let c=cv.getContext('2d');c.save();c.scale(2,2);drawGrid(c,q,at,trace,fault,0,true,stage);c.restore()}
 function edited(){at=q.start;trace=[];fault=null;status.textContent='';render();onCommands(expandBlocks(blocks))}
 function render(){program.replaceChildren();if(!blocks.length)program.append(make('p','code-empty','Ajoute tes instructions ici.'));for(let [i,b] of blocks.entries()){let p=make('div','code-block',i+1+' · '+(b.count>1?'Répéter '+b.count+' fois : ':'')+names[b.dir]);program.append(p)}count.textContent=expandBlocks(blocks).length+' / 40 déplacements';draw()}
 panel.append(h,program,row,buttons,tools,count,status);layout.append(cv,panel);root.append(layout);render();
 return{lock(v){locked=v;for(let e of layout.querySelectorAll('button,select'))e.disabled=v},frame(p,history){at=p;trace=history;fault=null;draw()},result(r){fault=r.fault;status.textContent=r.ok?'Terminal atteint.':r.fault?'Arrêt à l’instruction '+(r.fault.index+1)+' : '+(r.fault.kind==='mur'?'obstacle.':r.fault.kind==='bord'?'sortie de la grille.':'instruction inconnue.'):'Le robot n’est pas arrivé au terminal.';draw()}};
}
