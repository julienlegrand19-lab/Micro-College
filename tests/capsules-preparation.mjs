import assert from 'node:assert/strict';import {readFile} from 'node:fs/promises';import {topics,topicMap} from '../remediation/catalogue.mjs';
const packs=JSON.parse(await readFile('docs/capsules/CP-CM2-v73.json','utf8')),primary=topics.filter(t=>['CP','CE1','CE2','CM1','CM2'].includes(t.repere));
assert.equal(packs.length,33);assert.deepEqual(new Set(packs.map(p=>p.id)),new Set(primary.map(t=>t.id)));
let scenes=0,questions=0;
const canonical=x=>/^[−+-]?\d+(?:[,.]\d+)?$/.test(x)?String(Number(x.replace('−','-').replace(',','.'))):x.normalize('NFKC').toLowerCase().trim();
for(const p of packs){assert.equal(p.videoId,null);assert.equal(p.productionBlocked,true);assert.equal(p.durationTargetSeconds,300);assert.equal(p.scenes.length,7);assert.equal(p.scenes[0].from,0);assert.equal(p.scenes.at(-1).to,300);assert.equal(p.repere,topicMap[p.id].repere);for(const [i,s] of p.scenes.entries()){assert.ok(s.to>s.from&&s.narration&&s.visual);if(i)assert.equal(s.from,p.scenes[i-1].to);scenes++;}assert.equal(p.quiz.length,3);for(const q of p.quiz){assert.equal(q.choices.length,4);assert.equal(new Set(q.choices.map(canonical)).size,4);assert.ok(q.choices.includes(q.answer));assert.ok(q.question&&q.correction);questions++;}}
console.log('V73_CAPSULES_OK : '+packs.length+' dossiers, '+scenes+' séquences, '+questions+' QCM, production bloquée');
