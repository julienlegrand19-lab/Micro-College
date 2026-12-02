/* V2.2 physical puzzle previews: renderer independent values, no save mutation. */
export const mechanisms=Object.freeze([
 {id:'boulanger',npc:'pain',x:650,offset:65,label:'Corde de livraison',min:5,max:14,start:7,unit:'m'},
 {id:'corde',npc:'leon',x:1010,offset:65,label:'Tablette des carrés',min:0,max:196,start:0,unit:'carreaux'},
 {id:'cour',npc:'daphne',x:1210,offset:65,label:'Échelle du sanctuaire',min:1,max:9,start:3,unit:'unités'}
]);
export function mechanism(id){return mechanisms.find(m=>m.id===id)||null;}
export function mechanismValue(id,raw){
 const m=mechanism(id),s=String(raw).trim().replace(',','.');
 if(!m||!/^\d+(?:\.\d+)?$/.test(s))return null;
 const n=Number(s);return Number.isFinite(n)&&n>=m.min&&n<=m.max?n:null;
}
export function geometry(id,raw){
 const v=mechanismValue(id,raw);if(v===null)return null;
 if(id==='boulanger'){
  const ratio=v/10;
  return {value:v,a:[64,135],b:[64+144*ratio,135-108*ratio],target:[208,27],fits:v===10};
 }
 if(id==='cour'){
  const h=Math.sqrt(100-v*v);
  return {value:v,foot:[56+18*v,157],top:[56,157-18*h],target:[56,13],fits:v===6};
 }
 return {value:v,filled:Math.min(169,Math.floor(v)),overflow:v>169,fits:v===169};
}
export function comparisonOK(id,comparison){return id!=='corde'||comparison==='equal';}
export function apparatusAt(worldX,floorY,playerX){
 return mechanisms.find(m=>Math.abs(worldX-(m.x+m.offset))<=31&&floorY>=235&&floorY<=334&&Math.abs(playerX-m.x)<=75)||null;
}
export function paintMechanism(c,m,floor=320,done=false){
 const x=m.x+m.offset,y=floor;
 c.save();c.translate(x,y);
 const line=(a,b,color,w=2)=>{c.beginPath();c.moveTo(...a);c.lineTo(...b);c.strokeStyle=color;c.lineWidth=w;c.stroke()};
 const rect=(a,b,w,h,color)=>{c.fillStyle=color;c.fillRect(a,b,w,h)};
 c.beginPath();c.ellipse(0,0,29,6,0,0,Math.PI*2);c.fillStyle='#59483046';c.fill();
 if(m.id==='boulanger'){
  rect(-22,-29,44,28,'#a98255');rect(-19,-26,38,22,'#d4b68b');line([-17,-7],[17,-24],'#9c6941',3);
  for(const a of [-17,17]){line([a,-4],[a,-25],'#765236',4);}
 }else if(m.id==='corde'){
  rect(-21,-47,42,38,'#79543a');rect(-18,-44,36,32,'#dfc99e');
  for(let i=0;i<5;i++){line([-15+i*8,-42],[-15+i*8,-14],'#9b7955',.7);line([-15,-42+i*7],[15,-42+i*7],'#9b7955',.7);}
  line([-14,-9],[-18,0],'#77543a',4);line([14,-9],[18,0],'#77543a',4);
 }else{
  rect(-23,-58,7,58,'#b3a184');line([-15,-55],[17,-2],'#976638',4);line([-8,-55],[24,-2],'#976638',4);
  for(let i=1;i<7;i++)line([-15+i*4.5,-55+i*7.5],[-8+i*4.5,-55+i*7.5],'#d2ac70',2);
 }
 c.beginPath();c.arc(0,-69,5,0,Math.PI*2);c.fillStyle=done?'#8dccaa':'#f3d395';c.fill();c.restore();
}
export function paintPuzzle(c,id,value){
 const g=geometry(id,value);c.save();c.clearRect(0,0,320,180);c.fillStyle='#d9c39b';c.fillRect(0,0,320,180);
 const line=(a,b,color,w=2)=>{c.beginPath();c.moveTo(...a);c.lineTo(...b);c.strokeStyle=color;c.lineWidth=w;c.stroke()};
 const text=(s,x,y)=>{c.fillStyle='#28373c';c.font='bold 14px system-ui';c.fillText(s,x,y)};
 const peg=(x,y)=>{c.beginPath();c.arc(x,y,5,0,Math.PI*2);c.fillStyle='#755233';c.fill()};
 if(id==='boulanger'){
 c.fillStyle='#b9a17c';c.fillRect(64,27,144,108);c.strokeStyle='#726147';c.strokeRect(64,27,144,108);
 for(let i=1;i<8;i++)line([64+i*18,27],[64+i*18,135],'#9b896f',.55);
 for(let i=1;i<6;i++)line([64,27+i*18],[208,27+i*18],'#9b896f',.55);
 peg(64,135);peg(208,27);text('8 m',125,157);text('6 m',21,85);text('Arrivée',218,27);
 if(g){line(g.a,g.b,'#9b5531',4);peg(...g.b);text(g.value+' m',218,55);}
 }else if(id==='corde'){
 const ox=18,oy=16,k=11;
 for(let j=0;j<13;j++)for(let i=0;i<13;i++){const index=j*13+i;c.fillStyle=g&&index<g.filled?'#7d9d89':'#f2dfb6';c.fillRect(ox+i*k,oy+j*k,k-1,k-1);}
 text('13 × 13',185,32);text('5² + 12²',185,59);text('à comparer',185,81);
 if(g){text(g.value+' carreaux',185,125);if(g.overflow)text('Trop de carreaux',175,148);}
 }else if(id==='cour'){
 line([56,10],[56,157],'#766c59',7);line([56,157],[270,157],'#766c59',6);peg(56,13);text('8 unités',9,83);text('10 unités',190,35);
 if(g){line(g.foot,g.top,'#86532e',6);const dx=g.top[0]-g.foot[0],dy=g.top[1]-g.foot[1],norm=Math.hypot(dx,dy),nx=-dy/norm*5,ny=dx/norm*5;
 for(let i=1;i<10;i++){const u=i/10,x=g.foot[0]+u*dx,y=g.foot[1]+u*dy;line([x-nx,y-ny],[x+nx,y+ny],'#e1bd83',2);}
 text(g.value+' unités',75,175);}
 }
 c.restore();
}
