import {newPlatform,platformStep,platformReset,gateNear,openPlatformGate,chestNear,claimPlatformChest,paintPlatform} from './crotone-platform-v23.mjs';
import {mechanisms,mechanism,mechanismValue,geometry,comparisonOK,apparatusAt,paintMechanism,paintPuzzle} from './crotone-mechanisms-v22.mjs';
import {newTactical,tacticalThreat,tacticalDefense,tacticalStrike,tacticalX,paintArena,paintDefense,stances} from './crotone-tactics-v21.mjs';
import {guardianX,powers,newDuel,duelAllowed,duelChallenge,strike,duelPose} from './crotone-duel.mjs';
import {objects,newQuest,normalizeQuest,visitQuest,objectAt,collectQuest,puzzleFor,solveQuest,masterQuest,questObjective,inventoryLabels,routeGoal} from './crotone-quests.mjs';
import {REST,createVoice,compileMouth,mouthAt} from './rpm-voice.mjs';
import {cameraTarget,cameraStep,project,unprojectX,canvasPoint,spellFrame,paintSpell} from './crotone-cinema-v20.mjs';
import {createPerformance,advancePerformance,conversationTarget} from './crotone-performance-v19.mjs';
import {paintCostume,costumeGeometry} from './crotone-costume-v18.mjs';
import {marketStall,actorGround,sceneLight} from './crotone-art-v17.mjs';
import {createScenery} from './crotone-scenery.mjs';
import {createAudio,contacts} from './rpm-audio.mjs';
import {scenes,sceneAt,lessonGeometry} from './crotone-scenes.mjs';
import {rigBehavior,getProvider} from './studio-bridge.mjs';
import {references,inspectAsset,candidateFor,originalFor,anchorPreview} from './crotone-assets.mjs';
import {placement} from './core.mjs';
import {WORLD,FLOOR,stations,calibrate,pose,closest,answer,gaze} from './crotone-model.mjs';
const $=id=>document.getElementById(id),cv=$('scene'),c=cv.getContext('2d');
const W=960,H=420,raw=await fetch('./gait_v160.json').then(r=>{if(!r.ok)throw Error('Profil indisponible');return r.json()}),p=calibrate(raw);
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
let x=160,phase=0,face=1,cam=0,left=false,right=false,target=null,dialog=null,visits=new Set(),won=false,last=null,settle=1;
const clamp=(v,a,b)=>Math.max(a,Math.min(v,b)),colors=[['#b98650','#d9af84','#594236'],['#74978e','#bc875e','#3d302a'],['#ad6a56','#dfb991','#705341'],['#7798a9','#dfb991','#705341'],['#8b9871','#d9ac84','#594236'],['#526d93','#ddb995','#8e8d8a']];
const records=[],behaviors={huile:'Marchand',pain:'Artisan',nikos:'eleve_rouge',leon:'eleve_vert',daphne:'daphne',maitre:'Ancien'};
let dialogStart=null,cut=null,cutStart=0,cutIndex=-1,cutClock=0;
const SAVE='astreon-rpm-crotone-practice-v1';
let quest=newQuest(),storageOK=true;try{quest=normalizeQuest(JSON.parse(localStorage.getItem(SAVE)||'null'));}catch(e){storageOK=false;}
visits=new Set(quest.visited);won=quest.master;
const audio=createAudio(),voice=createVoice(message=>{$('voice-status').textContent=message;});
let silentPlan=null,silentActor=null,silentTime=0;
function lineSpeech(actor,text){silentActor=actor;silentPlan=compileMouth(text);silentTime=0;voice.speak(actor,text);}
function endSpeech(){voice.stop();silentActor=null;silentPlan=null;}
function mouthFor(actor){if(still)return REST;if(voice.enabled())return voice.sample(actor);return silentPlan&&silentActor===actor?mouthAt(silentPlan,silentTime):REST;}
const scenery=createScenery((w,h)=>document.createElement('canvas'),WORLD,W,H,FLOOR);
const neutral={gesture:0,nod:0,cape:0};
const performances=new Map();let previousRender=null;
function perform(id,input,dt){if(!performances.has(id))performances.set(id,createPerformance(input.face));return advancePerformance(performances.get(id),input,dt,still);}
let activePuzzle=null,duel=null,fx='idle',fxStart=0,fxPower='equerre';
let camera={cam:0,zoom:1,mode:'walk'};
let arenaX=1560,arenaPhase=0,arenaSettle=1,defenseTime=0;
function duelClose(){duel=null;fx='idle';$('duel').hidden=true;}
function duelStart(){if(dialog||cut||duel||quest.guardian||!duelAllowed(quest,x))return;stop();endSpeech();duel=newTactical();arenaX=x;arenaPhase=0;arenaSettle=1;fx='idle';$('duel').hidden=false;$('duel-result').textContent='Observe les zones menacées et prépare ta défense. Aucun chronomètre.';refreshDuel();$('duel').scrollIntoView({block:'nearest'});}
function refreshDuel(){
 const q=duelChallenge(duel),threat=tacticalThreat(duel),defending=!!q&&duel.stage==='defense';
 $('duel-progress').textContent='Sceaux : '+duel.round+'/3 · Énergie : '+duel.energy+'/3 · Défenses réussies : '+duel.defended+'/'+duel.defenses;
 $('duel-title').textContent=q?.title||(duel.won?'Victoire !':'Entraînement à reprendre');
 $('duel-question').textContent=q&&duel.stage==='attack'?q.prompt:'';
 $('tactics').hidden=!defending;$('threat-title').textContent=threat?.name||'';$('threat-tell').textContent=threat?.tell||'';
 $('duel-form').hidden=!q||duel.stage!=='attack';$('duel-retry').hidden=!duel.failed;$('duel-power').value='';$('duel-value').value='';
}
for(const stance of stances)$('tactic-'+stance.id).addEventListener('click',()=>{
 if(!duel||!duelAllowed(quest,x))return;
 const result=tacticalDefense(duel,stance.id);if(result.type==='closed')return;
 defenseTime=last??0;fx='idle';$('duel-result').textContent=result.message;audio.play(result.type==='safe'?'jeu.validation':'jeu.erreur');refreshDuel();
});
$('challenge').addEventListener('click',duelStart);
$('duel-close').addEventListener('click',duelClose);
$('duel-retry').addEventListener('click',()=>{if(!duel?.failed)return;duel=newTactical();arenaX=x;arenaPhase=0;arenaSettle=1;fx='idle';$('duel-result').textContent='Nouvel essai : les objets restent acquis.';refreshDuel();});
$('duel-form').addEventListener('submit',e=>{e.preventDefault();if(!duel||!duelAllowed(quest,x))return;const chosenPower=$('duel-power').value;const result=tacticalStrike(duel,chosenPower,$('duel-value').value);if(result.type==='closed')return;$('duel-result').textContent=result.message;if(result.type==='choose')return;fx=result.type==='lost'?'wrong':result.type;fxPower=chosenPower;fxStart=last??0;audio.play(result.type==='hit'||result.type==='victory'?'jeu.validation':'jeu.erreur');if(duel.won&&!quest.guardian){quest.guardian=true;quest.items.push('amulette');refreshQuest(true);$('quest-message').textContent='Le gardien reconnaît ton savoir : amulette obtenue !';}refreshDuel();});
function goalPosition(goal){
 if(!goal)return null;
 if(goal.kind==='guardian')return guardianX;
 return (goal.kind==='npc'?stations:objects).find(a=>a.id===goal.id)?.x??null;
}
function guideAction(){
 if(dialog||cut||duel)return;
 const goal=routeGoal(quest),gx=goalPosition(goal);
 if(gx===null)return;
 if(Math.abs(x-gx)<=50){
  if(goal.kind==='npc')speak();
  else if(goal.kind==='object')pickup();
  else duelStart();
  return;
 }
 left=right=false;target=clamp(gx+(x<gx?-42:42),60,WORLD-60);
}
$('guide').addEventListener('click',guideAction);
function drawRoute(goal,gx){
 const mx=24,my=385,mw=350;
 const px=a=>mx+clamp(a/WORLD,0,1)*mw;
 rect(mx-9,my-16,mw+18,39,'#142d37ec');line([mx,my],[mx+mw,my],'#728e8f',3);
 line([px(cam),my],[px(cam+W/camera.zoom),my],'#b9d1c8',5);
 for(const s of stations)ellipse(px(s.x),my,3.8,3.8,visits.has(s.id)?'#91d3ab':'#c3ac86');
 for(const o of objects)if(!quest.items.includes(o.id))ellipse(px(o.x),my,2.4,2.4,'#e1bd70');
 if(gx!==null){ellipse(px(gx),my,8,8,'#e8c175');ellipse(px(gx),my,4,4,'#664d29');}
 ellipse(px(x),my,5,5,'#fff8df');
 c.font='11px system-ui';c.fillStyle='#efe1bb';c.textAlign='left';c.fillText('Marché',mx,my+16);c.textAlign='right';c.fillText('Cour du maître',mx+mw,my+16);c.textAlign='left';
 if(goal&&gx!==null){
  const sx=project(camera,gx,FLOOR)[0];
  if(sx>36&&sx<W-36){
   const yy=goal.kind==='object'?FLOOR-58:goal.kind==='guardian'?FLOOR-170:140;
   const glow=still?0:Math.sin((last??0)/300)*3;
   const y=clamp(project(camera,gx,yy)[1]+glow,65,H-70);
   poly([[sx,y-13],[sx+9,y-4],[sx,y+7],[sx-9,y-4]],'#f6d184','#5a4729',1.8);
   line([sx,y+7],[sx,y+15],'#f6d184',2);
  }else{
   const edge=sx<=36?29:W-29;
   const sign=sx<=36?-1:1;
   poly([[edge+sign*10,95],[edge-sign*10,85],[edge-sign*10,105]],'#f6d184','#594727',1.6);
  }
 }
}
function refreshQuest(save=false){
 $('mission').textContent=questObjective(quest);
 const goal=routeGoal(quest);$('chapter-progress').textContent=goal?'Étape '+goal.step+' / '+goal.total:'Aventure terminée';
 $('visited').textContent=quest.visited.length+'/'+stations.length+' rencontres';
 $('inventory').textContent=inventoryLabels(quest).join(' · ')||'Sac vide';
 $('quest-count').textContent=quest.solved.length+'/3 missions annexes et de préparation';
 if(save){try{localStorage.setItem(SAVE,JSON.stringify(quest));}catch(e){storageOK=false;}}
 $('save-status').textContent=storageOK?'Progression locale du prototype (sans note).':'Sauvegarde indisponible : progression limitée à cette page.';
}
function drawGuardian(t){
 const g=duelPose((t-fxStart)/700,fx,still),gx=guardianX,gy=FLOOR;
 ellipse(gx,gy+2,43,9,'#2c283855');c.save();c.translate(gx,gy);c.rotate(g.lean*Math.PI/180);
 const a=quest.guardian?'#a6dcb0':'#72d7c8',stone=grad(-36,-120,36,-10,'#4e656a','#99a5a0','#485c63');
 poly([[-24,-56],[-31,-5],[-7,-5],[-3,-48]],stone,'#34434a',2);
 poly([[8,-48],[7,-5],[32,-5],[25,-56]],stone,'#34434a',2);
 poly([[-33,-117],[31,-117],[37,-65],[19,-48],[-20,-48],[-38,-68]],stone,'#34434a',2);
 poly([[-22,-151],[23,-151],[30,-135],[22,-112],[-22,-112],[-30,-135]],stone,'#34434a',2);
 rect(-17,-140,34,10,'#293b43');rect(-14,-137,10,3,a);rect(4,-137,10,3,a);
 poly([[-5,-105],[16,-86],[-9,-70],[-19,-89]],'#284d53',a,1.4);
 line([-9,-92],[8,-87],a,2);line([8,-87],[-6,-77],a,2);
 for(const side of [-1,1]){c.save();c.translate(side*34,-104);c.rotate(side*g.arm*Math.PI/180);poly([[-12,-5],[12,-5],[16,38],[4,50],[-14,42]],stone,'#34434a',2);line([-8,16],[8,16],'#e1e4ce55',1);c.restore();}
 for(let i=0;i<3;i++){const y=-125+i*23;line([-25,y],[-19,y+8],'#3b5055',1);line([21,y+3],[26,y+7],'#cad3c4',1);}
 c.restore();
 if(duel&&fx!=='idle')paintSpell(c,spellFrame(fxPower,fx,(t-fxStart)/700,arenaX,gx,still),gx);
}
function drawObject(o,t){
 const y=FLOOR-19-(still?0:Math.sin(t/350)*3);
 ellipse(o.x,FLOOR+1,19,4,'#352e293b');
 ellipse(o.x,y,17,17,'#e9c78055');
 if(o.id==='corde'){for(let i=0;i<3;i++){c.beginPath();c.ellipse(o.x,y+i*2,11-i,5,0,0,Math.PI*2);c.strokeStyle='#805b37';c.lineWidth=2.8;c.stroke();}line([o.x+9,y],[o.x+14,y+11],'#916a40',2);}
 else if(o.id==='tablette'){rect(o.x-11,y-13,22,25,'#805b3b');rect(o.x-8,y-10,16,19,'#e1c691');for(let i=0;i<3;i++)line([o.x-5,y-6+i*5],[o.x+5,y-6+i*5],'#92714d',1);}
 else{ellipse(o.x,y,12,12,'#b7832e');ellipse(o.x,y,9,9,'#f4d18a');poly([[o.x,y-6],[o.x+6,y+5],[o.x-6,y+5]],'#8f652e');}
}
function pickup(){
 if(dialog||cut||duel)return;const o=objectAt(quest,x);if(!o)return;
 if(collectQuest(quest,o.id,x)){audio.play('jeu.objet');$('quest-message').textContent=o.name+' ajouté au sac.';refreshQuest(true);}
 else $('quest-message').textContent=o.id==='sceau'?'Le maître doit d’abord valider ton épreuve.':'Parle d’abord au personnage qui te confie cet objet.';
}
$('collect').addEventListener('click',pickup);
$('restart-quest').addEventListener('click',()=>{$('reset-confirm').hidden=false;});
$('cancel-reset').addEventListener('click',()=>{$('reset-confirm').hidden=true;});
$('confirm-reset').addEventListener('click',()=>{if(cut)finishCut();duelClose();close();stop();quest=newQuest();visits=new Set();won=false;x=160;phase=0;face=1;settle=1;cam=0;$('reset-confirm').hidden=true;$('quest-message').textContent='Nouvelle aventure.';refreshQuest(true);});

