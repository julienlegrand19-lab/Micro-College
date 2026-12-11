import {paintSoleane,contactShadow} from './soleane-atmosphere.mjs';
import {renderCampaign} from './campaign.mjs';
import {itemObjective} from './objectives.mjs';
import {interiorArt} from './interiors.mjs';
import {mountHydraulics,gearIcon} from './mechanisms.mjs';
import {mountRelative} from './relative.mjs';
import {niveriaInterior} from './niveria-art.mjs';
import {mountFractions} from './fraction-manip.mjs';
import {archipelInterior} from './archipel-art.mjs';
import {mountAstral} from './astral-manip.mjs';
import {astralInterior} from './astral-art.mjs';
import {mountBalance,mountMachine} from './inconnues-manip.mjs';
import {inconnuesInterior} from './inconnues-art.mjs';
import {mountSolid,mountPlot} from './cartographes-manip.mjs';
import {cartographesInterior} from './cartographes-art.mjs';
import {mountSymmetry,mountTriangle,mountFigure,mountProof} from './batisseurs-manip.mjs';
import {batisseursInterior} from './batisseurs-art.mjs';
import {mountData,mountExperiment} from './observatoire-manip.mjs';
import {observatoireInterior} from './observatoire-art.mjs';
import {mountMarket} from './marchand-manip.mjs';
import {marchandInterior} from './marchand-art.mjs';
import {mountRobot,mountVariable} from './automates-manip.mjs';
import {automatesInterior} from './automates-art.mjs';
const requested=new URLSearchParams(location.search).get('royaume');
const kingdom=['niveria','archipel','astral','inconnues','cartographes','batisseurs','observatoire','marchand','automates'].includes(requested)?requested:'soleane',niveria=kingdom==='niveria',archipel=kingdom==='archipel',astral=kingdom==='astral',inconnues=kingdom==='inconnues',cartographes=kingdom==='cartographes',batisseurs=kingdom==='batisseurs',observatoire=kingdom==='observatoire',marchand=kingdom==='marchand',automates=kingdom==='automates';
const {stations,competencies,newRun,restore,current,answer,score}=await (automates?import('./automates-rules.mjs'):marchand?import('./marchand-rules.mjs'):observatoire?import('./observatoire-rules.mjs'):batisseurs?import('./batisseurs-rules.mjs'):cartographes?import('./cartographes-rules.mjs'):inconnues?import('./inconnues-rules.mjs'):astral?import('./astral-rules.mjs'):archipel?import('./archipel-rules.mjs'):niveria?import('./niveria-rules.mjs'):import('./rules.mjs'));
const roomArt=(id,done)=>automates?automatesInterior(id,done):marchand?marchandInterior(id,done):observatoire?observatoireInterior(id,done):batisseurs?batisseursInterior(id,done):cartographes?cartographesInterior(id,done):inconnues?inconnuesInterior(id,done):astral?astralInterior(id,done):archipel?archipelInterior(id,done):niveria?niveriaInterior(id,done):interiorArt(id,done);
import {appearance,defaultAvatar,validateAvatar} from '../pyramides/rules.mjs';
import {loadFree} from '../pyramides/free-state.mjs';
import {drawAdventureIdentity,equippedCompanion} from '../shared/cinematic-portrait.mjs';
import {CompanionMotion,drawCompanion} from '../shared/companion-motion.mjs';
const $=id=>document.getElementById(id),canvas=$('world'),c=canvas.getContext('2d'),dialog=$('mission');
const account=new URLSearchParams(location.search).get('compte')==='1';
const key='rpm5e:'+kingdom+':training-v1',systemCalm=matchMedia('(prefers-reduced-motion: reduce)');
let calm=false,state,avatar={...defaultAvatar},owned=[],look=appearance(avatar),profileReady=!account,active=null,confirmed=false,travel=null,lastFocus=null;
let p={x:83,y:425},face=1,now=0,successAt=-Infinity;
const pet=new CompanionMotion(),npcStyles=automates?[{character:'scout-f',outfit:'#558e9e',skin:'#bd8964',hair:'#48323b'},{character:'mage-f',outfit:'#9370ac',skin:'#936445',hair:'#332e32'},{character:'ranger',outfit:'#b18b5d',skin:'#d7aa82',hair:'#352f42'}]:marchand?[{character:'scout-f',outfit:'#ad734e',skin:'#bd8964',hair:'#48323b'},{character:'ranger',outfit:'#648a60',skin:'#936445',hair:'#332e32'},{character:'mage-f',outfit:'#526e9e',skin:'#d7aa82',hair:'#352f42'}]:observatoire?[{character:'mage-f',outfit:'#416e87',skin:'#bd8964',hair:'#48323b'},{character:'ranger',outfit:'#ba9764',skin:'#936445',hair:'#332e32'},{character:'scout-f',outfit:'#54877f',skin:'#d7aa82',hair:'#352f42'}]:batisseurs?[{character:'mage-f',outfit:'#a66e9d',skin:'#bd8964',hair:'#48323b'},{character:'ranger',outfit:'#b68f61',skin:'#936445',hair:'#332e32'},{character:'scout-f',outfit:'#667b9e',skin:'#d7aa82',hair:'#352f42'}]:cartographes?[{character:'scout-f',outfit:'#4e858a',skin:'#bd8964',hair:'#48323b'},{character:'ranger',outfit:'#b68f61',skin:'#936445',hair:'#332e32'},{character:'mage-f',outfit:'#597a98',skin:'#d7aa82',hair:'#352f42'}]:inconnues?[{character:'scout-f',outfit:'#aa7152',skin:'#bd8964',hair:'#48323b'},{character:'mage',outfit:'#526c54',skin:'#936445',hair:'#332e32'},{character:'mage-f',outfit:'#8866a0',skin:'#d7aa82',hair:'#352f42'}]:astral?[{character:'mage-f',outfit:'#575d9d',skin:'#bd8964',hair:'#332943'},{character:'knight',outfit:'#527b90',skin:'#936445',hair:'#332e32'},{character:'scout-f',outfit:'#8f6eaa',skin:'#d7aa82',hair:'#503b34'}]:archipel?[{character:'scout-f',outfit:'#398c8b',skin:'#a96d50',hair:'#322a32'},{character:'ranger',outfit:'#987744',skin:'#e3b58a',hair:'#503b34'},{character:'mage-f',outfit:'#496e92',skin:'#85563f',hair:'#252d3b'}]:niveria?[{character:'mage-f',outfit:'#648ba4',skin:'#bd8964',hair:'#48323b'},{character:'knight',outfit:'#526a83',skin:'#936445',hair:'#332e32'},{character:'scout-f',outfit:'#846ca9',skin:'#d7aa82',hair:'#352f42'}]:[{character:'scout-f',outfit:'#9d6543',skin:'#bd8964',hair:'#48323b'},{character:'ranger',outfit:'#487c74',skin:'#936445',hair:'#332e32'},{character:'mage-f',outfit:'#73688a',skin:'#d7aa82',hair:'#352f42'}];
if(niveria){
 document.body.dataset.kingdom='niveria';
 $('kingdomTitle').textContent='Nivéria';$('kingdomTag').textContent='Les crêtes du zéro';$('chapterTitle').textContent='Chapitre II — Le cristal des neiges';
 $('introStory').textContent='Le gel a immobilisé les refuges et les ascenseurs. Rétablis les repères signés, franchis les niveaux et rallume le cristal de la montagne.';
 $('map').setAttribute('aria-label','Carte interactive de Nivéria');$('map').querySelector('img').src='niveria.svg';$('final').querySelector('h2').textContent='Nivéria retrouve sa lumière !';
 $('realmFooter').textContent='R5.28-candidat · Royaume 2 · Entraînement autonome · Aucune note transmise au collège';
}
if(archipel){
 document.body.dataset.kingdom='archipel';
 $('kingdomTitle').textContent='Archipel';$('kingdomTag').textContent='Les îles des fractions';$('chapterTitle').textContent='Chapitre III — Le phare des partages';
 $('introStory').textContent='La tempête a dispersé les provisions et brisé les passerelles. Réunis les parts, reconstruis les ponts et rallume le phare.';
 $('map').setAttribute('aria-label','Carte interactive de l’Archipel');$('map').querySelector('img').src='archipel.svg';$('final').querySelector('h2').textContent='Le phare guide de nouveau les navires !';
 $('realmFooter').textContent='R5.28-candidat · Royaume 3 · Entraînement autonome · Aucune note transmise au collège';
}
if(astral){
 document.body.dataset.kingdom='astral';$('kingdomTitle').textContent='Astral';$('kingdomTag').textContent='Les jardins du ciel';$('chapterTitle').textContent='Chapitre IV — La constellation perdue';
 $('introStory').textContent='Les matrices stellaires et les cristaux de l’observatoire se sont éteints. Reconstruis les carrés et les cubes, puis règle les formules du télescope.';
 $('map').setAttribute('aria-label','Carte interactive d’Astral');$('map').querySelector('img').src='astral.svg';$('final').querySelector('h2').textContent='La constellation brille de nouveau !';
 $('realmFooter').textContent='R5.28-candidat · Royaume 4 · Entraînement autonome · Aucune note transmise au collège';
}
if(inconnues){
 document.body.dataset.kingdom='inconnues';$('kingdomTitle').textContent='L’Atelier des inconnues';$('kingdomTag').textContent='La cité des formules';$('chapterTitle').textContent='Chapitre V — Le sceau de l’équilibre';
 $('introStory').textContent='Les automates ne comprennent plus leurs instructions et les balances sont verrouillées. Déchiffre les expressions, restaure les plans et isole les inconnues.';
 $('map').setAttribute('aria-label','Carte interactive de l’Atelier des inconnues');$('map').querySelector('img').src='inconnues.svg';$('final').querySelector('h2').textContent='Le sceau de l’équilibre est restauré !';
 $('realmFooter').textContent='R5.28-candidat · Royaume 5 · Entraînement autonome · Aucune note transmise au collège';
}
if(cartographes){
 document.body.dataset.kingdom='cartographes';$('kingdomTitle').textContent='Les Cartographes';$('kingdomTag').textContent='La cité des mesures';$('chapterTitle').textContent='Chapitre VI — Les plans du levant';
 $('introStory').textContent='Les cartes et les plans de construction ont été brouillés. Retrouve les repères, reconstitue les patrons et mesure les réserves.';
 $('map').setAttribute('aria-label','Carte interactive des Cartographes');$('map').querySelector('img').src='cartographes.svg';$('final').querySelector('h2').textContent='Les plans du levant sont restaurés !';
 $('realmFooter').textContent='R5.28-candidat · Royaume 6 · Entraînement autonome · Aucune note transmise au collège';
}
if(batisseurs){
 document.body.dataset.kingdom='batisseurs';$('kingdomTitle').textContent='La Cité des bâtisseurs';$('kingdomTag').textContent='Les jardins de pierre';$('chapterTitle').textContent='Chapitre VII — Le palais des preuves';
 $('introStory').textContent='Les mosaïques et les arches ont perdu leur harmonie. Reconstruis les figures, vérifie les plans et justifie les propriétés pour ouvrir le palais.';
 $('map').setAttribute('aria-label','Carte interactive des bâtisseurs');$('map').querySelector('img').src='batisseurs.svg';$('final').querySelector('h2').textContent='Le palais des preuves est ouvert !';
 $('realmFooter').textContent='R5.28-candidat · Royaume 7 · Entraînement autonome · Aucune note transmise au collège';
}
if(observatoire){
 document.body.dataset.kingdom='observatoire';$('kingdomTitle').textContent='L’Observatoire';$('kingdomTag').textContent='La cité des données';$('chapterTitle').textContent='Chapitre VIII — Les archives du hasard';
 $('introStory').textContent='Les relevés des expéditions sont incomplets et les instruments du hasard sont à l’arrêt. Restaure les registres, les graphiques et le dôme.';
 $('map').setAttribute('aria-label','Carte interactive de l’Observatoire');$('map').querySelector('img').src='observatoire.svg';$('final').querySelector('h2').textContent='Les instruments de l’Observatoire sont restaurés !';
 $('realmFooter').textContent='R5.28-candidat · Royaume 8 · Entraînement autonome · Aucune note transmise au collège';
}
if(marchand){
 document.body.dataset.kingdom='marchand';$('kingdomTitle').textContent='Le Port marchand';$('kingdomTag').textContent='La route des échanges';$('chapterTitle').textContent='Chapitre IX — Le traité des mesures';
 $('introStory').textContent='Les tarifs sont brouillés, les remises incertaines et les cartes inutilisables. Rétablis les échanges pour que la flotte puisse repartir.';
 $('map').setAttribute('aria-label','Carte interactive du Port marchand');$('map').querySelector('img').src='marchand.svg';$('final').querySelector('h2').textContent='La flotte peut reprendre la mer !';
 $('realmFooter').textContent='R5.28-candidat · Royaume 9 · Entraînement autonome · Aucune note transmise au collège';
}
if(automates){
 document.body.dataset.kingdom='automates';$('kingdomTitle').textContent='La Cité des automates';$('kingdomTag').textContent='Les machines du savoir';$('chapterTitle').textContent='Chapitre X — Le noyau logique';
 $('introStory').textContent='Les robots ne connaissent plus leur chemin, les boucles sont bloquées et les variables perdues. Rétablis les programmes pour rallumer la cité.';
 $('map').setAttribute('aria-label','Carte interactive des automates');$('map').querySelector('img').src='automates.svg';$('final').querySelector('h2').textContent='Le noyau logique est restauré !';
 $('realmFooter').textContent='R5.28-candidat · Royaume 10 · Entraînement autonome · Aucune note transmise au collège';
}
for(const link of document.querySelectorAll('[data-kingdom-link]')){const params=new URLSearchParams();if(link.dataset.kingdomLink!=='soleane')params.set('royaume',link.dataset.kingdomLink);if(account)params.set('compte','1');link.href='index.html'+(params.size?'?'+params:'');if(link.dataset.kingdomLink===kingdom)link.setAttribute('aria-current','page');}
const reinforcementParams=new URLSearchParams({royaume:kingdom});if(account)reinforcementParams.set('compte','1');$('reinforceLink').href='renfort.html?'+reinforcementParams;
function seed(){const a=new Uint32Array(1);crypto.getRandomValues(a);return a[0];}
function initialRun(){if(!account){try{const old=restore(JSON.parse(localStorage.getItem(key)||'null'));if(old)return old;}catch{}}return newRun(seed());}
state=initialRun();
function save(){if(!account)try{localStorage.setItem(key,JSON.stringify(state));}catch{$('accountStatus').textContent='Stockage local indisponible';}}
let refreshing=false;
async function syncIdentity(){
 if(refreshing)return;refreshing=true;
 try{
  if(account){
   const response=await fetch('/api/college/avatar/state',{credentials:'same-origin',cache:'no-store'});
   if(!response.ok)throw Error('Compte non disponible');
   const data=await response.json(),valid=validateAvatar(data.avatar,data.owned||[]);
   if(!valid)throw Error('Profil invalide');
   avatar=valid;owned=data.owned;profileReady=true;
   $('accountStatus').textContent='Profil du compte · lecture seule';
  }else{
   const data=loadFree('pyramides');avatar=data.avatar;owned=data.owned;profileReady=true;
   $('accountStatus').textContent='Mode libre · sauvegarde locale';
  }
  look=appearance(avatar);$('heroLabel').textContent='Ton avatar';
  $('petLabel').textContent=equippedCompanion(avatar,owned)?'Avec Émeraude':'Sans familier équipé';
  drawAdventureIdentity($('portrait'),globalThis.AstreonHero120,look,{species:equippedCompanion(avatar,owned),light:'daylight'});
 }catch{if(!profileReady){$('heroLabel').textContent='Compte inaccessible';$('accountStatus').textContent='Reviens depuis ton compte ou ouvre le mode libre.';}else $('accountStatus').textContent='Dernier profil connu · actualisation indisponible';}
 finally{refreshing=false;render();if(dialog.open)drawEncounter(dialog.dataset.mood);}
}
function reduced(){return calm||systemCalm.matches;}
function moveTo(i,show=true){
 if(!profileReady||travel||dialog.open)return;
 if(i>state.station||i===state.station&&state.done)return;
 const s=stations[i];lastFocus=document.activeElement;
 if(reduced()){p={x:s.x-16,y:s.y+13};face=p.x>=s.x? -1:1;if(show)open(i);return;}
 const start={...p},end={x:s.x-16,y:s.y+13};
 face=end.x>=start.x?1:-1;travel={start,end,i,show,at:performance.now(),duration:Math.min(1900,420+Math.abs(end.x-start.x)*2.1)};
 $('mapCaption').textContent='En route vers '+s.name+'…';render();
}
function render(){
 const count=Math.min(state.station,stations.length);
 renderCampaign($('campaign'),kingdom,state,account,k=>localStorage.getItem(k));
 $('counter').textContent=count+' / 3';$('score').textContent=score(state).toLocaleString('fr-FR')+' / 20';
 $('final').hidden=!state.done;
 for(const i of [0,1,2]){
  const status=i<count?'done':i===state.station&&!state.done?'active':'locked';
  for(const b of document.querySelectorAll('[data-station="'+i+'"]')){b.dataset.state=status;b.disabled=status==='locked'||!!travel||!profileReady;b.setAttribute('aria-label',stations[i].name+' — '+(status==='done'?'restauré':status==='active'?'mission disponible':'à débloquer'));}
 }
 $('replay').disabled=!profileReady||!!travel||dialog.open;
 if(!travel&&!dialog.open)$('mapCaption').textContent=state.done?'Les trois mécanismes brillent de nouveau.':'Prochaine étape : '+stations[state.station].name;
 $('sceneStatus').textContent=count===3?'ROYAUME RESTAURÉ':automates?'MACHINES · AUTOMATES':marchand?'FOIRE · PORT MARCHAND':observatoire?'DONNÉES · OBSERVATOIRE':batisseurs?'JARDINS · BÂTISSEURS':cartographes?'LEVANT · CARTOGRAPHES':inconnues?'ATELIERS · INCONNUES':astral?'NUIT · ASTRAL':archipel?'MARÉES · ARCHIPEL':niveria?'NEIGES · NIVÉRIA':'AUBE · SOLÉANE';
}
for(const [i,s] of stations.entries()){
 const m=document.createElement('button');m.type='button';m.className='marker';m.dataset.station=i;m.style.left=(s.x/9.6)+'%';m.style.top=((s.y+26)/5.4)+'%';m.textContent=s.name;m.dataset.number=String(i+1);m.onclick=()=>moveTo(i);$('markers').append(m);
 const li=document.createElement('li'),b=document.createElement('button');b.type='button';b.dataset.station=i;b.textContent=(i+1)+' · '+s.name;b.onclick=()=>moveTo(i);li.append(b);$('quests').append(li);
}
function drawEncounter(mood='neutral'){
 if(active===null)return;
 const expression=mood==='success'?.68:mood==='retry'?.18:.32;
 drawAdventureIdentity($('missionHero'),globalThis.AstreonHero120,look,{species:equippedCompanion(avatar,owned),light:'daylight',frame:{actorCue:{expression}}});
 drawAdventureIdentity($('npc'),globalThis.AstreonHero120,npcStyles[active],{light:'daylight',frame:{actorCue:{expression:mood==='success'?.68:.24}}});
}
function workshopProgress(){
 const count=active===null?0:active<state.station?5:state.index,root=$('workshopProgress');
 root.replaceChildren();root.setAttribute('aria-label',count+' réglages validés sur 5');
 for(let i=0;i<5;i++){const e=document.createElement('span');e.className='workshop-seal';e.dataset.complete=String(i<count);e.textContent=i<count?'✓':String(i+1);e.setAttribute('aria-hidden','true');root.append(e);}
}
function open(i){
 active=i;confirmed=false;dialog.dataset.step=String(i<state.station?5:state.index);$('method').hidden=true;$('methodText').hidden=true;const s=stations[i];dialog.dataset.workshop=s.id;$('workshopScene').innerHTML=roomArt(s.id,i<state.station);$('workbenchStatus').textContent=i<state.station?'Restauré':'En attente';$('keeper').textContent=s.keeper.toUpperCase();$('missionTitle').textContent=s.name;$('missionStory').textContent=s.intro;
 $('npcName').textContent=s.keeper;$('encounterStory').open=state.index===0&&i===state.station;drawEncounter();workshopProgress();dialog.dataset.mood='neutral';
 $('next').hidden=true;$('feedback').textContent='';$('feedback').dataset.good='false';
 if(i<state.station){$('missionStep').textContent='MÉCANISME RESTAURÉ';$('prompt').textContent='Cet atelier fonctionne de nouveau. Tu peux reprendre l’aventure depuis la prochaine mission.';$('form').hidden=true;$('hint').hidden=true;$('skills').replaceChildren();$('visual').replaceChildren();}
 else showQuestion();
 dialog.showModal();render();
}
function showQuestion(){
 confirmed=false;const q=current(state);$('method').hidden=true;$('methodText').hidden=true;$('methodText').textContent='';if(state.index>0)$('encounterStory').open=false;dialog.dataset.mood='neutral';dialog.dataset.step=String(state.index);drawEncounter();workshopProgress();$('workbenchStatus').textContent='Réglage en cours';$('missionStep').textContent='RÉGLAGE '+(state.index+1)+' / 5';$('prompt').textContent=q.prompt;$('feedback').textContent='';$('feedback').dataset.good='false';$('next').hidden=true;$('form').hidden=false;$('hint').hidden=false;$('validate').disabled=false;
 $('skills').replaceChildren();const obj=itemObjective(kingdom,state.station,state.index);const goal=document.createElement('p');goal.className='item-objective';goal.textContent=obj.id+' · '+obj.label+(obj.extension?' · Approfondissement (4e)':'');$('skills').append(goal);for(const k of q.skills){const tag=document.createElement('span');tag.textContent=k+' · '+competencies[k];$('skills').append(tag);}
 $('response').replaceChildren();$('response').className='';$('visual').replaceChildren();$('visual').className='';
 if(q.visual==='crates'){
  const visual=$('visual'),controls=document.createElement('div'),status=document.createElement('p'),groups=document.createElement('div');
  let loaded=0;
  controls.style.cssText='display:flex;flex-wrap:wrap;gap:.5rem;justify-content:center';
  groups.style.cssText='display:flex;flex-wrap:wrap;gap:.4rem;justify-content:center';
  status.setAttribute('role','status');
  const add=document.createElement('button'),remove=document.createElement('button');
  add.type=remove.type='button';add.textContent='Ajouter un panier';remove.textContent='Retirer un panier';
  function paint(){
   groups.replaceChildren();
   for(let j=0;j<loaded;j++){const basket=document.createElement('span');basket.className='wood-basket';basket.textContent='× '+q.c;basket.setAttribute('aria-label',q.c+' bûches');groups.append(basket);}
   status.textContent=q.a+' bûches isolées · '+loaded+' / '+q.b+' paniers de '+q.c+' bûches';
   add.disabled=loaded>=q.b||confirmed;remove.disabled=loaded===0||confirmed;
  }
  add.onclick=()=>{if(!confirmed&&loaded<q.b){loaded++;paint();}};
  remove.onclick=()=>{if(!confirmed&&loaded>0){loaded--;paint();}};
  controls.append(remove,add);visual.append(status,groups,controls);paint();
 }else if(q.visual==='gear'&&q.type==='number'){$('visual').append(gearIcon(q.gearTeeth||24));$('visual').className='gear-display';}
 if(q.type==='program')mountRobot($('visual'),q,$('response'));
 else if(q.type==='proof')mountProof($('response'),q);
 else if(q.type==='number'||q.type==='fraction'||q.type==='point'){const input=document.createElement('input');input.name='answer';input.inputMode=q.type==='number'?'decimal':'text';input.required=true;input.placeholder=q.type==='point'?'Ex. 2;−3':q.type==='fraction'?'Ex. 3/4':'Ton résultat';input.setAttribute('aria-label',q.type==='point'?'Abscisse point-virgule ordonnée':q.type==='fraction'?'Fraction, numérateur barre oblique dénominateur':'Résultat numérique');$('response').append(input);}
 else for(const option of q.options){const label=document.createElement('label'),input=document.createElement('input');input.type='radio';input.name='answer';input.required=true;input.value=option.id;
 if(q.visual==='gear'){label.className='gear-option';label.append(input,gearIcon(Number(option.text)),document.createTextNode(option.text+(q.gearUnit||'')));}else label.append(input,document.createTextNode(option.text));$('response').append(label);}
 if(q.machine&&automates)mountVariable($('visual'),q);
 if(q.table||q.trade||q.discount||q.percent||q.route)mountMarket($('visual'),q);
 if(q.data)mountData($('visual'),q.data);
 if(q.experiment)mountExperiment($('visual'),q.experiment);
 if(q.symmetry)mountSymmetry($('visual'),q,$('response').querySelector('input'));
 if(q.triangle)mountTriangle($('visual'),q);
 if(q.angles||q.quad||q.median)mountFigure($('visual'),q);
 if(q.plot)mountPlot($('visual'),q,$('response').querySelector('input'));
 if(q.solid)mountSolid($('visual'),q.solid);
 if(q.balance)mountBalance($('visual'),q);
 if(q.machine&&!automates)mountMachine($('visual'),q);
 if(q.construction)mountAstral($('visual'),q,$('response').querySelector('input'));
 if(q.operands)mountFractions($('visual'),q,q.type==='fraction'?$('response').querySelector('input'):null);
 if(q.relative)mountRelative($('visual'),q,$('response').querySelector('input'));
 if(q.hydraulic)mountHydraulics($('visual'),q.hydraulic,$('response').querySelector('input'));
 if(q.visual==='crates')$('visual').className='basket-controls';
 $('response').classList.toggle('gear-options',q.visual==='gear'&&q.type==='choice');
}
$('form').onsubmit=e=>{
 e.preventDefault();if(confirmed||active!==state.station||state.done)return;
 const q=current(state),value=new FormData(e.target).get('answer');if(value===null||String(value).trim()==='')return;
 const result=answer(state,value);state=result.state;save();render();
 if(!result.ok){$('method').hidden=false;$('feedback').dataset.good='false';$('feedback').textContent='Le mécanisme résiste. '+q.hint;pet.react('retry',performance.now());dialog.dataset.mood='retry';drawEncounter('retry');return;}
 confirmed=true;successAt=performance.now();pet.react('success',successAt);dialog.dataset.mood='success';drawEncounter('success');workshopProgress();
 $('feedback').dataset.good='true';$('feedback').textContent='Réglage réussi ! '+result.why;$('visual').classList.add('ready');$('workbenchStatus').textContent='Réglage validé';if(state.station!==active)$('workshopScene').innerHTML=roomArt(stations[active].id,true);for(const b of $('visual').querySelectorAll('button,input,select'))b.disabled=true;$('form').hidden=true;$('hint').hidden=true;$('method').hidden=true;$('methodText').hidden=true;$('next').hidden=false;
 $('next').textContent=state.station!==active?'Retour à la cité →':'Réglage suivant →';$('next').focus();
};
$('method').onclick=()=>{if(!confirmed&&!state.done&&active===state.station&&state.attempted){$('methodText').hidden=false;$('methodText').textContent=current(state).why;}};
$('hint').onclick=()=>{if(!confirmed&&!state.done&&active===state.station)$('feedback').textContent=current(state).hint;};
$('next').onclick=()=>{if(state.station!==active||state.done)dialog.close();else{showQuestion();dialog.scrollTop=0;}};
$('close').onclick=()=>dialog.close();dialog.addEventListener('close',()=>{if(dialog.open)return;active=null;confirmed=false;render();lastFocus?.focus();});
$('calm').onclick=()=>{calm=!calm;$('calm').setAttribute('aria-pressed',String(calm));document.body.classList.toggle('calm',calm);};
$('replay').onclick=()=>{if(!confirm('Recommencer avec de nouveaux réglages ? Le bilan local précédent sera remplacé.'))return;state=newRun(seed());p={x:83,y:425};pet.reset();successAt=-Infinity;save();render();};
function glow(x,y,r,color){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'#ffffff00');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);}
function frame(t){
 now=t;c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,960,540);
 let arrived=null;
 if(travel){const u=reduced()?1:Math.min(1,(t-travel.at)/travel.duration),v=u*u*(3-2*u);p={x:travel.start.x+(travel.end.x-travel.start.x)*v,y:travel.start.y+(travel.end.y-travel.start.y)*v};if(u===1){arrived=travel;travel=null;}}
 if(kingdom==='soleane')paintSoleane(c,t,reduced());
 // Warm lanterns and restored machinery add a visible consequence to each mission.
 for(const [i,s] of stations.entries()){
  const done=i<state.station;if(done){glow(s.x,s.y-64,58,'#ffd28c5c');c.save();c.fillStyle='#ffdea4';for(let j=0;j<8;j++){const a=j*Math.PI/4+(reduced()?0:t/1700),r=24+j%3*7;c.beginPath();c.arc(s.x+Math.cos(a)*r,s.y-80+Math.sin(a)*r,1.8,0,Math.PI*2);c.fill();}c.restore();}
  if(globalThis.AstreonHero120?.hero){if(kingdom==='soleane')contactShadow(c,s.x+30,s.y,.68);globalThis.AstreonHero120.hero(c,{...npcStyles[i],x:s.x+30,y:s.y,scale:.68,face:p.x<s.x?-1:1,time:reduced()?0:t+i*780,pose:'idle',personalPreview:true});}
 }
 if(!reduced()){c.fillStyle=niveria?'#d9f3ff':'#fee5b6';for(let j=0;j<22;j++){const x=20+(j*137)%920,y=85+(j*59)%210+Math.sin(t/2100+j)*5;c.globalAlpha=.16+.18*Math.pow(Math.sin(t/2500+j),2);c.beginPath();c.arc(x,y,1.2,0,Math.PI*2);c.fill();}c.globalAlpha=1;}
 if(profileReady&&globalThis.AstreonHero120?.hero){
  if(kingdom==='soleane')contactShadow(c,p.x,p.y,.96);
  globalThis.AstreonHero120.hero(c,{...look,x:p.x,y:p.y,scale:.96,face,time:reduced()?0:t,pose:travel?'run':'idle',personalPreview:true});
  const species=equippedCompanion(avatar,owned);
  if(species){const f=pet.sample({x:p.x,y:p.y,t,face,zone:kingdom,species,roam:true,reduced:reduced(),dialog:dialog.open,celebrate:t-successAt<2100,interest:stations[Math.min(state.station,2)],canStand:(x,y)=>x>24&&x<930&&y>326&&y<456});drawCompanion(c,f,1.1);canvas.dataset.companion=species;}else{pet.reset();delete canvas.dataset.companion;}
 }
 if(arrived){if(arrived.show)open(arrived.i);else render();}
 requestAnimationFrame(frame);
}
window.addEventListener('focus',syncIdentity);window.addEventListener('pageshow',syncIdentity);document.addEventListener('visibilitychange',()=>{if(!document.hidden)syncIdentity();});window.addEventListener('storage',e=>{if(!account&&e.key?.startsWith('rpm-libre-v1:'))syncIdentity();});
save();render();syncIdentity();requestAnimationFrame(frame);
