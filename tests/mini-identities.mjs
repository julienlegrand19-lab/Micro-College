import assert from 'node:assert/strict';
import * as T from '../pyramides/tomb-explore.mjs';
import * as A from '../alchimiste/alchemy-craft.mjs';
import {missions,alchemyMissions} from '../pyramides/rules.mjs';
import {normalizeMini,miniQuestions,submitMini} from '../pyramides/mini-five.mjs';
let n=0;const eq=(a,b)=>{assert.deepEqual(a,b);n++};
const s=normalizeMini('pyramides',{});for(let m of missions.slice(0,3))for(let q of miniQuestions(m))submitMini('pyramides',s,m,String(q.answer));
let start={...T.spawn};for(let i=0;i<5;i++){let q=T.seals[i],wall=T.partitions[i];eq(T.passable(q.x,wall.y,s),false);eq(T.passable(i%2?310:650,wall.y,s),true);let path=T.route(start,q,0,s);assert.ok(path.length>=2,'real detour '+i);n++;let last=start;for(let p of path){let k=Math.max(1,Math.ceil(Math.hypot(p.x-last.x,p.y-last.y)));for(let j=0;j<=k;j++){assert.ok(T.passable(last.x+(p.x-last.x)*j/k,last.y+(p.y-last.y)*j/k,s));n++}last=p}eq({x:last.x,y:last.y},{x:q.x,y:q.y});submitMini('pyramides',s,missions[3],String(miniQuestions(missions[3])[i].answer));start={x:q.x,y:q.y}}
const a=normalizeMini('alchimiste',{});eq(A.pourIngredient(a,A.ingredients[0].id),false);for(let m of alchemyMissions.slice(0,3)){for(let q of miniQuestions(m))submitMini('alchimiste',a,m,String(q.answer));A.collectIngredient(a,A.ingredients.find(q=>q.mission===m.id).id)}
eq(A.laboratoryReady(a),true);eq(A.mixtureReady(a),false);const before=JSON.stringify(a.firstQuestions);for(let q of [...A.ingredients].reverse()){eq(A.pourIngredient(a,q.id),true);eq(A.pourIngredient(a,q.id),false)}eq(A.mixtureReady(a),true);eq(JSON.stringify(a.firstQuestions),before);eq(A.mixtureReady(JSON.parse(JSON.stringify(a))),true);eq(A.mixtureReady({...a,ingredients:[]}),false);eq(A.mixtureReady({...a,mixture:[],passed:[...a.passed,'laboratoire:0']}),true);
function fake(){let depth=0,ops=[];let g={addColorStop(){}};let c={save(){depth++},restore(){depth--;assert.ok(depth>=0)},createLinearGradient(){return g},createRadialGradient(){return g},fillText(s,...v){ops.push([s,...v])}};for(let k of ['beginPath','closePath','fill','stroke','ellipse','fillRect','moveTo','lineTo'])c[k]=(...v)=>{assert.ok(v.every(Number.isFinite));ops.push([k,...v])};return {c,ops,depth:()=>depth}}
let x=fake(),y=fake();A.paintMixture(x.c,{...a,mixture:[]});A.paintMixture(y.c,a);eq(x.depth(),0);eq(y.depth(),0);assert.notDeepEqual(x.ops,y.ops);n++;
console.log(n+' contrôles : cinq chambres à contourner, collecte et mélange persistants, barème intact');