function rect(x,y,w,h,fill){c.fillStyle=fill;c.fillRect(x,y,w,h)}
function poly(points,fill,stroke=null,w=1){c.beginPath();points.forEach(([a,b],i)=>i?c.lineTo(a,b):c.moveTo(a,b));c.closePath();c.fillStyle=fill;c.fill();if(stroke){c.lineWidth=w;c.strokeStyle=stroke;c.stroke()}}
function ellipse(x,y,a,b,fill){c.beginPath();c.ellipse(x,y,a,b,0,0,Math.PI*2);c.fillStyle=fill;c.fill()}
function line(a,b,col,w=1){c.beginPath();c.moveTo(...a);c.lineTo(...b);c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.stroke()}
function grad(x,y,X,Y,...stops){const g=c.createLinearGradient(x,y,X,Y);stops.forEach((v,i)=>g.addColorStop(i/(stops.length-1),v));return g}
function noise(i){const n=Math.sin(i*81.3+13.2)*43258.55;return n-Math.floor(n)}
function building(bx,w,h,i){
 const y=276-h,base=i%3===0?'#d8bd90':i%3===1?'#e7d2ab':'#c6af8e';
 rect(bx,y,w,h,grad(bx,y,bx+w,y,'#b39978',base,'#c7ab82'));
 rect(bx,y,w,7,'#ebd8b6');rect(bx,268,w,8,'#a39175');
 poly([[bx-10,y],[bx+w/2,y-35],[bx+w+10,y]],'#9c5e49','#764e40',1);
 poly([[bx-10,y],[bx+w/2,y-35],[bx+w/2+12,y-27],[bx+5,y]],'#c28765');
 for(let j=0;j<7;j++)line([bx+5+j*w/7,y-1],[bx+w/2+(j-3)*4,y-28],'#744e432e',1);
 for(let j=0;j<Math.floor(w/36);j++){
  const xx=bx+16+j*36;rect(xx,y+22,13,22,'#6c7776');rect(xx,y+22,2,22,'#f1dfbf');line([xx+6,y+23],[xx+6,y+43],'#b4b1a1',1);
 }
 rect(bx+w*.48-15,220,30,56,grad(bx,220,bx+w,276,'#896b50','#554c45'));rect(bx+w*.48-18,217,36,6,'#eddbbd');
 for(let j=0;j<14;j++){const xx=bx+noise(i*19+j)*(w-12),yy=y+13+noise(i*21+j+7)*(h-20);line([xx,yy],[xx+10,yy],'#8a6e4e25',1);}
}
function stall(s,i){
 const a=s.x-67,b=s.x+67,y=212;
 ellipse(s.x,303,85,11,'#3c352930');rect(a,199,5,104,'#785039');rect(b-5,199,5,104,'#785039');
 poly([[a-12,y],[a+12,y-31],[b-12,y-31],[b+12,y]],i?'#617f7b':'#aa5c46','#674c3c');
 for(let j=0;j<6;j++){const xx=a-12+j*26;poly([[xx,y],[xx+26,y],[xx+21,y-31],[xx+4,y-31]],j%2?'#f4d5a0':i?'#789b94':'#bf7658');}
 rect(a-3,266,b-a+6,10,'#81573d');rect(a+7,276,6,26,'#6e4a35');rect(b-13,276,6,26,'#6e4a35');
 if(i===0){for(let j=0;j<6;j++){const xx=a+15+j*19;ellipse(xx,253,8,13,j%2?'#b87e53':'#cb9b6b');rect(xx-3,236,6,8,'#865739');ellipse(xx,236,4,2,'#76503b');line([xx-4,245],[xx-5,256],'#edc79b',1.4);}}
 else{for(let j=0;j<7;j++){const xx=a+11+j*17;ellipse(xx,260,8,5,'#c79751');line([xx-2,257],[xx+3,261],'#ead29b',1.2);}}
}
function actor(g,color,look=1,teacher=false,cue=neutral,mouth=REST,blink=0,identity='hero',visual=null){
 const [cloth,skin,hair]=color,X=(g.legs[0].hip[0]+g.legs[1].hip[0])/2,Y=g.bodyY,F=g.face;
 const style=costumeGeometry(identity,g.cycles,g.settle,cue.cape,still);
 actorGround(c,X,FLOOR+2);
 for(let i=0;i<2;i++){
  const l=g.legs[i],cc=i?'#b99a72':'#8c785f';line(l.hip,l.knee,'#5b5148',15);line(l.hip,l.knee,cc,12);line(l.knee,l.ankle,'#60483a',10);line(l.knee,l.ankle,skin,7.5);
  c.save();c.translate(...l.ankle);c.scale(F,1);c.rotate(-l.pitch*Math.PI/180);
  poly([[-4.6,-2],[3,-2],[5,4],[16,5.5],[16.56,8.84],[-2.76,8.84],[-4.6,5]],'#775035','#4e392e',.9);
  line([-2,4],[11,4],'#d2aa78',1);c.restore();
 }
 const v=Math.sin(g.cycles*2*Math.PI)*9*(1-g.settle);
 c.save();c.translate(X,Y);c.scale(visual?visual.face*visual.width:F,1);
 if(visual)c.translate(0,-visual.breath);
 // Arms behind and in front of the draped tunic, anchored to the same pose.
 line([-12,-58],[-16-v*.35,-30],skin,8);line([-16-v*.35,-30],[-12-v,-12],skin,6);
 paintCostume(c,identity,cloth,g.cycles,g.settle,cue.cape,still);
 const ex=18+v*.45+cue.gesture*6,ey=-31-cue.gesture*8,hx=17+v+cue.gesture*17,hy=-13-cue.gesture*22;
 line([13,-51],[ex,ey],'#514438',11);line([13,-51],[ex,ey],cloth,8.5);line([ex,ey],[hx,hy],'#976b50',8);line([ex,ey],[hx,hy],skin,6);ellipse(hx,hy,3.8,4.5,skin);line([hx-2,hy+1],[hx+1,hy+3],'#a9795c',.65);
 rect(-4,-68,9,10,skin);c.save();c.translate(0,-64);c.rotate(cue.nod*.065);c.translate(0,64);c.beginPath();c.moveTo(-12,-99);c.bezierCurveTo(-3,-107,13,-104,15,-91);c.quadraticCurveTo(16,-80,10,-70);c.quadraticCurveTo(5,-62,-6,-68);c.bezierCurveTo(-16,-73,-17,-90,-12,-99);c.closePath();c.fillStyle=grad(-13,-100,16,-66,'#f1d2aa',skin,'#a66e54');c.fill();
 poly([[-12,-79],[-16,-93],[-7,-103],[8,-103],[16,-93],[11,-89],[3,-94],[-3,-88],[-7,-80]],hair);
 if(style.hair==='curl'||style.hair==='wave'){for(let i=0;i<6;i++)ellipse(-12+i*4.5,-96-Math.sin(i*.9)*3,4.4,4.3,hair);for(let i=0;i<4;i++)line([-12+i*5,-98],[-10+i*5,-94],'#e9c39d40',.7);}
 if(style.hair==='bun'||style.hair==='braid'){ellipse(-15,-91,7,9,hair);line([-18,-95],[-14,-87],'#e9c39d65',1);if(style.hair==='braid'){for(let i=0;i<6;i++)ellipse(-13+(i%2)*2,-82+i*4,4.5,4.7,hair);line([-15,-63],[-8,-63],style.trim,1.8);}}
 if(style.hair==='elder'){for(let i=0;i<5;i++)line([-11+i*5,-98],[-10+i*5,-93],'#ede8d3',.9);line([2,-87],[11,-87],'#a68269',.6);}
 ellipse(-6,-82,3,4,skin);line([-6,-84],[-5,-81],'#98654f',.7);line([2,-76],[6,-75],'#bb886a6b',.8);
 if(blink>.9)line([3.5,-84],[10.5,-84],'#725444',1);else{ellipse(7,-84,3.8,2.6*(1-blink),'#f8ead8');ellipse(7+look*.9,-84,1.7,1.8*(1-blink),'#41474a');}line([5,-89-cue.nod*.6-(visual?.brow||0)],[11,-88-cue.gesture*.5-(visual?.brow||0)],'#664b3b',1.2);
 poly([[10,-83],[16,-78],[10,-76]],skin);if(teacher){poly([[-5,-79],[3,-75],[11,-75],[12,-66],[4,-61],[-5,-67]],'#b2b0a7');line([-2,-72],[2,-64],'#dfdcd0',.9);}
 // The mouth remains in the same head-local coordinate system, including beard overlay.
 const mw=2.6*mouth.width,mh=mouth.open*2.7;
 if(mh<.12)line([8.5-mw,-72],[8.5+mw,-72],'#85564b',1.1);
 else{ellipse(8.5,-72,mw*(1-mouth.round*.15),mh,'#633b38');line([8.5-mw*.65,-72+mh*.85],[8.5+mw*.65,-72+mh*.85],'#ad7460',.7);}
 c.restore();c.restore();
}
function render(t){
 const visualDt=previousRender===null?0:Math.min(.05,Math.max(0,(t-previousRender)/1000));previousRender=t;
 const active=cut?sceneAt(cut,cutClock):null;$('platform-enter').disabled=!!dialog||!!cut||!!duel;
 const partner=active?stations.find(s=>s.id===active.actor)?.x:dialog?.x;
 const mode=duel?'duel':active?cut==='lesson'?'lesson':'scene':dialog?'dialog':'walk';
 if(duel){const targetX=tacticalX(duel,x),before=arenaX;arenaX=still?targetX:arenaX+Math.sign(targetX-arenaX)*Math.min(Math.abs(targetX-arenaX),visualDt*190);const delta=Math.abs(arenaX-before);arenaPhase+=delta/p.stride;arenaSettle=still?1:delta>.001?Math.max(0,arenaSettle-visualDt*8):Math.min(1,arenaSettle+visualDt*7);}
 const requested=cameraTarget({player:duel?arenaX:x,partner,guardian:guardianX,mode,world:WORLD,width:W,enabled:!still&&$('cinematic-camera').checked});
 camera=cameraStep(camera,requested,visualDt,WORLD,W,still);cam=camera.cam;
 const original=$('show-decor').checked?records.find(r=>r.ref.kind==='decor')?.bitmap:null;
 c.save();c.translate(0,FLOOR*(1-camera.zoom));c.scale(camera.zoom,camera.zoom);
 scenery.draw(c,cam,{original,anchor:Number($('ground-anchor').value)/100});
 c.save();c.translate(-cam,0);
 // Distant animated passers-by, no collision with the learner.
 for(let i=0;i<3;i++){const q=still?i*80:(t*.025+i*100)%520,travel=q<=260?q:520-q,xx=415+i*365+travel,heading=q<=260?1:-1;const g=pose(p,(heading===1?travel:260-travel)/p.stride,xx,FLOOR,heading,still?1:0);c.save();c.translate(xx,300);c.scale(.7,.7);c.translate(-xx,-FLOOR);actor(g,colors[(i+1)%3],1);c.restore();}
 if(!original)stations.slice(0,2).forEach((s,i)=>marketStall(c,s.x,i,t,still));
 for(const m of mechanisms)paintMechanism(c,m,FLOOR,quest.solved.includes(m.id));
 for(let i=0;i<stations.length;i++){
 const s=stations[i],target=conversationTarget(stations,s,active,x,cut);
 const f=active||Math.abs(x-s.x)<200?(target.x>=s.x?1:-1):(i%2?1:-1);
 const seconds=active?active.elapsed:dialog?.id===s.id?(t-(dialogStart??t))/1000:((t/1000+i*.91)%8);
 const baseCue=still?neutral:rigBehavior(behaviors[s.id],seconds);
 const speaking=active?.actor===s.id||dialog?.id===s.id,listening=!!active&&!speaking;
 const view=perform(s.id,{face:f,look:gaze(s.x,220,target.x,target.y,f),cue:baseCue,speaking,listening,blinkOffset:i*.73},visualDt);
 const g=pose(p,.08,s.x,FLOOR,view.face,1),yaw=Number($('pose-angle').value);
 const art=$('show-poses').checked&&view.face===1&&!view.turning?candidateFor(records,s.name,yaw):null;
 if(art){const b=anchorPreview(art.ref,172,s.x,FLOOR);c.drawImage(art.bitmap,b.x,b.y,b.width,b.height);}
 else{actor(g,colors[i],view.look,s.id==='maitre',view,mouthFor(s.id),view.blink,s.id,view);}
 ellipse(s.x,189,4,4,visits.has(s.id)?'#4a856c':'#fbe4a6');
 }
 for(const o of objects)if(!quest.items.includes(o.id))drawObject(o,t);
 if(duel)paintArena(c,duel,FLOOR);
 drawGuardian(t);
 const heroX=duel?arenaX:x,heroFace=duel?1:face,heroSettle=duel?arenaSettle:settle;
 const g=pose(p,duel?arenaPhase:phase,heroX,FLOOR,heroFace,heroSettle*heroSettle*(3-2*heroSettle));const n=closest(x),heroView=perform('hero',{face:heroFace,look:duel?1:n?gaze(x,g.bodyY-84,n.x,220,face):1,cue:neutral,listening:!!dialog||!!cut,blinkOffset:.4},visualDt);actor(g,['#486c80','#e2b991','#504137'],heroView.look,false,heroView,REST,heroView.blink,'hero',{...heroView,face:heroFace});
 if(duel&&duel.stage==='attack')paintDefense(c,duel,arenaX,FLOOR,(t-defenseTime)/850,still);
 c.restore();c.restore();
 scenery.foreground(c,cam,t,still);sceneLight(c,W,H,cam,t,still);
 rect(16,12,220,32,'#203744db');c.fillStyle='#fff0c6';c.font='bold 15px system-ui';c.fillText(x<780?'CROTONE · Le marché':x<1300?'CROTONE · La cour des élèves':'CROTONE · Le sanctuaire',25,33);
 if(original){rect(16,49,245,24,'#203744db');c.fillStyle='#fff0c6';c.font='12px system-ui';c.fillText('Décor original · aperçu à calibrer',25,65);}
 $('near').textContent=n?('À proximité : '+n.name+' · '+n.role):'Avance vers les habitants.';
 $('talk').disabled=!n||!!dialog||!!cut||!!duel;
 $('watch').disabled=!n||!!dialog||!!cut||!!duel;
 $('challenge').disabled=!duelAllowed(quest,x)||!!dialog||!!cut||!!duel||quest.guardian;
 const nearby=objectAt(quest,x);$('collect').disabled=!nearby||!!dialog||!!cut||!!duel;$('collect').textContent=nearby?'Ramasser : '+nearby.name:'Ramasser';
 const goal=routeGoal(quest),gx=goalPosition(goal);
 if(!active&&!duel)drawRoute(goal,gx);
 const nearGoal=gx!==null&&Math.abs(x-gx)<=50;
 $('guide').disabled=!goal||!!dialog||!!cut||!!duel;
 $('guide').textContent=!goal?'Aventure terminée':nearGoal?(goal.kind==='npc'?'Parler à '+goal.label:goal.kind==='object'?'Ramasser : '+goal.label:'Défier le gardien'):'Suivre l’objectif : '+goal.label;
 if(active&&cut==='lesson')drawLesson(active.stage);
 if(requested.mode!=='walk'){c.font='bold 12px system-ui';c.fillStyle='#ffedc5';c.textAlign='right';c.fillText(requested.mode==='duel'?'ÉPREUVE DU GARDIEN':requested.mode==='lesson'?'LEÇON DE PYTHAGORE':'CONVERSATION',W-24,H-18);c.textAlign='left';}
}
function drawLesson(stage){
 const {A,B,C}=lessonGeometry(),map=([a,b])=>[680+a*28,165-b*28];
 rect(635,35,305,190,'#132b38ee');
 const a=map(A),b=map(B),d=map(C);
 line(a,b,'#f3d09a',3);line(a,d,'#f3d09a',3);line(b,d,'#8bdcca',3);
 line([a[0]+12,a[1]],[a[0]+12,a[1]-12],'#f3d09a',1.8);line([a[0]+12,a[1]-12],[a[0],a[1]-12],'#f3d09a',1.8);
 c.fillStyle='#fff0c6';c.font='15px system-ui';c.fillText('A',a[0]-17,a[1]+13);c.fillText('B',b[0]+5,b[1]+13);c.fillText('C',d[0]-17,d[1]-3);
 if(stage>=1){c.fillText('3',715,184);c.fillText('4',655,109);}
 if(stage>=2)c.fillText('BC² = 3² + 4²',653,210);
}
function startCut(){
 const n=closest(x);if(!n||dialog||cut||duel)return;stop();
 cut=n.id==='maitre'?'lesson':n.id==='huile'||n.id==='pain'?'market':'pupils';cutClock=0;cutIndex=-1;
 $('cinema').hidden=false;$('cinema-text').textContent='';$('cinema-next').textContent='Suite';$('cinema').scrollIntoView({block:'nearest'});
}
function finishCut(){endSpeech();const done=cut;cut=null;$('cinema').hidden=true;if(done==='lesson'){$('near').textContent='À toi de répondre.';speak();}}
function nextCut(){if(!cut)return;endSpeech();const a=sceneAt(cut,cutClock);if(a.done||a.index===scenes[cut].length-1){finishCut();return;}cutClock=scenes[cut].slice(0,a.index+1).reduce((sum,l)=>sum+l.duration,0)+.00001;}
$('voice').addEventListener('click',()=>{const on=voice.toggle();$('voice').textContent=on?'Couper les voix':'Activer les voix FR';$('voice').setAttribute('aria-pressed',String(on));if(on&&dialog)lineSpeech(dialog.id,dialog.line);else if(on&&cut){const q=sceneAt(cut,cutClock);lineSpeech(q.actor,q.text);}});
$('watch').addEventListener('click',startCut);
$('cinema-next').addEventListener('click',nextCut);
$('cinema-skip').addEventListener('click',finishCut);
$('sound').addEventListener('click',async()=>{try{const on=await audio.toggle();$('sound').textContent=on?'Couper le son':'Activer le son';$('sound').setAttribute('aria-pressed',String(on));}catch(e){$('sound').textContent='Son indisponible';}});
function stop(){left=right=false;target=null}
let platform=null,platformOpen=false,plLeft=false,plRight=false,plJump=false;
function plStop(){plLeft=plRight=plJump=false;}
function refreshPlatform(){if(!platformOpen||!platform)return;const s=platform;const gate=gateNear(s);$('platform-gate').hidden=!gate;$('platform-chest').disabled=!chestNear(s);$('platform-status').textContent=s.won?'Coffre ouvert ! '+(s.secret?'Niche secrète trouvée.':'Tu peux recommencer pour découvrir la niche.'):s.unlocked?'Pont ouvert : rejoins le coffre.':gate?'Sceau accessible : calcule la longueur manquante.':'Saute entre les plateformes et rejoins le sceau.';}
function openLevel(){if(dialog||cut||duel||platformOpen)return;stop();endSpeech();if(!platform)platform=newPlatform();platformOpen=true;plStop();document.body.classList.add('platform-mode');$('platform-level').hidden=false;$('platform-reply').textContent='';refreshPlatform();$('platform-exit').focus?.();}
function exitLevel(){plStop();platformOpen=false;document.body.classList.remove('platform-mode');$('platform-level').hidden=true;$('platform-enter').focus?.();}
$('platform-enter').addEventListener('click',openLevel);$('platform-exit').addEventListener('click',exitLevel);
$('platform-restart').addEventListener('click',()=>{if(!platformOpen)return;platform=newPlatform();plStop();$('platform-answer').value='';$('platform-reply').textContent='';refreshPlatform();});
$('platform-respawn').addEventListener('click',()=>{if(platformOpen&&!platform.won){platformReset(platform);plStop();refreshPlatform();}});
for(const [id,d] of [['platform-left',-1],['platform-right',1]]){$(id).addEventListener('pointerdown',e=>{if(!platformOpen)return;e.preventDefault();$(id).setPointerCapture(e.pointerId);if(d<0)plLeft=true;else plRight=true;});for(const ev of ['pointerup','pointercancel','lostpointercapture'])$(id).addEventListener(ev,()=>{if(d<0)plLeft=false;else plRight=false;});$(id).addEventListener('click',e=>{if(platformOpen&&e.detail===0){for(let i=0;i<6;i++)platformStep(platform,d,false,1/60);refreshPlatform();}});}
$('platform-jump').addEventListener('pointerdown',e=>{if(platformOpen){e.preventDefault();plJump=true;}});$('platform-jump').addEventListener('click',e=>{if(platformOpen&&e.detail===0)plJump=true;});
$('platform-gate').addEventListener('submit',e=>{e.preventDefault();if(!platformOpen)return;const r=openPlatformGate(platform,$('platform-answer').value);$('platform-reply').textContent=r==='open'?'Le pont se déploie !':r==='wrong'?'Calcule 9² + 12², puis cherche la racine carrée.':'Approche-toi du sceau.';refreshPlatform();});
$('platform-chest').addEventListener('click',()=>{if(platformOpen&&claimPlatformChest(platform)){$('platform-reply').textContent='Bravo ! Tu as découvert le trésor des galeries.';plStop();refreshPlatform();}});
function close(){$('mechanism-panel').hidden=true;$('film-portrait').hidden=true;$('film-portrait-img').removeAttribute('src');endSpeech();activePuzzle=null;$('quest-puzzle').hidden=true;dialog=null;dialogStart=null;$('dialog').hidden=true;$('prompt').textContent='';$('quiz').hidden=true;$('reply').textContent='';}
function setupMechanism(q){
 const m=q&&mechanism(q.id);$('mechanism-panel').hidden=!m;$('comparison-row').hidden=m?.id!=='corde';$('comparison').value='';$('comparison').required=m?.id==='corde';
 if(!m)return;
 $('mechanism-slider').min=m.min;$('mechanism-slider').max=m.max;$('mechanism-slider').value=m.start;$('mechanism-slider').step=1;$('mechanism-slider').disabled=false;
 $('mechanism-slider-row').hidden=m.id==='corde';if(m.id!=='corde')$('puzzle-value').value=String(m.start);$('mechanism-label').textContent=m.label;$('mechanism-instruction').textContent=m.id==='boulanger'?'Règle la longueur de la corde pour joindre les deux piquets.':m.id==='cour'?'Déplace le pied de l’échelle de longueur fixe jusqu’à atteindre le repère du mur.':'Calcule le nombre de carreaux du carré de côté 13 puis compare les carrés des longueurs.';
 updateMechanism();
}
function updateMechanism(){if(!activePuzzle)return;const m=mechanism(activePuzzle.id);if(!m)return;const raw=$('puzzle-value').value;const value=mechanismValue(m.id,raw);$('mechanism-reading').textContent=value===null?'Aucune valeur choisie':value+' '+m.unit;if(value!==null&&m.id!=='corde')$('mechanism-slider').value=value;paintPuzzle($('mechanism-canvas').getContext('2d'),m.id,raw);}
$('mechanism-slider').addEventListener('input',()=>{if(!activePuzzle||$('puzzle-submit').disabled)return;$('puzzle-value').value=$('mechanism-slider').value;updateMechanism();});
$('puzzle-value').addEventListener('input',updateMechanism);
function speak(){const n=closest(x);if(!n||dialog||cut||duel)return;stop();dialog=n;dialogStart=last;const ref=originalFor(records,n.name);$('film-portrait').hidden=!ref;if(ref){$('film-portrait-img').src=ref.previewUrl;$('film-portrait-img').alt=ref.ref.label;}lineSpeech(n.id,n.line);visits.add(n.id);visitQuest(quest,n.id);refreshQuest(true);$('dialog').hidden=false;$('speaker').textContent=n.name+' · '+n.role;$('prompt').textContent=n.line;$('quiz').hidden=n.id!=='maitre'||!quest.items.includes('cle');
 const q=puzzleFor(quest,n.id);activePuzzle=q?.available&&!q.done?q:null;$('quest-puzzle').hidden=!activePuzzle;$('puzzle-value').value='';$('puzzle-submit').disabled=false;$('puzzle-title').textContent=q?.title||'';$('puzzle-question').textContent=q?.question||'';for(const diagram of $('mission-diagrams').children)diagram.hidden=true;setupMechanism(activePuzzle);$('puzzle-reply').textContent='';$('value').value='';$('reply').textContent=n.id==='maitre'&&!quest.items.includes('cle')?'Apporte la clé de Daphné pour accéder à l’épreuve.':won&&n.id==='maitre'?'Épreuve déjà résolue.':q?.done?'Mission déjà accomplie.':q&&!q.available?'Objets nécessaires : '+q.requires.map(id=>inventoryLabels({items:[id]})[0]).join(', ')+'.':'';$('visited').textContent=visits.size+'/'+stations.length+' rencontres';$('dialog').scrollIntoView({block:'nearest'});}
