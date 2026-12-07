/* A21 — visual companions. No score, inventory, collision or network authority. */
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const profiles=Object.freeze({
 dragon:{name:'Émeraude',flying:true,color:'#67b986',light:'#b2e9a1',dark:'#285d54'},
 fox:{name:'Renard',flying:false,color:'#bb6c36',light:'#ffe0ad',dark:'#583c34'},
 wolf:{name:'Loup',flying:false,color:'#778b99',light:'#cbd8db',dark:'#394957'},
 phoenix:{name:'Phénix',flying:true,color:'#dd713c',light:'#ffe095',dark:'#923b38'},
 owl:{name:'Hibou',flying:true,color:'#9e7957',light:'#f0d7a5',dark:'#493b38'},
 golem:{name:'Golem',flying:false,color:'#718a84',light:'#bfdbbe',dark:'#3a504e'}
});
export const companionSpecies=Object.freeze(Object.keys(profiles));
export function companionProfile(id){return {...(profiles[id]||profiles.dragon)};}
export class CompanionMotion{
 constructor(){this.reset();}
 reset(){this.last=null;this.x=0;this.y=0;this.face=1;}
 sample({x,y,t,face=1,zone='',species='dragon',celebrate=false,reduced=false}){
  if(![x,y,t].every(Number.isFinite))return null;
  const p=companionProfile(species),dir=face<0?-1:1,tx=x-dir*32,ty=y-(p.flying?24:5);
  const old=this.last,reset=!old||old.zone!==zone||old.species!==species||t<old.t||t-old.t>250||Math.hypot(x-old.x,y-old.y)>100;
  const dt=reset?0:clamp(t-old.t,0,50);
  if(reset||reduced){this.x=tx;this.y=ty;}else{const a=1-Math.exp(-dt/145);this.x+=(tx-this.x)*a;this.y+=(ty-this.y)*a;}
  this.face=dir;this.last={x,y,t,zone,species};
  const moving=!reset&&Math.hypot(x-old.x,y-old.y)>.2;
  const phase=reduced?0:t/(moving?100:230);
  return {x:this.x,y:this.y,face:dir,phase,moving,celebrate:!!celebrate,reduced,species,
   bob:reduced?0:p.flying?Math.sin(phase)*2.5:Math.abs(Math.sin(phase))*Number(moving)*1.6,
   wing:reduced?0:Math.sin(phase*1.8)*.55,
   joy:reduced?0:celebrate?Math.max(0,Math.sin(t/95))*4:0};
 }
}
export function drawCompanion(c,frame,scale=1){
 if(!frame)return;const p=companionProfile(frame.species),{color,light,dark}=p,phase=frame.phase||0,wing=frame.wing||0;
 const E=(x,y,a,b,col,edge=dark)=>{c.beginPath();c.ellipse(x,y,a,b,0,0,Math.PI*2);c.fillStyle=col;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=.65;c.stroke();}};
 const P=(d,col,edge=dark,w=.65)=>{c.beginPath();for(const [op,...a] of d){if(op==='M')c.moveTo(...a);else if(op==='L')c.lineTo(...a);else if(op==='Q')c.quadraticCurveTo(...a);else c.closePath();}if(col){c.fillStyle=col;c.fill();}if(edge){c.strokeStyle=edge;c.lineWidth=w;c.lineJoin='round';c.lineCap='round';c.stroke();}};
 c.save();c.translate(frame.x,frame.y);c.scale(scale*(frame.face<0?-1:1),scale);
 E(0,6,12,2.4,'#10232d55',null);c.translate(0,-(frame.bob||0)-(frame.joy||0));
 const g=c.createLinearGradient(-9,-16,10,5);g.addColorStop(0,light);g.addColorStop(.5,color);g.addColorStop(1,dark);
 const blink=!frame.reduced&&Math.sin(phase*.37)>.995;
 const eye=(x,y)=>{if(blink)P([['M',x-1.6,y],['L',x+1.6,y]],null,dark,1);else{E(x,y,1.8,2.2,'#19252c',null);E(x+.5,y-.7,.55,.55,'#fff2d6',null);}};
 if(frame.species==='dragon'||frame.species==='phoenix'||frame.species==='owl'){
  for(const s of [-1,1]){c.save();c.translate(s*6,-7);c.rotate(s*wing);P([['M',0,2],['Q',s*9,-17,s*17,-14],['L',s*12,-5],['Q',s*9,2,0,2],['Z']],g);P([['M',s*2,-1],['L',s*12,-10]],null,light,.8);c.restore();}
  if(frame.species==='phoenix')P([['M',-7,1],['Q',-18,2,-23,-10],['Q',-18,10,-7,7],['Z']],light);
  else if(frame.species==='dragon')P([['M',-6,1],['Q',-20,8,-20,-2],['Q',-15,1,-7,-3],['Z']],g);
  E(0,0,9,7,g);E(3,-9,8,7,g);E(3,1,5,4,light,null);
  if(frame.species==='dragon'){P([['M',-3,-13],['L',-5,-21],['L',1,-15],['L',6,-15],['L',10,-21],['L',11,-13],['Z']],light);E(9,-6,5,3.8,g);eye(4,-10);E(11,-7,.6,.6,dark,null);}
  else if(frame.species==='phoenix'){P([['M',0,-15],['L',-2,-22],['L',6,-16],['Z']],light);P([['M',10,-10],['L',16,-7],['L',10,-5],['Z']],'#e9b55b');eye(5,-10);}
  else{E(0,-10,5,5,light);E(7,-10,5,5,light);eye(0,-10);eye(7,-10);P([['M',3,-7],['L',6,-7],['L',4.5,-3],['Z']],'#dcad6d');}
 }else if(frame.species==='golem'){
  for(const s of [-1,1]){const k=frame.moving?Math.sin(phase+s*Math.PI/2)*1.5:0;P([['M',s*4,-1],['L',s*9,-1],['L',s*9+k,6],['L',s*3+k,6],['Z']],g);E(s*10,-7+k,4,5,g);}
  P([['M',-8,-13],['L',8,-13],['L',10,1],['L',-10,1],['Z']],g);P([['M',-6,-23],['L',7,-23],['L',9,-13],['L',-8,-13],['Z']],g);E(0,-6,3,3,'#9de9ba');eye(-2,-18);eye(5,-18);
 }else{
  const fox=frame.species==='fox',tail=frame.reduced?0:Math.sin(phase)*2;
  P([['M',-7,-3],['Q',-20,-17+tail,-24,-8+tail],['Q',-22,5,-7,3],['Z']],g);if(fox)P([['M',-17,-12+tail],['Q',-24,-14+tail,-24,-8+tail],['Q',-24,-3,-19,0],['Z']],light);
  for(const s of [-1,1]){let k=frame.moving?Math.sin(phase+s*Math.PI/2)*3:0;P([['M',s*6,-3],['L',s*6+3,-2],['L',s*6+3+k,6],['L',s*6-1+k,6],['Z']],g);}
  E(0,-4,12,7,g);E(9,-11,7,7,g);P([['M',3,-15],['L',2,-23],['L',8,-17],['L',12,-23],['L',15,-15],['Z']],g);P([['M',8,-10],['Q',18,-12,18,-7],['Q',14,-4,8,-6],['Z']],light);eye(9,-12);E(17,-8,1.5,1.1,dark,null);
 }
 if(frame.celebrate&&!frame.reduced)for(let i=0;i<3;i++){const a=phase+i*2.094;E(Math.cos(a)*20,-14+Math.sin(a)*8,1.2,1.2,'#ffe7a4',null);}
 c.restore();
}
