import assert from 'node:assert/strict';
import {ingredients,cleanIngredients,pickups,collectIngredient,laboratoryReady,adjustValue,parseValue,paintStation,stationKinds,drawAlchemyWorld,progress} from '../alchimiste/alchemy-craft.mjs';
import {missions} from '../alchimiste/rules.mjs';
import {normalizeMini,miniQuestions,submitMini,miniRows} from '../pyramides/mini-five.mjs';
import {townPassable,townRoute} from '../alchimiste/town.mjs';
import {scoreReport} from '../shared/bilan.mjs';
let n=0;const eq=(a,b)=>{assert.deepEqual(a,b);n++};
const s=normalizeMini('alchimiste',{});eq(pickups(s),[]);eq(laboratoryReady(s),false);eq(collectIngredient(s,ingredients[0].id),false);
for(let [i,m] of missions.entries()){if(i===3)eq(laboratoryReady(s),true);for(let q of miniQuestions(m)){eq(parseValue(String(q.answer)),q.answer);eq(submitMini('alchimiste',s,m,String(q.answer)).good,true)}
eq(progress(s,m.id),5);
if(i<3){const q=ingredients[i];eq(pickups(s).includes(q),true);eq(townPassable(q.x,q.y),true);let path=townRoute({x:100,y:395},q,33);eq(path.length>0,true);eq(path.every(p=>townPassable(p.x,p.y)),true);eq(collectIngredient(s,q.id),true);eq(collectIngredient(s,q.id),false);}
}
eq(scoreReport(miniRows('alchimiste',s.firstQuestions)),20);eq(s.passed.length,30);eq(cleanIngredients({...s,ingredients:[]}).length,3);eq(cleanIngredients({done:[],ingredients:ingredients.map(q=>q.id)}),[]);eq(adjustValue(null,-5),-5);eq(adjustValue(-5,10),5);eq(adjustValue(97,10),99);eq(adjustValue(-97,-10),-99);eq(parseValue('abc'),null);eq(parseValue(''),null);
function fake(){let depth=0,ops=[];const g={addColorStop(){}};let c={save(){depth++},restore(){depth--;assert.ok(depth>=0)},createLinearGradient(){return g},createRadialGradient(){return g},fillText(s,...a){ops.push(['text',s,...a])}};for(let k of ['beginPath','closePath','fill','stroke','ellipse','fillRect','moveTo','lineTo'])c[k]=(...a)=>{assert.ok(a.every(Number.isFinite),k);ops.push([k,...a])};return{c,ops,depth:()=>depth};}
for(let spec of Object.values(stationKinds))for(let v of [null,-30,0,21]){let a=fake();paintStation(a.c,spec.kind,v,2);eq(a.depth(),0);eq(a.ops.length>20,true)}
let a=fake(),b=fake();drawAlchemyWorld(a.c,normalizeMini('alchimiste',{}),0,true);drawAlchemyWorld(b.c,s,0,true);eq(a.depth(),0);eq(b.depth(),0);assert.notDeepEqual(a.ops,b.ops);n++;
console.log(n+' contrôles : collecte, accès, doses signées, 30 questions, score et rendu');
