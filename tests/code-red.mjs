import assert from 'node:assert/strict';
import * as C from '../arcades/code-red.mjs';
import {questions,freshState,answerQuestion,questionRows} from '../arcades/question-bank-v53.mjs';
import {executeRobot,practiceStage} from '../arcades/data.mjs';
import {scoreReport} from '../shared/bilan.mjs';
let n=0;const eq=(a,b)=>{assert.deepEqual(a,b);n++};
eq(C.expandBlocks([{dir:'R',count:3},{dir:'U',count:2}]),['R','R','R','U','U']);eq(C.expandBlocks([{dir:'X',count:1}]),null);eq(C.expandBlocks([{dir:'R',count:0}]),null);eq(C.expandBlocks(Array.from({length:5},()=>({dir:'R',count:9}))),null);eq(C.expandBlocks([]),[]);
function solve(q){let nodes=[[q.start,[]]],seen=new Set([q.start.join(',')]);for(let i=0;i<nodes.length;i++){let [p,cmd]=nodes[i];if(p[0]===q.goal[0]&&p[1]===q.goal[1])return cmd;for(let [dir,[dx,dy]] of Object.entries(C.moves)){let a=[p[0]+dx,p[1]+dy],k=a.join(',');if(a.every(v=>v>=0&&v<5)&&!q.walls.some(w=>w.join(',')===k)&&!seen.has(k)){seen.add(k);nodes.push([a,[...cmd,dir]])}}}return null}
function compress(cmd){let b=[];for(let d of cmd){let p=b.at(-1);if(p?.dir===d&&p.count<9)p.count++;else b.push({dir:d,count:1})}return b}
let state=freshState(null),robotCount=0;
for(let stage=0;stage<3;stage++){eq(C.firstSector(state),stage);let run=C.createRun(stage,state);for(let [i,q] of questions('scratch',stage).entries()){eq(C.prefix(state,stage),i);
 if(q.type==='robot'){robotCount++;for(let task of [q,practiceStage(q)]){let cmd=solve(task);assert.ok(cmd&&cmd.length);eq(C.expandBlocks(compress(cmd)),cmd);eq(C.inspectStep(task,cmd),{...executeRobot(task,cmd),fault:null});
 for(let a of ['U','D','L','R'])for(let b of ['U','D','L','R'])for(let c of ['U','D','L','R']){let p=[a,b,c],e=executeRobot(task,p),r=C.inspectStep(task,p);eq(r.ok,e.ok);eq(r.path,e.path)}}}
 eq(answerQuestion(state,stage,i,false),true);eq(C.advanceRun(run,state,1000),false);eq(answerQuestion(state,stage,i,true),true);eq(C.advanceRun(run,state,1000),true);eq(C.runPosition(run,1000,true),90+142*(i+1));eq(C.runPosition(run,1750,false),90+142*(i+1));}
 eq(state.done.includes(stage),true)}
eq(robotCount,12);eq(state.done.length,3);eq(scoreReport(questionRows('scratch',state.first)),0);
function fake(){let depth=0,ops=[];let g={addColorStop(){}};let c={save(){depth++},restore(){depth--;assert.ok(depth>=0)},createLinearGradient(){return g},createRadialGradient(){return g},fillText(s,...a){ops.push([s,...a])}};for(let k of ['beginPath','closePath','fill','stroke','ellipse','fillRect','moveTo','lineTo','translate','rotate','scale'])c[k]=(...a)=>{assert.ok(a.every(Number.isFinite));ops.push([k,...a])};return{c,ops,depth:()=>depth}}
for(let stage=0;stage<3;stage++){let a=fake(),st=freshState(null);C.paintBase(a.c,stage);C.drawBase(a.c,C.createRun(stage,st),st,2000,true);let q=questions('scratch',stage)[0];C.drawGrid(a.c,q,q.start,[],null,0,true,stage);eq(a.depth(),0);assert.ok(a.ops.length>200);n++}
console.log(n+' contrôles : 12 programmes, 12 entraînements, boucles, diagnostics, 15 sas et notation inchangée');
