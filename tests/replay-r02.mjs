import assert from 'node:assert/strict';
import {readFile,access} from 'node:fs/promises';
import {missions,correct,rewards} from '../pyramides/rules.mjs';
import {miniQuestions,activeMiniQuestions,miniIndex,normalizeMini,submitMini,restartPyramids,miniRows} from '../pyramides/mini-five.mjs';
import {pyramidVariant} from '../pyramides/replay-variants.mjs';
let seed=754342;const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
let checks=0,changes=0,comparisons=0;
function verify(q,m,i){const v=[...q.text.matchAll(/\d+(?:,\d+)?/g)].map(x=>Number(x[0].replace(',','.')));let expected;
 if(m.id==='atelier')expected=i<2?v[0]**2:i===2?v[0]*v[1]:i===3?v[0]*v[1]/2:Math.sqrt(v[0]);
 if(m.id==='rive')expected=i===0||i===4?v[0]*v[1]*v[2]/3:i===2?v[0]**2*v[1]/3:v[0]*v[1]/3;
 if(m.id==='scribe')expected=i<2?v[0]*3/v[1]:i===2?v[0]*3/v[1]:i===3?v[1]*3/v[0]**2:Math.sqrt(v[1]*3/v[0]);
 if(m.id==='sanctuaire')expected=i===0?v[0]**2*v[1]/3*1000:i===1?v[0]*1000:i===2?v[0]/1000:i===3?v[0]*v[1]/3:v[0]*v[1]**2*v[2]/3*1000;
 // Strip unit exponents before matching below; expected values independently extracted.
 assert.ok(Math.abs(expected-q.answer)<1e-8,q.key+' '+q.text+' expected '+expected+' got '+q.answer);
}
function verifyClean(q,m,i){verify({...q,text:q.text.replaceAll('m²','m').replaceAll('m³','m').replaceAll('dm²','dm').replaceAll('dm³','dm').replaceAll('cm³','cm')},m,i);}
let state=normalizeMini('pyramides',{}),previous=null;
for(let a=0;a<40;a++){
 state=restartPyramids(state,rng);const restored=normalizeMini('pyramides',JSON.parse(JSON.stringify(state)));assert.deepEqual(restored.generated,state.generated);
 for(const m of missions)for(let i=0;i<5;i++){
  const q=activeMiniQuestions(restored,m)[i];verifyClean(q,m,i);assert.equal(q.key,m.id+':'+i);assert.equal(q.skill,miniQuestions(m)[i].skill);
  if(previous){comparisons++;changes+=Number(q.text!==previous[m.id][i].text);}
  assert.equal(miniIndex(state,m),i);if(i===0){assert.equal(submitMini('pyramides',state,m,String(q.answer+1)).good,false);}
  assert.equal(submitMini('pyramides',state,m,String(q.answer)).good,true);checks++;
 }
 assert.equal(state.done.length,4);assert.equal(state.earnedDone.length,4);assert.equal(miniRows('pyramides',state.firstQuestions,state).reduce((a,r)=>a+r.points,0),16);previous=state.generated;
}
assert.equal(state.history.length,39);assert.equal(rewards(state.earnedDone).length,4);assert.equal(state.history[0].firstQuestions['atelier:0'],false);assert.ok(changes/comparisons>.95);
const w=await readFile('_worker.js','utf8'),start=w.indexOf('function pyramidVariant('),end=w.indexOf('async function pyramidReplayRoute',start);assert.ok(start>=0&&end>start);
const server=new Function('MINI','rand',w.slice(start,end)+';return {pyramidVariant,pyramidReplayStart,pyramidReplayPublic,pyramidReplayAnswer}')( {missions,correct},()=> 'test');
let g={done:missions.map(m=>m.id),first:Object.fromEntries(missions.map(m=>[m.id,true])),attempts:4},old=JSON.stringify(g.done);
for(let a=0;a<40;a++){
 g=server.pyramidReplayStart(g,rng,'attempt-'+a);
 assert.equal(JSON.stringify(g.done),old);assert.equal(g.attempts,4);
 const publicState=server.pyramidReplayPublic(g);
 assert.ok(Object.values(publicState.generated).flat().every(q=>!Object.hasOwn(q,'answer')&&!Object.hasOwn(q,'help')));
 assert.equal(server.pyramidReplayAnswer(g,{attempt:'old',key:'atelier:0',answer:'1'}),null);
 for(const m of missions)for(let i=0;i<5;i++){
  const q=g.replay.generated[m.id][i];verifyClean(q,m,i);
  const local=pyramidVariant(m.id,i,miniQuestions(m)[i],()=>.42),remote=server.pyramidVariant(m.id,i,miniQuestions(m)[i],()=>.42);assert.deepEqual(local,remote);
  const b={attempt:g.replay.id,key:q.key,answer:String(q.answer+1)};
  assert.equal(server.pyramidReplayAnswer(g,b).good,false);assert.equal(server.pyramidReplayAnswer(g,{...b,answer:String(q.answer)}).good,true);
  assert.equal(server.pyramidReplayAnswer(g,{...b,answer:String(q.answer)}),null);checks++;
 }
 assert.equal(g.replay.done.length,4);assert.equal(g.replayRecent.length,Math.min(a,8));assert.equal(server.pyramidReplayPublic(g).historyScores.length,a+1);
}
assert.equal(g.replayHistory.length,39);
for(const p of ['pyramides/replay-variants.mjs','pyramides/mini-five.mjs','pyramides/mini.mjs'])await access('dist-officiel/'+p);
console.log('REPLAY_R02_OK : '+checks+' questions, '+changes+'/'+comparisons+' renouvelées, ancienne validation conservée, correction serveur sans réponse divulguée');
