import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {skills} from '../dnb/temporal-competencies.mjs';
import {failureTargets,targetedVideos,validateFocus} from '../remediation/error-focus.mjs';
import {topicMap} from '../remediation/catalogue.mjs';
const source=await readFile('_worker.js','utf8');
const {itemQuestion}=await import('data:text/javascript;base64,'+Buffer.from(source+'\nexport {itemQuestion};').toString('base64'));
assert.ok(validateFocus());
let variants=0,patterns=0,unmapped=0;
for(const code of Object.keys(skills))for(let n=0;n<128;n++){
 const q=itemQuestion(code,n);if(!q)continue;variants++;
 for(let mask=0;mask<2**q.fields.length;mask++){
  const details=q.fields.map((_,i)=>Boolean(mask&(1<<i)));
  const result=failureTargets(code,q.id,details);patterns++;
  const mapped=result.flatMap(t=>t.fields);
  assert.equal(new Set(mapped).size,mapped.length);
  assert.ok(result.every(t=>topicMap[t.notion]&&t.fields.every(i=>details[i]===false)));
  unmapped+=details.filter(v=>!v).length-mapped.length;
  if(details.every(Boolean))assert.deepEqual(result,[]);
 }
}
assert.equal(variants,2432);
assert.deepEqual(failureTargets('RA3','item1-RA3-0',[true,true,false,true]),[{notion:'pythagore-reciproque',fields:[2]}]);
assert.deepEqual(failureTargets('RA3','item1-RA3-1',[true,true,false,false]),[{notion:'pythagore-contraposee',fields:[2,3]}]);
assert.deepEqual(failureTargets('RA3','item1-RA3-1',[false,true,true,true]),[{notion:'carres',fields:[0]}]);
assert.deepEqual(failureTargets('CA1','item1-CA1-128',[false]),[]);
assert.deepEqual(failureTargets('CA1','item1-CA2-1',[false]),[]);
assert.deepEqual(failureTargets('CA1','item1-CA1-1',[0]),[]);
const approved=[{id:'FvqMP6GKF6U',title:'Estimer'},{id:'JgtiN9XE0gU',title:'Produit'},{id:'FvqMP6GKF6U',title:'Doublon'}];
assert.deepEqual(targetedVideos('arrondis',approved),[approved[0]]);
assert.deepEqual(targetedVideos('decimal-produit',approved),[approved[1]]);
assert.deepEqual(targetedVideos('carres',approved),[]);
assert.deepEqual(targetedVideos('arrondis',[]),[]);
const ui=await readFile('dist-officiel/college.js','utf8');assert.ok(ui.includes('openFailedFieldReview(code,q,reply.details)'));assert.ok(ui.includes('targetedVideos(t.notion,approved)'));
console.log('P13_FOCUS_OK : '+variants+' variantes, '+patterns+' profils de réponses ; '+unmapped+' champs échoués non associés précisément dans les profils (repli général).');
