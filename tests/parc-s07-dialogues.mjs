import assert from 'node:assert/strict';
import {dialogueTrack,textDialoguePose,makeDialogue,scriptFor} from '../remediation/parc/guide-dialogue.mjs';
import {shots,cameraPose,planeTransform,atmosphereArt,cinemaArt,encounterLighting} from '../remediation/parc/guide-cinema.mjs';
import {attractions} from '../remediation/parc/attractions.mjs';
let frames=0,lines=0,blinks=0;
for(const world of attractions)for(const mission of world.missions)for(const line of scriptFor(world.id,mission)){
 const track=dialogueTrack(line.text),quiet=line.speaker==='guide'?'guest':'guide';
 assert.ok(track.seconds>=.4);
 let opened=0;
 for(let t=0;t<=track.seconds;t+=.037){
  const p=textDialoguePose(line.speaker,t,track);
  assert.equal(p[quiet].mouth,0);
  assert.ok(p.guide.gaze>0&&p.guest.gaze<0);
  for(const role of ['guide','guest']){
   assert.ok(p[role].mouth>=0&&p[role].mouth<=1);
   assert.ok(p[role].blink>=0&&p[role].blink<=1);
   assert.ok(p[role].arm.error<.001);
   if(p[role].blink>0)blinks++;
  }
  if(p[line.speaker].mouth>0)opened++;
  frames++;
 }
 if(/[aeiouy]/i.test(line.text))assert.ok(opened>0);
 for(const p of [textDialoguePose(line.speaker,track.seconds+1,track),textDialoguePose(line.speaker,.7,track,{reduced:true})]){
  for(const role of ['guide','guest']){assert.equal(p[role].mouth,0);assert.equal(p[role].nod,0);assert.equal(p[role].gesture,0);assert.equal(p[role].blink,0);}
 }
 lines++;
}
assert.ok(blinks>0);
// QP09: mutual gaze, intentional attention shifts and different listening responses.
const q=dialogueTrack('Comment pouvons-nous trouver la réponse ?');
const e=dialogueTrack('Observons les mesures puis établissons une preuve.');
for(const [track,style] of [[q,'question'],[e,'explain']]){
 const w=track.gestures.find(g=>g.style===style);assert.ok(w);
 for(const role of ['guide','guest']){
  const listener=role==='guide'?'guest':'guide',sign=role==='guide'?1:-1;
  const start=textDialoguePose(role,w.start,track),mid=textDialoguePose(role,w.start+(w.end-w.start)*.65,track),end=textDialoguePose(role,w.end,track);
  assert.ok(Math.abs(start[role].gaze-sign*1.35)<1e-8);
  assert.ok(Math.abs(end[role].gaze-sign*1.35)<1e-8);
  assert.ok((Math.abs(mid[role].gaze)-1.35)*(style==='question'?1:-1)>0);
  assert.ok(Math.abs(mid[listener].gaze)>1.35);
  assert.ok(mid[listener].nod*(style==='question'?-1:1)>0);
  assert.equal(mid[listener].mouth,0);assert.equal(mid[listener].gesture,0);
  const calm=textDialoguePose(role,(w.start+w.end)/2,track,{reduced:true});assert.equal(calm[role].gaze,sign*1.35);
 }
}
console.log('QP09_ATTENTION_OK : question et explication, deux locuteurs, écoute silencieuse et retour au regard neutre.');

const long='Une longue explication mathématique doit rester animée après deux secondes. '.repeat(3);
const track=dialogueTrack(long);
assert.ok(track.seconds>2.4);
let t=0,cb=null,last,calm=false;
const c=makeDialogue({draw:p=>last=p,request:f=>(cb=f,1),cancel:()=>cb=null,now:()=>t,reduced:()=>calm});
const advance=ms=>{t=ms;const frame=cb;cb=null;assert.ok(frame);frame();};
c.play('guide',long);assert.ok(cb);advance(3000);assert.ok(cb);assert.equal(last.guest.mouth,0);
calm=true;advance(3200);assert.equal(last.guide.mouth,0);assert.equal(last.guide.gesture,0);
c.stop();assert.equal(cb,null);c.play('guest',long);assert.equal(cb,null);assert.equal(last.guest.mouth,0);
console.log('PARC S07 OK : '+lines+' répliques, '+frames+' poses, '+blinks+' échantillons de clignement');

