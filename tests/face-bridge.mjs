import assert from 'node:assert/strict';
import {coarticulate,blinkEnvelope,expressionChannels} from '../dnb/temporal-core/face-bridge.mjs';
import {speechCues,mouthAt,FaceDirector} from '../dnb/temporal-core/face-director.mjs';
import {CharacterLife} from '../shared/character-life.mjs';
import vm from 'node:vm';import {readFile} from 'node:fs/promises';
let n=0,peak=0;
for(const text of ['Bravo, maman !','Pythagore et Thalès.','Un triangle rectangle','AIEOU','BPM','']){
 const track=speechCues(text);let prev=null;
 for(let t=-1;t<=track.duration+1;t++){
  const m=coarticulate(track,t);assert.ok(m.open>=0&&m.open<=1&&m.width>=.45-1e-10&&m.width<=1&&m.teeth>=0&&m.teeth<=1);n++;
  const cue=track.cues.find(c=>c.at<=t&&t<c.end);
  if(!cue||cue.shape==='closed'){assert.equal(m.open,0);assert.equal(m.teeth,0);n+=2;}
  if(prev){const delta=Math.abs(m.open-prev.open);peak=Math.max(peak,delta);assert.ok(delta<.10);assert.ok(Math.abs(m.width-prev.width)<.10);n+=2;}
  prev=m;
 }
}
const track=speechCues('aba');assert.equal(mouthAt(track,65).open,0);
const director=new FaceDirector();director.speak('guide','aba',1000);
for(let t=1000;t<=1300;t++){let q=director.sample('guide',t),m=mouthAt(track,t-1000);assert.equal(q.mouth,m.open);n++;}
director.close();assert.equal(director.sample('guide',1301).mouth,0);
let life=new CharacterLife();life.setDialogue('pnj','Bonjour !',1000);assert.equal(life.sample('pnj',8000,{dialog:true}).mouth,0);
for(let seed of [0,5,113,13099])for(let t=0;t<5000;t+=3){let b=blinkEnvelope(t,seed);assert.ok(b>=0&&b<=1);assert.equal(blinkEnvelope(t,seed,true),0);n+=2;}
assert.ok(expressionChannels(.9).smile>expressionChannels(-.9).smile);assert.ok(expressionChannels(-.9).browPinch>0);
const root={};vm.runInNewContext(await readFile('dnb/hero-art-120.js','utf8'),root);
for(const character of ['knight','mage','scout','ranger','knight-f','mage-f','scout-f','ranger-f'])for(let m of [0,.001,.1,.4,.7,1]){
 let depth=0;const g={addColorStop(){}};const c={save(){depth++},restore(){depth--;assert.ok(depth>=0)},createLinearGradient(...a){assert.ok(a.every(Number.isFinite));return g},createRadialGradient(...a){assert.ok(a.every(Number.isFinite));return g}};
 for(let k of ['beginPath','closePath','fill','stroke','ellipse','moveTo','lineTo','translate','scale','rotate','quadraticCurveTo','bezierCurveTo'])c[k]=(...a)=>assert.ok(a.every(Number.isFinite));
 root.AstreonHero120.hero(c,{character,personalPreview:true,actorCue:{mouth:m,mouthWidth:.7,teeth:.6,blink:.5,expression:.65,...expressionChannels(.65)}});assert.equal(depth,0);n++;
}
console.log(n+' contrôles FaceBridge : fermeture exacte, coarticulation continue, paupières, expressions et avatars ; variation max par ms '+peak.toFixed(5));
