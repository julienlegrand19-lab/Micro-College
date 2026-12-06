/* Village life: non-interactive ambient choreography, independent of scores and collisions.
 * Each pair shares a validated lane, never crosses the other actor, and keeps clear of mission sites.
 * No generated dialogue contains exercises, solutions or new player objectives. */
import {planCitizens,drawCitizen} from '../dnb/living-civilizations.mjs';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const colors={
 pyramides:['#d4ba91','#9ba98c','#bd8863','#dfc8a4'],
 alchimiste:['#6d9c82','#aa875d','#9782aa','#71949b']
};
const lines={
 pyramides:[['Les pierres arrivent.','Préparons le chantier.'],['Le Nil reprend vie.','Les archives seront sauvées.']],
 alchimiste:[['Les lanternes veillent.','Retournons à la forge.'],['La brume se dissipe.','Valombre retrouve ses couleurs.']]
};
export function planVillage(world,passable,sites=[]){
 if(!Object.hasOwn(colors,world))return [];
 // Keep the west bank independent of bridge restoration; east-bank inhabitants can also
 // exist naturally before the player reaches them. No citizen enters the river itself.
 const safe=(x,y)=>passable(x,y)&&(world!=='pyramides'||x<=430||x>=530);
 return planCitizens(world==='pyramides'?'thales':'baghdad',safe,sites)
  .filter(r=>r.b-r.a>=100).slice(0,2).map((r,i)=>({...r,index:i,village:world}));
}
const smooth=v=>{v=clamp(v,0,1);return v*v*(3-2*v)};
export function villageFrame(routes,t,{reduced=false,celebrating=false,progress=0}={}){
 const result=[];
 for(const route of routes){
  const center=(route.a+route.b)/2,half=(route.b-route.a)/2-5;
  const phase=reduced?0:((Math.max(0,t)+route.index*3900)%18000)/18000;
  let approach=0,mode='work',talk=-1,gesture=0;
  if(phase<.20){mode='work';gesture=reduced?0:.3+.3*Math.sin(t*.004+route.index)**2;}
  else if(phase<.42){mode='walk';approach=smooth((phase-.20)/.22);}
  else if(phase<.68){mode='talk';approach=1;talk=phase<.55?0:1;}
  else if(phase<.90){mode='walk';approach=1-smooth((phase-.68)/.22);}
  const gap=half+(23-half)*approach;
  for(let i=0;i<2;i++){
   const sign=i===0?-1:1,face=mode==='walk'&&phase>=.68?sign:-sign,seed=route.index*2+i+1;
   const cheering=celebrating&&!reduced&&! (mode==='walk');
   result.push({...route,id:'ambient-'+route.village+'-'+seed,seed,ambientCitizen:true,
    x:center+sign*gap,y:route.y,face,moving:mode==='walk'&&!reduced,
    clothes:colors[route.village][seed-1],step:mode==='walk'&&!reduced?Math.sin(t*.009+seed):0,
    activity:cheering?'cheer':mode,gesture:cheering?.8:mode==='work'?gesture:mode==='talk'&&talk===i?.6:0,
    mouth:!reduced&&mode==='talk'&&talk===i?.45+.35*Math.sin(t*.015)**2:0,
    prop:route.village==='pyramides'?(i===0?'basket':'tablet'):(i===0?'lantern':'parcel'),
    line:mode==='talk'&&talk===i&&!reduced?lines[route.village][progress>0?1:0][i]:''});
  }
 }
 return result;
}
export {drawCitizen};
export function drawVillageSpeech(c,actors,hero,{dialog=false,reduced=false}={}){
 if(dialog||reduced||!hero)return;
 const speaker=actors.filter(a=>a.line&&Math.hypot(a.x-hero.x,a.y-hero.y)<135)
  .sort((a,b)=>Math.hypot(a.x-hero.x,a.y-hero.y)-Math.hypot(b.x-hero.x,b.y-hero.y))[0];
 if(!speaker)return;
 c.save();
 try{
  c.font='600 12px system-ui';c.textAlign='center';c.textBaseline='middle';
  const w=Math.min(250,c.measureText(speaker.line).width+18),x=clamp(speaker.x,w/2+8,952-w/2),y=speaker.y-66;
  c.fillStyle='#192d35e8';c.beginPath();c.roundRect(x-w/2,y-13,w,25,7);c.fill();
  c.fillStyle='#f9e7bc';c.fillText(speaker.line,x,y,w-12);
 }finally{c.restore();}
}
