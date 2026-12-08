import {parkItem,showItemCompetencies} from '../../shared/item-competencies.mjs';
import {bridges,bisectors,bridgeCheck,lineCheck,clampPoint,compassMissions,compassIntersections} from './mecanique.mjs';
import {bridgeOverlay,studioOverlay,valley,studio} from './art.mjs';
import {bridgeProof,lineProof,proofCheck} from './preuve.mjs';
import {makeSound} from './son.mjs';
import {makeCinema} from './cinema.mjs';
import {makeCoach,constructionAdvice,proofAdvice,checkPractice} from './coach.mjs';
import {newSeries,seedFromQuery} from './variantes.mjs';
import {bridgeStart,bridgeAction,bridgeBuildArt,pickIntersection,observeBisector,observationArt} from './construction.mjs';
const $=id=>document.getElementById(id);
const params=new URLSearchParams(location.search),leo=params.get('jeu')==='leo',world=leo?'leo':'bat',original=leo?[...bisectors,...compassMissions()]:bridges;
let training=params.get('mode')==='entrainement',seed=seedFromQuery(params.get('seed')),missions=training?newSeries(world,seed):original;
function seriesLabel(){$('seriesMode').textContent=training?'ENTRAÎNEMENT RENOUVELÉ':'PARCOURS DÉCOUVERTE';$('discovery').hidden=!training;}
function renew(){seed=(seed+1)>>>0;missions=newSeries(world,seed,missions);training=true;index=0;seriesLabel();start();}
seriesLabel();
let index=0,done=false,help=false,value=1,p,q,selected='p',drag=null,compass=null,proof=null,zoom=matchMedia('(max-width:600px)').matches;
let exploration=false,build=bridgeStart(),probe=.5;
const stage=$('stage');stage.innerHTML='<g id="scenery">'+(leo?studio():valley())+'</g><g id="mathLayer"></g><g id="cinemaLayer" aria-hidden="true" pointer-events="none"></g>';
const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');let motion=!motionPreference.matches;
const cinema=makeCinema({draw:(markup,s)=>{$('cinemaLayer').innerHTML=markup;if(!zoom){const [scale,x,y]=s.camera;$('scenery').setAttribute('transform','translate('+x+' '+y+') scale('+scale+')');}},clear:()=>{$('cinemaLayer').replaceChildren();$('scenery').removeAttribute('transform');},reduced:()=>!motion||motionPreference.matches||document.hidden||zoom});
function motionUI(){$('motion').setAttribute('aria-pressed',String(motion&&!motionPreference.matches));$('motion').textContent=motion&&!motionPreference.matches?'Réduire les animations':'Activer les animations';document.body.classList.toggle('still',!motion||motionPreference.matches);}
$('motion').onclick=()=>{motion=!motion;cinema.stop();motionUI();};motionPreference.addEventListener('change',()=>{cinema.stop();motionUI();});motionUI();
function interrupt(){if(cinema.running())cinema.stop();}
// All ordinary controls remain available during the decorative sequence.
for(const type of ['pointerdown','keydown','input'])document.addEventListener(type,interrupt,true);
$('skipScene').onclick=()=>cinema.stop();
function applyZoom(){cinema.stop();stage.setAttribute('viewBox',zoom?(leo?'238 35 484 464':'228 66 510 405'):'0 0 960 540');stage.classList.toggle('zoom',zoom);$('zoom').setAttribute('aria-pressed',String(zoom));$('zoom').textContent=zoom?'Voir tout le décor':'Agrandir le plan';}
$('zoom').onclick=()=>{zoom=!zoom;applyZoom();};applyZoom();
const sound=makeSound(leo?'leo':'bat',{onState:on=>{$('sound').setAttribute('aria-pressed',String(on));$('sound').textContent=on?'Couper le son':'Activer le son';$('volume').disabled=!on;$('soundStatus').textContent=on?'Ambiance active.':'Ambiance coupée.';}});
if(!sound.available){$('sound').disabled=true;$('soundStatus').textContent='Audio indisponible sur cet appareil.';}else{$('sound').onclick=async()=>{if(sound.enabled()){sound.stop();return;}$('sound').disabled=true;try{if(!await sound.start())$('soundStatus').textContent='Son indisponible. Le jeu reste accessible.';}finally{$('sound').disabled=false;}};}
$('volume').oninput=()=>sound.setVolume(Number($('volume').value)/100);
document.addEventListener('visibilitychange',()=>{if(document.hidden){sound.stop();cinema.stop();}});window.addEventListener('pagehide',()=>{sound.stop();cinema.stop();});
document.body.classList.add(leo?'world-leo':'world-bat');
const title=leo?'L’Atelier de Léonard':'Les Bâtisseurs de l’impossible';
$('gameTitle').textContent=title;document.title=title+' · Le Parc des savoirs';$('subtitle').textContent=leo?'Le dessin devient démonstration.':'La géométrie au service de la construction.';
$('review').href='../?notion='+ (leo?'symetrie-axiale':'pythagore');
const m=()=>missions[index];
const coach=makeCoach();let activePractice=null;
function clearCoach(reset=true){if(reset)coach.reset();activePractice=null;$('coach').hidden=true;$('practice').hidden=true;$('coachText').textContent='';$('practiceFeedback').textContent='';$('practiceAnswer').value='';}
function showCoach(advice){const step=coach.offer(advice);$('coach').hidden=false;$('coachLevel').textContent='AIDE '+step.level+' / 3';$('coachText').textContent=step.level===1?step.message:step.message+' '+step.method;activePractice=step.practice;$('practice').hidden=!activePractice;$('practiceFeedback').textContent='';$('practiceAnswer').value='';if(activePractice)$('practiceQuestion').textContent=activePractice.question;if(step.visual&&!proof){help=true;update();}return step;}
$('practice').onsubmit=e=>{e.preventDefault();if(!activePractice)return;if(checkPractice(activePractice,$('practiceAnswer').value)){$('practiceFeedback').textContent='Très bien ! Retourne à ta construction ou à ta justification.';}else{$('practiceFeedback').textContent=activePractice.hint;}};
function button(text,fn,label){const b=document.createElement('button');b.type='button';b.textContent=text;if(label)b.setAttribute('aria-label',label);b.onclick=fn;return b;}
function update(){
 $('mathLayer').innerHTML=leo?studioOverlay(m(),p,q,selected,done,help,compass,!!proof):bridgeOverlay(m(),value,done,help,!!proof);
 if(done&&exploration){if(leo){$('mathLayer').innerHTML+=observationArt(m(),p,q,probe);const d=observeBisector(m(),p,q,probe),fmt=n=>n.toLocaleString('fr-FR',{maximumFractionDigits:2});$('exploreStatus').textContent='MA ≈ '+fmt(d.da)+' unités ; MB ≈ '+fmt(d.db)+' unités. Les distances exactes sont égales.';}else{$('mathLayer').innerHTML=bridgeBuildArt(m(),build);$('exploreStatus').textContent=build.crossed?'Traversée illustrée terminée. Ce modèle ne simule pas la résistance réelle.':build.installed.filter(Boolean).length+'/3 renforts posés. Choisis leur longueur.';$('crossBridge').disabled=!build.installed.every(Boolean)||build.crossed;for(const b of $('bayButtons').querySelectorAll('button'))b.disabled=build.installed[Number(b.dataset.bay)];}}
 $('stage').setAttribute('aria-label',$('given').textContent);
 if(compass){$('radiusValue').textContent=String(compass.radius).replace('.',',')+' unités';$('radius').value=compass.radius;$('arcA').setAttribute('aria-pressed',String(compass.a));$('arcB').setAttribute('aria-pressed',String(compass.b));$('markPoint').disabled=done||!compass.a||!compass.b||!compass.intersections||compass.marked===2;$('markPoint').textContent=compass.marked===0?'Marquer P':compass.marked===1?'Marquer Q':'Deux intersections marquées';$('coords').textContent=compass.a&&compass.b?(compass.intersections?'Deux intersections visibles · '+compass.marked+'/2 marquées':'Aucune paire d’intersections visible : ajuste le rayon.'):'Trace les deux cercles avec la même ouverture.';}else if(leo){$('coords').textContent='P ('+p.join(' ; ')+') · Q ('+q.join(' ; ')+')';$('handleP').setAttribute('aria-pressed',String(selected==='p'));$('handleQ').setAttribute('aria-pressed',String(selected==='q'));}else{$('length').value=value;$('value').textContent=value+' m';}
}
function markIntersection(i){if(!compass||!compass.a||!compass.b||!compass.intersections||i<0||i>1||compass.used.includes(i)||done||proof)return;const pt=compass.intersections[i];if(compass.marked===0)p=pt;else q=pt;compass.used.push(i);compass.marked++;sound.cue('place');update();}
function move(dx,dy){if(done||compass||proof)return;const pos=selected==='p'?p:q;const next=clampPoint([pos[0]+dx,pos[1]+dy]);if(selected==='p')p=next;else q=next;update();}
function setValue(n){if(done||proof)return;value=Math.min(32,Math.max(1,Math.round(n)));update();}
function start(){
 cinema.stop();clearCoach();exploration=false;build=bridgeStart();probe=.5;$('explore').hidden=true;$('explorePanel').hidden=true;$('probe').value=50;$('buildLength').value=1;$('buildValue').textContent='1 m';done=false;help=false;drag=null;proof=null;selected='p';$('proof').hidden=true;$('proofFields').replaceChildren();$('proofFeedback').textContent='';$('proofConclusion').textContent='';$('proofSubmit').disabled=false;$('proofEdit').hidden=false;const mission=m();value=3;p=mission.p?.slice();q=mission.q?.slice();compass=mission.compass?{radius:2,a:false,b:false,marked:0,intersections:null,used:[]}:null;
 $('step').textContent='CHANTIER '+(index+1)+' / '+missions.length;$('mission').textContent=leo?'TABLE DE CONSTRUCTION':'PLAN DE CONSTRUCTION';$('missionTitle').textContent=mission.title;$('story').textContent=mission.story;showItemCompetencies($('story'),parkItem(leo?'leo':'bat',mission));
 $('given').textContent=leo?'A ('+mission.a.join(' ; ')+') et B ('+mission.b.join(' ; ')+'). Construis la médiatrice de [AB].':'Triangle ABC rectangle en A. '+[['AB',mission.a,'a'],['AC',mission.b,'b'],['BC',mission.c,'c']].map(([name,length,key])=>name+' = '+(mission.missing===key?'?':length+' m')).join(' · ')+'.';
 $('feedback').textContent='';$('feedback').className='';$('next').hidden=true;$('review').hidden=true;$('verify').hidden=false;$('hint').disabled=false;
 const c=$('controls');c.replaceChildren();
 if(compass){
  $('caption').textContent='Choisis une ouverture, touche A puis B pour tracer les cercles et touche leurs intersections. Les boutons restent disponibles.';
  const label=document.createElement('label');label.htmlFor='radius';label.textContent='Ouverture du compas';const out=document.createElement('output');out.id='radiusValue';out.className='value';out.htmlFor='radius';const slider=document.createElement('input');slider.id='radius';slider.type='range';slider.min=1;slider.max=12;slider.step=.25;slider.oninput=()=>{compass.radius=Number(slider.value);compass.a=false;compass.b=false;compass.marked=0;compass.used=[];compass.intersections=null;update();};const arcs=document.createElement('div');arcs.className='handles';for(const name of ['a','b']){const b=button('Tracer depuis '+name.toUpperCase(),()=>{compass[name]=true;compass.intersections=compassIntersections(m(),compass.radius);update();});b.id='arc'+name.toUpperCase();arcs.append(b);}const coords=document.createElement('p');coords.id='coords';coords.className='coordinates';coords.setAttribute('aria-live','polite');const mark=button('Marquer P',()=>{if(!compass.intersections||!compass.a||!compass.b||compass.marked>=2)return;markIntersection(compass.intersections.findIndex((_,i)=>!compass.used.includes(i)));});mark.id='markPoint';c.append(label,out,slider,arcs,coords,mark);
 }else if(leo){
  $('caption').textContent='Déplace P ou Q sur la grille. Sélectionne un point puis touche la grille, ou utilise les flèches.';
  const handles=document.createElement('div');handles.className='handles';for(const name of ['p','q']){const b=button('Point '+name.toUpperCase(),()=>{selected=name;update();});b.id='handle'+name.toUpperCase();handles.append(b);}
  const coords=document.createElement('p');coords.id='coords';coords.className='coordinates';coords.setAttribute('aria-live','polite');const axis=document.createElement('div');axis.className='axis';for(const [label,dx,dy,desc] of [['←',-1,0,'Gauche'],['→',1,0,'Droite'],['↑',0,1,'Haut'],['↓',0,-1,'Bas']])axis.append(button(label,()=>move(dx,dy),desc));c.append(handles,coords,axis);
 }else{
  $('caption').textContent='Plan à l’échelle : ajuste la longueur de la poutre. Les données connues sont indiquées sur la figure.';
  const label=document.createElement('label');label.htmlFor='length';label.textContent='Longueur du renfort '+(mission.missing==='c'?'[BC]':mission.missing==='b'?'[AC]':'[AB]');const out=document.createElement('output');out.id='value';out.className='value';out.htmlFor='length';const adjust=document.createElement('div');adjust.className='adjust';const slider=document.createElement('input');slider.id='length';slider.type='range';slider.min=1;slider.max=32;slider.step=1;slider.oninput=()=>setValue(Number(slider.value));adjust.append(button('−',()=>setValue(value-1),'Réduire la longueur'),slider,button('+',()=>setValue(value+1),'Augmenter la longueur'));c.append(label,out,adjust);
 }update();
 cinema.play(leo?'leo':'bat','intro',index);
}
$('hint').onclick=()=>{if(proof)return;sound.cue('hint');help=true;$('feedback').className='';$('feedback').textContent=compass?'L’ouverture doit être strictement supérieure à la moitié de AB, sans sortir du plan. Trace un cercle depuis A, puis depuis B, avec le même rayon.':leo?'La médiatrice est perpendiculaire à [AB] et passe par son milieu. Les deux arcs de compas ont le même rayon.':m().hint+' Calcule la racine carrée du résultat.';update();};
$('verify').onclick=()=>{
 if(done||proof)return;const result=compass?{ok:compass.a&&compass.b&&!!compass.intersections&&compass.marked===2}:leo?lineCheck(m(),p,q):bridgeCheck(m(),value);
 if(!result.ok){$('feedback').className='';const advice=constructionAdvice(m(),{kind:compass?'compass':leo?'line':'bridge',result,compass});$('feedback').textContent=advice.message;showCoach(advice);return;}
 openProof();
};
function openProof(){
 clearCoach();sound.cue('place');proof=leo?lineProof(!!compass):bridgeProof(m());drag=null;
 for(const el of $('controls').querySelectorAll('button,input'))el.disabled=true;
 $('hint').disabled=true;$('verify').hidden=true;$('feedback').className='good';$('feedback').textContent='La construction est correcte. Justifie-la pour terminer la mission.';
 $('proof').hidden=false;$('proofIntro').textContent=proof.intro;$('proofTheorem').textContent=proof.theorem;$('proofFormula').textContent=proof.formula||'';$('proofFormula').hidden=!proof.formula;$('proofFields').replaceChildren();$('proofFeedback').textContent='';
 for(const [i,f] of proof.fields.entries()){
  const label=document.createElement('label');label.textContent=f.label;const input=document.createElement(f.choices?'select':'input');input.id='proofField'+i;input.required=true;
  if(f.choices){const empty=document.createElement('option');empty.value='';empty.textContent='Choisir…';input.append(empty);for(const choice of f.choices){const option=document.createElement('option');option.value=choice;option.textContent=choice;input.append(option);}}
  else{input.type='text';input.inputMode='numeric';input.autocomplete='off';input.maxLength=8;}
  label.append(input);$('proofFields').append(label);
 }update();$('proofField0').focus();
}
$('proofEdit').onclick=()=>{if(!proof||done)return;clearCoach();proof=null;$('proof').hidden=true;$('proofFeedback').textContent='';$('feedback').textContent='Tu peux ajuster la construction.';$('feedback').className='';$('verify').hidden=false;$('hint').disabled=false;for(const el of $('controls').querySelectorAll('button,input'))el.disabled=false;update();};
$('proof').onsubmit=e=>{e.preventDefault();if(!proof||done)return;const values=proof.fields.map((f,i)=>$('proofField'+i).value),result=proofCheck(proof,values);
 for(const [i,ok] of result.details.entries())$('proofField'+i).setAttribute('aria-invalid',String(!ok));
 if(!result.ok){const advice=proofAdvice(m(),proof,values,result,leo?'line':'bridge');$('proofFeedback').textContent=advice.message;showCoach(advice);$('proofField'+result.details.indexOf(false)).focus();return;}
 clearCoach();
 $('proofFeedback').textContent='Justification réussie.';$('proofConclusion').textContent=proof.conclusion;$('proofSubmit').disabled=true;$('proofEdit').hidden=true;for(const el of $('proofFields').querySelectorAll('input,select'))el.disabled=true;
 done=true;sound.cue('success');$('feedback').className='good';$('feedback').textContent=leo?'Exact ! Ta droite est perpendiculaire à [AB] et passe par son milieu.':'Exact ! '+m().hint+' La longueur cherchée vaut '+value+' m.';for(const b of $('controls').querySelectorAll('button,input'))b.disabled=true;$('hint').disabled=true;$('verify').hidden=true;if(zoom&&!leo){zoom=false;applyZoom();}$('next').textContent=index===missions.length-1?'Jouer une nouvelle série':'Mission suivante';$('next').hidden=false;if(index===missions.length-1){$('review').hidden=false;$('review').textContent='Revenir à la révision';}$('explore').hidden=false;$('explore').textContent=leo?'Explorer les distances':'Assembler les trois travées';$('next').focus();update();cinema.play(leo?'leo':'bat','success',index);
};
$('explore').onclick=()=>{if(!done)return;cinema.stop();exploration=!exploration;$('explorePanel').hidden=!exploration;$('explore').textContent=exploration?'Revenir à la construction':leo?'Explorer les distances':'Assembler les trois travées';if(exploration){$('probeControls').hidden=!leo;$('bridgeControls').hidden=leo;if(!leo&&zoom){zoom=false;applyZoom();}}update();};
$('probe').oninput=()=>{if(done&&exploration&&leo){probe=Number($('probe').value)/100;update();}};
$('buildLength').oninput=()=>{if(done&&exploration&&!leo){build=bridgeAction(m(),build,{type:'length',value:Number($('buildLength').value)});$('buildValue').textContent=build.length+' m';}};
for(const b of $('bayButtons').querySelectorAll('button'))b.onclick=()=>{if(!done||!exploration||leo)return;const old=build;build=bridgeAction(m(),build,{type:'install',bay:Number(b.dataset.bay)});update();if(old===build)$('exploreStatus').textContent='Ce renfort ne correspond pas à la diagonale de la travée.';else sound.cue('place');};
$('crossBridge').onclick=()=>{if(done&&exploration&&!leo){build=bridgeAction(m(),build,{type:'cross'});update();sound.cue('success');}};
$('next').onclick=()=>{if(done){sound.cue('turn');if(index===missions.length-1)renew();else{index++;start();}$('missionTitle').scrollIntoView({block:'nearest'});}};
$('discovery').onclick=()=>{if(!training)return;missions=original;training=false;index=0;seriesLabel();start();};
function coords(event){const svg=$('stage'),matrix=svg.getScreenCTM();if(!matrix)return null;const loc=new DOMPoint(event.clientX,event.clientY).matrixTransform(matrix.inverse());if(loc.x<288||loc.x>672||loc.y<75||loc.y>459)return null;return clampPoint([(loc.x-288)/32,(459-loc.y)/32]);}
$('stage').addEventListener('pointerdown',e=>{if(leo&&compass&&!done&&!proof){const mat=stage.getScreenCTM();if(!mat)return;const pos=new DOMPoint(e.clientX,e.clientY).matrixTransform(mat.inverse()),pt=[(pos.x-288)/32,(459-pos.y)/32];if(compass.a&&compass.b){const i=pickIntersection(compass.intersections,compass.used,pt);if(i>=0){markIntersection(i);return;}}for(const name of ['a','b'])if(Math.hypot(pt[0]-m()[name][0],pt[1]-m()[name][1])<=.45){compass[name]=true;compass.intersections=compassIntersections(m(),compass.radius);update();return;}return;}if(!leo||done||compass||proof||drag!==null)return;const pt=coords(e);if(!pt)return;drag=e.pointerId;$('stage').setPointerCapture(e.pointerId);if(pt[0]===p[0]&&pt[1]===p[1])selected='p';else if(pt[0]===q[0]&&pt[1]===q[1])selected='q';if(selected==='p')p=pt;else q=pt;update();});
$('stage').addEventListener('pointermove',e=>{if(drag!==e.pointerId||done||compass||proof)return;const pt=coords(e);if(!pt)return;if(selected==='p')p=pt;else q=pt;update();});
for(const event of ['pointerup','pointercancel','lostpointercapture'])$('stage').addEventListener(event,e=>{if(e.pointerId===drag)drag=null;});
start();
