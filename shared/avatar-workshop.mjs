/* A22 — workshop UI, cosmetic only. Original inventory and saving remain authoritative. */
import {companionSpecies,companionProfile,drawCompanion} from './companion-motion.mjs';
export const workshopRooms=Object.freeze([
 {id:'identity',name:'Identité',keys:['character','skin']},
 {id:'hair',name:'Salon de coiffure',keys:['hair','headwear','hairstyle']},
 {id:'clothes',name:'Dressing',keys:['base','garment','trim']},
 {id:'treasure',name:'Galerie des trésors',keys:['equipment']},
 {id:'companions',name:'Compagnons',keys:['companions']}
]);
export function workshopRoom(key){return workshopRooms.find(r=>r.keys.includes(key))?.id||'identity';}
export function galleryItems(items,owned,free=false){
 const set=new Set(owned||[]);
 return Object.entries(items||{}).filter(([,v])=>free||!v.description?.endsWith('mode libre')).map(([id,v])=>({id,label:v.label,slot:v.slot,color:v.color,description:v.description||'',owned:set.has(id)}));
}
export function mirrorOptions(time=0,{reduced=false,view='front',light='daylight'}={}){
 const t=Number.isFinite(time)?time:0,animated=!reduced&&view==='turn';
 return {face:1,time:reduced?0:t,sceneLighting:light,materialDetail:2,actorCue:{front:view==='side'?0:animated?.55+.45*Math.sin(t/1800):.9,expression:.24,breath:reduced?0:Math.sin(t/460)*.28}};
}
export function createWorkshop({dialog,options,canvas,render,choiceKeys,getItems,getOwned,getFree}){
 const doc=dialog.ownerDocument,stage=canvas.parentElement;
 dialog.classList.add('avatarWorkshop22');
 let room='identity',view='front',light='daylight',running=false,last=0;
 const reduced=()=>globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches===true;
 const el=(tag,cls,txt)=>{const n=doc.createElement(tag);if(cls)n.className=cls;if(txt)n.textContent=txt;return n;};
 const nav=el('nav','workshopNav');nav.setAttribute('aria-label','Espaces de personnalisation');options.before(nav);
 const controls=el('div','mirrorControls');
 const viewLabel=el('label','','Angle du miroir'),vs=el('select');for(const [v,n] of [['front','Face'],['side','Profil'],['turn','Rotation douce']])vs.add(new Option(n,v));viewLabel.append(vs);
 const lightLabel=el('label','','Lumière'),ls=el('select');for(const [v,n] of [['daylight','Jour'],['torch','Torche'],['moonlight','Lune'],['crystal','Cristal']])ls.add(new Option(n,v));lightLabel.append(ls);controls.append(viewLabel,lightLabel);stage.append(controls);
 const draw=()=>render(mirrorOptions(performance.now(),{reduced:reduced(),view,light}));
 vs.onchange=()=>{view=vs.value;draw();};ls.onchange=()=>{light=ls.value;draw();};
 const buttons=workshopRooms.map(r=>{const b=el('button','workshopRoom',r.name);b.type='button';b.onclick=()=>{room=r.id;refresh();};nav.append(b);return b;});
 function refresh(){
  options.querySelectorAll(':scope > [data-workshop-gallery]').forEach(x=>x.remove());
  [...options.children].forEach((group,i)=>{const key=choiceKeys[i]||'equipment';group.dataset.workshopRoom=workshopRoom(key);group.hidden=group.dataset.workshopRoom!==room;});
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(workshopRooms[i].id===room)));
  if(room==='treasure'){
   const section=el('section','workshopGallery');section.dataset.workshopGallery='true';section.append(el('h3','','Collection et récompenses'));
   for(const item of galleryItems(getItems(),getOwned(),getFree())){
    if(item.slot==='pet')continue;
    const card=el('article','workshopTreasure');const gem=el('span','workshopGem');gem.style.backgroundColor=item.color||'#c6a575';gem.setAttribute('aria-hidden','true');
    const info=el('div');info.append(el('strong','',item.label),el('small','',item.owned?'Acquis':'À gagner · '+item.description));card.append(gem,info);section.append(card);
   }options.append(section);
  }
  if(room==='companions'){
   const section=el('section','workshopGallery');section.dataset.workshopGallery='true';section.append(el('h3','','Les compagnons'));
   for(const species of companionSpecies){const card=el('article','workshopPet'),cv=el('canvas');cv.width=128;cv.height=96;cv.setAttribute('aria-hidden','true');drawCompanion(cv.getContext('2d'),{x:64,y:75,face:1,species,reduced:true},2.5);
    const available=species==='dragon'&&(getOwned()||[]).includes('dragon-emeraude');
    card.append(cv,el('strong','',companionProfile(species).name),el('small','',available?'Acquis · à équiper dans Trésors':species==='dragon'?'À gagner · quête secrète':'Aperçu · indisponible'));section.append(card);
   }options.append(section);
  }
 }
 function tick(t){if(!dialog.open){running=false;return;}if(t-last>85&&!reduced()){last=t;draw();}requestAnimationFrame(tick);}
 function start(){if(!running){running=true;requestAnimationFrame(tick);}draw();}
 const observer=new MutationObserver(()=>{if(dialog.open)start();});observer.observe(dialog,{attributes:true,attributeFilter:['open']});
 refresh();return {refresh,draw,options:()=>mirrorOptions(performance.now(),{reduced:reduced(),view,light})};
}
