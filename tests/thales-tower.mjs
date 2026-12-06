import assert from 'node:assert/strict';
import * as T from '../arcades/thales-tower.mjs';
import {questions,freshState,answerQuestion,questionRows} from '../arcades/question-bank-v53.mjs';
import {scoreReport} from '../shared/bilan.mjs';
let n=0;const eq=(a,b)=>{assert.deepEqual(a,b);n++};let state=freshState(null);
for(let stage=0;stage<3;stage++){eq(T.firstLevel(state),stage);let r=T.createClimber(stage,state),q=questions('thales',stage)[0];let m=T.model(q,q.answer);assert.ok(Math.abs(m.m.y-m.n.y)<1e-8);assert.ok(Math.abs(q.am/q.ab-q.answer/q.ac)<1e-8);n+=2;
for(let i=0;i<5;i++){eq(T.canAscend(state,stage),false);eq(T.prefix(state,stage),i);eq(answerQuestion(state,stage,i,false),true);eq(T.ascend(r,state,1000),false);eq(answerQuestion(state,stage,i,true),true);eq(T.ascend(r,state,1000),true);let a=T.landing(i),b=T.landing(i+1);eq(T.position(r,1000).x,a.x);eq(T.position(r,1000).y,a.y);eq(T.position(r,2100).x,b.x);eq(T.position(r,2100).y,b.y);eq(T.position(r,1000,true).y,b.y);assert.ok(b.y<a.y);n++}eq(T.canAscend(state,stage),true)}
eq(state.done.length,3);eq(scoreReport(questionRows('thales',state.first)),0);
function fake(){let depth=0,ops=[];const g={addColorStop(){}};let c={save(){depth++},restore(){depth--;assert.ok(depth>=0)},createLinearGradient(){return g},createRadialGradient(){return g},fillText(s,...a){ops.push([s,...a])}};for(let k of ['beginPath','closePath','fill','stroke','ellipse','fillRect','moveTo','lineTo'])c[k]=(...a)=>{assert.ok(a.every(Number.isFinite));ops.push([k,...a])};return{c,ops,depth:()=>depth}}
for(let stage=0;stage<3;stage++){let a=fake(),b=fake(),s=freshState(null);T.paintTower(a.c,stage);T.drawTower(a.c,T.createClimber(stage,s),s,0,true);T.paintTower(b.c,stage);T.drawTower(b.c,T.createClimber(stage,state),state,0,true);eq(a.depth(),0);eq(b.depth(),0);assert.notDeepEqual(a.ops,b.ops);n++}
console.log(n+' contrôles : 15 mécanismes, ascension, rapports et score indépendant');
