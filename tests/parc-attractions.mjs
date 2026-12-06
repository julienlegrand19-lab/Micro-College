import assert from 'node:assert/strict';import {attractions} from '../remediation/parc/attractions.mjs';import {initial,action,check,expectedPoints} from '../remediation/parc/atelier-moteur.mjs';import {backdrop,activityArt,thumbnail} from '../remediation/parc/atelier-art.mjs';import {parks,parkHref} from '../remediation/parc/mecanique.mjs';import {topicMap} from '../remediation/catalogue.mjs';
const solutions={cuisine:[6,6,10,[300,150,120],[120,60,45]],robots:[[0,1],[0,1],[0,1],[0,1,3],[0,1,3]],abyssia:[[-5,-1,-1,-1,-1],[5,5,1,1],[-5,-5,-5,-1,-1]],enquetes:[[100,100,'reciproque'],[74,81,'contraposee'],[289,289,'reciproque']],andromede:[[72,4],[48,-3],[36,6]],city:[[3,4],[4,5],[5,5]],hasards:[2,8,6],miroirs:[[[9,2],[7,2],[8,4]],[[5,3],[7,3],[6,5]],[[8,9],[6,8],[8,6]]],solides:[3,4,5]};
assert.equal(attractions.length,9);assert.equal(new Set(attractions.map(w=>w.kind)).size,9);let missions=0,steps=0;
for(const w of attractions){assert.equal(w.missions.length,['cuisine','robots'].includes(w.id)?5:3);assert.ok(w.notions.every(id=>Object.hasOwn(topicMap,id)),w.id);assert.ok(parkHref(parks.find(p=>p.id===w.id)).includes('atelier.html'));assert.equal(backdrop(w),backdrop(w));assert.ok(thumbnail(w).length>1000);
for(const [i,m] of w.missions.entries()){let s=initial(w,m);assert.equal(check(w,m,s).ok,false,w.id+' initial');const run=a=>{s=action(w,m,s,a,()=>.01);steps++;};const key=solutions[w.id][i];
switch(w.kind){case 'parts':if(m.mode==='recipe'){for(const [i,value] of key.entries())run({type:'weigh',i,value});break;}
case 'chance':for(let j=0;j<key;j++)run({type:'toggle',i:j});if(w.kind==='chance'){assert.equal(check(w,m,s).ok,false);for(let j=0;j<20;j++)run({type:'draw'});assert.equal(s.trials.length,20);run({type:'draw'});assert.equal(s.trials.length,20);}break;
case 'program':run({type:'append',i:1});run({type:'append',i:0});run({type:'run'});assert.equal(check(w,m,s).ok,false);run({type:'undo'});run({type:'undo'});for(const j of key.slice(0,2))run({type:'append',i:j});if(m.mode==='loop')run({type:'repeat',value:key[2]});run({type:'run'});break;
case 'depth':for(const delta of key)run({type:'move',delta});break;
case 'proof':run({type:'field',key:'left',value:String(key[0])});run({type:'field',key:'right',value:String(key[1])});run({type:'conclusion',value:key[2]});break;
case 'power':for(let j=10;j<key[0];j++)run({type:'coefficient',delta:1});for(let j=0;j<Math.abs(key[1]);j++)run({type:'exponent',delta:Math.sign(key[1])});break;
case 'city':for(let j=1;j<key[0];j++)run({type:'size',key:'w',delta:1});for(let j=1;j<key[1];j++)run({type:'size',key:'h',delta:1});break;
case 'mirror':assert.deepEqual(expectedPoints(m),key);for(const [j,[x,y]] of key.entries()){run({type:'select',i:j});run({type:'point',x,y});}break;
case 'solid':for(let j=1;j<key;j++)run({type:'layer',delta:1});break;}
assert.ok(check(w,m,s).ok,w.id+' '+i);const art=activityArt(w,m,s,true);assert.ok(art.includes('MISSION ACCOMPLIE'));assert.ok(!/NaN|Infinity|<script/.test(art));assert.deepEqual(action(w,m,s,{type:'invalid'}),s);missions++;}}
console.log('PARC_ATTRACTIONS_OK : '+missions+' missions, '+steps+' actions, neuf mécaniques distinctes');

// V100 — all scientific settings and bounded direct input.
const power100=attractions.find(w=>w.kind==='power');let powerCases100=0;
for(const m of power100.missions){for(let c=10;c<=99;c++)for(let e=-6;e<=8;e++){let s=initial(power100,m);s=action(power100,m,s,{type:'setCoefficient',value:c});s=action(power100,m,s,{type:'setExponent',value:e});assert.equal(s.coefficient,c);assert.equal(s.exponent,e);const correct=Math.abs(c/10*10**e-m.target)<=Math.abs(m.target)*1e-12;assert.equal(check(power100,m,s).ok,correct);powerCases100++;}const s=initial(power100,m);for(const v of [NaN,Infinity,9,100,10.5,'72'])assert.deepEqual(action(power100,m,s,{type:'setCoefficient',value:v}),s);}
console.log('PARC_V100_CONTROLS_OK : '+powerCases100+' configurations de notation scientifique');
