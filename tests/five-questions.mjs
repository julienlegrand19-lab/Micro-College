import assert from 'node:assert/strict';
import {games,executeRobot} from '../arcades/data.mjs';
import {questions,questionRows,freshState,nextIndex,answerQuestion,parseAnswer} from '../arcades/question-bank-v53.mjs';
import {scoreReport} from '../shared/bilan.mjs';
let n=0;function eq(a,b){assert.deepEqual(a,b);n++}
function reachable(q){let seen=new Set([q.start.join(',')]),queue=[[q.start,[]]];for(let i=0;i<queue.length;i++){let [[x,y],moves]=queue[i];if(x===q.goal[0]&&y===q.goal[1])return executeRobot(q,moves).ok;for(const [k,dx,dy] of [['U',0,-1],['D',0,1],['L',-1,0],['R',1,0]]){let a=x+dx,b=y+dy,key=a+','+b;if(a<0||a>4||b<0||b>4||seen.has(key)||q.walls.some(p=>p[0]===a&&p[1]===b))continue;seen.add(key);queue.push([[a,b],[...moves,k]])}}return false}
for(const id of Object.keys(games)){let s=freshState(null);for(let stage=0;stage<3;stage++){const qs=questions(id,stage);eq(qs.length,5);eq(new Set(qs.map(q=>q.id)).size,5);for(let i=0;i<5;i++){const q=qs[i];eq(nextIndex(s,stage),i);eq(answerQuestion(s,stage,i,i!==0),true);if(i===0){eq(s.done.includes(stage),false);eq(nextIndex(s,stage),0);eq(answerQuestion(s,stage,i,true),true);eq(s.first[q.id],false)}if(q.type==='robot')eq(reachable(q),true);if(q.type==='choice')eq(q.opts.includes(q.answer),true);if(q.type==='number')eq(Number.isFinite(q.answer),true);eq(s.done.includes(stage),i===4)}}
eq(s.earned,true);eq(s.done.length,3);eq(scoreReport(questionRows(id,s.first)),16);eq(freshState(s),s)}
let old=freshState({done:[0,1,2],earned:true,first:{0:true,1:false,2:true}});eq(old.earned,true);eq(old.done,[]);eq(old.history.length,1);eq(old.history[0].first[0],true);
for(const [v,result] of [['2,5',2.5],['-18',-18],['0',0],[' 4.07 ',4.07],['',null],['2x',null],['2,5,4',null]])eq(parseAnswer(v),result);
console.log(n+' contrôles de la banque de 90 défis, des parcours et de la notation');