// QP09.3: keep conservative character bounds visible through all shot transitions.
const project=(p,x,y)=>[480+(x-p.x)*p.zoom,270+(y-p.y)*p.zoom];
assert.equal(shots.length,3);assert.ok(shots[1].zoom>shots[0].zoom&&shots[1].zoom>shots[2].zoom);
assert.ok(shots[2].x<shots[1].x);
for(let from=0;from<3;from++)for(let to=0;to<3;to++){
 let prev=null;
 for(let i=0;i<=85;i++){
  const p=cameraPose(from,to,i/100);
  for(const x of [320,745])for(const y of [170,470]){
   const [sx,sy]=project(p,x,y);assert.ok(sx>=0&&sx<=960&&sy>=0&&sy<=540,'actor bounds outside frame');
  }
  if(prev)assert.ok(Math.hypot(p.x-prev.x,p.y-prev.y)<2&&Math.abs(p.zoom-prev.zoom)<.01,'camera jump');
  assert.ok(planeTransform(p,'actors').includes('scale('));prev=p;
 }
}
const [locationX,locationY]=project(shots[2],210,459);assert.ok(locationX>0&&locationX<960&&locationY>0&&locationY<540);
console.log('QP09_CAMERA_OK : 774 poses de caméra, neuf transitions, personnages et ancrage du lieu cadrés.');

// QP10.1: unique, reproducible, non-interactive atmosphere behind both actors.
const motifs=new Set();
for(const world of attractions){
 const art=atmosphereArt(world);
 const match=art.match(/data-cinema-atmosphere="([^"]+)"/);
 assert.ok(match);motifs.add(match[1]);
 assert.equal(art,atmosphereArt(world));
 assert.equal((art.match(/<(?:ellipse|path|circle|rect) /g)||[]).length,30);
 assert.ok(art.includes('pointer-events="none"')&&art.includes('aria-hidden="true"'));
 assert.ok(!/<(?:animate|script|image|filter)\b/i.test(art));
 const scene=cinemaArt(world,'','','');
 assert.ok(scene.indexOf('data-cinema-atmosphere')<scene.indexOf('data-dialogue-actor="guide"'));
}
assert.equal(motifs.size,9);assert.equal(atmosphereArt({kind:'unknown'}),'');
console.log('QP10_ATMOSPHERE_OK : 9 motifs distincts, 270 éléments déterministes, aucun mouvement automatique.');

// QP10.2: verify the actual actor markup, not an isolated mock.
const {guideArt}=await import('../remediation/parc/guides.mjs');
const tints=new Set();
for(const world of attractions){
 const lead=guideArt(world.id,'idle',false,true),guest=guideArt(world.id,'idle',true,false,true);
 const scene=cinemaArt(world,'',lead,guest);
 assert.equal((scene.match(/data-contact-shadow="true"/g)||[]).length,2);
 for(const art of [lead,guest]){
  const lit=encounterLighting(world,art);
  assert.equal((lit.match(/data-contact-shadow="true"/g)||[]).length,1);
  assert.ok(lit.includes('cy="142" rx="32" ry="4"'));
  const highlight=lit.match(/data-astreon-arm="light" stroke="([^"]+)" stroke-opacity="\.27"/);
  assert.ok(highlight);tints.add(highlight[1]);
  // The only edited markup must be shadow and highlight; all pose transforms survive.
  assert.deepEqual(lit.match(/transform="[^"]+"/g),art.match(/transform="[^"]+"/g));
  assert.equal(lit.match(/data-dialogue-posture/g)?.length,art.match(/data-dialogue-posture/g)?.length);
 }
}
assert.equal(tints.size,9);
console.log('QP10_LIGHT_OK : 18 personnages, 54 ellipses de contact, neuf teintes, articulations préservées.');

