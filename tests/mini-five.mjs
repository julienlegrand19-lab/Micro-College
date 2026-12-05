import assert from 'node:assert/strict';
import {normalizeMini,miniQuestions,miniIndex,miniRows,submitMini,sourceFor} from '../pyramides/mini-five.mjs';
import {scoreReport} from '../shared/bilan.mjs';
let n=0;const eq=(a,b)=>{assert.deepEqual(a,b);n++};
for(const kind of ['pyramides','alchimiste']){
 const source=sourceFor(kind),s=normalizeMini(kind,{done:[source[0].id],first:{[source[0].id]:true}});
 eq(s.earnedDone,[source[0].id]);eq(s.done,[]);eq(s.legacy.first[source[0].id],true);
 eq(submitMini(kind,s,source[1],'0').accepted,false);
 for(const m of source){
  const qs=miniQuestions(m);eq(qs.length,5);eq(new Set(qs.map(q=>q.key)).size,5);
  for(let i=0;i<5;i++){eq(miniIndex(s,m),i);let q=qs[i];if(i===0){eq(submitMini(kind,s,m,String(q.answer+1)).good,false);eq(s.done.includes(m.id),false);}
   let result=submitMini(kind,s,m,String(q.answer).replace('.',','));eq(result.good,true);eq(result.complete,i===4);eq(s.done.includes(m.id),i===4);
   eq(s.firstQuestions[q.key],i!==0);
  }
  eq(normalizeMini(kind,s).done,s.done);
 }
 eq(s.earnedDone.length,source.length);eq(scoreReport(miniRows(kind,s.firstQuestions)),16);
 eq(miniRows(kind,s.firstQuestions).length,kind==='pyramides'?20:25);
}
console.log(n+' contrôles des 50 défis, sauvegardes, ordre des missions et bilans');
