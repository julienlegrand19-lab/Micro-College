// Discrete accessible exploration, independent of mission answers and progression.
import {walkPose,applyWalkPose,WALK_DURATION} from './guide-walk.mjs';
import {guideArt,guides} from './guides.mjs';
import {scriptFor} from './guide-dialogue.mjs';
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const topics={
 cuisine:['La réserve','Le four','Le comptoir','La table du banquet','La pâtisserie'],
 robots:['Le stock','Le pupitre','Le convoyeur','Le robot','La sortie de production'],
 abyssia:['Le quai','Le sonar','Le hublot','Les balises','Le poste de contrôle'],
 enquetes:['La réception','Les archives','Les indices','La salle des preuves','Le bureau'],
 andromede:['Le sas','Le radar','Le relais','Le laboratoire','La passerelle'],
 city:['La mairie','La place','Le jardin','Le quartier','Le chantier'],
 hasards:['L’entrée','Le stand','La roue','Le registre','Le carrousel'],
 miroirs:['Le vestibule','La verrerie','Le vitrail','La galerie','L’atelier'],
 solides:['Le dépôt','Les plans','Les blocs','La grue','La construction']
};
export function stations(w){return (topics[w.id]??[]).map((name,i)=>({name,x:142+165*i,mission:i,title:w.missions[i]?.title??''}));}
export function createExplorer(w,current=0){
 const sites=stations(w);let index=clamp(Number.isInteger(current)?current:0,0,sites.length-1);
 return {sites,index:()=>index,move(delta){if(delta===1||delta===-1)index=clamp(index+delta,0,sites.length-1);return sites[index];},go(i){if(Number.isInteger(i)&&i>=0&&i<sites.length)index=i;return sites[index];},current:()=>sites[index]};
}
// Text labels are only static station names. Mission titles use DOM textContent.
export function explorationArt(w,background){
 const sites=stations(w),[dark,mid,light,trim]=w.palette;
 const path='<path d="M66 438H894" stroke="'+light+'" stroke-opacity=".7" stroke-width="3" stroke-dasharray="9 7" fill="none"/>';
 let stops='';for(const [i,s] of sites.entries()){stops+='<g data-explore-station="'+i+'" pointer-events="none"><ellipse cx="'+s.x+'" cy="438" rx="54" ry="15" fill="'+dark+'" stroke="'+trim+'" stroke-width="2"/><rect x="'+(s.x-68)+'" y="115" width="136" height="46" rx="8" fill="#192b37" stroke="'+trim+'" stroke-width="2"/><text x="'+s.x+'" y="133" font-size="12" fill="#f3e5cd" text-anchor="middle" font-family="system-ui,sans-serif">'+s.name+'</text><text x="'+s.x+'" y="151" font-size="11" fill="'+light+'" text-anchor="middle" font-family="system-ui,sans-serif">Mission '+(i+1)+'</text></g>';}
 const npc=guideArt(w.id,'idle',true,false,true);
 return background+path+stops+'<g data-explore-npc="true" transform="translate(142 313) scale(.8)">'+npc+'</g>'+ '<g data-explore-player="true">'+guideArt(w.id,'idle',false,true)+'</g>';
}
export function explorePose(from,to,time){
 // Reuse the original two-cycle walk. Screen displacement matches its 88 native
 // pixels per two cycles at a calibrated scale, via a separate horizontal factor.
 const u=clamp(Number.isFinite(time)?time/WALK_DURATION:0,0,1),p=walkPose(u*WALK_DURATION);
 const distance=to-from,sign=distance<0?-1:1,scale=Math.max(.5,Math.min(1.05,Math.abs(distance)/88));
 const x=from+distance*(u*u*(3-2*u));
 return {...p,x,y:326,scale,sign};
}
export function drawExplore(root,p){
 const actor=root?.querySelector('[data-explore-player]');if(!actor)return;
 applyWalkPose(actor,p);
 // Mirror the entire rig when going left. Visual gait is reused; long jumps
 // across stations are not animated as perfectly locked physical walking.
 const inner=actor.querySelector('[data-astreon-walk]');inner?.setAttribute('transform','translate('+p.x.toFixed(3)+' '+p.y+') scale('+(p.sign*p.scale)+' '+p.scale+')');
}
export function placeNpc(root,site){root?.querySelector('[data-explore-npc]')?.setAttribute('transform','translate('+(site.x+64)+' 313) scale(.8)');}
export function makeExploreMotion({draw,request,cancel,now,reduced}){
 let h=null,generation=0;function stop(){generation++;if(h!==null)cancel(h);h=null;}
 function play(from,to){stop();const token=generation,start=now();if(reduced()||from===to){draw(explorePose(from,to,WALK_DURATION));return;}draw(explorePose(from,to,0));const frame=()=>{h=null;if(token!==generation)return;if(reduced()){draw(explorePose(from,to,WALK_DURATION));return;}const t=(now()-start)/1000;draw(explorePose(from,to,t));if(t<WALK_DURATION)h=request(frame);};h=request(frame);}
 return {play,stop};
}