// QP10.3: bounded particle count, staggered phases, and an explicit opt-out.
const {readFile:readMotionFile}=await import('node:fs/promises');
const motionCSS=await readMotionFile(new URL('../remediation/parc/atelier.css',import.meta.url),'utf8');
for(const world of attractions){
 const art=atmosphereArt(world);
 const phases=[...art.matchAll(/data-cinema-particle="([^"]+)" data-particle-phase="([0-3])"/g)];
 assert.equal(phases.length,24);
 for(let i=0;i<4;i++)assert.equal(phases.filter(m=>Number(m[2])===i).length,6);
 assert.ok(!/<animate\b/i.test(art));
}
for(const name of ['qp10Rise','qp10Signal','qp10Shimmer','qp10Leaf','qp10Drift'])assert.ok(motionCSS.includes('@keyframes '+name));
assert.ok(motionCSS.includes('#introDialog[open] #introArt [data-cinema-particle]'));
assert.ok(motionCSS.includes('.calmImmersion #introArt [data-cinema-particle]{animation:none!important}'));
assert.ok(motionCSS.includes('@media(prefers-reduced-motion:reduce){#introArt [data-cinema-particle]{animation:none!important}}'));
console.log('QP10_MOTION_OK : 216 particules, quatre phases, cinq mouvements lents et deux dispositifs de désactivation.');

// QP10.4: verify finite side-wing celebrations and protect the mathematical center.
const {successScene}=await import('../remediation/parc/atelier-decor.mjs');
const rewards=new Set();
for(const world of attractions){
 const art=successScene(world);
 const match=art.match(/data-success-motif="([^"]+)"/);assert.ok(match);rewards.add(match[1]);
 assert.equal(art,successScene(world));
 assert.equal((art.match(/class="qp10RewardParticle"/g)||[]).length,18);
 for(let i=0;i<3;i++)assert.equal((art.match(new RegExp('data-reward-phase="'+i+'"','g'))||[]).length,6);
 for(const m of art.matchAll(/transform="translate\(([\d.]+) ([\d.]+)\)"/g)){
  const x=Number(m[1]),y=Number(m[2]);assert.ok((x>=26&&x<=158||x>=802&&x<=934)&&y>=55&&y<=455);
 }
 assert.ok(art.includes('pointer-events="none"')&&art.includes('aria-hidden="true"'));
}
assert.equal(rewards.size,9);assert.equal(successScene({kind:'unknown'}),'');
assert.ok(motionCSS.includes('animation:qp10RewardBurst 1.65s ease-out both'));
assert.ok(motionCSS.includes('@media(prefers-reduced-motion:reduce){#sceneSuccess .qp10RewardParticle{animation:none!important}}'));
console.log('QP10_REWARD_OK : neuf motifs, 162 particules, trois phases, centre mathématique préservé.');

// QP11.1: verify distinct deterministic textures and bounded complete audio buffers.
const {ambienceTexture,renderAmbience}=await import('../remediation/parc/son.mjs');
const signatures=new Set();
let maxPeak=0,minRms=Infinity;
for(const world of attractions){
 const signature=[];
 for(let i=0;i<800;i++){
  const t=i/100,v=ambienceTexture(world.id,t,.04,.22);
  assert.ok(Number.isFinite(v)&&Math.abs(v)<=.018);
  signature.push(v.toFixed(7));
 }
 signatures.add(signature.join(','));
 assert.equal(ambienceTexture(world.id,0,.04,.22),0);
 const samples=renderAmbience(world.id,8000),again=renderAmbience(world.id,8000);
 assert.equal(samples.length,192000);assert.equal(samples[0],0);assert.equal(samples.at(-1),0);
 assert.deepEqual(samples,again);
 let peak=0,sum=0;
 for(const v of samples){assert.ok(Number.isFinite(v));peak=Math.max(peak,Math.abs(v));sum+=v*v;}
 const rms=Math.sqrt(sum/samples.length);assert.ok(peak<.25&&rms>.001&&rms<.08);
 maxPeak=Math.max(maxPeak,peak);minRms=Math.min(minRms,rms);
}
assert.equal(signatures.size,9);
assert.equal(ambienceTexture('bat',.5,.04,.22),0);assert.equal(ambienceTexture('leo',.5,.04,.22),0);
console.log('QP11_AMBIENCE_OK : neuf textures, 1728000 échantillons, pic '+maxPeak.toFixed(4)+', RMS minimal '+minRms.toFixed(4)+'.');

