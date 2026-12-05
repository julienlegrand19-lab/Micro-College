import assert from 'node:assert/strict';
import * as L from '../arcades/logikron-platform.mjs';
import {freshState,questions,answerQuestion,questionRows} from '../arcades/question-bank-v53.mjs';
import {scoreReport} from '../shared/bilan.mjs';
let n=0;const eq=(a,b)=>{assert.deepEqual(a,b);n++};const s=freshState(null);
function step(r,input,p){return L.tick(r,input,1/120,p)}
for(let stage=0;stage<3;stage++){
 let r=L.createRunner(stage,0),ps=L.layout(stage);eq(L.firstStage(s),stage);eq(r.ground,0);
 for(let i=0;i<5;i++){
  const p=ps[i],q=ps[i+1];let spins=0;while(r.x<p.x+p.w-20&&spins++<250)step(r,{right:true},i);
  eq(r.ground,i);step(r,{right:true,jump:true},i);spins=0;
  while((r.ground===null||r.ground===i)&&spins++<200)step(r,{right:true},i);
  eq(r.ground,i+1);spins=0;while(Math.abs(r.x-q.crystal.x)>2&&spins++<250)step(r,{right:r.x<q.crystal.x,left:r.x>q.crystal.x},i);
  eq(L.nearCrystal(r,s),true);eq(answerQuestion(s,stage,i,false),true);eq(L.prefix(s,stage),i);eq(answerQuestion(s,stage,i,true),true);eq(L.prefix(s,stage),i+1);
 }
 eq(L.prefix(s,stage),5);eq(questions('signes',stage).length,5);
}
eq(s.done.length,3);eq(scoreReport(questionRows('signes',s.first)),0);
let r=L.createRunner(0,0);r.x=205;r.y=420;r.ground=null;r.vy=100;let old=r.falls;for(let i=0;i<200&&r.falls===old;i++)step(r,{},0);eq(r.falls,old+1);eq(r.ground,0);
let a=L.createRunner(1,2);eq(a.ground,2);eq(a.x,L.layout(1)[2].crystal.x);
function fake(){let depth=0,ops=[];const g={addColorStop(){}};let c={save(){depth++},restore(){depth--;assert.ok(depth>=0)},createLinearGradient(){return g},createRadialGradient(){return g},fillText(s,...a){ops.push(['text',s,...a])}};for(let k of ['beginPath','closePath','fill','stroke','ellipse','fillRect','moveTo','lineTo','translate'])c[k]=(...a)=>{assert.ok(a.every(Number.isFinite),k);ops.push([k,...a])};return{c,ops,depth:()=>depth};}
for(let i=0;i<3;i++){let a=fake();L.drawCourse(a.c,L.createRunner(i,0),freshState(null),0,true);eq(a.depth(),0);eq(a.ops.length>100,true)}
console.log(n+' contrôles : 15 sauts, collisions, cristaux, progression, chutes sans pénalité et trois biomes');
