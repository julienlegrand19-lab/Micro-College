/* Valombre — collect ingredients, prepare mixtures and restore the town.
 * No answers are embedded in controls. Scoring uses the original question bank. */
export const ingredients=Object.freeze([
 Object.freeze({id:'poudre-lune',mission:'boutique',name:'Poudre de lune',x:221,y:354,color:'#e6d9fc'}),
 Object.freeze({id:'braise-forge',mission:'forge',name:'Braise de forge',x:433,y:282,color:'#ffb36c'}),
 Object.freeze({id:'essence-sylve',mission:'foret',name:'Essence de sylve',x:836,y:316,color:'#a5efba'})
]);
export function cleanIngredients(s){const legacy=s?.done?.includes('laboratoire')||s?.passed?.some(k=>k.startsWith('laboratoire:'));return ingredients.filter(v=>s?.done?.includes(v.mission)&&(legacy||s?.ingredients?.includes(v.id))).map(v=>v.id)}
export function pickups(s){const owned=cleanIngredients(s);return ingredients.filter(v=>s?.done?.includes(v.mission)&&!owned.includes(v.id))}
export function collectIngredient(s,id){if(!pickups(s).some(v=>v.id===id))return false;s.ingredients=[...cleanIngredients(s),id];return true}
export function laboratoryReady(s){return cleanIngredients(s).length===ingredients.length}
export function progress(s,id){return Array.isArray(s?.passed)?s.passed.filter(k=>k.startsWith(id+':')).length:0}
export const stationKinds=Object.freeze({boutique:{title:'Le comptoir des cristaux',instruction:'Ajuste le solde de la réserve. Les cristaux positifs entrent ; les cristaux négatifs représentent les dettes.',kind:'crystals'},forge:{title:'Le régulateur de la forge',instruction:'Règle la valeur du cadran pour calibrer le mécanisme.',kind:'temperature'},foret:{title:'La lanterne des runes',instruction:'Tourne le cadran jusqu’au nombre signé qui déverrouillera la lanterne.',kind:'rune'},laboratoire:{title:'Le chaudron de transmutation',instruction:'Compose une dose de magie positive ou négative ; confirme seulement lorsque le résultat de la recette est prêt.',kind:'potion'},golem:{title:'Le sceau de neutralisation',instruction:'Prépare une charge signée pour désactiver une protection du golem.',kind:'spell'},secret:{title:'La rune d’Émeraude',instruction:'Ajuste la rune pour libérer le familier.',kind:'rune'}});
export function adjustValue(value,delta){let n=Number.isFinite(value)?value:0;if(![-10,-5,-1,1,5,10].includes(delta))return n;return Math.max(-99,Math.min(99,n+delta))}
export function parseValue(s){if(typeof s!=='string'||!/^\s*[+-]?\d+\s*$/.test(s))return null;let n=Number(s);return Number.isSafeInteger(n)&&Math.abs(n)<=99?n:null}
function line(c,x,y,X,Y,col,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.stroke()}
function rect(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
function poly(c,p,col,stroke){c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=col;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=1.1;c.stroke()}}
function ellipse(c,x,y,rx,ry,col,stroke=null,w=1){c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=col;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke()}}
function grad(c,x,y,X,Y,...v){const g=c.createLinearGradient(x,y,X,Y);v.forEach((s,i)=>g.addColorStop(i/(v.length-1),s));return g}
function halo(c,x,y,r,col){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col+'a0');g.addColorStop(.4,col+'40');g.addColorStop(1,col+'00');ellipse(c,x,y,r,r,g)}
function text(c,s,x,y,col='#e9e9cd',size=13){c.fillStyle=col;c.font='bold '+size+'px system-ui';c.textAlign='center';c.fillText(s,x,y)}
function crystal(c,x,y,size,col){poly(c,[[x,y-size],[x+size*.7,y],[x,y+size*.6],[x-size*.7,y]],col,'#e1ead5');poly(c,[[x,y-size],[x,y+size*.6],[x-size*.7,y]],'#152b4155');line(c,x,y-size,x,y+size*.6,'#ebf2da88',.8)}
export function paintStation(c,kind,value,n,success=false){c.save();try{
 const neg=value!==null&&value<0,accent=success?'#a1f2c3':neg?'#c5a5f2':'#82e4b7',v=value??0;
 rect(c,0,0,720,240,grad(c,0,0,720,240,'#132b33','#29443b','#101f2c'));halo(c,360,122,130,accent);for(let i=0;i<5;i++){let x=316+i*22;crystal(c,x,20,6,i<n?'#e7d99a':'#506a66')}
 ellipse(c,360,213,162,20,'#08192188');rect(c,175,205,370,9,grad(c,175,0,545,0,'#705a42','#c5a879','#68543b'));
 if(kind==='crystals'){for(let i=0;i<2;i++){let x=245+i*230;rect(c,x-71,98,142,88,'#4e493e');rect(c,x-67,102,134,80,'#8e7757');rect(c,x-67,102,134,12,'#b49a6c');text(c,i?'DETTES −':'RÉSERVE +',x,95,'#eddbad',14);let total=i?Math.max(0,-v):Math.max(0,v);for(let j=0;j<Math.min(20,total);j++)crystal(c,x-48+j%7*16,126+Math.floor(j/7)*20,8,i?'#c6a9ec':'#8de1ba');text(c,String(total),x,201,'#f0e2ba',15)}line(c,360,62,360,185,'#a6ab8d55',2)}
 else if(kind==='temperature'){rect(c,300,42,120,155,'#354d4f');rect(c,324,52,72,131,'#1c303c');rect(c,353,61,14,103,'#b9cbc7');let y=61+103*(99-Math.max(-99,Math.min(99,v)))/198;rect(c,355,y,10,164-y,accent);ellipse(c,360,170,15,15,accent,'#d7e7d4');for(let i=0;i<=6;i++){let Y=62+i*16.5;line(c,375,Y,386,Y,'#d2d7b6',1);text(c,String(99-i*33),410,Y+3,'#e3dbba',9)}for(let i=0;i<4;i++){let x=226+i*15;poly(c,[[x,192],[x-8,165],[x+3,141-Math.max(0,v)*.38],[x+11,167],[x+8,192]],accent)}text(c,'RÉGULATEUR',360,40,'#eee3ba',15)}
 else if(kind==='potion'){ellipse(c,360,93,106,32,'#c7c7a2');poly(c,[[254,92],[270,165],[305,199],[415,199],[450,165],[466,92]],grad(c,254,0,466,0,'#344e51','#74877e','#253d48'),'#bdc9a7');ellipse(c,360,92,103,30,'#354f4e','#cad0a7',2);ellipse(c,360,91,93,23,grad(c,280,75,440,107,neg?'#66549b':'#316e61',accent),accent);for(let i=0;i<Math.min(18,Math.abs(v));i++){let x=285+(i*29)%150,y=92-(i*17)%47;ellipse(c,x,y,2+i%4,2+i%4,accent)}for(let i=0;i<3;i++){let x=194+i*28;rect(c,x-7,124,14,37,ingredients[i].color);ellipse(c,x,125,7,3,'#ebe2bd');rect(c,x-3,113,6,12,'#b6b28f')}text(c,'DISTILLATION',360,38,'#eee3ba',15)}
 else {let color=kind==='spell'?'#d7b4f5':'#e7d69e';ellipse(c,360,119,70,70,'#243b43',color,2);ellipse(c,360,119,58,58,'#172a38',accent,1.3);for(let i=0;i<12;i++){let a=i*Math.PI/6;line(c,360+Math.cos(a)*53,119+Math.sin(a)*53,360+Math.cos(a)*65,119+Math.sin(a)*65,color,1.2)}let a=(v/99)*Math.PI*1.35-Math.PI/2;line(c,360,119,360+Math.cos(a)*48,119+Math.sin(a)*48,accent,3);crystal(c,360,119,15,accent);text(c,kind==='spell'?'CHARGE DU SORT':'CADRAN RUNIQUE',360,38,'#eee3ba',15)}
 text(c,value===null?'VALEUR À RÉGLER':(value>0?'+':'')+String(value),360,233,accent,15);
 }finally{c.restore()}}
