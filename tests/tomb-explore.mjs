import assert from 'node:assert/strict';
import * as T from '../pyramides/tomb-explore.mjs';
import {missions} from '../pyramides/rules.mjs';
import {miniQuestions,normalizeMini,submitMini} from '../pyramides/mini-five.mjs';
import {scoreReport} from '../shared/bilan.mjs';
import {miniRows} from '../pyramides/mini-five.mjs';
let n=0;const eq=(a,b)=>{assert.deepEqual(a,b);n++};
const s=normalizeMini('pyramides',{});eq(T.unlocked(s),false);eq(T.passable(480,495,s),false);
for(let m of missions.slice(0,3))for(let q of miniQuestions(m))eq(submitMini('pyramides',s,m,String(q.answer)).good,true);
eq(T.unlocked(s),true);let p={...T.spawn},m=missions[3];
function checkRoute(goal){let path=T.route(p,goal,20,s);eq(path.length>0,true);let prev=p;for(let q of path){for(let j=0;j<=20;j++)assert.ok(T.passable(prev.x+(q.x-prev.x)*j/20,prev.y+(q.y-prev.y)*j/20,s));prev=q}p={x:goal.x,y:goal.y}}
for(let i=0;i<5;i++){eq(T.sites(s)[1],T.seals[i]);eq(T.passable(480,T.gates[i],s),false);checkRoute(T.seals[i]);eq(T.route(p,i<4?T.seals[i+1]:T.treasure,15,s),[]);let q=miniQuestions(m)[i];eq(submitMini('pyramides',s,m,String(q.answer+1)).good,false);eq(T.passable(480,T.gates[i],s),false);eq(submitMini('pyramides',s,m,String(q.answer)).good,true);eq(T.passable(480,T.gates[i],s),true);}
eq(T.sites(s)[1],T.treasure);checkRoute(T.treasure);checkRoute(T.exit);eq(s.done.length,4);eq(s.passed.length,20);eq(scoreReport(miniRows('pyramides',s.firstQuestions)),15);
function fake(){let depth=0,ops=[];const gradient={addColorStop(){}};let c={save(){depth++},restore(){depth--;assert.ok(depth>=0)},createLinearGradient(){return gradient},createRadialGradient(){return gradient},measureText(s){return {width:s.length*6}},fillText(s,...a){ops.push(['text',s,...a])}};for(let k of ['beginPath','closePath','fill','stroke','ellipse','fillRect','moveTo','lineTo'])c[k]=(...a)=>{assert.ok(a.every(Number.isFinite),k);ops.push([k,...a])};return{c,ops,depth:()=>depth};}
let a=fake();T.paintTomb(a.c);T.paintTombLive(a.c,s,0,true,true);eq(a.depth(),0);eq(a.ops.some(v=>v[1]==='Archives retrouvées'),true);
console.log(n+' contrôles : accès, portes physiques, coffre, trajet retour et barème inchangé');
