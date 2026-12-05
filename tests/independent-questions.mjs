import assert from 'node:assert/strict';
import {questions} from '../arcades/question-bank-v53.mjs';
import {games,practiceStage} from '../arcades/data.mjs';
import {readFile} from 'node:fs/promises';
const p=questions('pythagore',0);
assert.match(p[2].prompt,/ABC est un triangle rectangle en A/);
assert.equal(p[2].answer,'BC² = AB² + AC²');
assert.deepEqual(p[2].opts,['AB² = AC² + BC²','BC² = AB² + AC²','AC² = AB² + BC²']);
assert.equal(p[1].diagram,'rightA');assert.equal(p[2].diagram,'rightA');assert.equal(p[2].formulaOptions,true);
for(let stage=0;stage<3;stage++){
 const qs=questions('thales',stage);
 assert.equal(qs.length,5);
 for(let q of qs){assert.ok(!/Dans ce nœud/.test(q.prompt));if(q.type==='scale'||q.type==='number'&&!q.prompt.includes('ombre')){assert.match(q.prompt,/parallèle|∥/);assert.match(q.prompt,/alignés|appartient/)}}
 assert.match(games.pythagore.stages[stage].prompt,/rectangle en A/);
 assert.equal(games.pythagore.stages[stage].answer,Math.hypot(games.pythagore.stages[stage].a,games.pythagore.stages[stage].b));
 assert.match(practiceStage(games.thales.stages[stage],()=>.3).prompt,/M appartient à \[AB\] et N appartient à \[AC\]/);
}
const ui=await readFile('arcades/expedition.mjs','utf8');
assert.ok(ui.includes("s.diagram==='rightA'")&&ui.includes('Triangle ABC rectangle en A, sans mesure ni côté mis en évidence.'));
console.log('Énoncés autonomes, hypothèses de Pythagore et Thalès, diagramme et réponses préservées');
