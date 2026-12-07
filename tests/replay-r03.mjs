import assert from 'node:assert/strict';
import {readFile,access} from 'node:fs/promises';
import {alchemyMissions,correct,rewards} from '../pyramides/rules.mjs';
import {miniQuestions,activeMiniQuestions,miniIndex,normalizeMini,submitMini,restartAlchemy,miniRows} from '../pyramides/mini-five.mjs';
import {boundedAlchemyVariant} from '../alchimiste/replay-variants.mjs';
import {ingredients,collectIngredient,pourIngredient,mixtureReady,laboratoryReady,parseValue} from '../alchimiste/alchemy-craft.mjs';
let seed=194882;const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
function verify(q,id,i){
 const t=q.text,nums=[...t.matchAll(/[−-]?\d+/g)].map(x=>Number(x[0].replace('−','-')));let expected;
 if(id==='boutique'&&i===3)expected=nums[0]+nums[1]-nums[2];
 else if(id==='forge'&&(i===0||i===3))expected=nums[0]+nums[1]*nums[2]-nums[3];
 else if(id==='laboratoire'){
  if(i===0)expected=(nums[0]-nums[1])*nums[2]+nums[3];
  else if(i===1)expected=(nums[0]+nums[1])*nums[2];
  else if(i===2)expected=(nums[0]-nums[1])*nums[2];
  else if(i===3)expected=(nums[0]/nums[1]+nums[2])*nums[3];
  else expected=(nums[2]+nums[1])/nums[0];
 }else if(id==='secret'&&i===1)expected=-nums[0];
 else {const expr=t.replace(/^Calcule /,'').replace(/\.$/,'').replaceAll('−','-').replaceAll('×','*').replaceAll('÷','/');assert.ok(/^[\d\s()+*/-]+$/.test(expr));expected=Function('return ('+expr+')')();}
 assert.equal(q.answer,expected,t);assert.equal(parseValue(String(q.answer)),q.answer);
}
let total=0,comparisons=0,changes=0,state=normalizeMini('alchimiste',{}),previous=null;
for(let a=0;a<40;a++){
 state=restartAlchemy(state,rng);assert.deepEqual(state.ingredients,[]);assert.deepEqual(state.mixture,[]);
 const restored=normalizeMini('alchimiste',JSON.parse(JSON.stringify(state)));assert.deepEqual(restored.generated,state.generated);
 for(const m of alchemyMissions){
  if(m.id==='laboratoire'){assert.equal(laboratoryReady(state),true);for(const q of ingredients)assert.equal(pourIngredient(state,q.id),true);assert.equal(mixtureReady(state),true);}
  for(let i=0;i<5;i++){
   const q=activeMiniQuestions(restored,m)[i];verify(q,m.id,i);assert.equal(q.key,m.id+':'+i);assert.equal(q.skill,miniQuestions(m)[i].skill);
   if(previous){comparisons++;changes+=Number(q.text!==previous[m.id][i].text);}
   assert.equal(miniIndex(state,m),i);if(i===0)assert.equal(submitMini('alchimiste',state,m,String(q.answer+1)).good,false);
   assert.equal(submitMini('alchimiste',state,m,String(q.answer)).good,true);total++;
  }
  const ingredient=ingredients.find(q=>q.mission===m.id);if(ingredient)assert.equal(collectIngredient(state,ingredient.id),true);
 }
 assert.equal(state.done.length,6);assert.equal(state.earnedDone.length,6);assert.equal(miniRows('alchimiste',state.firstQuestions,state).reduce((a,r)=>a+r.points,0),20);previous=state.generated;
}
assert.equal(state.history.length,39);assert.ok(rewards([],0,state.earnedDone).includes('dragon-emeraude'));
const w=await readFile('_worker.js','utf8'),start=w.indexOf('function alchemyVariant('),end=w.indexOf('async function alchemyReplayRoute',start);assert.ok(start>=0&&end>start);
const server=new Function('MINI','rand',w.slice(start,end)+';return {boundedAlchemyVariant,alchemyReplayStart,alchemyReplayPublic,alchemyReplayAnswer,alchemyReplayAction}')({alchemyMissions,correct},()=> 'test');
let g={done:alchemyMissions.slice(0,5).map(m=>m.id),first:Object.fromEntries(alchemyMissions.slice(0,5).map(m=>[m.id,true])),attempts:5};
for(let a=0;a<40;a++){
 g=server.alchemyReplayStart(g,rng,'attempt-'+a);
 assert.equal(g.attempts,5);assert.equal(g.done.slice(0,5).join(','),alchemyMissions.slice(0,5).map(m=>m.id).join(','));
 assert.ok(Object.values(server.alchemyReplayPublic(g).generated).flat().every(q=>!Object.hasOwn(q,'answer')&&!Object.hasOwn(q,'help')));
 assert.equal(server.alchemyReplayAction(g,{attempt:g.replay.id,id:'poudre-lune'},'collect'),false);
 assert.equal(server.alchemyReplayAnswer(g,{attempt:'old',key:'boutique:0',answer:'1'}),null);
 for(const m of alchemyMissions){
  if(m.id==='laboratoire'){const first=g.replay.generated[m.id][0];assert.equal(server.alchemyReplayAnswer(g,{attempt:g.replay.id,key:first.key,answer:String(first.answer)}),null);for(const q of ingredients)assert.equal(server.alchemyReplayAction(g,{attempt:g.replay.id,id:q.id},'pour'),true);}
  for(let i=0;i<5;i++){
   const q=g.replay.generated[m.id][i];verify(q,m.id,i);
   assert.deepEqual(boundedAlchemyVariant(m.id,i,miniQuestions(m)[i],()=>.42),server.boundedAlchemyVariant(m.id,i,miniQuestions(m)[i],()=>.42));
   const b={attempt:g.replay.id,key:q.key,answer:String(q.answer+1)};
   assert.equal(server.alchemyReplayAnswer(g,b).good,false);assert.equal(server.alchemyReplayAnswer(g,{...b,answer:String(q.answer)}).good,true);
   assert.equal(server.alchemyReplayAnswer(g,{...b,answer:String(q.answer)}),null);total++;
  }
  const ingredient=ingredients.find(q=>q.mission===m.id);if(ingredient)assert.equal(server.alchemyReplayAction(g,{attempt:g.replay.id,id:ingredient.id},'collect'),true);
 }
 assert.equal(g.replay.done.length,6);assert.ok(g.done.includes('secret'));assert.equal(server.alchemyReplayPublic(g).historyScores.length,a+1);
}
assert.equal(g.replayHistory.length,39);assert.ok(changes/comparisons>.90);
for(const p of ['alchimiste/replay-variants.mjs','alchimiste/mini.mjs'])await access('dist-officiel/'+p);
console.log('REPLAY_R03_OK : '+total+' questions, '+changes+'/'+comparisons+' renouvelées, ingrédients, bonus et bilans conservés');
