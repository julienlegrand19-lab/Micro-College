import {bridges,bisectors,bridgeCheck,lineCheck,clampPoint} from './mecanique.mjs';
import {bridgeArt,studioArt} from './art.mjs';
const $=id=>document.getElementById(id);
const leo=new URLSearchParams(location.search).get('jeu')==='leo',missions=leo?bisectors:bridges;
let index=0,done=false,help=false,value=1,p,q,selected='p',drag=null;
const title=leo?'L’Atelier de Léonard':'Les Bâtisseurs de l’impossible';
$('gameTitle').textContent=title;document.title=title+' · Le Parc des savoirs';$('subtitle').textContent=leo?'Le dessin devient démonstration.':'La géométrie au service de la construction.';
$('review').href='../?notion='+ (leo?'symetrie-axiale':'pythagore');
const m=()=>missions[index];
function button(text,fn,label){const b=document.createElement('button');b.type='button';b.textContent=text;if(label)b.setAttribute('aria-label',label);b.onclick=fn;return b;}
function update(){
 $('stage').innerHTML=leo?studioArt(m(),p,q,selected,done,help):bridgeArt(m(),value,done,help);
 $('stage').setAttribute('aria-label',leo?'Segment AB et droite passant par P et Q sur une grille.':'Triangle ABC rectangle en A, poutre ajustable.');
 if(leo){$('coords').textContent='P ('+p.join(' ; ')+') · Q ('+q.join(' ; ')+')';$('handleP').setAttribute('aria-pressed',String(selected==='p'));$('handleQ').setAttribute('aria-pressed',String(selected==='q'));}else{$('length').value=value;$('value').textContent=value+' m';}
}
function move(dx,dy){if(done)return;const pos=selected==='p'?p:q;const next=clampPoint([pos[0]+dx,pos[1]+dy]);if(selected==='p')p=next;else q=next;update();}
function setValue(n){if(done)return;value=Math.min(32,Math.max(1,Math.round(n)));update();}
function start(){
 done=false;help=false;drag=null;selected='p';const mission=m();value=3;p=mission.p?.slice();q=mission.q?.slice();
 $('step').textContent='CHANTIER '+(index+1)+' / '+missions.length;$('mission').textContent=leo?'TABLE DE CONSTRUCTION':'PLAN DE CONSTRUCTION';$('missionTitle').textContent=mission.title;$('story').textContent=mission.story;$('feedback').textContent='';$('feedback').className='';$('next').hidden=true;$('review').hidden=true;$('verify').hidden=false;$('hint').disabled=false;
 const c=$('controls');c.replaceChildren();
 if(leo){
  $('caption').textContent='Déplace P ou Q sur la grille. Sélectionne un point puis touche la grille, ou utilise les flèches.';
  const handles=document.createElement('div');handles.className='handles';for(const name of ['p','q']){const b=button('Point '+name.toUpperCase(),()=>{selected=name;update();});b.id='handle'+name.toUpperCase();handles.append(b);}
  const coords=document.createElement('p');coords.id='coords';coords.className='coordinates';coords.setAttribute('aria-live','polite');const axis=document.createElement('div');axis.className='axis';for(const [label,dx,dy,desc] of [['←',-1,0,'Gauche'],['→',1,0,'Droite'],['↑',0,1,'Haut'],['↓',0,-1,'Bas']])axis.append(button(label,()=>move(dx,dy),desc));c.append(handles,coords,axis);
 }else{
  $('caption').textContent='Plan à l’échelle : ajuste la longueur de la poutre. Les données connues sont indiquées sur la figure.';
  const label=document.createElement('label');label.htmlFor='length';label.textContent='Longueur du renfort '+(mission.missing==='c'?'[BC]':'[AC]');const out=document.createElement('output');out.id='value';out.className='value';out.htmlFor='length';const adjust=document.createElement('div');adjust.className='adjust';const slider=document.createElement('input');slider.id='length';slider.type='range';slider.min=1;slider.max=32;slider.step=1;slider.oninput=()=>setValue(Number(slider.value));adjust.append(button('−',()=>setValue(value-1),'Réduire la longueur'),slider,button('+',()=>setValue(value+1),'Augmenter la longueur'));c.append(label,out,adjust);
 }update();
}
$('hint').onclick=()=>{help=true;$('feedback').className='';$('feedback').textContent=leo?'La médiatrice est perpendiculaire à [AB] et passe par son milieu. Les deux arcs de compas ont le même rayon.':m().hint+' Calcule la racine carrée du résultat.';update();};
$('verify').onclick=()=>{
 if(done)return;const result=leo?lineCheck(m(),p,q):bridgeCheck(m(),value);
 if(!result.ok){$('feedback').className='';$('feedback').textContent=leo?(!result.distinct?'P et Q doivent être distincts.':!result.perpendicular?'Ta droite doit être perpendiculaire à [AB].':'Ta droite doit passer par le milieu de [AB].'):(result.delta<0?'La poutre est trop courte.':'La poutre est trop longue.')+' Reprends le calcul avec Pythagore.';return;}
 done=true;$('feedback').className='good';$('feedback').textContent=leo?'Exact ! Ta droite est perpendiculaire à [AB] et passe par son milieu.':'Exact ! '+m().hint+' La longueur cherchée vaut '+value+' m.';for(const b of $('controls').querySelectorAll('button,input'))b.disabled=true;$('hint').disabled=true;$('verify').hidden=true;$('next').textContent=index===missions.length-1?'Recommencer les missions':'Mission suivante';$('next').hidden=false;if(index===missions.length-1){$('review').hidden=false;$('review').textContent='Revenir à la révision';}$('next').focus();update();
};
$('next').onclick=()=>{if(done){index=(index+1)%missions.length;start();$('missionTitle').scrollIntoView({block:'nearest'});}};
function coords(event){const svg=$('stage'),matrix=svg.getScreenCTM();if(!matrix)return null;const loc=new DOMPoint(event.clientX,event.clientY).matrixTransform(matrix.inverse());if(loc.x<288||loc.x>672||loc.y<75||loc.y>459)return null;return clampPoint([(loc.x-288)/32,(459-loc.y)/32]);}
$('stage').addEventListener('pointerdown',e=>{if(!leo||done)return;const pt=coords(e);if(!pt)return;drag=e.pointerId;$('stage').setPointerCapture(e.pointerId);if(pt[0]===p[0]&&pt[1]===p[1])selected='p';else if(pt[0]===q[0]&&pt[1]===q[1])selected='q';if(selected==='p')p=pt;else q=pt;update();});
$('stage').addEventListener('pointermove',e=>{if(drag!==e.pointerId||done)return;const pt=coords(e);if(!pt)return;if(selected==='p')p=pt;else q=pt;update();});
for(const event of ['pointerup','pointercancel','lostpointercapture'])$('stage').addEventListener(event,()=>drag=null);
start();
