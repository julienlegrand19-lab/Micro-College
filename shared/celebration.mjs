/* Purely visual bounded effects: no access to grades or saves. */
export const styles=Object.freeze({
 signes:{kind:'crystal',colors:['#dfb5ff','#9be6ff','#f3d9a1'],success:'Cristal réactivé'},
 pythagore:{kind:'stone',colors:['#edc68c','#e9dfbb','#a9dbc9'],success:'Élément construit'},
 thales:{kind:'rune',colors:['#a4ede1','#f5d6a0','#eff6df'],success:'Mécanisme restauré'},
 decimaux:{kind:'star',colors:['#9bdfff','#b7c7ff','#f1f8e9'],success:'Balise restaurée'},
 fractions:{kind:'foam',colors:['#b9ebd9','#e7d19c','#eaf7ed'],success:'Escale validée'},
 scratch:{kind:'pixel',colors:['#a6efbb','#8ad9f0','#d3acfa'],success:'Sas déverrouillé'},
 pyramides:{kind:'stone',colors:['#f5d48a','#e9c3a2','#98d5d1'],success:'Sceau restauré'},
 alchimiste:{kind:'rune',colors:['#afe6ac','#dbc0ff','#f3d294'],success:'Magie restaurée'},
 dnb:{kind:'star',colors:['#f5d48a','#b3def0','#f3e5bb'],success:'Mission réussie'}
});
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export function makeCelebration(world,x,y,birth,major=false){
 const theme=styles[world]||styles.dnb;if(![x,y,birth].every(Number.isFinite))return null;
 let particles=Array.from({length:major?32:18},(_,i)=>{let a=i*2.39996323,vel=48+(i*37%83)+(major?32:0);return {vx:Math.cos(a)*vel,vy:Math.sin(a)*vel*.64-30,r:2+i%4*.7,color:theme.colors[i%3],rotation:a,life:560+i%5*60+(major?120:0)}});
 return {world,kind:theme.kind,color:theme.colors[0],label:theme.success,x,y,birth,major,particles,duration:major?1450:1050};
}
export function particleFrame(e,t){let age=t-e.birth;if(age<0||age>e.duration)return[];return e.particles.filter(p=>age<p.life).map(p=>{let u=age/p.life,s=age/1000;return{x:e.x+p.vx*s,y:e.y+p.vy*s+45*s*s,r:p.r*(1-u*.35),alpha:(1-u)**1.4,color:p.color,rotation:p.rotation+s*2}})}
export function transitionFrame(start,t,reduced=false){if(!Number.isFinite(start)||t<start||t-start>=1050||reduced)return null;let u=(t-start)/1050;return{alpha:Math.min(1,u*7,(1-u)*5),shade:Math.sin(Math.PI*u)*.27,offset:(1-u)*12}}
function line(c,x,y,X,Y,col,w){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=col;c.lineWidth=w;c.stroke()}
function ellipse(c,x,y,rx,ry,col,w=1){c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.strokeStyle=col;c.lineWidth=w;c.stroke()}
function polygon(c,p,col){c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=col;c.fill()}
function drawParticle(c,p,kind){c.save();try{c.globalAlpha=p.alpha;c.translate(p.x,p.y);c.rotate(p.rotation);let r=p.r,col=p.color;
 if(kind==='pixel'){c.fillStyle=col;c.fillRect(-r,-r,2*r,2*r)}
 else if(kind==='foam'){ellipse(c,0,0,r*1.6,r,col,1.3)}
 else if(kind==='rune'){ellipse(c,0,0,r,r,col,1.2);line(c,-r,0,r,0,col,1);line(c,0,-r,0,r,col,1)}
 else if(kind==='stone'){polygon(c,[[-r,-r*.6],[r*.3,-r],[r,r*.25],[0,r]],col)}
 else if(kind==='star'){polygon(c,[[0,-r*1.8],[r*.4,-r*.4],[r*1.8,0],[r*.4,r*.4],[0,r*1.8],[-r*.4,r*.4],[-r*1.8,0],[-r*.4,-r*.4]],col)}
 else polygon(c,[[0,-r*1.6],[r,0],[0,r*1.6],[-r,0]],col);
 }finally{c.restore()}}
export class Celebration{
 constructor(world,reduced=false){this.world=world;this.reduced=reduced;this.events=[];this.chapter=null}
 success(x,y,t,major=false){if(this.reduced)return;let e=makeCelebration(this.world,x,y,t,major);if(e)this.events=[...this.events.slice(-2),e]}
 enter(label,t){if(!this.reduced&&label&&Number.isFinite(t))this.chapter={label:String(label),start:t}}
 clear(){this.events=[];this.chapter=null}
 draw(c,t,w=960,h=480){if(this.reduced||(!this.events.length&&!this.chapter))return;this.events=this.events.filter(e=>t-e.birth<e.duration);c.save();try{
  for(let e of this.events){let age=t-e.birth;if(age<0)continue;let u=clamp(age/700,0,1);if(u<1){c.globalAlpha=(1-u)*.58;ellipse(c,e.x,e.y,12+u*85,7+u*48,e.color,2);c.globalAlpha=1}
   for(let p of particleFrame(e,t))drawParticle(c,p,e.kind);
   if(e.major){c.globalAlpha=clamp(Math.min(age/150,(e.duration-age)/250),0,1);c.font='bold 17px system-ui';c.textAlign='center';c.fillStyle='#fff0c8';c.fillText(e.label,clamp(e.x,150,w-150),clamp(e.y-66-age*.025,75,h-35));c.globalAlpha=1}
  }
  if(this.chapter){let f=transitionFrame(this.chapter.start,t,this.reduced);if(!f)this.chapter=null;else{
   c.globalAlpha=f.shade;c.fillStyle='#0a1524';c.fillRect(0,0,w,h);c.globalAlpha=f.alpha;
   let y=h*.43+f.offset;c.fillStyle='#102235e8';c.fillRect(0,y-35,w,70);line(c,w*.14,y-35,w*.86,y-35,(styles[this.world]||styles.dnb).colors[0],1);line(c,w*.14,y+35,w*.86,y+35,(styles[this.world]||styles.dnb).colors[0],1);
   c.font='bold 11px system-ui';c.textAlign='center';c.fillStyle='#ead4a6';c.fillText('NOUVELLE ÉTAPE',w/2,y-12);c.font='bold 25px Georgia';c.fillStyle='#fff4dc';c.fillText(this.chapter.label,w/2,y+15,w-36);
  }}
 }finally{c.restore()}}
}
