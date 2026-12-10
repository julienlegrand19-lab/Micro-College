import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {guideFor,piPortrait,piBlink,lintarPortrait,showGuide} from '../arcades/am-guide.mjs';
assert.equal(createHash('sha256').update(Buffer.from(piPortrait.split(',')[1],'base64')).digest('hex'),'f4b964e6b8541491098c36712bcc50957cca2ec74324b0a6defea57de3ce0dfc','Original portrait derivative integrity');
for(const id of ['decimaux','fractions']){
 const messages=new Set();
 for(let stage=0;stage<3;stage++){
  const g=guideFor(id,stage);assert.equal(g.name,'Pi');assert.equal(g.portrait,piPortrait);messages.add(g.text);
  assert.match(guideFor(id,stage,true).text,/sans note/);
 }
 assert.equal(messages.size,3);
}
for(const id of ['pythagore','thales','constructor','__proto__'])assert.equal(guideFor(id,0),null);
for(const stage of [-1,3,NaN,'0'])assert.equal(guideFor('fractions',stage),null);
assert.equal(showGuide(null,'fractions',0),null);
console.log('Q03: original Pi portrait intact; six dialogues; training distinction; unknown worlds excluded.');

const blink=Buffer.from(piBlink.split(',')[1],'base64');
assert.equal(createHash('sha256').update(blink).digest('hex'),'80c6127429f61bc11a91b60710e78453cb578dfccb58725d38b9236d0d518767');
assert.equal(blink.toString('ascii',0,4),'RIFF');
assert.equal(blink.toString('ascii',8,12),'WEBP');
const durations=[];
for(let i=12;i+8<=blink.length;){const tag=blink.toString('ascii',i,i+4),size=blink.readUInt32LE(i+4);assert.ok(i+8+size<=blink.length);if(tag==='ANMF')durations.push(blink.readUIntLE(i+20,3));i+=8+size+(size%2);}
assert.deepEqual(durations,[2850,75,125,75]);
console.log('Q04: 4 frames originales recomposées, 3125 ms, pause majoritaire, image statique préservée.');

assert.equal(createHash('sha256').update(Buffer.from(lintarPortrait.split(',')[1],'base64')).digest('hex'),'528d4ba0821b3cb8c4a5396322513b26ff035337dcab93428b88272d4bc4933f');
for(const id of ['signes','scratch']){
 const messages=new Set();
 for(let stage=0;stage<3;stage++){const g=guideFor(id,stage);assert.equal(g.name,'Lintar');assert.equal(g.portrait,lintarPortrait);assert.equal(g.animation,null);messages.add(g.text);assert.match(guideFor(id,stage,true).text,/sans note/);}
 assert.equal(messages.size,3);
}
for(const id of ['decimaux','fractions'])assert.equal(guideFor(id,0).animation,piBlink);
console.log('Q05: six dialogues de Lintar, portrait original, aucun mélange avec les calques de Pi.');
