import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {skills} from '../dnb/temporal-competencies.mjs';
const source=await readFile('_worker.js','utf8');
const {itemQuestion,itemById,ITEM_MANUAL,fourthFieldCorrect,detailedLedger}=await import('data:text/javascript;base64,'+Buffer.from(source+'\nexport {itemQuestion,itemById,ITEM_MANUAL,fourthFieldCorrect,detailedLedger};').toString('base64'));
let count=0;
for(const code of Object.keys(skills)){
 if(ITEM_MANUAL[code]){assert.equal(itemQuestion(code,0),null);assert.equal(ITEM_MANUAL[code].criteria.length,3);continue;}
 const seen=new Set();
 for(let n=0;n<128;n++){
  const q=itemQuestion(code,n);assert.ok(q);assert.ok(!seen.has(q.text),q.id);seen.add(q.text);
  assert.deepEqual(itemById(q.id),q);assert.equal(q.confirmation,n>=64);assert.ok(q.fields.length>0);
  for(const field of q.fields){assert.ok(fourthFieldCorrect(field,String(Array.isArray(field.answer)?field.answer[0]:field.answer)),q.id);assert.equal(fourthFieldCorrect(field,'incorrect'),false);}
  const row={jeu:'item-competences',question_code:q.id,code:q.skill,correcte:1,nature:'constructed'};
  const ledger=detailedLedger([row]);assert.equal(ledger.sous_competences.find(s=>s.code===code).observations,1);assert.equal(ledger.sous_competences.filter(s=>s.observations).length,1);count++;
 }
}
assert.equal(count,2432);assert.equal(Object.keys(ITEM_MANUAL).length,3);assert.equal(itemById('item1-CA1-128'),null);
console.log('DEFIS_ITEMS_BANK_OK : '+count+' défis distincts, 19 items autocorrigés, 3 activités humaines');
