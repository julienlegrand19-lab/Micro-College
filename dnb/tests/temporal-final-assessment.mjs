import assert from 'node:assert/strict';
import {exercises,grade,restoreAssessment,submitAssessment,assessmentReport} from '../temporal-final-assessment.mjs';
import {winFinal} from '../temporal-finale.mjs';
assert.equal(exercises.reduce((n,q)=>n+q.weight,0),20);
let checks=0;for(let q of exercises){assert.equal(q.fields.reduce((n,f)=>n+f.points,0),q.weight);let correct=q.fields.map(f=>f.answer);assert(grade(q,correct).every(Boolean));assert.equal(grade(q,[]),null);for(let i=0;i<q.fields.length;i++){let f=q.fields[i],bad=correct.slice();bad[i]=f.type==='select'?f.options.find(v=>v!==f.answer):f.type==='fraction'?[0,1]:f.answer+1;assert.equal(grade(q,bad)[i],false);checks++}}
let count=0;for(let mask=0;mask<2**exercises.reduce((n,q)=>n+q.fields.length,0);mask++){let s=restoreAssessment(null),score=0,offset=0;for(let q of exercises){let correct=q.fields.map(f=>f.answer),first=q.fields.map((f,i)=>{let ok=!!(mask&(1<<(offset+i)));if(ok){score+=f.points;return f.answer}return f.type==='select'?f.options.find(v=>v!==f.answer):f.type==='fraction'?[0,1]:f.answer+1});offset+=q.fields.length;let result=submitAssessment(s,q.id,first);if(!result)assert(submitAssessment(s,q.id,correct));s=restoreAssessment(JSON.parse(JSON.stringify(s)))}assert(winFinal(s,0));assert.equal(assessmentReport(s).points,score);assert.equal(assessmentReport(s).max,20);count++}
assert.equal(restoreAssessment({stage:1,first:{pyth:1}}).format,'legacy-qcm');assert.equal(assessmentReport(restoreAssessment({stage:1,first:{pyth:1}})).points,3);
assert(grade(exercises[4],[[2,8],[10,24]]).every(Boolean));assert.equal(grade(exercises[4],[[1,0],[5,12]]),null);
console.log(JSON.stringify({checkedFields:checks,markCombinations:count}));
