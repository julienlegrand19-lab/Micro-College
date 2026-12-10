import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {attractions} from '../remediation/parc/attractions.mjs';
import {dialogueTrack,textDialoguePose,scriptFor} from '../remediation/parc/guide-dialogue.mjs';
import {conversationalArm} from '../remediation/parc/guide-rig.mjs';
const rest=conversationalArm().arm.ankle;
let frames=0,lines=0,gestures=0,maxJump=0;
const styles=new Set();
for(const world of attractions)for(const mission of world.missions)for(const line of scriptFor(world.id,mission)){
 const track=dialogueTrack(line.text),quiet=line.speaker==='guide'?'guest':'guide';
 let previous=null;
 for(const [i,w] of track.gestures.entries()){
  assert.ok(w.start>=0&&w.end<=track.duration/1000&&w.end>w.start);
  if(i)assert.ok(w.start>=track.gestures[i-1].end);
  for(const cue of track.cues.filter(c=>c.shape==='closed'&&c.end-c.at>=199))assert.ok(w.end<=cue.at/1000||w.start>=cue.end/1000);
  styles.add(w.style);gestures++;
 }
 for(let t=0;t<=track.seconds;t+=.016){
  const p=textDialoguePose(line.speaker,t,track);
  assert.equal(p[quiet].mouth,0);assert.equal(p[quiet].gesture,0);assert.deepEqual(p[quiet].arm.ankle,rest);
  for(const role of ['guide','guest']){
   const v=p[role];assert.ok(v.arm.error<.001);
   assert.ok(v.gesture>=0&&v.gesture<=1&&Math.abs(v.nod)<=3);
   assert.ok(Math.abs(v.gaze)<=1.6&&v.blink>=0&&v.blink<=1);
   if(previous){const a=previous[role].arm.ankle,b=v.arm.ankle,jump=Math.hypot(a[0]-b[0],a[1]-b[1]);maxJump=Math.max(maxJump,jump);assert.ok(jump<4,'Abrupt hand motion');}
  }
  if(!track.gestures.some(w=>t>=w.start&&t<=w.end))assert.equal(p[line.speaker].gesture,0);
  previous=p;frames++;
 }
 for(const p of [textDialoguePose(line.speaker,0,track),textDialoguePose(line.speaker,track.seconds,track),textDialoguePose(line.speaker,.7,track,{reduced:true})]){
  for(const role of ['guide','guest']){assert.equal(p[role].gesture,0);assert.equal(p[role].nod,0);assert.deepEqual(p[role].arm.ankle,rest);}
 }
 lines++;
}
assert.equal(lines,135);assert.equal(styles.size,3);
assert.ok(gestures>lines);
const short=dialogueTrack('Oui.');assert.equal(short.gestures.length,0);
const question=dialogueTrack('Comment pouvons-nous trouver la réponse ?');assert.ok(question.gestures.some(w=>w.style==='question'));
const ends=['question','emphasis','explain'].map(s=>conversationalArm(1,s).arm.ankle.join(','));
assert.equal(new Set(ends).size,3);
assert.equal(await readFile('dist-officiel/remediation/parc/guide-dialogue.mjs','utf8'),await readFile('remediation/parc/guide-dialogue.mjs','utf8'));
console.log('QP08_GESTES_OK : '+lines+' répliques, '+frames+' poses, '+gestures+' fenêtres, déplacement max par 16 ms '+maxJump.toFixed(2)+' unités.');
