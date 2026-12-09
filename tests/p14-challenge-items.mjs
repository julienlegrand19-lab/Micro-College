import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {skills} from '../dnb/temporal-competencies.mjs';
const source=await readFile('_worker.js','utf8');
const {publicChallengeItem,subskillTarget,itemQuestion,brevetSkillQuestion,arcadeSkillQuestion,deltaSkillQuestion}=await import('data:text/javascript;base64,'+Buffer.from(source+'\nexport {publicChallengeItem,subskillTarget,itemQuestion,brevetSkillQuestion,arcadeSkillQuestion,deltaSkillQuestion};').toString('base64'));
let count=0;const covered=new Set();
function check(game,q){
 const meta=publicChallengeItem(game,q);
 const target=subskillTarget({jeu:game,question_code:q.id,code:q.skill,nature:'constructed',correcte:1});
 assert.ok(meta&&target,q.id);assert.equal(meta.code,target.code,q.id);assert.equal(meta.nom,skills[meta.code].label,q.id);
 assert.ok(meta.objectif.length>10,q.id);assert.deepEqual(Object.keys(meta).sort(),['code','nom','objectif']);assert.ok(!/réciproque|contraposée/.test(meta.objectif),q.id);
 covered.add(meta.code);count++;
}
for(let n=0;n<128;n++){
 for(const code of Object.keys(skills)){const q=itemQuestion(code,n);if(q)check('item-competences',q);}
 for(const s of ['CA','RA','MO'])check('brevet-competences',brevetSkillQuestion(s,n));
 for(const game of ['signes','pythagore','thales','decimaux','fractions','scratch'])check('expeditions-competences',arcadeSkillQuestion(game,n));
 for(let world=0;world<6;world++)check('delta-competences',deltaSkillQuestion(world,n));
}
assert.equal(count,4352);assert.equal(covered.size,19);
assert.equal(publicChallengeItem('delta-competences',null),null);
assert.equal(publicChallengeItem('delta-competences',{id:'fake',skill:'CA'}),null);
for(const [file,needle] of [['college.js','appendChallengeItem(fields,q)'],['arcades/skill-r12.mjs','q.item_detail'],['remediation/royaume/campagne.html','q.item_detail'],['remediation/royaume/competences.mjs','q.item_detail']])assert.ok((await readFile('dist-officiel/'+file,'utf8')).includes(needle),file);
console.log('P14_ITEMS_OK : '+count+' défis, '+covered.size+' items automatisés ; concordance avec le livret, aucune solution dans les métadonnées.');