// QP11.2: distinct, bounded, deterministic cues; no cue on typing or camera changes.
const {renderInteraction,interactionCue,renderCue}=await import('../remediation/parc/son.mjs');
const interactionSignatures=new Set();
let interactionSamples=0;
for(const world of attractions){
 for(const kind of ['place','collect','draw','run','move','build','gate']){
  const samples=renderInteraction(kind,world.id,8000);
  assert.ok(samples instanceof Float32Array&&samples.length>=1440&&samples.length<=2560);
  assert.equal(samples[0],0);assert.equal(samples.at(-1),0);
  assert.deepEqual(samples,renderInteraction(kind,world.id,8000));
  let sum=0;for(const value of samples){assert.ok(Number.isFinite(value)&&Math.abs(value)<=.055001);sum+=value*value;}
  assert.ok(sum>0);
  interactionSignatures.add(Array.from(samples.slice(0,400),v=>v.toFixed(7)).join(','));
  interactionSamples+=samples.length;
 }
}
assert.equal(interactionSignatures.size,63);
assert.equal(interactionCue('collect'),'collect');assert.equal(interactionCue('layer'),'build');assert.equal(interactionCue('draw'),'draw');
for(const type of ['field','orbit','view','elevate','light','effects','unknown'])assert.equal(interactionCue(type),null);
for(const world of ['bat','leo'])assert.equal(renderInteraction('place',world),null);
assert.ok(renderCue('success',8000).length>0);assert.equal(renderInteraction('success','cuisine'),null);
console.log('QP11_INTERACTION_OK : 63 signatures, '+interactionSamples+' échantillons, actions ciblées et compatibilité historique.');

// QP11.3: nine reproducible, finite melodic cadences with controlled peaks.
const {renderVictory}=await import('../remediation/parc/son.mjs');
const victorySignatures=new Set();
let victoryPeak=0,victorySamples=0;
for(const world of attractions){
 for(const rate of [8000,22050]){
  const samples=renderVictory(world.id,rate);
  assert.ok(samples instanceof Float32Array);
  assert.ok(samples.length/rate>=1.2&&samples.length/rate<=2);
  assert.equal(samples[0],0);assert.equal(samples.at(-1),0);
  assert.deepEqual(samples,renderVictory(world.id,rate));
  let sum=0;
  for(const v of samples){assert.ok(Number.isFinite(v)&&Math.abs(v)<.16);victoryPeak=Math.max(victoryPeak,Math.abs(v));sum+=v*v;}
  assert.ok(Math.sqrt(sum/samples.length)>.005);
  if(rate===8000)victorySignatures.add(Array.from(samples.filter((_,i)=>i%32===0),v=>v.toFixed(5)).join(','));
  victorySamples+=samples.length;
 }
}
assert.equal(victorySignatures.size,9);
assert.equal(renderVictory('bat'),null);assert.equal(renderVictory('leo'),null);assert.equal(renderVictory('unknown'),null);
assert.throws(()=>renderVictory('cuisine',1000));
console.log('QP11_VICTORY_OK : neuf mélodies, deux fréquences, '+victorySamples+' échantillons, pic '+victoryPeak.toFixed(4)+'.');

