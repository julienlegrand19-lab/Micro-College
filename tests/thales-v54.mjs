import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {games} from '../arcades/data.mjs';
import {questions} from '../arcades/question-bank-v53.mjs';
const a=await readFile('arcades/thales.svg','utf8'),b=await readFile('dist-preview/arcades/thales.svg','utf8');
assert.equal(a,b);
assert.ok(a.includes('width="1920" height="960" viewBox="0 0 960 480"'));
assert.ok(!/<script|<foreignObject|onload=|href="https?:/i.test(a));
for(const marker of ['translate(180 270)','translate(480 215)','translate(795 264)','id="dome"','id="brass"','id="terrace"'])assert.ok(a.includes(marker),marker);
assert.equal(games.thales.stages.length,3);for(let i=0;i<3;i++){assert.equal(questions('thales',i).length,5);assert.equal(games.thales.stages[i].type,'scale')}
console.log('Thalès V54.6 : pavillon, observatoire, terrasse astronomique et 15 défis conservés');
