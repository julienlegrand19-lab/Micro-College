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
// S08: personality changes timing and body language, never ownership or pedagogy.
const personalities=Object.freeze({
 dragon:{trait:'curieux',follow:145,idle:2.6,run:9,wing:1.75,joy:4.7,tilt:.10,breath:.045},
 fox:{trait:'malicieux',follow:115,idle:2.1,run:11,wing:0,joy:3.8,tilt:.15,breath:.035},
 wolf:{trait:'protecteur',follow:180,idle:1.5,run:8,wing:0,joy:2.5,tilt:.06,breath:.025},
 phoenix:{trait:'enthousiaste',follow:125,idle:3.2,run:8,wing:1.25,joy:5.4,tilt:.09,breath:.035},
 owl:{trait:'observateur',follow:210,idle:1.8,run:6,wing:1.05,joy:2.8,tilt:.19,breath:.025},
 golem:{trait:'patient',follow:250,idle:1.2,run:6,wing:0,joy:1.4,tilt:.045,breath:.018}
});
const smooth=x=>{x=clamp(x,0,1);return x*x*(3-2*x);};
export const companionSpecies=Object.freeze(Object.keys(profiles));
export function companionProfile(id){const key=Object.hasOwn(profiles,id)?id:'dragon';return {...profiles[key],...personalities[key]};}
export class CompanionMotion{
 constructor(){this.reset();}
 reset(){this.last=null;this.x=0;this.y=0;this.face=1;this.phase=0;this.event=null;this.speed=0;this.idleAge=0;}
 react(mood,t){if(!['success','retry','reward','mastery'].includes(mood)||!Number.isFinite(t))return;this.event={mood,t};}
 sample({x,y,t,face=1,zone='',species='dragon',celebrate=false,dialog=false,reduced=false,roam=false,canStand=null,interest=null}){
  if(![x,y,t].every(Number.isFinite))return null;
  species=Object.hasOwn(profiles,species)?species:'dragon';
  const p=companionProfile(species),dir=face<0?-1:1,lift=p.flying?24:5;
  const old=this.last,reset=!old||old.zone!==zone||old.species!==species||t<old.t||t-old.t>250||Math.hypot(x-old.x,y-old.y)>100;
  const dt=reset?0:clamp(t-old.t,0,50),moving=!reset&&Math.hypot(x-old.x,y-old.y)>.2;
  // QP15: independent, bounded wandering. The pet never owns player controls,
  // gameplay collision, rewards or a new saved profile.
  const allowed=(a,b)=>typeof canStand!=='function'||canStand(a,b+lift);
  this.idleAge=reset||moving||dialog||reduced||!roam?0:this.idleAge+dt;
  let tx=x-dir*32,ty=y-lift,curious=false;
  if(roam&&!reduced&&!dialog&&this.idleAge>650){
   const u=(this.idleAge-650)/1000,amount=smooth(u/.8),angle=u*.82+Math.PI*(dir>0?1:0);
   let rx=Math.cos(angle)*(45+7*Math.sin(u*.75)),ry=Math.sin(angle)*29;
   if(interest&&[interest.x,interest.y].every(Number.isFinite)){
    const d=Math.hypot(interest.x-x,interest.y-y);
    if(d>18&&d<105){const mix=.42*(.5+.5*Math.sin(u*.68));rx=rx*(1-mix)+(interest.x-x)*.48*mix;ry=ry*(1-mix)+(interest.y-y)*.48*mix;curious=mix>.22;}
   }
   tx=tx*(1-amount)+(x+rx)*amount;ty=ty*(1-amount)+(y+ry-lift)*amount;
  }
  if(roam&&!allowed(tx,ty)){
   const candidates=[[x-dir*26,y-lift],[x+dir*26,y-lift],[x,y+18-lift],[x,y-18-lift],[x,y-lift]];
   const valid=candidates.find(([a,b])=>allowed(a,b));[tx,ty]=valid||[x,y-lift];
  }
  const px=this.x,py=this.y;
  if(reset||reduced){this.x=tx;this.y=ty;this.speed=0;if(reset)this.phase=0;}
  else{
   const a=1-Math.exp(-dt/p.follow),nx=px+(tx-px)*a,ny=py+(ty-py)*a;
   if(!roam||allowed(nx,ny)){this.x=nx;this.y=ny;}
   else if(allowed(nx,py))this.x=nx;
   else if(allowed(px,ny))this.y=ny;
   // Recover after a zone change or a long obstruction, not on normal idle frames.
   if(roam&&(!allowed(this.x,this.y)||Math.hypot(this.x-x,this.y+lift-y)>96)){this.x=tx;this.y=ty;}
  }
  if(reset&&old)this.event=null;
  const petMoving=roam?!reset&&Math.hypot(this.x-px,this.y-py)>.16:moving;
  if(roam&&!reduced&&Math.abs(this.x-px)>.12)this.face=this.x>px?1:-1;else if(!roam||reset||reduced||dialog||moving)this.face=dir;
  this.last={x,y,t,zone,species};
  this.speed+=(Number(petMoving)-this.speed)*(1-Math.exp(-dt/130));
  this.phase+=reduced?0:dt/1000*(p.idle+(p.run-p.idle)*this.speed);
  const phase=reduced?0:this.phase,age=this.event?t-this.event.t:Infinity;
  const mood=age>=0&&age<2100?this.event.mood:celebrate?'success':dialog?'listen':moving?'follow':curious?'curious':petMoving?'explore':'idle';
  const weight=age>=0&&age<2100?smooth(age/140)*smooth((2100-age)/450):celebrate?1:0;
  const happy=['success','reward','mastery'].includes(mood),support=mood==='retry';
  const joy=reduced?0:happy?weight*p.joy*Math.abs(Math.sin(phase*1.6)):0;
  const tilt=reduced?0:support?-p.tilt*weight:dialog?p.tilt*Math.sin(phase*.6):0;
  const blink=reduced?0:Math.pow(Math.max(0,Math.cos(t/1000*1.57+p.idle)),90);
  return {x:this.x,y:this.y,face:this.face,phase,moving:petMoving,celebrate:happy,reduced,species,mood,blink,tilt,
   breath:reduced?0:Math.sin(phase*.5)*p.breath,
   tail:reduced?0:Math.sin(phase*(happy?2:1))*(happy?4:2),
   bob:reduced?0:p.flying?Math.sin(phase)*2.5:Math.abs(Math.sin(phase))*this.speed*1.6,
   wing:reduced?0:Math.sin(phase*p.wing)*.55,joy};
 }
}
export function drawCompanion(c,frame,scale=1){
 if(!frame)return;const p=companionProfile(frame.species),{color,light,dark}=p,phase=frame.phase||0,wing=frame.wing||0;
 const E=(x,y,a,b,col,edge=dark)=>{c.beginPath();c.ellipse(x,y,a,b,0,0,Math.PI*2);c.fillStyle=col;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=.65;c.stroke();}};
 const P=(d,col,edge=dark,w=.65)=>{c.beginPath();for(const [op,...a] of d){if(op==='M')c.moveTo(...a);else if(op==='L')c.lineTo(...a);else if(op==='Q')c.quadraticCurveTo(...a);else c.closePath();}if(col){c.fillStyle=col;c.fill();}if(edge){c.strokeStyle=edge;c.lineWidth=w;c.lineJoin='round';c.lineCap='round';c.stroke();}};
 c.save();c.translate(frame.x,frame.y);c.scale(scale*(frame.face<0?-1:1),scale);
 E(0,6,12,2.4,'#10232d55',null);c.translate(0,-(frame.bob||0)-(frame.joy||0));
 c.rotate(frame.reduced?0:frame.tilt||0);c.scale(1+(frame.breath||0)*.5,1+(frame.breath||0));
 const g=c.createLinearGradient(-9,-16,10,5);g.addColorStop(0,light);g.addColorStop(.5,color);g.addColorStop(1,dark);
 const blink=!frame.reduced&&(frame.blink??0)>.55;
 const eye=(x,y)=>{if(blink)P([['M',x-1.6,y],['L',x+1.6,y]],null,dark,1);else{E(x,y,1.8,2.2,'#19252c',null);E(x+.5,y-.7,.55,.55,'#fff2d6',null);}};
 if(frame.species==='dragon'||frame.species==='phoenix'||frame.species==='owl'){
  for(const s of [-1,1]){c.save();c.translate(s*6,-7);c.rotate(s*wing);P([['M',0,2],['Q',s*9,-17,s*17,-14],['L',s*12,-5],['Q',s*9,2,0,2],['Z']],g);P([['M',s*2,-1],['L',s*12,-10]],null,light,.8);c.restore();}
  if(frame.species==='phoenix')P([['M',-7,1],['Q',-18,2,-23,-10],['Q',-18,10,-7,7],['Z']],light);
  else if(frame.species==='dragon')P([['M',-6,1],['Q',-20,8,-20,-2],['Q',-15,1,-7,-3],['Z']],g);
  E(0,0,9,7,g);E(3,-9,8,7,g);E(3,1,5,4,light,null);
  if(frame.species==='dragon'){P([['M',-3,-13],['L',-5,-21],['L',1,-15],['L',6,-15],['L',10,-21],['L',11,-13],['Z']],light);E(9,-6,5,3.8,g);E(5,-6,2.1,1.3,'#e3a58b77',null);eye(4,-10);E(11,-7,.6,.6,dark,null);P([['M',8,-4],['Q',10,-2.8,12,-4]],null,dark,.6);}
  else if(frame.species==='phoenix'){P([['M',0,-15],['L',-2,-22],['L',6,-16],['Z']],light);P([['M',10,-10],['L',16,-7],['L',10,-5],['Z']],'#e9b55b');eye(5,-10);}
  else{E(0,-10,5,5,light);E(7,-10,5,5,light);eye(0,-10);eye(7,-10);P([['M',3,-7],['L',6,-7],['L',4.5,-3],['Z']],'#dcad6d');}
 }else if(frame.species==='golem'){
  for(const s of [-1,1]){const k=frame.moving?Math.sin(phase+s*Math.PI/2)*1.5:0;P([['M',s*4,-1],['L',s*9,-1],['L',s*9+k,6],['L',s*3+k,6],['Z']],g);E(s*10,-7+k,4,5,g);}
  P([['M',-8,-13],['L',8,-13],['L',10,1],['L',-10,1],['Z']],g);P([['M',-6,-23],['L',7,-23],['L',9,-13],['L',-8,-13],['Z']],g);E(0,-6,3,3,'#9de9ba');eye(-2,-18);eye(5,-18);
 }else{
  const fox=frame.species==='fox',tail=frame.reduced?0:frame.tail??Math.sin(phase)*2;
  P([['M',-7,-3],['Q',-20,-17+tail,-24,-8+tail],['Q',-22,5,-7,3],['Z']],g);if(fox)P([['M',-17,-12+tail],['Q',-24,-14+tail,-24,-8+tail],['Q',-24,-3,-19,0],['Z']],light);
  for(const s of [-1,1]){let k=frame.moving?Math.sin(phase+s*Math.PI/2)*3:0;P([['M',s*6,-3],['L',s*6+3,-2],['L',s*6+3+k,6],['L',s*6-1+k,6],['Z']],g);}
  E(0,-4,12,7,g);E(9,-11,7,7,g);P([['M',3,-15],['L',2,-23],['L',8,-17],['L',12,-23],['L',15,-15],['Z']],g);P([['M',8,-10],['Q',18,-12,18,-7],['Q',14,-4,8,-6],['Z']],light);eye(9,-12);E(17,-8,1.5,1.1,dark,null);P([['M',12,-5.5],['Q',14,-4,16,-5.5]],null,dark,.6);
 }
 if(frame.celebrate&&!frame.reduced)for(let i=0;i<3;i++){const a=phase+i*2.094;E(Math.cos(a)*20,-14+Math.sin(a)*8,1.2,1.2,'#ffe7a4',null);}
 c.restore();
}

// QP15: use the already validated appearance from the account or free-mode
// profile. Rendering does not grant, equip or save any object.
export function createProfileCompanion(){
 const motion=new CompanionMotion();
 return {
  draw(ctx,profile,{scale=1,...options}={}){
   const data=ctx?.canvas?.dataset;if(profile?.pet!=='dragon-emeraude'){motion.reset();if(data?.qp15Companion)delete data.qp15Companion;return null;}
   const frame=motion.sample({...options,species:'dragon',roam:true});
   drawCompanion(ctx,frame,scale);if(frame&&data&&data.qp15Companion!==frame.species)data.qp15Companion=frame.species;return frame;
  },
  react(mood,t){motion.react(mood,t);},
  reset(){motion.reset();}
 };
}
