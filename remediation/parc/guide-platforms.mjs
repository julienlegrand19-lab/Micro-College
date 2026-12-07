// RC5 — optional one-way platforms. World coordinates, y downward.
export const GROUND_Y=438,GRAVITY=650,JUMP_SPEED=290;
const RADIUS=8;
const names={parts:'Estrade',program:'Passerelle',depth:'Pont d’observation',proof:'Marche des archives',power:'Coursive',city:'Estrade',chance:'Podium',mirror:'Socle',solid:'Échafaudage'};
export function platformsFor(w,sites){return sites.slice(0,-1).map((s,i)=>({id:i,left:s.x+95,right:s.x+195,top:GROUND_Y-(i%2?48:36),name:names[w.kind]??'Plateforme'}));}
export function verticalState(){return {footY:GROUND_Y,vy:0,grounded:true,support:null};}
export function launchJump(s){return s.grounded?{...s,vy:-JUMP_SPEED,grounded:false,support:null}:s;}
const on=(p,x)=>x+RADIUS>=p.left&&x-RADIUS<=p.right;
export function verticalStep(s,nextX,dt,platforms=[]){
 if(!Number.isFinite(dt)||dt<=0)return s;
 if(s.grounded){
  if(s.support===null)return {...s,footY:GROUND_Y,vy:0};
  const p=platforms.find(p=>p.id===s.support);
  if(p&&on(p,nextX))return {...s,footY:p.top,vy:0};
 }
 const vy=s.vy+GRAVITY*dt,footY=s.footY+s.vy*dt+.5*GRAVITY*dt*dt;
 if(vy>=0){
  const landed=platforms.filter(p=>s.footY<=p.top+1e-8&&footY>=p.top&&on(p,nextX)).sort((a,b)=>a.top-b.top)[0];
  if(landed)return {...s,footY:landed.top,vy:0,grounded:true,support:landed.id};
  if(footY>=GROUND_Y)return {...s,footY:GROUND_Y,vy:0,grounded:true,support:null};
 }
 return {...s,footY,vy,grounded:false,support:null};
}
export function platformArt(w,platforms){
 const [dark,mid,light,trim]=w.palette;
 return platforms.map(p=>{const width=p.right-p.left;return '<g data-platform="'+p.id+'" pointer-events="none"><path d="M'+(p.left+12)+' '+(p.top+10)+'V438M'+(p.right-12)+' '+(p.top+10)+'V438" stroke="'+dark+'" stroke-width="9"/><rect x="'+p.left+'" y="'+p.top+'" width="'+width+'" height="12" rx="3" fill="'+trim+'" stroke="#203441" stroke-width="2"/><path d="M'+(p.left+4)+' '+(p.top+2)+'H'+(p.right-4)+'" stroke="'+light+'" stroke-width="3"/><path d="M'+(p.left+12)+' '+(p.top+11)+'L'+(p.right-12)+' 438M'+(p.right-12)+' '+(p.top+11)+'L'+(p.left+12)+' 438" stroke="'+mid+'" stroke-width="3" opacity=".8"/></g>';}).join('');
}