// QP11.4: exercise the actual mixer lifecycle with an instrumented audio context.
const {makeSound,mixLevels}=await import('../remediation/parc/son.mjs');
assert.deepEqual(mixLevels(),{ambience:1,effects:1,victory:1});
assert.deepEqual(mixLevels(true,true),{ambience:.22,effects:.28,victory:.35});
let audio;
class MixerContext{
 constructor(){audio=this;this.currentTime=0;this.state='running';this.destination={};this.nodes=[];this.sources=[];}
 createGain(){const gain={value:0,cancelScheduledValues(){},setValueAtTime(v){this.value=v;},linearRampToValueAtTime(v){this.value=v;},setTargetAtTime(v){this.value=v;}};const node={gain,connect(target){this.target=target;}};this.nodes.push(node);return node;}
 createBuffer(){return {copyToChannel(){}};}
 createBufferSource(){const node={connect(target){this.target=target;},disconnect(){this.disconnected=true;},start(){this.started=true;},stop(){this.stopped=true;}};this.sources.push(node);return node;}
 async resume(){} async close(){this.state='closed';}
}
const mixer=makeSound('cuisine',{Context:MixerContext});
assert.equal(mixer.cue('place'),false);assert.equal(await mixer.start(),true);
const [master,ambienceBus,effectsBus,victoryBus]=audio.nodes;
assert.equal(audio.sources[0].target,ambienceBus);
assert.equal(mixer.cue('place'),true);const effect=audio.sources.at(-1);assert.equal(effect.target,effectsBus);
mixer.setSpeaking(true);assert.equal(ambienceBus.gain.value,.22);assert.equal(mixer.cue('place'),false);
mixer.setSpeaking(false);assert.equal(ambienceBus.gain.value,1);
assert.equal(mixer.cue('success'),true);assert.ok(effect.stopped&&effect.disconnected);
const win=audio.sources.at(-1);assert.equal(win.target,victoryBus);assert.equal(ambienceBus.gain.value,.35);
assert.equal(mixer.cue('place'),false);mixer.setSpeaking(true);assert.equal(victoryBus.gain.value,.35);
win.onended();assert.equal(ambienceBus.gain.value,.22);mixer.setSpeaking(false);assert.equal(ambienceBus.gain.value,1);
mixer.setVolume(.9);assert.equal(master.gain.value,.65);mixer.stop();assert.equal(master.gain.value,0);assert.equal(mixer.cue('success'),false);
await mixer.close();
console.log('QP11_MIX_OK : trois bus, priorité voix et victoire, annulation des bruitages, volume et arrêt.');

