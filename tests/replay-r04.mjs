import assert from 'node:assert/strict';
import {readFile,access} from 'node:fs/promises';
import {variant} from '../dnb/temporal-anti-copy.mjs';
import {exercises,restoreAssessment,exerciseAt,submitAssessment,assessmentReport,grade} from '../dnb/temporal-final-assessment.mjs';
import {restoreReplay,startFinalReplay,replayHistoryScores} from '../dnb/temporal-final-replay.mjs';
import {worldVariant} from '../dnb/temporal-replay-worlds.mjs';
import {quests,rooms} from '../dnb/crotone-rules.mjs';
import {stations} from '../dnb/thales-rules.mjs';
import {chambers as thales} from '../dnb/temporal-thales-temple.mjs';
import {instruments as alex} from '../dnb/temporal-alexandria.mjs';
import {chambers as celestial} from '../dnb/temporal-celestial.mjs';
import {instruments as baghdad,expand,products} from '../dnb/temporal-baghdad.mjs';
import {chambers as wisdom} from '../dnb/temporal-wisdom.mjs';
import {instruments as pisa,calculate,gcd} from '../dnb/temporal-pisa.mjs';
import {chambers as fractionVault} from '../dnb/temporal-fraction-vault.mjs';
import {instruments as euclid,solution} from '../dnb/temporal-euclid.mjs';
import {chambers as geometryVault} from '../dnb/temporal-geometry-vault.mjs';
const banks={crotone:[...quests,...rooms],thales:stations,'thales-temple':thales,alexandria:alex,celestial,baghdad,wisdom,pisa,'fraction-vault':fractionVault,euclid,'geometry-vault':geometryVault};
const source=await readFile('dnb/campaign-replay-r04.js','utf8'),box={};new Function('globalThis',source)(box);
const raw=new Map(),storage={getItem:k=>raw.get(k)??null,setItem:(k,v)=>raw.set(k,v),removeItem:k=>raw.delete(k)};
const first={format:'mixed-v53',stage:6,defeated:true,first:Object.fromEntries(exercises.map(q=>[q.id,q.fields.map(()=>true)]))};
storage.setItem('astreon-time-v01','true');storage.setItem('astreon-vesper-v30',JSON.stringify(first));
let c=box.AstreonCampaignReplay.create(storage);assert.equal(c.active,false);assert.equal(c.start(()=>.321),true);assert.equal(c.active,true);assert.equal(c.getItem('astreon-time-v01'),null);
c.setItem('astreon-time-v01','false');assert.equal(storage.getItem('astreon-time-v01'),'true');c.setItem('astreon-vesper-v30',JSON.stringify(first));const previousSeed=c.seed;
c=box.AstreonCampaignReplay.create(storage);assert.equal(c.seed,previousSeed);assert.equal(c.getItem('astreon-time-v01'),'false');assert.equal(c.leave(),true);assert.equal(c.getItem('astreon-time-v01'),'true');assert.equal(c.resume(),true);assert.equal(c.start(()=>.543),true);assert.equal(c.history[0].points,20);assert.equal(c.getItem('astreon-time-v01'),null);assert.equal(JSON.parse(storage.getItem('astreon-vesper-v30')).defeated,true);
let replay=restoreReplay(null),questions=0,finals=0;
for(let seed=1;seed<=60;seed++){
 for(const [world,bank] of Object.entries(banks))for(const base of bank){
  const q=worldVariant(world,base,seed);assert.deepEqual(q,worldVariant(world,base,seed));assert.equal(q.id,base.id);
  if(world==='crotone'){assert.ok(q.a+q.b>(q.h??q.answer));const H=q.h??q.answer;assert.equal(q.a*q.a+q.b*q.b===H*H,q.type==='length'||q.answer==='reciprocal');}
  if(world==='thales'||world==='thales-temple'){
   const d=q.replayData;if(q.id==='shadow')assert.equal(q.answer*d.shadow,d.big*d.height);
   else if(q.id==='bridge')assert.equal(q.answer*d.oa,d.ob*d.ac);
   else if(q.id==='measure')assert.equal(q.answer*d.ab,d.ad*d.bc);
   else{const [a,b,c,e]=d.values;assert.equal(a*e===b*c,d.parallel);assert.ok(a<b&&c<e);}
  }
  if(world==='alexandria'||world==='celestial'){
   const s=q.trigSpec;assert.ok(s.given&&s.sub&&s.calc);const v=s.sub.match(/= ([0-9]+)\/([0-9]+)$/);
   if(q.id==='angle'||q.id==='dial'){assert.ok(v);const f=q.id==='angle'?Math.atan:Math.acos;assert.equal(q.answer,Math.round(f(+v[1]/+v[2])*180/Math.PI));}
   else if(q.id==='constellation'){assert.equal(s.op,s.adj);assert.equal(q.answer,'b');}
   else{const deg=Number(s.angle.slice(0,-1)),len=Number(s.hyp||s.adj);assert.ok(Math.abs(q.answer-len*Math[s.ratio](deg*Math.PI/180))<=.051);}
  }
  if(world==='baghdad'){const [a,b,c,d]=q.factors;assert.deepEqual(expand(q.factors),[a*c,a*d+b*c,b*d]);assert.deepEqual(products(q.factors),[a*c,a*d,b*c,b*d]);}
  if(world==='pisa'){const v=calculate(q);assert.ok(v&&v[1]>0&&gcd(...v)===1);if(q.op==='divide')assert.equal(v[1],1);}
  if(world==='euclid'){const v=solution(q);assert.ok(v.every(Number.isSafeInteger));}
  if(world==='wisdom'&&q.kind==='coeff')assert.deepEqual(q.answer,expand(q.factors));
  if(world==='fraction-vault'){assert.ok(q.answer[1]>0&&gcd(...q.answer)===1);const f=q.expression.filter(Array.isArray);let n,d;if(q.id==='reduce'){[n,d]=f[0];}else if(q.id==='priority'){n=f[0][0]*f[1][1]*f[2][1]+f[0][1]*f[1][0]*f[2][0];d=f[0][1]*f[1][1]*f[2][1];}else{n=(f[0][0]*f[1][1]-f[1][0]*f[0][1])*f[2][1];d=f[0][1]*f[1][1]*f[2][0];}assert.equal(n*q.answer[1],d*q.answer[0]);}
  questions++;
 }
 replay=startFinalReplay(replay,restoreAssessment(first),()=>((seed*19)%60)/60);
 assert.ok(replay.active.variations);const previous=JSON.stringify(replay);assert.equal(JSON.stringify(startFinalReplay(replay,first)),previous);
 const T=replay.active;
 for(let i=0;i<6;i++){const q=exerciseAt(T);assert.equal(q.weight,exercises[i].weight);assert.equal(q.fields.reduce((s,f)=>s+f.points,0),q.weight);
  if(q.diagram){if(q.diagram.kind==='pyth')assert.equal(q.diagram.ab**2+q.diagram.ac**2,q.fields[2].answer**2);if(q.diagram.kind==='thales')assert.equal(q.diagram.am*q.diagram.ac===q.diagram.an*q.diagram.ab,q.fields[2].answer==='(MN) ∥ (BC)');if(q.diagram.kind==='trig')assert.equal(q.diagram.bc/2,q.fields[3].answer);}
  const values=q.fields.map(f=>f.type==='fraction'?f.answer.map(String):String(f.answer));assert.ok(grade(q,values).every(Boolean));assert.equal(submitAssessment(T,q.id,values),true);finals++;
 }
 T.defeated=true;assert.equal(assessmentReport(T).points,20);assert.equal(assessmentReport(T).max,20);
 assert.equal(restoreReplay(JSON.parse(JSON.stringify(replay))).active.seed,T.seed);
 assert.equal(replayHistoryScores(replay,restoreAssessment(first)).length,seed);
}
assert.equal(replay.history.length,59);assert.equal(questions,2460);assert.equal(finals,360);
const w=await readFile('_worker.js','utf8');assert.ok(w.includes('"astreon-campaign-replay-r04"')&&w.includes('"astreon-vesper-replay-r04"'));
for(const p of ['dnb/campaign-replay-r04.js','dnb/temporal-replay-worlds.mjs','dnb/temporal-final-replay.mjs','dnb/temporal-assessment-diagram.mjs'])await access('dist-officiel/'+p);
console.log('REPLAY_R04_OK : '+questions+' missions et '+finals+' exercices finaux, reprise isolée et anciens résultats conservés');
