import assert from 'node:assert/strict';
import {REST,spokenText,compileMouth,mouthAt,createVoice} from './rpm-voice.mjs';
import {stations} from './crotone-model.mjs';
import {scenes} from './crotone-scenes.mjs';
let samples=0,closures=0;
for(const text of [...stations.map(s=>s.line),...Object.values(scenes).flatMap(l=>l.map(q=>q.text)),'Papa, maman ! Ouille.']){
 const p=compileMouth(text);for(let t=0;t<p.duration+.1;t+=1/120){const q=mouthAt(p,t);assert.ok([q.open,q.width,q.round].every(Number.isFinite)&&q.open>=0&&q.open<=.86&&q.width>=.65-1e-8&&q.width<=1.27+1e-8&&q.round>=0&&q.round<=1);samples++;}
 for(const s of p.segments.filter(s=>s.shape===REST)){assert.equal(mouthAt(p,(s.start+s.end)/2).open,0);closures++;}
 assert.equal(mouthAt(p,p.duration).open,0);
}
let calls=[],statuses=[];class U{constructor(text){this.text=text}}
const engine={getVoices:()=>[{lang:'fr-FR',localService:true},{lang:'fr-FR',localService:false},{lang:'fr-CA',localService:true}],cancel(){},speak(u){calls.push(u)}};
const c=createVoice(s=>statuses.push(s),engine,U);assert.ok(c.toggle());assert.ok(c.speak('maitre','ABC : 3² + 4² = 25.'));let u=calls.at(-1);assert.equal(u.lang,'fr-FR');assert.ok(u.voice.localService&&!u.text.includes('²'));u.onstart();c.tick(.15);assert.equal(c.sample('leon').open,0);
c.speak('nikos','Bonjour');const old=u;u=calls.at(-1);old.onend();assert.ok(c.active());u.onstart();c.tick(.2);u.onend();assert.ok(!c.active());assert.equal(c.sample('nikos').open,0);
c.speak('daphne','Salut');c.stop();assert.ok(!c.active());c.speak('maitre','Bonjour');for(let i=0;i<100;i++)c.tick(.05);assert.ok(!c.active());c.speak('maitre','Bonjour');calls.at(-1).onstart();for(let i=0;i<500;i++)c.tick(.05);assert.ok(!c.active());
c.toggle();assert.ok(!c.enabled()&&!c.speak('leon','test'));assert.ok(!createVoice(()=>{},{getVoices:()=>[{lang:'fr-FR',localService:false}]},U).toggle());
console.log({samples,closures});
