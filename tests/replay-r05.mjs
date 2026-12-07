import assert from 'node:assert/strict';
import {readFile,access} from 'node:fs/promises';
import {selectFresh,normalizedText} from '../shared/replay-fresh.mjs';
import {games} from '../arcades/data.mjs';
import {createAttempt,freshState} from '../arcades/question-bank-v53.mjs';
import {questionFingerprint} from '../arcades/replay-variants.mjs';
const a={prompt:'Quel produit ?',type:'choice',opts:['A','B','C']};
assert.equal(questionFingerprint(a),questionFingerprint({...a,opts:['C','A','B']}));
assert.notEqual(questionFingerprint(a),questionFingerprint({...a,opts:['D','A','B']}));
assert.equal(normalizedText('−2  ×  3'),'-2 × 3');
let i=0;
assert.deepEqual(selectFresh(()=>['recent','old','new'][i++%3],x=>x,['old','recent']),{question:'new',key:'new',repeated:false});
i=0;assert.equal(selectFresh(()=>['recent','old'][i++%2],x=>x,['old','recent']).question,'old');
i=0;assert.equal(selectFresh(()=>['recent','old'][i++%2],x=>x,['old','recent'],['old']).question,'recent');
let seed=21983;const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
let total=0,repeat=0,immediate=0,within=0;
for(const id of Object.keys(games)){
 const s=freshState(null);let localRepeat=0;
 for(let a=0;a<40;a++){
  const recent=new Set(s.history.slice(-8).flatMap(x=>x.generated.flat().map(questionFingerprint)));
  const last=new Set(s.history.at(-1)?.generated.flat().map(questionFingerprint)||[]),used=new Set();
  createAttempt(id,s,rng);
  for(const q of s.generated.flat()){
   const k=questionFingerprint(q);repeat+=Number(recent.has(k));localRepeat+=Number(recent.has(k));immediate+=Number(last.has(k));within+=Number(used.has(k));used.add(k);total++;
  }
  s.history.push({generated:s.generated});
 }
 console.log(id+' : '+localRepeat+' répétitions sur les huit dernières tentatives / 600 questions');
}
assert.ok(repeat/total<.10);assert.ok(immediate/total<.025);assert.ok(within/total<.01);
const src=await readFile('dnb/campaign-replay-r04.js','utf8'),box={};new Function('globalThis',src)(box);
const map=new Map(),storage={getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v),removeItem:k=>map.delete(k)};
let seen=[];
for(let i=0;i<100;i++){const c=box.AstreonCampaignReplay.create(storage);assert.equal(c.start(rng),true);assert.ok(!seen.slice(-12).includes(c.seed%60));seen.push(c.seed%60);}
await access('dist-officiel/shared/replay-fresh.mjs');
console.log('REPLAY_R05_OK : '+total+' questions ; '+repeat+' répétitions sur 8 parties, '+immediate+' sur la précédente, '+within+' dans la série ; 100 campagnes DNB');
