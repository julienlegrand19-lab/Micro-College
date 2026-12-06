import assert from 'node:assert/strict';
import {surfaces,spatialCue,Footfalls} from '../dnb/spatial-audio.mjs';
import {AdventureAudio} from '../dnb/expedition-audio.mjs';
import {Music} from '../dnb/temporal-music.mjs';
let n=0;
for(let x=-100;x<1200;x+=7)for(let d=0;d<1000;d+=50){const s=spatialCue(x,480,d);assert.ok(Math.abs(s.pan)<=.85&&s.gain>0&&s.gain<=1);n++;}
assert.equal(spatialCue(480).pan,0);assert.ok(spatialCue(100,480,500).gain<spatialCue(100,480,10).gain);
const f=new Footfalls(35);let events=[];
for(let i=0;i<=200;i++){const e=f.update({x:i*2.5,y:0,t:i*16,zone:'a',moving:true,surface:'sand'});if(e)events.push(e)}
assert.ok(events.length>=12&&events.length<=15);assert.ok(events.every(e=>e.surface==='sand'&&Math.abs(e.pan)<=.85));
assert.equal(f.update({x:600,y:0,t:3220,zone:'b',moving:true}),null);
for(let i=0;i<100;i++)assert.equal(f.update({x:600+i*2,y:0,t:3240+i*16,zone:'b',moving:true,blocked:true}),null);
const log=[],engine={setVolume(){},start:async()=>true,setZone(){},duck(){},stop(){},fx(...a){log.push(a)},footstep(...a){log.push(a)},destroy(){}};
const audio=new AdventureAudio('rpm-nil',engine);audio.fx('success',{x:900});assert.equal(log.length,0);
await audio.enable();audio.fx('success',{x:900});assert.equal(log[0][0],'rpm-nil-success');assert.ok(log[0][1].pan>0);
for(let i=0;i<100;i++)audio.walk({x:i*3,y:0,t:i*16,zone:'a',moving:true,surface:'wood'});
assert.ok(log.some(e=>e[0]==='wood'));const k=log.length;
audio.duck(true);for(let i=0;i<100;i++)audio.walk({x:i*3,y:0,t:2000+i*16,zone:'a',moving:true});assert.equal(log.length,k);
audio.duck(false);audio.setVolume(0);audio.fx('success',{x:800});assert.equal(log.length,k);
for(const s of Object.values(surfaces)){assert.ok(s.frequency>0&&s.duration<.2&&s.level<.1);n++;}
const m=new Music();m.footstep('stone');assert.equal(m.steps.size,0);
console.log(n+' contrôles de spatialisation, cadence des pas, surfaces et sécurité du mode silencieux');
