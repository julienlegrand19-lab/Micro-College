import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {games} from '../arcades/data.mjs';
import {questions} from '../arcades/question-bank-v53.mjs';
const a=await readFile('arcades/fractions.svg','utf8'),b=await readFile('dist-preview/arcades/fractions.svg','utf8');assert.equal(a,b);
assert.ok(a.includes('width="1920" height="960" viewBox="0 0 960 480"'));
assert.ok(!/<script|<foreignObject|onload=|href="https?:/i.test(a));
for(const marker of ['translate(180 267)','translate(480 215)','translate(795 264)','id="palm"','id="sail"','id="crate"','id="beach"'])assert.ok(a.includes(marker),marker);
assert.equal(games.fractions.stages.length,3);for(let i=0;i<3;i++){assert.equal(questions('fractions',i).length,5);assert.equal(games.fractions.stages[i].type,'cargo')}
console.log('Île des fractions V54.8 : navire, entrepôt, phare, ressources locales et quinze défis conservés');
