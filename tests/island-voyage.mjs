import assert from 'node:assert/strict';
import * as S from '../arcades/island-voyage.mjs';
import {freshState,answerQuestion,questionRows} from '../arcades/question-bank-v53.mjs';
import {scoreReport} from '../shared/bilan.mjs';
let n=0;const eq=(a,b)=>{assert.deepEqual(a,b);n++};let state=freshState(null);
let detours=0;
for(let stage=0;stage<3;stage++){eq(S.firstChart(state),stage);let boat=S.createBoat(stage,0);eq(S.nearPort(boat,state),false);
 const before=JSON.stringify(state);let [x,y]=S.charts[stage].islands[0];boat.x=x;boat.y=y;boat.sail=true;eq(S.tick(boat,{},1/120,0),'grounded');eq({x:boat.x,y:boat.y},S.checkpoint(stage,0));eq(JSON.stringify(state),before);eq(S.setCourse(boat,x,y),false);
 for(let i=0;i<5;i++){let p=S.port(stage,i);eq(S.setCourse(boat,p.x,p.y),true);if(boat.route.length>1)detours++;let prev=boat;for(let q of boat.route){eq(S.clearWater(stage,prev,q),true);prev=q}
 let k=0;while(boat.route.length&&k++<2500){eq(S.tick(boat,{},1/120,i),'sailing');assert.ok(S.navigable(stage,boat.x,boat.y))}assert.ok(k<2500);eq(S.nearPort(boat,state),true);eq(boat.speed,0);eq(boat.sail,false);
 eq(answerQuestion(state,stage,i,false),true);eq(S.prefix(state,stage),i);eq(answerQuestion(state,stage,i,true),true);eq(S.prefix(state,stage),i+1);
 }eq(state.done.includes(stage),true)
}assert.ok(detours>=3);eq(state.done.length,3);eq(scoreReport(questionRows('fractions',state.first)),0);eq(S.nearPort(S.createBoat(2,5),state),false);
let b=S.createBoat(0,0);S.tick(b,{raise:true,right:true},.03,0);assert.ok(b.angle>0&&b.speed>0);S.tick(b,{anchor:true},.03,0);eq(b.speed,0);
function fake(){let depth=0,ops=[];let g={addColorStop(){}};let c={save(){depth++},restore(){depth--;assert.ok(depth>=0)},createLinearGradient(){return g},fillText(s,...a){ops.push([s,...a])}};for(let k of ['beginPath','closePath','fill','stroke','ellipse','fillRect','moveTo','lineTo','translate','rotate','scale'])c[k]=(...a)=>{assert.ok(a.every(Number.isFinite));ops.push([k,...a])};return{c,ops,depth:()=>depth}}
for(let i=0;i<3;i++){let a=fake();S.paintChart(a.c,i);S.drawVoyage(a.c,S.createBoat(i,0),freshState(null),0,true);eq(a.depth(),0);assert.ok(a.ops.length>200);n++}
console.log(n+' contrôles : 15 escales, '+detours+' détours, échouages, navigation et score indépendant');
