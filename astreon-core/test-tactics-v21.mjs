import assert from 'node:assert/strict';
import {newTactical,tacticalThreat,tacticalDefense,tacticalStrike,tacticalX,stances} from './crotone-tactics-v21.mjs';
const ids=['recul','garde','approche'],sol=[['equerre','15'],['bouclier','289'],['prisme','130']];
let paths=0;
for(const a of ids)for(const b of ids)for(const c of ids){
 const s=newTactical(),choices=[a,b,c];let safe=0;
 for(let k=0;k<3;k++){
  assert.equal(tacticalThreat(s).safe,ids[k]);
  const r=tacticalDefense(s,choices[k]);if(choices[k]===ids[k])safe++;
  assert.equal(s.energy,3-(k+1-safe));assert.equal(s.defended,safe);assert.equal(s.defenses,k+1);
  assert.equal(tacticalX(s,0),stances.find(p=>p.id===choices[k]).x);
  if(s.failed){assert.equal(r.type,'lost');assert.equal(s.stage,'finished');break;}
  assert.equal(tacticalDefense(s,choices[k]).type,'closed');assert.equal(tacticalStrike(s,'','').type,'choose');
  assert.equal(tacticalStrike(s,...sol[k]).type,k===2?'victory':'hit');
 }
 assert.equal(s.won,!s.failed);paths++;
}
const s=newTactical();assert.equal(tacticalStrike(s,'equerre','15').type,'closed');
assert.equal(tacticalDefense(s,'bogus').type,'closed');assert.equal(s.energy,3);
tacticalDefense(s,'recul');assert.equal(tacticalStrike(s,'equerre','14').type,'wrong');assert.equal(s.stage,'defense');
assert.equal(tacticalStrike(s,'equerre','15').type,'closed');tacticalDefense(s,'recul');assert.equal(tacticalStrike(s,'equerre','15').type,'hit');assert.equal(s.energy,2);
console.log({defensePaths:paths});
