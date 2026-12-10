import assert from 'node:assert/strict';
import {guideArt,guides} from '../remediation/parc/guides.mjs';
import {faceProfile,faceArt} from '../remediation/parc/guide-faces.mjs';
let n=0;const profiles=new Set(),faces=new Set();
for(const id of Object.keys(guides))for(const guest of [false,true]){
 const p=faceProfile(id,guest);
 if(id==='robots'&&!guest)assert.equal(p,null);else{
  assert.ok(p);profiles.add(JSON.stringify(p));
  assert.ok(p.eyeWidth>=6.6&&p.eyeWidth<=7.3);
  assert.ok(p.eyeHeight>=3.6&&p.eyeHeight<=4.4);
  assert.ok(p.eyeWidth>=3.1+1.7);
  faces.add(faceArt(p,'#493b35','idle',true));
 }
 for(const phase of ['idle','hint','success'])for(const portrait of [false,true])for(const walking of [false,true]){
  const svg=guideArt(id,phase,portrait,walking,guest);
  assert.ok(svg.includes(p?'data-s11-face':'data-s11-robot-face'));
  assert.equal((svg.match(/data-astreon-pupils=/g)||[]).length,1);
  assert.equal((svg.match(/data-dialogue-mouth=/g)||[]).length,(guest||portrait||walking)?1:0);
  assert.equal((svg.match(/class="guideEyesV123"/g)||[]).length,1);
  assert.equal((svg.match(/data-astreon-arm=/g)||[]).length,3);
  assert.ok(!/undefined|NaN|Infinity|<script/.test(svg));n++;
 }
}
assert.equal(profiles.size,17);assert.equal(faces.size,17);
console.log('QP06_VISAGES_OK : 17 visages humains, 1 robot, '+n+' combinaisons, ancrages et bouche unique');
