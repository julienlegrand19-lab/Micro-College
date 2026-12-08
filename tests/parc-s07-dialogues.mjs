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
