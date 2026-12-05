/* V55.1 prototype — consequences of the existing twenty graded challenges.
 * Only enabled in free play; state is derived from existing validated answers. */
import {egyptPassable,egyptRoute,river} from '../dnb/temporal-egypt.mjs';
const ids=['atelier','rive','scribe','sanctuaire'];
export const acts=Object.freeze({
 atelier:['Le premier lot de pierres est livré.','Le second dallage est posé.','Le chantier prend forme.','Les dalles triangulaires sont installées.','Les cinq secteurs du chantier sont prêts.'],
 rive:['Le premier tablier est réparé.','Les traverses sont installées.','Les planches centrales sont posées.','Les dernières pièces sont assemblées.','Les deux ponts sont ouverts : traverse le Nil !'],
 scribe:['Une tablette des archives est restaurée.','Les mesures sont retrouvées.','Le registre des surfaces est complet.','Le plan du monument est reconstitué.','Les cinq archives révèlent le chemin du sanctuaire.'],
 sanctuaire:['Le premier verrou hydraulique est alimenté.','Le deuxième verrou s’allume.','Le troisième verrou s’allume.','Le quatrième verrou s’allume.','Le sceau s’ouvre : les archives du Nil sont sauvées !']
});
export function worldProgress(state){return Object.fromEntries(ids.map(id=>[id,Array.isArray(state?.passed)?Array.from({length:5},(_,i)=>id+':'+i).filter(k=>state.passed.includes(k)).length:0]));}
export function bridgeOpen(state){return state?.done?.includes('rive')===true}
export function nilPassable(x,y,state){return egyptPassable(x,y)&&(bridgeOpen(state)||x<=river.left-13);}
export function nilRoute(start,goal,radius,state){
 if(bridgeOpen(state))return egyptRoute(start,goal,radius);
 if(goal.x-radius>river.left-13||!nilPassable(start.x,start.y,state))return [];
 const hit=p=>Math.hypot(p.x-goal.x,p.y-goal.y)<=radius+1e-6;
 if(hit(start))return [];
 const clear=(a,b)=>{let n=Math.max(1,Math.ceil(Math.hypot(b.x-a.x,b.y-a.y)/4));for(let i=1;i<=n;i++)if(!nilPassable(a.x+(b.x-a.x)*i/n,a.y+(b.y-a.y)*i/n,state))return false;return true};
 if(!radius&&nilPassable(goal.x,goal.y,state)&&clear(start,goal))return [goal];
 let nodes=[start],parents=[-1],seen=new Set([start.x+','+start.y]),found=-1;
 for(let i=0;i<nodes.length;i++){let p=nodes[i];if(radius?hit(p):Math.hypot(p.x-goal.x,p.y-goal.y)<=15&&clear(p,goal)){found=i;break}for(let [dx,dy] of [[10,0],[-10,0],[0,10],[0,-10]]){let q={x:p.x+dx,y:p.y+dy},k=q.x+','+q.y;if(!seen.has(k)&&clear(p,q)){seen.add(k);nodes.push(q);parents.push(i)}}}
 if(found<0)return [];let raw=[];for(let i=found;i>0;i=parents[i])raw.push(nodes[i]);raw.reverse();if(!radius)raw.push(goal);let out=[],prev=start;for(let i=0;i<raw.length;){let j=raw.length-1;while(j>i&&!clear(prev,raw[j]))j--;out.push(raw[j]);prev=raw[j];i=j+1}return out
}
function line(c,x,y,X,Y,col,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.stroke()}
function rect(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
function poly(c,p,col,stroke){c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=col;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=.8;c.stroke()}}
function ellipse(c,x,y,rx,ry,col){c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=col;c.fill()}
function text(c,s,x,y,color='#ffe6b1'){c.font='bold 11px system-ui';c.textAlign='center';c.fillStyle='#192e36e8';let w=c.measureText(s).width+14;c.fillRect(x-w/2,y-13,w,18);c.fillStyle=color;c.fillText(s,x,y)}
function halo(c,x,y,r,col){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col+'99');g.addColorStop(1,col+'00');ellipse(c,x,y,r,r,g)}
export function drawNilConsequences(c,state,t,reduced=false){
 const n=worldProgress(state);c.save();try{
 // Visible construction board with five separately completed lots, on flat ground.
 const ox=190,oy=377;
 poly(c,[[ox-7,oy],[ox+130,oy],[ox+150,oy+36],[ox+13,oy+36]],'#9c7951','#88623e');
 for(let i=0;i<5;i++){let x=ox+i*26,done=i<n.atelier;poly(c,[[x,oy+2],[x+24,oy+2],[x+43,oy+33],[x+19,oy+33]],done?'#e7c994':'#b18c60',done?'#f8e2b4':'#8b6847');for(let j=1;j<=3;j++)line(c,x+j*6,oy+2,x+19+j*6,oy+33,done?'#b18f5d':'#88684466',.6);if(!done)line(c,x+3,oy+5,x+36,oy+30,'#795b40aa',.8)}
 text(c,'CHANTIER • '+n.atelier+'/5 lots',255,oy-6,n.atelier===5?'#b9edbf':'#ffe6b1');
 // The base art already contains bridges; paint each segment as repaired or missing.
 for(let [a,b] of river.crossings){const h=b-a,seg=h/5;for(let i=0;i<5;i++){let y=a+i*seg,done=i<n.rive;rect(c,431,y,98,seg-.3,done?'#ad8858':'#417d83');if(done){for(let yy=y+2;yy<y+seg;yy+=5){rect(c,432,yy,96,3,'#d7ad72');line(c,432,yy,528,yy,'#f0d4a0',.7)}}else{line(c,443,y+seg/2,511,y+seg/2,'#9cc7bd66',1);line(c,435,y+2,435,y+seg-1,'#674f3e',2);line(c,525,y+2,525,y+seg-1,'#674f3e',2)}}
 if(!bridgeOpen(state)){for(let x of [431,529]){rect(c,x-4,a-2,8,h+4,'#74543a');for(let y=a+2;y<b;y+=13)rect(c,x-9,y,18,4,'#d2ad71');line(c,x-7,a+2,x+7,b-2,'#b98d52',2)}text(c,'PONT FERMÉ • '+n.rive+'/5',480,a-7)}
 else{line(c,430,a,530,a,'#f0d1a0',2);line(c,430,b,530,b,'#79583b',2);text(c,'PASSAGE OUVERT',480,a-7,'#b7efce')}}
 // Archives: five tablets that become illuminated when recovered.
 for(let i=0;i<5;i++){let x=741+i*21,y=204,done=i<n.scribe;rect(c,x,y,17,28,done?'#f3d9a0':'#896e54');rect(c,x+1,y+1,15,4,done?'#d9b672':'#735c49');for(let k=0;k<4;k++)line(c,x+3,y+8+k*4,x+14,y+8+k*4,done?'#7b6648':'#5f503f',.7);if(done&&!reduced)halo(c,x+8,y+13,12,'#f5cb78')}
 text(c,'ARCHIVES • '+n.scribe+'/5',790,196);
 // Five locks on the forecourt, then a bright, open entrance.
 const complete=n.sanctuaire===5;rect(c,740,444,78,32,'#735d46');rect(c,744,448,70,25,complete?'#afcfad':'#394d51');
 for(let i=0;i<5;i++){let x=750+i*14;ellipse(c,x,460,4,5,i<n.sanctuaire?'#ffdf84':'#58666a');if(i<n.sanctuaire&&!reduced)halo(c,x,460,8+Math.sin(t*.003+i)*2,'#ffe19a')}
 if(complete){halo(c,779,460,40,'#f6dda0');text(c,'SCEAU OUVERT',779,439,'#baf3c5')}
 else text(c,'SCEAU • '+n.sanctuaire+'/5',779,439);
 }finally{c.restore()}}
