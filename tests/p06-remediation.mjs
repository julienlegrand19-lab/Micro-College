import assert from 'node:assert/strict';
import {skills} from '../dnb/temporal-competencies.mjs';
import {itemSupport,supportFor,practiceCorrect,recommendations,validateSupport} from '../remediation/items.mjs';
assert.equal(validateSupport(),true);
assert.equal(Object.keys(itemSupport).length,22);
let count=0;
for(const code of Object.keys(skills)){
 const s=supportFor(code);assert.ok(s.method&&s.example&&s.notions.length);
 if(s.practice){for(const q of s.practice){assert.ok(practiceCorrect(q.answer,q.answer));assert.equal(practiceCorrect('incorrect',q.answer),false);assert.equal(practiceCorrect('',q.answer),false);count++;}}else assert.ok(['CH2','RA2','CO2'].includes(code));
}
assert.equal(count,38);
assert.equal(supportFor('__proto__'),null);
assert.equal(practiceCorrect('−24','-24'),true);
assert.equal(practiceCorrect('RECIPROQUE','réciproque'),true);
assert.equal(practiceCorrect('3,0','3'),true);
const rows=[{code:'CA1',niveau:4},{code:'RA3',niveau:1,dernier_echec:true},{code:'CH2',niveau:0},{code:'CA2',niveau:4,niveau_affiche:2},{code:'CA3',niveau:1,niveau_affiche:4},{code:'MO1',niveau:3},{code:'RE2',niveau:1}];
assert.deepEqual(recommendations(rows).map(r=>r.code),['RA3','RE2','CA2']);
assert.equal(recommendations(rows,6).find(r=>r.code==='CH2').manual,true);
assert.deepEqual(recommendations([{code:'CA1',niveau:4}]),[]);
console.log('P06_REMEDIATION_OK : 22 méthodes, 38 questions formatives, 3 activités humaines, liens locaux, priorité individuelle');
