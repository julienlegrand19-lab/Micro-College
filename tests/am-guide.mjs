import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {guideFor,piPortrait,showGuide} from '../arcades/am-guide.mjs';
assert.equal(createHash('sha256').update(Buffer.from(piPortrait.split(',')[1],'base64')).digest('hex'),'f4b964e6b8541491098c36712bcc50957cca2ec74324b0a6defea57de3ce0dfc','Original portrait derivative integrity');
for(const id of ['decimaux','fractions']){
 const messages=new Set();
 for(let stage=0;stage<3;stage++){
  const g=guideFor(id,stage);assert.equal(g.name,'Pi');assert.equal(g.portrait,piPortrait);messages.add(g.text);
  assert.match(guideFor(id,stage,true).text,/sans note/);
 }
 assert.equal(messages.size,3);
}
for(const id of ['signes','pythagore','thales','scratch','constructor','__proto__'])assert.equal(guideFor(id,0),null);
for(const stage of [-1,3,NaN,'0'])assert.equal(guideFor('fractions',stage),null);
assert.equal(showGuide(null,'fractions',0),null);
console.log('Q03: original Pi portrait intact; six dialogues; training distinction; unknown worlds excluded.');
