import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {competenciesFor,workedNames,gameCompetencies,pageGame} from '../shared/competences-visibles.mjs';
import {questions} from '../arcades/question-bank-v53.mjs';
import {miniQuestions,sourceFor} from '../pyramides/mini-five.mjs';
import {parks} from '../remediation/parc/mecanique.mjs';
import {observations,scoreReport} from '../shared/bilan.mjs';
import {challenges,skills} from '../dnb/temporal-competencies.mjs';
let n=0;
for(const [id,mapping] of Object.entries(gameCompetencies)){
 const list=competenciesFor(id);
 assert.deepEqual(list.map(x=>x.code),['CH','MO','RE','RA','CA','CO']);
 assert.ok(workedNames(id).length>0);
 for(const c of list){assert.equal(c.worked,!!mapping[c.code]);if(c.worked)assert.ok(c.objective.length>10);}
}
for(const id of ['signes','pythagore','thales','decimaux','fractions','scratch'])for(let i=0;i<3;i++)for(const q of questions(id,i)){assert.ok(gameCompetencies[id][q.skill],id+' '+q.skill);n++;}
for(const id of ['pyramides','alchimiste'])for(const m of sourceFor(id))for(const q of miniQuestions(m)){assert.ok(gameCompetencies[id][q.skill],id+' '+q.skill);n++;}
for(const q of Object.values(challenges)){for(const code of [q.primary,q.secondary].filter(Boolean))assert.ok(gameCompetencies.dnb[skills[code].family]);n++;}
for(const w of parks)assert.ok(workedNames(w.id).length>0);
assert.equal(pageGame('/libre/dnb/chronolithe.html'),'dnb');assert.equal(pageGame('/arcades/','?jeu=scratch'),'scratch');assert.equal(pageGame('/remediation/parc/jeu.html','?jeu=leo'),'leo');assert.equal(pageGame('/remediation/royaume/campagne.html'),'delta');
assert.equal(pageGame('/remediation/royaume/pyramides.html'),'pyramides');
const rows=[{topic:'Calcul',points:1,max:1,details:[{skill:'CA',points:1,max:1}]}];
assert.equal(scoreReport(rows),20);assert.equal(observations(rows).filter(x=>x.count).length,1);assert.equal(observations(rows).length,6);
for(const p of ['pyramides/index.html','alchimiste/index.html','arcades/index.html','dnb/chronolithe.html','remediation/parc/atelier.html','remediation/parc/jeu.html','remediation/royaume/campagne.html','remediation/royaume/pyramides.html'])assert.ok((await readFile(p,'utf8')).includes('/shared/competences-page.mjs'),p);
console.log('COMPETENCES_VISIBLES_OK : '+Object.keys(gameCompetencies).length+' profils, '+n+' questions et défis cartographiés, six familles, aucun changement de note');
