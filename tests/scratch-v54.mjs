import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {games} from '../arcades/data.mjs';
import {questions} from '../arcades/question-bank-v53.mjs';
const a=await readFile('arcades/scratch.svg','utf8'),b=await readFile('dist-preview/arcades/scratch.svg','utf8');assert.equal(a,b);
assert.ok(a.includes('width="1920" height="960" viewBox="0 0 960 480"'));
assert.ok(!/<script|<foreignObject|onload=|href="https?:/i.test(a));
for(const marker of ['translate(180 265)','translate(480 212)','translate(795 264)','id="rack"','id="robot"','id="core"'])assert.ok(a.includes(marker),marker);
assert.equal(games.scratch.stages.length,3);for(let i=0;i<3;i++){assert.equal(questions('scratch',i).length,5);assert.equal(games.scratch.stages[i].type,'robot')}
console.log('Scratch V54.9 : sas, serveurs, réacteur et quinze défis conservés');
