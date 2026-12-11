import assert from 'node:assert/strict';
import {question,newRun,current,answer,score,restore,check,execute,machine} from '../rpm5e/automates-rules.mjs';
import {automatesInterior} from '../rpm5e/automates-art.mjs';
let n=0,programs=0,variables=0,steps=0;
for(let seed=0;seed<512;seed++){let s=newRun(seed);for(let i=0;i<15;i++){const q=current(s);assert.deepEqual(q,question(Math.floor(i/5),i%5,seed));
if(q.type==='program'){const p=q.answer.split(','),e=execute(p,q.robot);assert.ok(e.ok);assert.deepEqual(e.trace.at(-1),q.robot.goal);assert.ok(p.length<=q.robot.budget);assert.ok(!check(q,'invalid'));assert.ok(!check(q,Array(13).fill('E').join(',')));steps+=e.trace.length-1;programs++;}
if(q.machine){assert.equal(machine(q.machine.start,q.machine.ops).at(-1),q.answer);variables++;}
if(q.type==='choice')assert.equal(new Set(q.options.map(o=>o.text)).size,q.options.length);
if(i===0){const wrong=answer(s,'wrong');assert.equal(wrong.ok,false);s=wrong.state;}s=answer(s,q.answer).state;assert.deepEqual(restore(s),s);n++;}assert.ok(s.done);assert.equal(score(s),18.7);}
const task={start:[0,0],goal:[2,2],walls:[],loop:true,budget:2};assert.ok(check({type:'program',robot:task},'E2,S2'));assert.ok(check({type:'program',robot:task},'S2,E2'));assert.ok(!execute(['W'],task).ok);assert.ok(!execute(['E2'],{...task,walls:[[1,0]]}).ok);
for(const id of ['robot','loops','logic']){const a=automatesInterior(id),b=automatesInterior(id,true);assert.notEqual(a,b);assert.ok(a.includes('data-restored="false"'));assert.ok(b.includes('data-restored="true"'));}
console.log('AUTOMATES_RULES_OK : '+n+' défis, '+programs+' programmes, '+variables+' variables, '+steps+' déplacements contrôlés.');
