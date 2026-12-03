import assert from 'node:assert/strict';
import * as C from '../crotone-rules.mjs';
import * as T from '../thales-rules.mjs';
import * as TT from '../temporal-thales-temple.mjs';
import * as A from '../temporal-alexandria.mjs';
import * as AT from '../temporal-celestial.mjs';
import * as B from '../temporal-baghdad.mjs';
import * as BT from '../temporal-wisdom.mjs';
import * as P from '../temporal-pisa.mjs';
import * as PT from '../temporal-fraction-vault.mjs';
import * as E from '../temporal-euclid.mjs';
import * as ET from '../temporal-geometry-vault.mjs';
import * as F from '../temporal-finale.mjs';
import {localJournal} from '../temporal-journal.mjs';
let checks=0,questions=0;
const ck=(v,msg)=>{assert(v,msg);checks++};
const eq=(a,b,msg)=>{assert.deepEqual(a,b,msg);checks++};
const clone=s=>JSON.parse(JSON.stringify(s)),store=new Map(),read=k=>store.get(k)??null;
function fragment(index,state){ck(!F.unlocked(read),'premature finale');store.set(F.fragmentKeys[index],JSON.stringify(state));eq(localJournal(read).count,index+1,'journal');for(let i=index+1;i<6;i++)ck(!localJournal(read).entries[i].done,'future fragment')}
let c=C.clean(null);ck(!C.collect(c),'premature Crotone');ck(!C.complete(c,C.quests[2],'contra'),'Pythagore locked');
for(let [i,v] of [10,'reciprocal','contra',15,'reciprocal','contra'].entries()){let q=[...C.quests,...C.rooms][i];ck(!C.complete(c,q,'wrong'),'reject');ck(C.complete(c,q,v),q.id);c=C.clean(clone(c));questions++}
ck(C.collect(c),'collect');fragment(0,C.clean(clone(c)).treasure);
const chapters=[
 {name:'Thalès',restore:T.restore,items:T.stations,values:[30,12,'reciprocal','contra'],solve:(s,q,v)=>T.solve(s,q.id,v),vault:TT,restoreVault:TT.restoreTemple,answer:TT.answerTemple,finish:TT.finishTemple,answers:[8,'yes','no']},
 {name:'Alexandrie',restore:A.restoreAlex,items:A.instruments,values:[['sin',6],['cos',10],['tan',15.1],['tan',37]],solve:(s,q,v)=>Array.isArray(v)&&A.solveAlex(s,q.id,...v),vault:AT,restoreVault:AT.restoreStars,answer:AT.answerStars,finish:AT.finishStars,answers:[60,'b',8]},
 {name:'Bagdad',restore:B.restoreBaghdad,items:B.instruments,values:[[[1,5,3,15],[1,8,15]],[[2,8,1,4],[2,9,4]],[[1,2,-4,-8],[1,-2,-8]],[[6,-15,-4,10],[6,-19,10]]],solve:(s,q,v)=>Array.isArray(v)&&B.solveBaghdad(s,q.id,...v),vault:BT,restoreVault:BT.restoreWisdom,answer:BT.answerWisdom,finish:BT.finishWisdom,answers:[4,'b',[6,-17,12]]},
 {name:'Pise',restore:P.restorePisa,items:P.instruments,values:[[7,12],[7,12],[2,5],[6,1]],solve:(s,q,v)=>Array.isArray(v)&&P.solvePisa(s,q.id,...v),vault:PT,restoreVault:PT.restoreVault,answer:PT.answerVault,finish:PT.finishVault,answers:[[3,4],[1,1],[2,3]]},
 {name:'Euclide',restore:E.restoreEuclid,items:E.instruments,values:[[1,8,16],[4,-12,9],[9,0,-4],[1,5]],solve:(s,q,v)=>E.solveEuclid(s,q.id,v),vault:ET,restoreVault:ET.restoreGeometry,answer:ET.answerGeometry,finish:ET.finishGeometry,answers:[20,'b',[16,0,-9]]}
];
for(let [index,ch] of chapters.entries()){let s=ch.restore(null);ck(!ch.vault.canEnter(s),ch.name+' locked');ck(!ch.solve(s,ch.items[1],ch.values[1]),'out of order');for(let [i,q] of ch.items.entries()){ck(!ch.solve(s,q,'wrong'),'reject '+q.id);ck(ch.solve(s,q,ch.values[i]),'solve '+q.id);s=ch.restore(clone(s));eq(s.done.length,i+1,'reload');questions++}ck(!s.rune,'not auto rewarded');ck(ch.vault.canEnter(s),'temple unlocked');let v=ch.restoreVault(null);ck(!ch.finish(v,0),'early finish');ck(!ch.vault.findSecret(v),'early secret');for(let [i,q] of ch.vault.chambers.entries()){ck(!ch.answer(v,q.id,'wrong'),'wrong answer');ck(ch.answer(v,q.id,ch.answers[i]),'correct '+q.id);v=ch.restoreVault(clone(v));if(i===0){ck(ch.vault.findSecret(v),'secret');ck(!ch.vault.findSecret(v),'no duplicate secret')}questions++}ck(!ch.finish(v,1),'armor');ck(ch.finish(v,0),'finish');ck(ch.restoreVault(clone(v)).defeated,'reload victory');s.rune=true;fragment(index+1,ch.restore(clone(s)))}
ck(F.unlocked(read),'all fragments');const correct=[1,0,2,3,1,2],weights=[3,3,4,3,4,3];eq(F.seals.map(q=>q.answer),correct,'independent answer key');eq(F.seals.map(q=>q.weight),weights,'weights');eq(weights.reduce((a,b)=>a+b),20,'score max');questions+=6;
for(let mask=0;mask<4096;mask++){let s=F.restoreFinal(null),expected=0,n=mask;for(let i=0;i<6;i++){let choice=n%4;n=Math.floor(n/4);let q=F.seals[i];eq(F.answerFinal(s,q.id,choice),choice===correct[i],'first attempt');if(choice===correct[i])expected+=weights[i];else ck(F.answerFinal(s,q.id,correct[i]),'retry');s=F.restoreFinal(clone(s));eq(s.first[q.id],choice,'first preserved')}ck(!F.winFinal(s,1),'armor');ck(F.winFinal(s,0),'final victory');let r=F.report(F.restoreFinal(clone(s)));eq(r.points,expected,'score');eq(r.max,20,'max');ck(r.complete,'complete');if(mask===0){store.set(F.finalKey,JSON.stringify(s));ck(localJournal(read).finished,'ending')}}
eq(questions,47,'curriculum count');
console.log(JSON.stringify({checks,questions,firstAttemptCombinations:4096,fragments:localJournal(read).count}));