// QP12.1–6: optional observations, truthful progression, distinct replay decks,
// and a new subtraction-based programming family checked by the real solver.
const {observation,createAdventureJournal,localProgress}=await import('../remediation/parc/atelier-access.mjs');
const {variant,createVariantSession}=await import('../remediation/parc/atelier-variantes.mjs');
const {initial,action,check}=await import('../remediation/parc/atelier-moteur.mjs');
const {explorationArt}=await import('../remediation/parc/guide-explore.mjs');
let observations=0,deckCount=0,programCases=0;
const mathKey=m=>{const {title,story,hint,variant,level,...math}=m;return JSON.stringify(math);};
for(const world of attractions){
 const p=localProgress(world.missions.length),j=createAdventureJournal(world,p);
 assert.equal(j.summary().chapter,1);assert.equal(j.summary().count,0);
 assert.equal(j.observe(-1),null);assert.equal(j.record(0,{title:'x',message:'x'}),false);
 const art=explorationArt(world,'');
 assert.equal((art.match(/data-observation-marker="/g)||[]).length,world.missions.length);
 for(let i=0;i<world.missions.length;i++){
  const o=observation(world,world.missions[i]);assert.ok(o.label&&o.prompt.endsWith('?'));
  assert.deepEqual(j.observe(i),o);assert.deepEqual(j.observe(i),o);
  assert.equal(p.count(),0);assert.equal(j.entries()[i].restored,false);observations++;
 }
 assert.equal(j.summary().observed,world.missions.length);
 for(let i=0;i<world.missions.length;i++){
  p.mark(i);assert.equal(j.record(i,{title:'Validé',message:'Conséquence vérifiée'}),true);
  assert.equal(j.entries()[i].outcome.message,'Conséquence vérifiée');
  assert.equal(j.summary().chapter,i===world.missions.length-1?3:2);
 }
 p.clear();j.clear();assert.equal(j.summary().chapter,1);assert.equal(j.summary().observed,0);
 assert.ok(j.entries().every(e=>!e.restored&&!e.seen&&!e.outcome));
 let seed=17;const session=createVariantSession({random:()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)});
 for(const level of [1,2,3]){
  const keys=new Set(Array.from({length:24},(_,i)=>mathKey(variant(world,level,i))));
  const actual=new Set();let last=null;
  for(let i=0;i<keys.size;i++){const key=mathKey(session.next(world,level));assert.ok(keys.has(key));assert.ok(!actual.has(key));actual.add(key);last=key;}
  assert.equal(actual.size,keys.size);if(keys.size>1)assert.notEqual(mathKey(session.next(world,level)),last);deckCount++;
 }
 if(world.kind==='program')for(let k=0;k<24;k++){
  const m=variant(world,2,k);assert.ok(m.ops[0][1]<0);
  let state=initial(world,m);assert.equal(check(world,m,state).ok,false);
  for(const i of k%2===1?[1,0]:[0,1])state=action(world,m,state,{type:'append',i});
  state=action(world,m,state,{type:'run'});assert.equal(check(world,m,state).ok,true);programCases++;
 }
}
const atelierSource=await readMotionFile(new URL('../remediation/parc/atelier.mjs',import.meta.url),'utf8');
assert.ok(atelierSource.includes('if(extra||i!==j||done)'));
assert.ok(atelierSource.includes('if(!extra){progress.mark(i);journal.record(i,outcome);renderJournal();}'));
assert.ok(atelierSource.includes('createVariantSession({random:Math.random})'));
console.log('QP12_ADVENTURE_OK : '+observations+' observations, '+deckCount+' familles mélangées, '+programCases+' programmes de soustraction, trois chapitres par univers.');

// QP13: independent constructions via public actions, for all fixed and generated missions.
function auditSolve(w,m){
 let s=initial(w,m);
 const doAction=a=>{s=action(w,m,s,a,()=>.37);};
 switch(w.kind){
 case 'parts':
  if(m.mode==='recipe'){for(const [i,[,g]] of m.ingredients.entries())doAction({type:'weigh',i,value:g*m.guests/m.base});break;}
  if(m.mode==='sum'){for(let i=0;i<m.n*m.addends[0][0]/m.addends[0][1];i++)doAction({type:'toggle',i});doAction({type:'reserve'});}
  for(let i=s.chosen.filter(Boolean).length;i<m.n*m.num/m.den;i++)doAction({type:'toggle',i});break;
 case 'chance':
  for(let i=0;i<m.n*m.num/m.den;i++)doAction({type:'toggle',i});
  for(let i=0;i<(m.drawCount??20);i++)doAction({type:'draw'});break;
 case 'program':{
  function permutations(xs){return xs.length?xs.flatMap(x=>permutations(xs.filter(y=>y!==x)).map(rest=>[x,...rest])):[[]];}
  let found=false;
  for(const order of permutations(m.ops.map((_,i)=>i))){
   for(let repeat=1;repeat<=(m.mode==='loop'?6:1);repeat++){
    s=initial(w,m);for(const i of order)doAction({type:'append',i});if(m.mode==='loop')doAction({type:'repeat',value:repeat});doAction({type:'run'});
    if(check(w,m,s).ok){found=true;break;}
   }if(found)break;
  }break;}
 case 'depth':
  for(const target of m.mode==='route'?m.route:[m.target]){
   assert.ok(target>=-25&&target<=0);while(s.position!==target)doAction({type:'move',delta:Math.sign(target-s.position)});
   if(m.mode==='route')doAction({type:'collect'});
  }break;
 case 'proof':{
  assert.ok(m.a+m.b>m.c&&m.a+m.c>m.b&&m.b+m.c>m.a,'triangle inequality');
  assert.ok(m.c>=m.a&&m.c>=m.b);
  if(m.mode==='dossier'){doAction({type:'longest',value:'BC'});doAction({type:'expression',value:'AB² + AC² / BC²'});}
  doAction({type:'field',key:'left',value:String(m.a*m.a+m.b*m.b)});
  doAction({type:'field',key:'right',value:String(m.c*m.c)});
  doAction({type:'conclusion',value:m.a*m.a+m.b*m.b===m.c*m.c?'reciproque':'contraposee'});break;}
 case 'power':{
  const exp=Math.floor(Math.log10(m.target)+1e-10),coeff=Math.round(m.target/10**exp*10);
  doAction({type:'setCoefficient',value:coeff});doAction({type:'setExponent',value:exp});break;}
 case 'city':{
  for(let a=1;a<=8;a++)for(let b=1;b<=8;b++)if(a*b===m.area&&2*(a+b)===m.perimeter)doAction({type:'plot',w:a,h:b});break;}
 case 'mirror':
  for(const [i,[x,y]] of m.source.entries()){
   const [u,v]=m.transform==='axial'?[10-x,y]:m.transform==='translation'?[x+4,y+2]:m.transform==='rotationCCW'?[5-(y-5),5+(x-5)]:m.transform==='rotationCW'?[5+(y-5),5-(x-5)]:[10-x,10-y];
   doAction({type:'select',i});doAction({type:'point',x:u,y:v});
  }break;
 case 'solid':
  if(m.mode==='design'){for(let i=1;i<m.w;i++)doAction({type:'baseSize',key:'w',delta:1});for(let i=1;i<m.d;i++)doAction({type:'baseSize',key:'d',delta:1});}
  for(let i=1;i<m.volume/(m.w*m.d);i++)doAction({type:'layer',delta:1});break;
 }
 assert.equal(check(w,m,s).ok,true,w.id+' : '+m.title+' '+m.story);
}
let auditedFixed=0,auditedVariants=0;
for(const world of attractions){
 for(const m of world.missions){auditSolve(world,m);auditedFixed++;}
 for(const level of [1,2,3])for(let i=0;i<24;i++){auditSolve(world,variant(world,level,i));auditedVariants++;}
 if(world.kind==='proof')for(const level of [2,3]){
  const states=new Map();
  for(let i=0;i<24;i++){const m=variant(world,level,i),key=m.a+','+m.b,types=states.get(key)??new Set();types.add(m.a*m.a+m.b*m.b===m.c*m.c);states.set(key,types);}
  for(const types of states.values())assert.equal(types.size,2);
 }
}
console.log('QP13_SOLVABILITY_OK : '+auditedFixed+' missions fixes, '+auditedVariants+' entrées renouvelables, résolues par les actions publiques.');

// QP14.1: architecture must remain decorative, reproducible and underneath the activity.
const {architecturalArt,scenicLayer}=await import('../remediation/parc/atelier-decor.mjs');
const {backdrop,activityArt}=await import('../remediation/parc/atelier-art.mjs');
const architectureStyles=new Set();
let architectureShapes=0;
for(const world of attractions){
 const art=architecturalArt(world);
 const match=art.match(/data-qp14-architecture="([^"]+)"/);assert.ok(match);architectureStyles.add(match[1]);
 assert.ok(art.includes('pointer-events="none"')&&art.includes('aria-hidden="true"'));
 assert.equal(art,architecturalArt(world));
 assert.ok(!/<(?:animate|script|image|filter)\b|(?:NaN|Infinity)|data-sector=/.test(art));
 const count=(art.match(/<(?:path|ellipse|rect|circle)\b/g)||[]).length;
 assert.ok(count>=8&&count<=60,world.id+' architecture budget');architectureShapes+=count;
 const scenic=scenicLayer(world);assert.equal(scenic.split(art).length,2);
 assert.ok(backdrop(world).includes(art));
 const m=world.missions[0],activity=activityArt(world,m,initial(world,m),false);
 assert.ok(!activity.includes('data-qp14-architecture'));
}
assert.equal(architectureStyles.size,9);assert.equal(architecturalArt({kind:'unknown'}),'');
console.log('QP14_ARCHITECTURE_OK : neuf architectures originales, '+architectureShapes+' formes, séparées des interactions mathématiques.');

// QP14.2–7: audit art coverage, bounded SVG content, costume details and contrast.
const {materialArt,propArt}=await import('../remediation/parc/atelier-decor.mjs');
const {costumeFinish,characterDesign}=await import('../remediation/parc/guide-design.mjs');
const materialKinds=new Set(),props=new Set(),accentColors=new Set();
function luminance(hex){const rgb=hex.match(/../g).map(x=>parseInt(x,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);return .2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2];}
for(const world of attractions){
 const mat=materialArt(world),prop=propArt(world),scene=backdrop(world);
 assert.equal((mat.match(/<path\b/g)||[]).length,48);
 for(const art of [mat,prop]){
  assert.ok(art.includes('pointer-events="none"')&&art.includes('aria-hidden="true"'));
  assert.ok(!/(?:NaN|Infinity)|<script\b|<image\b|data-sector=/.test(art));assert.ok(scene.includes(art));
 }
 assert.equal(mat,materialArt(world));assert.equal(prop,propArt(world));
 materialKinds.add(mat.match(/data-qp14-material="([^"]+)"/)[1]);props.add(prop.match(/data-qp14-prop="([^"]+)"/)[1]);
 for(const guest of [false,true]){
  const d=characterDesign(world.id,guest),art=guideArt(world.id,'idle',false,true,guest);
  assert.ok(art.includes(costumeFinish(d.style)));assert.equal((art.match(/data-qp14-costume=/g)||[]).length,1);
 }
 const accent=motionCSS.match(new RegExp('body\\[data-world='+world.id+'\\]\\{--qp14-accent:#([0-9a-f]{6})'))?.[1];
 assert.ok(accent);accentColors.add(accent);assert.ok((luminance(accent)+.05)/(luminance('18282d')+.05)>=4.5);
}
assert.equal(materialKinds.size,9);assert.equal(props.size,9);assert.equal(accentColors.size,9);
assert.ok(motionCSS.includes('@keyframes qp14SceneIn{from{opacity:.55}to{opacity:1}}'));
assert.ok(motionCSS.includes('.calmImmersion #introDialog[open] .introPoster'));
console.log('QP14_FINISH_OK : neuf matières, 432 marques, neuf accessoires, 18 costumes, neuf accents contrastés et transitions désactivables.');

// QP15: the equipped pet is a cosmetic actor, never an invented inventory reward.
const {CompanionMotion}=await import('../shared/companion-motion.mjs');
const {equippedCompanion,adventurePortraitSize}=await import('../shared/cinematic-portrait.mjs');
assert.deepEqual(adventurePortraitSize,{width:384,height:416});
assert.equal(equippedCompanion({pet:''},[]),null);
assert.equal(equippedCompanion({pet:'dragon-emeraude'},[]),null);
assert.equal(equippedCompanion({pet:'dragon-emeraude'},['dragon-emeraude']),'dragon');
const motion=new CompanionMotion(),unique=new Set();
let roamFrames=0,lastPet=null,joySeen=false,curiositySeen=false;
const canStand=(x,y)=>x>=120&&x<=280&&y>=120&&y<=280&&!(x>225&&y<180);
for(let t=0;t<=16000;t+=16){
 if(t===8000)motion.react('reward',t);
 const pet=motion.sample({x:200,y:200,t,face:1,zone:'nil',species:'dragon',roam:true,canStand,interest:{x:240,y:220}});
 assert.ok(canStand(pet.x,pet.y+24));
 assert.ok(Math.hypot(pet.x-200,pet.y+24-200)<=96.001);
 if(lastPet)assert.ok(Math.hypot(pet.x-lastPet.x,pet.y-lastPet.y)<18);
 unique.add(Math.round(pet.x)+','+Math.round(pet.y));lastPet=pet;roamFrames++;
 joySeen||=pet.joy>0;curiositySeen||=pet.mood==='curious';
}
assert.ok(unique.size>90);assert.ok(joySeen&&curiositySeen);
for(let t=16016;t<=18000;t+=16){
 const pet=motion.sample({x:200,y:200,t,face:1,zone:'nil',species:'dragon',roam:true,canStand,dialog:true});
 if(t>17700)assert.ok(Math.hypot(pet.x-168,pet.y-176)<1);
}
const stillPet=motion.sample({x:200,y:200,t:18016,face:1,zone:'nil',species:'dragon',roam:true,canStand,reduced:true});
assert.equal(stillPet.x,168);assert.equal(stillPet.y,176);assert.equal(stillPet.joy,0);assert.equal(stillPet.wing,0);
const resetPet=motion.sample({x:220,y:200,t:18032,face:-1,zone:'tomb',species:'dragon',roam:true,canStand});
assert.ok(canStand(resetPet.x,resetPet.y+24));assert.equal(resetPet.mood,'idle');
console.log('QP15_COMPANION_OK : '+roamFrames+' poses, '+unique.size+' positions distinctes, curiosité, joie, retour, obstacles et mode calme.');
