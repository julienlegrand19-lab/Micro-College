import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {families,skills,challenges,challengeFor,coverage} from '../temporal-competencies.mjs';
import {quests,rooms} from '../crotone-rules.mjs';
import {stations} from '../thales-rules.mjs';
import {chambers as thalesTemple} from '../temporal-thales-temple.mjs';
import {instruments as alex} from '../temporal-alexandria.mjs';
import {chambers as alexTemple} from '../temporal-celestial.mjs';
import {instruments as baghdad} from '../temporal-baghdad.mjs';
import {chambers as baghdadTemple} from '../temporal-wisdom.mjs';
import {instruments as pisa} from '../temporal-pisa.mjs';
import {chambers as pisaTemple} from '../temporal-fraction-vault.mjs';
import {instruments as euclid} from '../temporal-euclid.mjs';
import {chambers as euclidTemple} from '../temporal-geometry-vault.mjs';
import {seals} from '../temporal-finale.mjs';
const worldItems={crotone:[...quests,...rooms],thales:stations,'thales-temple':thalesTemple,alexandria:alex,'alexandria-temple':alexTemple,baghdad,'baghdad-temple':baghdadTemple,pisa,'pisa-temple':pisaTemple,euclid,'euclid-temple':euclidTemple,vesper:seals};
assert.equal(Object.keys(families).length,6);
assert.equal(Object.keys(skills).length,22);
const expected=Object.entries(worldItems).flatMap(([world,list])=>list.map(q=>world+':'+q.id));
assert.equal(expected.length,47);
assert.deepEqual(Object.keys(challenges).sort(),expected.sort());
for(let [world,list] of Object.entries(worldItems))for(let item of list){let q=challengeFor(world,item.id);assert(q);assert(skills[q.primary]);assert(q.secondary===null||skills[q.secondary]);assert.notEqual(q.primary,q.secondary);assert.equal(q.validation,'none');assert([1,2].includes(q.level));assert.equal(q.evidence,q.kind.endsWith('choice')?'recognition-only':'partial-response')}
assert.equal(coverage().reduce((s,c)=>s+c.primary,0),47);
assert.equal(challengeFor('unknown','unknown'),null);
assert(coverage().filter(s=>s.family==='CO').every(s=>s.primary===0));
assert.equal(challengeFor('crotone','daphne').evidence,'recognition-only');
const browser=await chromium.launch();
try{let page=await browser.newPage({viewport:{width:844,height:390},isMobile:true,hasTouch:true}),errors=[];page.on('pageerror',e=>errors.push(String(e)));let base='http://127.0.0.1:8765/dnb/';await page.goto(base+'chronolithe.html');await page.locator('#rpmCompetencyMap summary').click();assert((await page.locator('#rpmCompetencyMap').textContent()).includes('47 défis référencés'));assert((await page.locator('#rpmCompetencyMap').textContent()).includes('Aucun niveau de maîtrise'));await page.goto(base+'crotone-rpm.html');await page.locator('#rpmCompetencyMap summary').click();assert((await page.locator('#rpmCompetencyMap').textContent()).includes('6 défis référencés'));assert.deepEqual(errors,[])}finally{await browser.close()}
