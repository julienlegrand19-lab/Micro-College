import assert from 'node:assert/strict';
import {games,executeRobot} from '../arcades/data.mjs';
import {questions,attemptQuestions,createAttempt,questionRows,freshState,answerQuestion} from '../arcades/question-bank-v53.mjs';
import {questionFingerprint} from '../arcades/replay-variants.mjs';
let seed=123456;const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
function route(q){const queue=[[q.start,[]]],seen=new Set([q.start.join(',')]);while(queue.length){const [[x,y],path]=queue.shift();if(x===q.goal[0]&&y===q.goal[1])return path;for(const [dir,dx,dy] of [['R',1,0],['L',-1,0],['D',0,1],['U',0,-1]]){const a=x+dx,b=y+dy,k=a+','+b;if(a<0||a>4||b<0||b>4||seen.has(k)||q.walls.some(p=>p[0]===a&&p[1]===b))continue;seen.add(k);queue.push([[a,b],[...path,dir]]);}}return null;}
let total=0,changed=0,compared=0;
for(const id of Object.keys(games)){
 const s=freshState(null);let previous=null;
 for(let attempt=0;attempt<30;attempt++){
  createAttempt(id,s,rng);const copy=JSON.parse(JSON.stringify(s)),resumed=freshState(copy);assert.deepEqual(resumed.generated,s.generated);
  for(let stage=0;stage<3;stage++)for(let i=0;i<5;i++){
   const q=attemptQuestions(id,stage,resumed)[i],base=questions(id,stage)[i];assert.equal(q.id,base.id);assert.equal(q.type,base.type);assert.equal(q.skill,base.skill);assert.ok(q.prompt&&q.help);
   if(q.type==='number')assert.ok(Number.isFinite(q.answer));
   if(id==='decimaux'&&stage===2&&i===4){
    const m=q.prompt.match(/avance de ([\d,]+) km puis de ([\d,]+) km, et recule de ([\d,]+) km/);
    assert.ok(m,'Le problème final doit conserver ses trois déplacements');
    const [a,b,c]=m.slice(1).map(x=>Math.round(Number(x.replace(',','.'))*100));
    assert.equal(q.answer,(a+b-c)/100);
    assert.ok(q.answer>0);
   }
   if(q.type==='choice'||q.type==='bridge'){assert.ok(q.opts.includes(q.answer));assert.equal(new Set(q.opts).size,q.opts.length);}
   if(q.type==='bridge')assert.equal(q.a*q.a+q.b*q.b,q.answer*q.answer);
   if(q.type==='scale')assert.equal(q.am*q.ac,q.answer*q.ab);
   if(q.type==='cargo')assert.ok(Number.isInteger(q.answer)&&q.answer>0&&q.answer<=q.total);
   if(q.type==='line')assert.ok(Array.from({length:11},(_,j)=>+(q.start+j*q.step).toFixed(2)).includes(q.answer));
   if(q.type==='robot'){const p=route(q);assert.ok(p&&p.length<=40);assert.ok(executeRobot(q,p).ok);}
   if(previous){compared++;changed+=Number(questionFingerprint(q)!==questionFingerprint(previous[stage][i]));}
   assert.ok(answerQuestion(s,stage,i,true));total++;
  }
  assert.equal(s.done.length,3);assert.equal(s.earned,true);const rows=questionRows(id,s.first,s);assert.equal(rows.length,15);assert.ok(rows.every(q=>q.points===1));
  s.history.push({schema:2,done:[...s.done],first:{...s.first},generated:s.generated,earned:s.earned});
  previous=s.generated;s.done=[];s.passed=[];s.first={};assert.equal(s.earned,true);
 }
 assert.equal(s.history.length,30);
 assert.ok(questionRows(id,s.history[0].first,s.history[0]).every(q=>q.points===1));
}
assert.ok(changed/compared>.7);
console.log('REPLAY_R01_OK : '+total+' questions, '+changed+'/'+compared+' renouvellements entre tentatives, reprise et anciens bilans préservés');