$('quiz').addEventListener('submit',e=>{e.preventDefault();if(!dialog||dialog.id!=='maitre')return;const result=masterQuest(quest,$('value').value);if(result==='locked'){$('reply').textContent='La clé de la cour est nécessaire.';return;}if(result==='correct'){audio.play('jeu.validation');won=true;refreshQuest(true);$('reply').textContent='Exact ! 3² + 4² = 25, donc l’hypoténuse mesure 5 unités. Première épreuve réussie !';$('quest-message').textContent='Épreuve réussie. Récupère le sceau de Pythagore.';}else{audio.play('jeu.erreur');$('reply').textContent='Essaie encore : calcule 3² + 4², puis cherche sa racine carrée.';}});
$('quest-puzzle').addEventListener('submit',e=>{e.preventDefault();if(!activePuzzle||dialog?.id!==activePuzzle.npc)return;const q=activePuzzle;if(!comparisonOK(q.id,$('comparison').value)){$('puzzle-reply').textContent='Compare 5² + 12² et 13² avant de valider la tablette.';return;}const result=solveQuest(quest,q.id,$('puzzle-value').value);if(result==='correct'){audio.play('jeu.validation');$('puzzle-reply').textContent='Bravo ! '+q.rewardName+' obtenu.';activePuzzle=null;$('puzzle-submit').disabled=true;$('mechanism-slider').disabled=true;refreshQuest(true);}else if(result==='wrong'){audio.play('jeu.erreur');$('puzzle-reply').textContent=q.hint;}else $('puzzle-reply').textContent='Mission déjà accomplie ou inaccessible.';});
$('close').addEventListener('click',close);$('talk').addEventListener('click',speak);
for(const [id,d] of [['left',-1],['right',1]]){$(id).addEventListener('pointerdown',e=>{if(dialog||cut||duel)return;e.preventDefault();$(id).setPointerCapture(e.pointerId);target=null;left=d<0;right=d>0;});for(const ev of ['pointerup','pointercancel','lostpointercapture'])$(id).addEventListener(ev,stop);$(id).addEventListener('click',e=>{if(e.detail===0&&!dialog&&!cut&&!duel){target=clamp(x+d*48,60,WORLD-60);}});}
addEventListener('keydown',e=>{if(platformOpen){if(e.key==='Escape'){exitLevel();return;}if(['INPUT','SELECT','TEXTAREA'].includes(e.target?.tagName))return;if(['ArrowLeft','ArrowRight','ArrowUp',' '].includes(e.key)){e.preventDefault();if(e.key==='ArrowLeft')plLeft=true;else if(e.key==='ArrowRight')plRight=true;else if(!e.repeat)plJump=true;}return;}if(e.target instanceof HTMLInputElement||['INPUT','SELECT','TEXTAREA'].includes(e.target?.tagName))return;if(e.key==='Escape'){if(duel)duelClose();else if(cut)finishCut();else close();stop();return}if(e.key==='Enter'&&e.target===document.body){speak();return}if(['ArrowLeft','ArrowRight'].includes(e.key)&&!dialog&&!cut&&!duel){e.preventDefault();target=null;left=e.key==='ArrowLeft';right=e.key==='ArrowRight';}});
addEventListener('keyup',e=>{if(platformOpen){if(e.key==='ArrowLeft')plLeft=false;if(e.key==='ArrowRight')plRight=false;return;}if(['ArrowLeft','ArrowRight'].includes(e.key))stop()});addEventListener('blur',()=>{stop();plStop();});document.addEventListener('visibilitychange',()=>{stop();plStop();last=null;if(document.hidden)endSpeech();});
cv.addEventListener('pointerdown',e=>{if(dialog||cut||duel)return;const r=cv.getBoundingClientRect(),pt=canvasPoint(r,e.clientX,e.clientY,W,H);if(!pt)return;const wx=unprojectX(camera,pt.x),wy=FLOOR+(pt.y-FLOOR)/camera.zoom;const m=apparatusAt(wx,wy,x);if(m&&closest(x)?.id===m.npc){speak();return;}target=clamp(wx,60,WORLD-60);left=right=false;});
function frame(t){const dt=last===null?0:Math.min(.05,Math.max(0,(t-last)/1000));last=t;
 if(platformOpen){const dir=plLeft===plRight?0:plLeft?-1:1;const jump=plJump;plJump=false;const n=Math.max(1,Math.ceil(dt*120));for(let i=0;i<n;i++)platformStep(platform,dir,jump&&i===0,dt/n);paintPlatform($('platform-canvas').getContext('2d'),platform);refreshPlatform();requestAnimationFrame(frame);return;}
 let dir=left?-1:right?1:target===null?0:Math.sign(target-x);
 if(dialog||cut||duel)dir=0;
 voice.tick(dt);silentTime+=dt;
 if(cut){const previous=sceneAt(cut,cutClock);if(!still){const next=sceneAt(cut,cutClock+dt);if(!voice.active()||(next.index===previous.index&&!next.done))cutClock+=dt;}const cue=sceneAt(cut,cutClock);if(cue.index!==cutIndex){cutIndex=cue.index;const who=stations.find(s=>s.id===cue.actor);$('cinema-text').textContent=who.name+' : '+cue.text;lineSpeech(cue.actor,cue.text);}$('cinema-next').textContent=cue.index===scenes[cut].length-1?'Terminer':'Suite';if(cue.done)finishCut();}
 let dx=dir*115*dt;if(target!==null&&Math.abs(dx)>=Math.abs(target-x)){dx=target-x;target=null;}
 const nx=clamp(x+dx,60,WORLD-60),delta=nx-x;
 if(Math.abs(delta)>1e-8){const next=delta>0?1:-1;if(next!==face){face=next;phase=0;}const oldPhase=phase;phase+=Math.abs(delta)/p.stride;for(const e of contacts(oldPhase,phase))audio.play(e.category,!!dialog||!!cut);x=nx;settle=Math.max(0,settle-dt*7);}else{settle=Math.min(1,settle+dt*6);}
 if(fx!=='idle'&&t-fxStart>700)fx='idle';render(t);requestAnimationFrame(frame);}
