import assert from 'node:assert/strict';
import {games,executeRobot} from '../arcades/data.mjs';
import {scoreReport,firstReport,observations} from '../shared/bilan.mjs';
let count=0;function check(a,b){assert.deepEqual(a,b);count++}
for(const [i,s] of games.pythagore.stages.entries())check(s.answer**2,s.a**2+s.b**2);
for(const s of games.thales.stages)check(s.answer*s.ab,s.ac*s.am);
for(const [id,answers] of Object.entries({signes:['−','+','−'],decimaux:[2.3,4.07,1.55],fractions:[9,10,12]}))games[id].stages.forEach((s,i)=>check(s.answer,answers[i]));
['RRRUU','UUUURRRR','UUUURRRRD'].forEach((p,i)=>check(executeRobot(games.scratch.stages[i],[...p]).ok,true));
for(const g of Object.values(games)){const rows=firstReport(g.stages,{0:true,1:false,2:true},['a','b','c'],['CA','CA','CA'],1);check(scoreReport(rows),40/3);check(scoreReport(firstReport(g.stages,{},[],[],1)),null);check(observations(rows).find(s=>s.code==='CA').count,3)}
check(scoreReport([{points:2,max:1}]),null);check(scoreReport([]),null);console.log(`${count} assertions passed`);
