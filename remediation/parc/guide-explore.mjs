// Discrete accessible exploration, independent of mission answers and progression.
import {walkPose,applyWalkPose,WALK_DURATION} from './guide-walk.mjs';
import {footGeometry} from './astreon-core/gait_v160.mjs';
import {solveLeg} from './astreon-core/core.mjs';
import {guideArt,guides} from './guides.mjs';
import {scriptFor} from './guide-dialogue.mjs';
import {START_X,STATION_SPACING,WORLD_WIDTH,landscapeArt,scrollScene} from './guide-landscape.mjs';
import {livingArt} from './guide-living-world.mjs';
import {setAttr} from './guide-render-budget.mjs';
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
export function stations(w){return (topics[w.id]??[]).map((name,i)=>({name,x:START_X+STATION_SPACING*i,mission:i,title:w.missions[i]?.title??''}));}
export function createExplorer(w,current=0){
 const sites=stations(w);let index=clamp(Number.isInteger(current)?current:0,0,sites.length-1);
 return {sites,index:()=>index,move(delta){if(delta===1||delta===-1)index=clamp(index+delta,0,sites.length-1);return sites[index];},go(i){if(Number.isInteger(i)&&i>=0&&i<sites.length)index=i;return sites[index];},current:()=>sites[index]};
}
// Text labels are only static station names. Mission titles use DOM textContent.
export function explorationArt(w,background,gates='',platforms='',restoration='',progress=null){
 const sites=stations(w),[dark,mid,light,trim]=w.palette;
 const path='<path d="M66 438H2334" stroke="'+light+'" stroke-opacity=".7" stroke-width="3" stroke-dasharray="9 7" fill="none"/>';
 let stops='';for(const [i,s] of sites.entries()){stops+='<g data-explore-station="'+i+'" pointer-events="none"><ellipse cx="'+s.x+'" cy="438" rx="54" ry="15" fill="'+dark+'" stroke="'+trim+'" stroke-width="2"/><rect x="'+(s.x-68)+'" y="85" width="136" height="46" rx="8" fill="#192b37" stroke="'+trim+'" stroke-width="2"/><text x="'+s.x+'" y="103" font-size="12" fill="#f3e5cd" text-anchor="middle" font-family="system-ui,sans-serif">'+s.name+'</text><text x="'+s.x+'" y="121" font-size="11" fill="'+light+'" text-anchor="middle" font-family="system-ui,sans-serif">Mission '+(i+1)+'</text></g>';}
 // QP12: a visible object marker; the equivalent HTML control is keyboard accessible.
 const observations=sites.map(site=>'<g data-observation-marker="'+site.mission+'" data-observed="false" transform="translate('+site.x+' 165)" class="observationMarker"><circle r="20" fill="#192b37" stroke="'+light+'" stroke-width="2"/><circle cx="-3" cy="-3" r="7" fill="none" stroke="'+light+'" stroke-width="2.5"/><path d="M2 2l8 8" stroke="'+light+'" stroke-width="3" stroke-linecap="round"/></g>').join('');
 const npc=guideArt(w.id,'idle',true,false,true);
 const landscape=landscapeArt(w,sites);return '<defs><clipPath id="parc-explore-viewport" clipPathUnits="userSpaceOnUse"><rect width="960" height="540"/></clipPath></defs><g data-camera-viewport="true" clip-path="url(#parc-explore-viewport)">'+landscape.far+'<g data-explore-world="true">'+landscape.floor+path+stops+observations+platforms+gates+restoration+livingArt(w,sites,progress)+'<g data-explore-npc="true" transform="translate(336 326.8) scale(.8)">'+npc+'</g>'+ '<ellipse data-explore-shadow="true" cx="220" cy="438" rx="37" ry="6" fill="#091820" opacity=".55" pointer-events="none"/><g data-explore-player="true">'+guideArt(w.id,'idle',false,true)+'</g></g>'+landscape.light+'</g>';
}
export function explorePose(from,to,time){
 const u=clamp(Number.isFinite(time)?time/WALK_DURATION:0,0,1),distance=to-from,sign=distance<0?-1:1,scale=.8,y=326.8;
 const cycles=Math.max(1,Math.ceil(Math.abs(distance)/(44*scale))),stride=Math.abs(distance)/(cycles*scale);
 const x=u===1?to:from+distance*(u*u*(3-2*u));
 if(!distance)return {...walkPose(0),x,y,scale,sign,progress:u};
 const q=.08+cycles*(u*u*(3-2*u)),profile={stride,stance_fraction:.68,swing_height:Math.min(9,stride*.25),heel_roll_deg:7,toe_roll_deg:-10,roll_fraction:.08};
 const legs=[-15,15].map((hipX,i)=>{
 const f=footGeometry(q,i*.5,profile,{hipX,groundY:139,footWidth:23,footHeight:13}),leg=solveLeg([[hipX,79],[hipX+6,108],[hipX+2,138]],f.ankle,f.pitch);
 return {...leg,pitch:f.pitch,planted:f.foot.planted,worldContact:[x+sign*scale*f.pivot[0],y+scale*f.pivot[1]]};
 });
 return {x,y,scale,sign,legs,progress:u};
}
export function drawExplore(root,p){
 const actor=root?.querySelector('[data-explore-player]');if(!actor)return;scrollScene(root,p.x);const shadow=root.querySelector('[data-explore-shadow]'),height=Math.max(0,326.8-p.y);setAttr(shadow,'cx',p.x.toFixed(3));setAttr(shadow,'rx',Math.max(19,37-height*.12).toFixed(3));setAttr(shadow,'opacity',Math.max(.12,.55-height*.004).toFixed(3));setAttr(actor,'data-explore-pose',p.airborne?'airborne':'grounded');
 applyWalkPose(actor,p);
 const inner=actor.querySelector('[data-astreon-walk]');setAttr(inner,'transform','translate('+p.x.toFixed(3)+' '+p.y.toFixed(3)+') scale('+(p.sign*p.scale)+' '+p.scale+')');
}
export function placeNpc(root,site){root?.querySelector('[data-explore-npc]')?.setAttribute('transform','translate('+(site.x+116)+' 326.8) scale(.8)');}
export function makeExploreMotion({draw,request,cancel,now,reduced}){
 let h=null,generation=0,lastX=null;function stop(){generation++;if(h!==null)cancel(h);h=null;lastX=null;}function render(p){lastX=p.x;draw(p);}
 function play(from,to){const actual=lastX??from;stop();from=actual;const token=generation,start=now();if(reduced()||from===to){render(explorePose(from,to,WALK_DURATION));return;}render(explorePose(from,to,0));const frame=()=>{h=null;if(token!==generation)return;if(reduced()){render(explorePose(from,to,WALK_DURATION));return;}const t=(now()-start)/1000;render(explorePose(from,to,t));if(t<WALK_DURATION)h=request(frame);};h=request(frame);}
 return {play,stop};
}
