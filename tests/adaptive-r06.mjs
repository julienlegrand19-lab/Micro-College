import assert from 'node:assert/strict';
import {access} from 'node:fs/promises';
import {createTraining,restoreTraining,localTraining} from '../shared/adaptive-training.mjs';
import {arcadeTraining} from '../arcades/adaptive-practice.mjs';
import {games,executeRobot} from '../arcades/data.mjs';
import {miniTraining} from '../pyramides/adaptive-practice.mjs';
let seed=853192;const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
let saved;const c=createTraining({},p=>{saved=JSON.parse(JSON.stringify(p))});let serial=0;
const start=k=>c.start(k,l=>({text:'question '+(++serial),answer:1,level:l}));
assert.equal(start('volumes').trainingLevel,2);assert.equal(c.answer(false),true);assert.equal(c.answer(true),false);
start('volumes');c.answer(false);assert.equal(c.level('volumes'),1);assert.equal(c.level('fractions'),2);
start('volumes');c.hint();c.answer(true);start('volumes');c.answer(true);assert.equal(c.level('volumes'),1);
start('volumes');c.answer(true);assert.equal(c.level('volumes'),2);start('volumes');c.answer(true);start('volumes');c.answer(true);assert.equal(c.level('volumes'),3);
start('volumes');c.answer(true);start('volumes');c.answer(true);assert.equal(c.level('volumes'),3);assert.equal(createTraining(saved).level('volumes'),3);
start('volumes');c.cancel();assert.equal(c.answer(false),false);
assert.equal(restoreTraining({x:{level:12,success:99,miss:-1,seen:['a']}}).x.level,2);
const map=new Map(),storage={getItem:k=>map.get(k)||null,setItem:(k,v)=>map.set(k,v)};
const one=localTraining(storage,'a');for(let i=0;i<2;i++){one.start('calcul',()=>({text:String(i)}));one.answer(false);}assert.equal(localTraining(storage,'a').level('calcul'),1);assert.equal(localTraining(storage,'b').level('calcul'),2);
function route(q){const queue=[[q.start,[]]],seen=new Set([q.start.join(',')]);for(let i=0;i<queue.length;i++){const [[x,y],path]=queue[i];if(x===q.goal[0]&&y===q.goal[1])return path;for(const [cmd,dx,dy] of [['R',1,0],['L',-1,0],['D',0,1],['U',0,-1]]){const a=x+dx,b=y+dy,k=a+','+b;if(a<0||a>4||b<0||b>4||seen.has(k)||q.walls.some(p=>p[0]===a&&p[1]===b))continue;seen.add(k);queue.push([[a,b],[...path,cmd]]);}}return null;}
let arcade=0,mini=0;
for(const [id,g] of Object.entries(games))for(let stage=0;stage<3;stage++)for(let level=1;level<=3;level++)for(let i=0;i<100;i++){
 const original=JSON.stringify(g.stages[stage]),q=arcadeTraining(id,stage,g.stages[stage],level,rng);
 assert.equal(JSON.stringify(g.stages[stage]),original);assert.equal(q.type,g.stages[stage].type);assert.ok(q.prompt&&q.help);
 if(q.type==='bridge'){assert.equal(q.a*q.a+q.b*q.b,q.answer*q.answer);assert.ok(q.opts.includes(q.answer));}
 if(q.type==='scale')assert.equal(q.am*q.ac,q.answer*q.ab);
 if(q.type==='cargo'){assert.ok(q.answer>0&&q.answer<q.total&&q.total<=36);const m=q.prompt.match(/(\d+)\/(\d+) des (\d+)/);assert.ok(m);assert.equal(Number(m[1])*Number(m[3])/Number(m[2]),q.answer);}
 if(q.type==='line')assert.ok(Array.from({length:11},(_,j)=>+(q.start+j*q.step).toFixed(2)).includes(q.answer));
 if(q.type==='sign'){const nums=[...q.prompt.matchAll(/[−-]?\d+/g)].map(x=>Number(x[0].replace('−','-')));const p=nums.reduce((a,b)=>a*b,1);assert.equal(q.answer,p===0?'0':p<0?'−':'+');}
 if(q.type==='robot'){const p=route(q);assert.ok(p&&p.length<=40);assert.ok(executeRobot(q,p).ok);}
 arcade++;
}
const missions={pyramides:['atelier','rive','scribe','sanctuaire'],alchimiste:['boutique','forge','foret','laboratoire','golem','secret']};
for(const [kind,ids] of Object.entries(missions))for(const id of ids)for(let level=1;level<=3;level++)for(let i=0;i<100;i++){
 const q=miniTraining(kind,id,level,rng);assert.ok(q.text&&q.explain&&Number.isFinite(q.answer));
 if(kind==='pyramides')assert.ok(q.answer>0&&['m²','m³','m','L'].includes(q.unit));
 else if(q.text.startsWith('Calcule ')&&!q.text.includes('opposé')){const expr=q.text.slice(8,-1).replaceAll('−','-').replaceAll('×','*').replaceAll('÷','/');assert.ok(/^[\d\s()+*/-]+$/.test(expr));assert.equal(q.answer,Function('return ('+expr+')')());}
 mini++;
}
assert.equal(arcade,5400);assert.equal(mini,3000);
for(const p of ['shared/adaptive-training.mjs','arcades/adaptive-practice.mjs','pyramides/adaptive-practice.mjs'])await access('dist-officiel/'+p);
console.log('ADAPTIVE_R06_OK : '+arcade+' ateliers des expéditions, '+mini+' ateliers Pyramides et Alchimiste, niveaux bornés et profils isolés');
