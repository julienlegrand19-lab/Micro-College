import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {games} from '../arcades/data.mjs';
import {questions} from '../arcades/question-bank-v53.mjs';
const a=await readFile('arcades/pythagore.svg','utf8'),b=await readFile('dist-preview/arcades/pythagore.svg','utf8');assert.equal(a,b);
assert.ok(a.includes('width="1920" height="960" viewBox="0 0 960 480"'));
assert.ok(!/<script|<foreignObject|onload=|href="https?:/i.test(a));
for(const marker of ['translate(180 270)','translate(480 211)','translate(795 264)','id="river"','id="column"','id="terraceClip"'])assert.ok(a.includes(marker),marker);
assert.equal(games.pythagore.stages.length,3);for(let i=0;i<3;i++){assert.equal(questions('pythagore',i).length,5);assert.equal(games.pythagore.stages[i].type,'bridge')}
console.log('Pythagore V54.5 : trois monuments, décor HD, ressources locales et quinze défis conservés');
