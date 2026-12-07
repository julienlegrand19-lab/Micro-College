/* A23 — private student card, derived only from account responses. */
import {items,appearance,validateAvatar} from '../pyramides/rules.mjs';
import {deltaCollection} from './delta-collection.mjs';
import {drawCompanion} from './companion-motion.mjs';
const roleNames={ranger:'Arpenteur',knight:'Gardien',mage:'Mage',scout:'Éclaireur','ranger-f':'Arpenteuse','knight-f':'Gardienne','mage-f':'Magicienne','scout-f':'Éclaireuse'};
const levelNames=['Non évaluée','Maîtrise fragile','En progrès','Maîtrise satisfaisante','Très bonne maîtrise'];
export function characterCardModel(profile,account,livret,deltaAccount=null){
 const owned=Array.isArray(account?.owned)?[...new Set(account.owned.filter(id=>Object.hasOwn(items,id)))]:[];
 const avatar=account?.avatar?validateAvatar(account.avatar,owned):null;
 const skills=Array.isArray(livret?.competences)?livret.competences.filter(c=>typeof c.nom==='string'&&Number.isInteger(c.niveau)&&c.niveau>=0&&c.niveau<=4).map(c=>({name:c.nom,level:c.niveau,label:levelNames[c.niveau]})):null;
 return {name:typeof profile?.identifiant==='string'?profile.identifiant:'',classe:typeof profile?.classe==='string'?profile.classe:'',
  avatar,role:avatar?roleNames[avatar.character]||'Personnage':'Personnage indisponible',customized:account?.customized===true,
  equipment:avatar?['cape','magic','head','pet'].filter(k=>avatar[k]&&owned.includes(avatar[k])).map(k=>({slot:k,id:avatar[k],name:items[avatar[k]].label})):[],
  collection:account&&Array.isArray(account.owned)?owned.map(id=>({id,name:items[id].label})):null,skills,
  mastered:skills?skills.filter(c=>c.level===4).length:null,delta:profile?.classe?.startsWith('4 ')&&deltaAccount?deltaCollection(deltaAccount.progress):null,deltaAvailable:profile?.classe?.startsWith('4 ')===true};
}
export function renderCharacterCard(root,model,art=globalThis.AstreonHero120){
 root.replaceChildren();
 const doc=root.ownerDocument,el=(tag,cls,txt)=>{const n=doc.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n;};
 const h=el('h3','','Ma carte de héros'),header=el('div','rpg-card-top'),visual=el('div','rpg-card-portrait'),info=el('div','rpg-card-info');
 if(model.avatar&&art?.hero){const cv=el('canvas');cv.width=240;cv.height=260;cv.setAttribute('role','img');cv.setAttribute('aria-label','Portrait du personnage '+model.role);
  const c=cv.getContext('2d');if(c){art.hero(c,{...appearance(model.avatar),x:120,y:242,scale:2.55,time:0,materialDetail:2,sceneLighting:'daylight',actorCue:{front:.82,expression:.26,blink:0},personalPreview:true});if(model.avatar.pet==='dragon-emeraude')drawCompanion(c,{x:46,y:210,face:1,species:'dragon',reduced:true},1.6);}visual.append(cv);
 }else visual.append(el('p','','Portrait indisponible'));
 info.append(el('p','eyebrow','CARTE PERSONNELLE'),el('h4','',model.name||'Mon personnage'),el('p','',model.classe),el('strong','',model.role));
 if(model.avatar&&!model.customized)info.append(el('p','','Personnage de départ'));
 const link=el('a','rpg-card-edit','Personnaliser mon héros →');link.href='/pyramides/index.html?avatar=1';info.append(link);
 header.append(visual,info);root.append(h,header);
 const equipment=el('section','rpg-card-equipment');equipment.append(el('h4','','Équipement porté'));
 if(!model.avatar)equipment.append(el('p','','Inventaire indisponible.'));
 else if(!model.equipment.length)equipment.append(el('p','','Aucun objet spécial équipé.'));
 else for(const item of model.equipment)equipment.append(el('span','rpg-card-item',item.name));
 const collection=el('section','rpg-card-collection');collection.append(el('h4','','Collection acquise'));
 if(model.collection===null)collection.append(el('p','','Collection indisponible.'));
 else if(!model.collection.length)collection.append(el('p','','Aucune récompense acquise pour le moment.'));
 else for(const item of model.collection)collection.append(el('span','rpg-card-item',item.name));
 const skills=el('section','rpg-card-skills');skills.append(el('h4','','Mes compétences mathématiques'));
 if(model.skills===null)skills.append(el('p','','Livret indisponible : aucun niveau supposé.'));
 else {skills.append(el('p','',model.mastered+' / '+model.skills.length+' au niveau 4'));const grid=el('div','rpg-card-levels');for(const skill of model.skills){const cell=el('div','rpg-card-level');cell.dataset.level=String(skill.level);cell.append(el('strong','',skill.name),el('small','',skill.label+' · '+skill.level+'/4'));grid.append(cell);}skills.append(grid);}
 root.append(equipment,collection);
 if(model.deltaAvailable){
  const delta=el('section','rpg-card-delta');delta.append(el('h4','','Collection Delta — entraînement'));
  if(model.delta===null)delta.append(el('p','','Sauvegarde Delta momentanément indisponible.'));
  else {delta.append(el('p','',model.delta.worlds+' / 6 mondes terminés · progression formative'));
   if(model.delta.equipped)delta.append(el('p','','Armure sélectionnée dans Delta : '+model.delta.equipped.name));
   for(const a of model.delta.armors)delta.append(el('span','rpg-card-item','Armure : '+a.name));
   for(const sp of model.delta.spells)delta.append(el('span','rpg-card-item','Sort : '+sp.name));
   if(!model.delta.armors.length&&!model.delta.spells.length)delta.append(el('p','','Pas encore de récompense Delta enregistrée.'));
  }
  delta.append(el('p','rpg-card-note','Utilisables uniquement dans Delta. Aucun effet sur les niveaux du livret.'));
  root.append(delta);
 }
 root.append(skills,el('p','rpg-card-note','Carte privée de ton compte. Les récompenses décoratives ne changent pas tes résultats en mathématiques.'));
}
