import assert from 'node:assert/strict';
import {dialogueTrack,textDialoguePose,makeDialogue,scriptFor} from '../remediation/parc/guide-dialogue.mjs';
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