$('asset-files').addEventListener('change',async e=>{
 const input=e.target;input.disabled=true;const errors=[];
 try{
 for(const file of Array.from(input.files||[])){
  try{const item=await inspectAsset(file);if(records.some(r=>r.ref.sha256===item.ref.sha256)){item.bitmap.close?.();continue;}records.push(item);if(item.ref.kind==='decor')$('show-decor').disabled=false;
   const fig=document.createElement('figure'),img=document.createElement('img'),caption=document.createElement('figcaption');
   item.previewUrl=URL.createObjectURL(file);img.src=item.previewUrl;img.alt=item.ref.label;caption.textContent=item.ref.label+(item.ref.kind==='pose'?' — candidate non calibrée':' — empreinte vérifiée');fig.append(img,caption);$('gallery').append(fig);
  }catch(err){errors.push(file.name+' : '+err.message);}
 }
 $('asset-status').textContent=records.length+'/'+references.length+' ressources vérifiées. '+errors.join(' ; ');
 }finally{input.value='';input.disabled=false;}
});
refreshQuest();$('core-status').textContent='Animation : '+getProvider().id;$('loading').hidden=true;requestAnimationFrame(frame);

// Compact mode is optional, reversible and independent of save data.
$('play-mode').addEventListener('click',()=>{const active=document.body.classList.toggle('play-mode');$('play-mode').setAttribute('aria-pressed',String(active));$('play-mode').textContent=active?'Quitter le mode compact':'Mode jeu compact';});
