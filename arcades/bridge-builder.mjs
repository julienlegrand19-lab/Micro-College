/* Temple de Pythagore — construction de trois ponts, cinq éléments chacun.
 * The validated question bank is the single source of construction progress. */
export const sites=Object.freeze([
 {name:'Le pont de pierre',material:'stone',sky:['#416d85','#f3d9ac'],cliff:['#bc9471','#674f46'],accent:'#f2d3a0'},
 {name:'La passerelle suspendue',material:'wood',sky:['#527e91','#b6d4c3'],cliff:['#9ca68b','#586b61'],accent:'#efd1a1'},
 {name:'Le passage du sanctuaire',material:'temple',sky:['#45476c','#e3b2a1'],cliff:['#bd9b83','#635366'],accent:'#f3dba7'}
]);
export const START=145,END=818,LEFT=275,RIGHT=685,DECK=337;
export function built(state,stage){let i=0;while(i<5&&state.passed.includes(stage+':'+i))i++;return i}
export function firstSite(state){return [0,1,2].find(i=>built(state,i)<5)??2}
export function canCross(state,stage){return built(state,stage)===5}
export function passable(x,state,stage){return Number.isFinite(x)&&x>=55&&x<=905&&(x<=LEFT||x>=RIGHT||canCross(state,stage))}
export function beginCross(state,stage){return canCross(state,stage)?{stage,x:START,complete:false}:null}
export function stepCross(walk,dt,state){if(!walk||walk.complete||!canCross(state,walk.stage))return false;walk.x=Math.min(END,walk.x+225*Math.max(0,Math.min(.06,dt)));walk.complete=walk.x===END;return walk.complete}
export function lengthPreview(a,b,value){if(![a,b,value].every(Number.isFinite)||a<=0||b<=0||value<=0)return null;let scale=148/Math.max(a,b,value),x=70,y=172;return {x,y,A:[x,y],B:[x,y-a*scale],C:[x+b*scale,y],length:value*scale}}
function rect(c,x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
function poly(c,p,f,s=null){c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=f;c.fill();if(s){c.strokeStyle=s;c.lineWidth=1;c.stroke()}}
function line(c,x,y,X,Y,f,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=f;c.lineWidth=w;c.lineCap='round';c.stroke()}
function ellipse(c,x,y,rx,ry,f){c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=f;c.fill()}
function gradient(c,x,y,X,Y,...stops){let g=c.createLinearGradient(x,y,X,Y);stops.forEach((v,i)=>g.addColorStop(i/(stops.length-1),v));return g}
function text(c,s,x,y,color='#ffeac7',size=13){c.fillStyle=color;c.font='bold '+size+'px system-ui';c.textAlign='center';c.fillText(s,x,y)}
function halo(c,x,y,r,col){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col+'90');g.addColorStop(1,col+'00');ellipse(c,x,y,r,r,g)}
function column(c,x,y,h){rect(c,x-12,y-h,24,h,gradient(c,x-12,0,x+12,0,'#a5947b','#f2dcb2','#8c7967'));for(let i=-6;i<=6;i+=6)line(c,x+i,y-h+5,x+i,y-5,'#927d6066',.8);rect(c,x-17,y-h-5,34,6,'#dec6a0');rect(c,x-17,y-5,34,5,'#c7ab84')}
export function paintSite(c,stage){const b=sites[stage];c.save();try{
 rect(c,0,0,960,480,gradient(c,0,0,0,480,...b.sky));halo(c,735,66,120,'#fff0c7');ellipse(c,735,66,19,19,'#fff0c7');
 for(let i=0;i<9;i++){let x=i*125-30,y=108+(i*47)%63;poly(c,[[x-85,240],[x,y],[x+65,y+45],[x+140,240]],i%2?'#7b9394':'#9ca7a1')}
 poly(c,[[0,230],[130,190],[245,230],[370,205],[490,248],[630,203],[790,224],[960,185],[960,480],[0,480]],'#79877c');
 rect(c,270,270,420,210,gradient(c,270,270,690,480,'#536f78','#273e50'));poly(c,[[430,270],[485,270],[545,480],[355,480]],gradient(c,450,270,450,480,'#83bdbe','#478291'));
 for(let i=0;i<18;i++){let y=285+i*10,x=440-(y-270)*.27;line(c,x+8+(i*31)%45,y,x+44+(i*31)%45,y,'#b1d6ca55',1.2)}
 for(let side of [0,1]){let x=side?RIGHT:0,X=side?960:LEFT;poly(c,[[x,DECK],[X,DECK],[X,480],[x,480]],gradient(c,x,DECK,X,480,...b.cliff));for(let i=0;i<9;i++){let y=DECK+14+i*17;line(c,x,y,X,y+(i%3)*7,'#e1bd9766',1.3)}poly(c,[[x,DECK],[x+15,DECK-15],[X-15,DECK-15],[X,DECK]],'#dfc59c','#eed9b2');for(let i=0;i<7;i++){let X1=x+10+i*36;if(X1<X-4)line(c,X1,DECK-10,X1+9,DECK,'#a18b6e',.8)}}
 // Architecture on the banks, kept behind the horizontal walking lane.
 if(stage===2){for(let x of [740,775,810,845,880])column(c,x,DECK-18,82);poly(c,[[715,DECK-105],[810,DECK-160],[905,DECK-105]],'#e4cbab','#a98b71');rect(c,714,DECK-105,192,9,'#e8d2b2');}
 else {for(let x of [75,205,755,885]){column(c,x,DECK-17,54);rect(c,x-20,DECK-75,40,5,'#e0c49a')}}
 // Scaffolding and construction materials on left bank.
 for(let i=0;i<4;i++){let x=60+i*26;rect(c,x,DECK+10,20,12,'#97744d');rect(c,x+1,DECK+11,18,4,'#e1b780')}
 for(let x of [LEFT-9,RIGHT+9]){rect(c,x-8,DECK-70,16,70,'#91734f');rect(c,x-12,DECK-72,24,7,'#d7b78a')}
 text(c,b.name,480,32,b.accent,24);text(c,'CHANTIER DU CANYON',480,51,'#f6ead7',11);
 }finally{c.restore()}}
