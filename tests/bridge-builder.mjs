import assert from 'node:assert/strict';
import * as B from '../arcades/bridge-builder.mjs';
import {freshState,questions,answerQuestion,questionRows} from '../arcades/question-bank-v53.mjs';
import {scoreReport} from '../shared/bilan.mjs';
let n=0;const eq=(a,b)=>{assert.deepEqual(a,b);n++};let s=freshState(null);
for(let stage=0;stage<3;stage++){eq(B.firstSite(s),stage);eq(B.passable(B.START,s,stage),true);eq(B.beginCross(s,stage),null);
 for(let i=0;i<5;i++){eq(B.built(s,stage),i);eq(B.passable(480,s,stage),false);eq(answerQuestion(s,stage,i,false),true);eq(B.built(s,stage),i);eq(answerQuestion(s,stage,i,true),true);eq(B.built(s,stage),i+1)}
 eq(B.canCross(s,stage),true);let walk=B.beginCross(s,stage);eq(walk.x,B.START);for(let i=0;i<300&&!walk.complete;i++){B.stepCross(walk,1/60,s);assert.ok(B.passable(walk.x,s,stage))}eq(walk.complete,true);eq(walk.x,B.END);eq(questions('pythagore',stage).length,5);
}eq(s.done.length,3);eq(scoreReport(questionRows('pythagore',s.first)),0);eq(B.lengthPreview(6,8,10).length,148);eq(B.lengthPreview(0,8,10),null);
function fake(){let depth=0,ops=[];const g={addColorStop(){}};let c={save(){depth++},restore(){depth--;assert.ok(depth>=0)},createLinearGradient(){return g},createRadialGradient(){return g},fillText(s,...a){ops.push(['text',s,...a])}};for(let k of ['beginPath','closePath','fill','stroke','ellipse','fillRect','moveTo','lineTo'])c[k]=(...a)=>{assert.ok(a.every(Number.isFinite));ops.push([k,...a])};return{c,ops,depth:()=>depth};}
for(let stage=0;stage<3;stage++){let a=fake(),b=fake();B.paintSite(a.c,stage);B.paintBridge(a.c,freshState(null),stage,0,true);B.paintBridge(b.c,s,stage,0,true);eq(a.depth(),0);eq(b.depth(),0);eq(a.ops.some(v=>v[1]==='PASSAGE FERMÉ'),true);eq(b.ops.some(v=>v[1]==='PONT OUVERT'),true);}
console.log(n+' contrôles : 15 éléments, blocage physique, traversées, barème et rendu des trois ponts');
