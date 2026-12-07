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
// A24: bounded thumbnail cache; no continuous rendering in a hidden tab or reduced-motion mode.
export const thumbnailLimit=48;
export function shouldAnimateWorkshop({open,visible,reduced,view,light}){
 return !!open&&!!visible&&!reduced&&(view==='turn'||light==='torch');
}
export function createThumbnailCache(limit=thumbnailLimit){
 const cache=new Map(),max=Math.max(1,Math.min(96,Math.floor(limit)||thumbnailLimit));let hits=0,misses=0;
 return {get(key,make){if(cache.has(key)){const v=cache.get(key);cache.delete(key);cache.set(key,v);hits++;return v;}
  misses++;const value=make();cache.set(key,value);if(cache.size>max)cache.delete(cache.keys().next().value);return value;},
  clear(){cache.clear();},metrics(){return {size:cache.size,limit:max,hits,misses};}};
}
export function createWorkshop({dialog,options,canvas,render,choiceKeys,getItems,getOwned,getFree}){
 const doc=dialog.ownerDocument,stage=canvas.parentElement;
 dialog.classList.add('avatarWorkshop22');
 let room='identity',view='front',light='daylight',raf=0,last=0;const thumbnails=createThumbnailCache();
 const media=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)'),reduced=()=>media?.matches===true;
 const active=()=>shouldAnimateWorkshop({open:dialog.open,visible:!doc.hidden,reduced:reduced(),view,light});
 const el=(tag,cls,txt)=>{const n=doc.createElement(tag);if(cls)n.className=cls;if(txt)n.textContent=txt;return n;};
 const nav=el('nav','workshopNav');nav.setAttribute('aria-label','Espaces de personnalisation');options.before(nav);
 const controls=el('div','mirrorControls');
 const viewLabel=el('label','','Angle du miroir'),vs=el('select');for(const [v,n] of [['front','Face'],['side','Profil'],['turn','Rotation douce']])vs.add(new Option(n,v));viewLabel.append(vs);
 const lightLabel=el('label','','Lumière'),ls=el('select');for(const [v,n] of [['daylight','Jour'],['torch','Torche'],['moonlight','Lune'],['crystal','Cristal']])ls.add(new Option(n,v));lightLabel.append(ls);controls.append(viewLabel,lightLabel);stage.append(controls);
 const draw=()=>render(mirrorOptions(performance.now(),{reduced:reduced(),view,light}));
 vs.onchange=()=>{view=vs.value;draw();schedule();};ls.onchange=()=>{light=ls.value;draw();schedule();};
 const buttons=workshopRooms.map(r=>{const b=el('button','workshopRoom',r.name);b.type='button';b.onclick=()=>{room=r.id;refresh();};nav.append(b);return b;});
 function refresh(){
  options.querySelectorAll(':scope > [data-workshop-gallery]').forEach(x=>x.remove());
  [...options.children].forEach((group,i)=>{const key=choiceKeys[i]||'equipment';group.dataset.workshopRoom=workshopRoom(key);group.hidden=group.dataset.workshopRoom!==room;});
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(workshopRooms[i].id===room)));
  for(const canvas of options.querySelectorAll('fieldset:not([hidden]) canvas'))if(canvas._paintThumb){canvas._paintThumb();delete canvas._paintThumb;}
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
 function tick(t){raf=0;if(!active())return;if(t-last>=100){last=t;draw();}schedule();}
 function schedule(){if(active()){if(!raf)raf=requestAnimationFrame(tick);}else if(raf){cancelAnimationFrame(raf);raf=0;}}
 const observer=new MutationObserver(()=>{if(dialog.open)draw();else thumbnails.clear();schedule();});observer.observe(dialog,{attributes:true,attributeFilter:['open']});
 doc.addEventListener('visibilitychange',()=>{if(dialog.open&&!doc.hidden)draw();schedule();});
 media?.addEventListener?.('change',()=>{if(dialog.open)draw();schedule();});
 function thumbnail(canvas,key,paint){canvas._paintThumb=()=>{const source=thumbnails.get(key,()=>{const cv=doc.createElement('canvas');cv.width=canvas.width;cv.height=canvas.height;paint(cv.getContext('2d'));return cv;});canvas.getContext('2d').drawImage(source,0,0);};}
 refresh();schedule();return {refresh,draw,thumbnail,metrics:()=>thumbnails.metrics(),options:()=>mirrorOptions(performance.now(),{reduced:reduced(),view,light})};
}