export function paintBridge(c,state,stage,t,reduced=false){let n=built(state,stage),b=sites[stage],w=(RIGHT-LEFT)/5;c.save();try{
 // Temporary ropes mark the gap, never a traversable surface.
 if(stage===1){for(let i=0;i<20;i++){let x=LEFT+i*(RIGHT-LEFT)/20,X=x+(RIGHT-LEFT)/20,y=DECK-68+34*Math.sin(Math.PI*i/20),Y=DECK-68+34*Math.sin(Math.PI*(i+1)/20);line(c,x,y,X,Y,'#e0c397',2);line(c,x,y,x,DECK-8,'#d4b98970',1)}}
 for(let i=0;i<5;i++){let x=LEFT+i*w,done=i<n;if(done){let col=stage===1?'#bd9869':'#d9bd92';rect(c,x,DECK-9,w+.4,16,col);rect(c,x,DECK+7,w+.4,7,'#8e7456');line(c,x,DECK-8,x+w,DECK-8,'#f5dfb3',1.5);
 for(let k=1;k<5;k++)line(c,x+k*w/5,DECK-8,x+k*w/5,DECK+7,'#8f7657',.8);
 if(stage!==1){poly(c,[[x+2,DECK+14],[x+w-2,DECK+14],[x+w*.82,DECK+28],[x+w*.5,DECK+18],[x+w*.18,DECK+28]],'#ac8d69','#6f5c48')}
 else {line(c,x+3,DECK+13,x+w-3,DECK+13,'#65503f',3);}}
 else {line(c,x+7,DECK,x+w-7,DECK,'#e3cf9b66',1);if(i===n){let u=reduced?0:Math.sin(t*.004)*2;halo(c,x+w/2,DECK-25+u,38,'#f6cf88');poly(c,[[x+w/2,DECK-39+u],[x+w/2+9,DECK-25+u],[x+w/2,DECK-15+u],[x+w/2-9,DECK-25+u]],'#f6d69d','#fff2d6')}}}
 if(n<5){for(let x of [LEFT-13,RIGHT+13]){rect(c,x-4,DECK-35,8,35,'#684d38');line(c,x-13,DECK-30,x+13,DECK-10,'#e0a36f',3)}text(c,'PASSAGE FERMÉ',480,DECK+60,'#fff0cd',14)}
 else {line(c,LEFT,DECK-9,RIGHT,DECK-9,'#bce3af',2);text(c,'PONT OUVERT',480,DECK+60,'#d5f5c5',14)}
 for(let i=0;i<5;i++){let x=420+i*30;ellipse(c,x,76,8,8,i<n?'#c3e6af':'#584c45');text(c,String(i+1),x,80,i<n?'#304638':'#e0d1b4',10)}
 text(c,n+' / 5 éléments assemblés',480,98,b.accent,12);
 }finally{c.restore()}}
export function attachBeam(root,q,onChoice){
 const cv=document.createElement('canvas');cv.width=720;cv.height=390;cv.className='beam-preview';cv.setAttribute('role','img');cv.setAttribute('aria-label','Triangle rectangle et poutre candidate, longueurs en mètres');
 let value=null;function draw(){let c=cv.getContext('2d');c.save();c.scale(2,2);rect(c,0,0,360,195,'#182c39');const p=lengthPreview(q.a,q.b,value??Math.max(q.a,q.b));let [x,y]=p.A,[bx,by]=p.B,[cx,cy]=p.C;poly(c,[p.A,p.B,p.C],'#39515a','#b9d1c9');line(c,x,by,x,y,'#ebd2a2',2);line(c,x,y,cx,cy,'#ebd2a2',2);line(c,x+9,y,x+9,y-9,'#f2e7cb');line(c,x+9,y-9,x,y-9,'#f2e7cb');text(c,String(q.a)+' m',x-24,(y+by)/2);text(c,String(q.b)+' m',(x+cx)/2,y+16);text(c,'A',x-8,y+12);text(c,'B',bx-8,by-6);text(c,'C',cx+9,cy+4);let len=value===null?0:p.length;rect(c,208,38,132,100,'#283e48');text(c,'POUTRE CHOISIE',274,54,'#e9d8b8',10);if(value!==null){let l=Math.min(112,len*.68);rect(c,218,76,l,14,'#bd9461');line(c,218,76,218+l,76,'#efca92',1.5);text(c,value+' m',274,113,'#f6dfaa',16)}else text(c,'À choisir',274,103);c.restore()}
 const wrap=document.createElement('div');wrap.className='pick beam-options';for(let v of q.opts){let b=document.createElement('button');b.type='button';b.textContent=v+' m';b.setAttribute('aria-pressed','false');b.onclick=()=>{value=v;onChoice(v);for(let z of wrap.children){z.classList.toggle('chosen',z===b);z.setAttribute('aria-pressed',String(z===b))}draw()};wrap.append(b)}root.append(cv,wrap);draw();
}
