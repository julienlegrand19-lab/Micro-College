import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import {guestFor,thomasPortrait,boubouPortrait,showGuest} from '../remediation/parc/am-guests.mjs';
for(const [uri,sha] of [[thomasPortrait,'ab0608bf1b99937e1572ec683ab35c526217ef7b8ce6467721fc79c57e1af624'],[boubouPortrait,'a662a2a95455822436f19ef039388f3d5c67edadb4bf7ae20cc0750f74a3de79']]){
 const bytes=Buffer.from(uri.split(',')[1],'base64');
 assert.equal(createHash('sha256').update(bytes).digest('hex'),sha);assert.equal(bytes.toString('ascii',8,12),'WEBP');
}
for(const [world,name,portrait] of [['enquetes','Thomas',thomasPortrait],['hasards','Boubou',boubouPortrait]]){
 const messages=new Set();for(let i=0;i<5;i++){const g=guestFor(world,i);assert.equal(g.name,name);assert.equal(g.portrait,portrait);messages.add(g.text);assert.match(guestFor(world,i,true).text,/sans note/);}assert.equal(messages.size,5);
 for(const i of [-1,5,NaN,'0'])assert.equal(guestFor(world,i),null);
}
for(const id of ['cuisine','robots','abyssia','andromede','city','miroirs','solides','constructor','__proto__'])assert.equal(guestFor(id,0),null);
assert.equal(showGuest(null,'enquetes',0),null);
assert.ok((await readFile('dist-officiel/remediation/parc/atelier.mjs','utf8')).includes("showGuest($('guideMessage'),w.id,i,!!extra)"));
assert.equal(await readFile('dist-officiel/remediation/parc/am-guests.mjs','utf8'),await readFile('remediation/parc/am-guests.mjs','utf8'));
console.log('Q07_GUESTS_OK : portraits authentiques, 10 dialogues, 2 modes renouvelables, périmètre et paquet.');
