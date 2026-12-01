import assert from 'node:assert/strict';
import {newQuest,normalizeQuest} from './crotone-quests.mjs';
import {newDuel,duelAllowed,duelChallenge,strike,duelPose} from './crotone-duel.mjs';
const old={schema:1,visited:['huile','pain','nikos','leon','daphne','maitre'],items:['corde','tablette','preuve','cle','sceau'],solved:['corde','cour'],master:true};
const s=normalizeQuest(old);
assert.ok(s.master&&!s.guardian&&s.items.includes('sceau'));
assert.ok(duelAllowed(s,1660));assert.ok(!duelAllowed(s,1200));assert.ok(!duelAllowed(newQuest(),1660));
let d=newDuel();assert.equal(strike(d,'','15').type,'choose');assert.equal(d.energy,3);assert.equal(strike(d,'equerre','abc').type,'choose');assert.equal(d.energy,3);
assert.equal(strike(d,'prisme','15').type,'wrong');assert.equal(d.round,0);assert.equal(strike(d,'equerre','14').type,'wrong');assert.equal(strike(d,'equerre','14').type,'lost');assert.ok(d.failed);assert.equal(strike(d,'equerre','15').type,'closed');
d=newDuel();for(const [i,p,v] of [[0,'equerre','15,0'],[1,'bouclier','289'],[2,'prisme','130']]){assert.equal(duelChallenge(d).power,p);assert.equal(strike(d,p,v).type,i===2?'victory':'hit');}
assert.ok(d.won&&d.energy===3&&d.round===3);assert.equal(strike(d,'prisme','130').type,'closed');
assert.ok(normalizeQuest({...s,guardian:true}).items.includes('amulette'));assert.ok(!normalizeQuest({schema:1,guardian:true,items:['amulette']}).guardian);
let poses=0;for(const kind of ['idle','hit','wrong','victory'])for(const reduced of [true,false])for(let i=0;i<=120;i++){const o=duelPose(i/120,kind,reduced);assert.ok(Object.values(o).every(Number.isFinite)&&Math.abs(o.lean)<=6&&o.arm>=0&&o.arm<=35&&o.burst>=0&&o.burst<=1);poses++;}
console.log({poses});