function make(tag,cls,txt){let e=document.createElement(tag);if(cls)e.className=cls;if(txt)e.textContent=txt;return e}
export function attachStation(root,id,input,n){const spec=stationKinds[id];root.replaceChildren();let wrap=make('section','alchemy-station'),title=make('h3','alchemy-station-title',spec.title),note=make('p','alchemy-station-note',spec.instruction),cv=make('canvas','alchemy-station-art');cv.width=720;cv.height=240;cv.setAttribute('aria-hidden','true');let controls=make('div','alchemy-station-controls'),readout=make('output','alchemy-readout','Valeur à régler');readout.setAttribute('aria-live','polite');let locked=false,success=false;
 function value(){return parseValue(input.value)}
 function draw(){let v=value();readout.textContent=v===null?'Valeur à régler':(v>0?'+':'')+v;paintStation(cv.getContext('2d'),spec.kind,v,n,success)}
 function set(v){if(locked)return;input.value=String(v);draw()}
 const buttons=[];const button=(txt,fn)=>{let b=make('button','alchemy-dose',txt);b.type='button';b.onclick=fn;controls.append(b);buttons.push(b)};
 if(spec.kind==='temperature'){let label=make('label','alchemy-range-label','Régler le cadran');let slider=make('input','alchemy-range');slider.type='range';slider.min='-99';slider.max='99';slider.step='1';slider.value='0';slider.oninput=()=>set(Number(slider.value));label.append(slider);controls.append(label);buttons.push(slider);button('0',()=>set(0));input.oninput=()=>{let v=value();if(v!==null)slider.value=String(v);draw()}}
 else {const labels=spec.kind==='potion'?['−10 · Ombre','−5 · Ombre','−1 · Ombre','+1 · Lumière','+5 · Lumière','+10 · Lumière']:['−10','−5','−1','+1','+5','+10'];[-10,-5,-1,1,5,10].forEach((d,i)=>button(labels[i],()=>set(adjustValue(value(),d))));button('Réinitialiser',()=>{if(!locked){input.value='';draw()}});button('0',()=>set(0));input.oninput=draw}
 wrap.append(title,note,cv,controls,readout);root.append(wrap);draw();return {finish(){success=true;locked=true;n++;buttons.forEach(b=>b.disabled=true);draw();wrap.classList.add('alchemy-success')},dispose(){input.oninput=null}};
}
export function drawAlchemyWorld(c,s,t,reduced=false){c.save();try{
 for(let q of pickups(s)){let u=reduced?0:Math.sin(t*.004+q.x)*3;halo(c,q.x,q.y-15,28,q.color);ellipse(c,q.x,q.y+2,13,5,'#162b3699');crystal(c,q.x,q.y-16+u,10,q.color);text(c,q.name,q.x,q.y+16,'#f7edce',11)}
 // Five forge flames, five restored lanterns, five seals around the golem.
 for(let i=0;i<5;i++){let x=350+i*19,y=208,lit=i<progress(s,'forge');if(lit){halo(c,x,y-10,15,'#ffb56e');poly(c,[[x-5,y],[x-7,y-9],[x,y-20+(reduced?0:Math.sin(t*.009+i)*3)],[x+6,y-9],[x+5,y]],'#ffca83')}else crystal(c,x,y-4,5,'#83aab4')}
 for(let i=0;i<5;i++){let x=745+i*26,y=238,lit=i<progress(s,'foret');line(c,x,y,x,y-22,'#685841',2);rect(c,x-4,y-25,8,11,lit?'#e8dca1':'#3e5b55');if(lit)halo(c,x,y-20,20,'#f9d890')}
 for(let i=0;i<5;i++){let x=541+i*21,y=350,lit=i<progress(s,'laboratoire');ellipse(c,x,y,8,7,lit?'#a0e9b9':'#435c58','#c2b787');if(lit)halo(c,x,y,15,'#9dedb7')}
 for(let i=0;i<5;i++){let a=(i-2)*.4,x=787+Math.sin(a)*58,y=453+Math.cos(a)*25,active=i>=progress(s,'golem');if(active){halo(c,x,y,13,'#c9a4f6');crystal(c,x,y,6,'#be9be9')}else ellipse(c,x,y,4,3,'#7c9a80')}
 }finally{c.restore()}}
