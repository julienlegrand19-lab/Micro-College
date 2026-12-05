import assert from 'node:assert/strict';
import {questions,parseAnswer} from '../arcades/question-bank-v53.mjs';
import {games,practiceStage} from '../arcades/data.mjs';
import {missions,alchemyMissions,numeric} from '../pyramides/rules.mjs';
import {miniQuestions} from '../pyramides/mini-five.mjs';
import {makePractice} from '../pyramides/edition.mjs';
import {generate,families,bankSize,gradePractice} from '../dnb/temporal-practice-bank.mjs';
import {exercises,grade} from '../dnb/temporal-final-assessment.mjs';
import {variant} from '../dnb/temporal-anti-copy.mjs';
import {quests,rooms} from '../dnb/crotone-rules.mjs';
import {stations} from '../dnb/thales-rules.mjs';
import {instruments as alex} from '../dnb/temporal-alexandria.mjs';
import {instruments as bag,expand} from '../dnb/temporal-baghdad.mjs';
import {instruments as pisa,calculate} from '../dnb/temporal-pisa.mjs';
import {instruments as euclid,solution} from '../dnb/temporal-euclid.mjs';
import {chambers as celestial} from '../dnb/temporal-celestial.mjs';
import {chambers as geometry} from '../dnb/temporal-geometry-vault.mjs';
import {chambers as fractions} from '../dnb/temporal-fraction-vault.mjs';
import {chambers as wisdom} from '../dnb/temporal-wisdom.mjs';
import {chambers as thales} from '../dnb/temporal-thales-temple.mjs';
import {proofs} from '../dnb/temporal-guided-proofs.mjs';
import {trigWriting} from '../dnb/temporal-trig-writing.mjs';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
let checks=0;function eq(a,b){assert.deepEqual(a,b);checks++}function ok(a){assert.ok(a);checks++}
const equal=(a,b)=>Math.abs(a-b)<1e-8;
const numbers=s=>[...s.matchAll(/\d+(?:[,.]\d+)?/g)].map(m=>Number(m[0].replace(',','.')));
const expression=s=>{let v=s.replace(/−/g,'-').replace(/×/g,'*').replace(/÷/g,'/').replace(/,/g,'.');if(!/^[\d+*\/().\s-]+$/.test(v))throw Error('Expression non reconnue : '+s);return vm.runInNewContext(v.replace(/--/g,'- -'),{}, {timeout:100})};
const arcadeKeys={signes:[['−','−',-18,-12,'(−2) × 3'],['+','−',24,30,'0'],['−','−',8,15,'positif']],pythagore:[[10,'BC','BC² = AB² + AC²',17,6],[13,12,'Oui',20,'Non'],[15,'Réciproque de Pythagore',24,2.5,'A']],thales:[[4,'AN/AC',5,7,'Oui'],[6,6,12,'Non',15],[9,15,'AM/AB = AN/AC',6,'Réciproque de Thalès']],decimaux:[[2.3,'3',5.8,'3,9',2.7],[4.07,6.07,'4,70',4.15,4.05],[1.55,3.48,4.45,3.75,10.95]],fractions:[[9,'Le dénominateur',5,15,16],[10,14,'4/6',20,27],[12,'3/4','3/4',14,20]]};
for(const [id,stages] of Object.entries(arcadeKeys))for(let i=0;i<3;i++)eq(questions(id,i).map(q=>q.answer),stages[i]);
for(let i=0;i<3;i++){let qs=questions('scratch',i);eq(qs.length,5);eq(qs.filter(q=>q.type==='robot').length,4);eq(qs[1].answer,['Droite','RRR','Avance de 4 cases'][i]);}
const miniKeys=[[144,64,63,30,9],[180,60,196,60,60],[9,9,60,9,6],[48000,3500,2.4,36,48000],[1,5,-7,-16,-4],[6,-20,3,7,13],[-5,3,-2,7,-2],[19,21,14,9,7],[9,20,6,19,-5],[-12,7,6,-30,-14]];
for(const [i,m] of [...missions,...alchemyMissions].entries())eq(miniQuestions(m).map(q=>q.answer),miniKeys[i]);
eq(parseAnswer('−18'),-18);eq(numeric('−18'),-18);eq(numeric('2,4'),2.4);
for(const q of [...quests,...rooms]){let h=q.h??q.answer;ok(q.a+q.b>h);if(q.type==='length')eq(q.answer,Math.hypot(q.a,q.b));else eq(q.answer,q.a*q.a+q.b*q.b===h*h?'reciprocal':'contra')}
eq(stations.map(q=>q.answer),[45*2/3,8*9/6,4*15===6*10?'reciprocal':'contra',3*10===4*8?'reciprocal':'contra']);
eq(thales.map(q=>q.answer),[20*6/15,4*15===6*10?'yes':'no',5*15===6*12?'yes':'no']);
eq(alex.map(q=>q.answer),[6,10,Math.round(18*Math.tan(40*Math.PI/180)*10)/10,Math.round(Math.atan(6/8)*180/Math.PI)]);
eq(celestial.map(q=>q.answer),[60,'b',Math.round(14*Math.sin(35*Math.PI/180)*10)/10]);
eq(bag.map(q=>expand(q.factors)),[[1,8,15],[2,9,4],[1,-2,-8],[6,-19,10]]);
eq(pisa.map(calculate),[[7,12],[7,12],[2,5],[6,1]]);
eq(euclid.map(solution),[[1,8,16],[4,-12,9],[9,0,-4],[1,5]]);
eq(geometry.map(q=>q.answer),[20,'b',[16,0,-9]]);eq(fractions.map(q=>q.answer),[[3,4],[1,1],[2,3]]);eq(wisdom.map(q=>q.answer),[4,'b',[6,-17,12]]);
for(let [id,fs] of Object.entries(proofs)){eq(fs.length,5);if(id.startsWith('crotone')){let q=[...quests,...rooms].find(q=>q.id===id.split(':')[1]);eq(fs[0].answer,q.a*q.a+q.b*q.b);eq(fs[1].answer,q.h*q.h)}else eq(fs[2].answer.includes(' ≠ '),fs[0].answer!==fs[1].answer)}
// Derive the mathematical values from variant parameters and statements.
let count=0;for(let f of families)for(let i=0;i<bankSize;i++){let q=generate(f.id,i),fs=q.fields;count++;eq(fs.length,6);ok(fs.every(x=>x.type==='select'?x.options.includes(x.answer)&&new Set(x.options).size===x.options.length:x.type.startsWith('fraction')?x.answer[1]!==0:Number.isFinite(x.answer)));eq(gradePractice(q,fs.map(x=>Array.isArray(x.answer)?x.answer.join('/'):String(x.answer))),Array(6).fill(true));
if(q.type==='pyth'){ok(q.a+q.b>q.h&&q.h>q.a&&q.h>q.b);eq(fs[1].answer,q.h**2);eq(fs[2].answer,q.a**2+q.b**2);eq(q.right,q.h**2===q.a**2+q.b**2)}
if(q.type==='thales'){ok(q.a<q.b&&q.c<q.d);eq(fs[1].answer,q.a*q.d);eq(fs[2].answer,q.c*q.b);eq(q.parallel,q.a*q.d===q.c*q.b)}
if(q.type==='trig'){let d=q.diagram;let trig=d.denom==='AB'?'tan':d.numer==='AC'?'sin':'cos';let v=d.angleMode?Math.round(Math[trig==='sin'?'asin':trig==='cos'?'acos':'atan'](d.known/(d.known+d.other))*180/Math.PI):Math.round(d.known*Math[trig](d.angle*Math.PI/180)*10)/10;eq(fs[4].answer,v)}
if(q.type==='fraction'){let parts=q.question.match(/Calcule exactement (.*)\./);let v=expression(parts[1].replace(/\d+\/\d+/g,m=>'('+m+')'));let [a,b]=fs[5].answer;ok(equal(a/b,v));}
if(f.id==='algebra-expand'){let m=q.question.match(/\((\d+)x ([+−]) (\d+)\)\((\d+)x ([+−]) (\d+)\)/);ok(m);let a=+m[1],b=+m[3]*(m[2]==='−'?-1:1),c=+m[4],d=+m[6]*(m[5]==='−'?-1:1);eq(fs.slice(0,5).map(x=>x.answer),[a*c,a*d,b*c,b*d,a*d+b*c]);for(let x of [-3,0,2])ok(equal((a*x+b)*(c*x+d),fs[0].answer*x*x+fs[4].answer*x+fs[3].answer))}
if(f.id==='algebra-factor'){let [a,b]=fs.map(x=>x.answer);eq(fs[2].answer,a*a);let mid=fs[3].answer;let expr=q.question.match(/^Factorise (.*?)\./)[1];for(let x of [-3,0,2]){let v=expression(expr.replace(/(\d+)x²/g,(_,n)=>'('+n+'*('+x+')*('+x+'))').replace(/(\d+)x/g,(_,n)=>'('+n+'*('+x+'))'));eq(v,a*a*x*x+mid*x+(mid===0?-b*b:b*b))}}
}
eq(count,600);
let variants=0;for(let base of exercises)for(let n=0;n<60;n++){let q=variant(base,n),fs=q.fields,ns=numbers(q.question);variants++;eq(grade(q,fs.map(x=>x.answer)),fs.map(()=>true));eq(fs.reduce((a,f)=>a+f.points,0),base.weight);
switch(q.id){case'pyth':eq(fs[2].answer,Math.hypot(ns[0],ns[1]));break;case'thales':{let [m,b,a,c]=ns;eq(fs[2].answer==='(MN) ∥ (BC)',m*c===a*b);break}case'trig':eq(fs[3].answer,ns[0]/2);break;case'distrib':eq(fs.map(f=>f.answer),[ns[0],ns[0]*ns[2]-ns[1],-ns[1]*ns[2]]);break;case'fraction':{let [a,b]=fs[1].answer;ok(equal(a/b,2/3-1/(ns[3]*ns[5])));break}case'identity':eq(fs[1].answer**2,ns[0]);eq(fs[2].answer**2,ns[2]);break}
}eq(variants,360);
eq(exercises.reduce((a,q)=>a+q.weight,0),20);
for(let id of Object.keys(games))for(let s of games[id].stages)for(let i=0;i<20;i++){let seed=i+1,rng=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),q=practiceStage(s,rng);if(q.type==='bridge')eq(q.answer,Math.hypot(q.a,q.b));if(q.type==='scale')eq(q.answer,q.ac*q.am/q.ab);if(q.type==='line')ok(Array.from({length:11},(_,j)=>+(q.start+j*q.step).toFixed(2)).includes(q.answer));if(q.type==='sign')eq(q.answer,expression(q.prompt.match(/produit (.*)\./)[1])<0?'−':'+');if(q.type==='cargo')ok(q.answer>0&&q.answer<q.total)}
// Seeded teacher bank: homework uses the stable geometry templates, other families remain random.
const code=await readFile('dnb/teacher-bank.js','utf8');let seed=123,math=Object.create(Math);math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);let box={Math:math};vm.runInNewContext(code,box);let T=box.AstreonTeacherBank;
for(let w=0;w<6;w++)for(let i=0;i<4;i++)for(let k=0;k<30;k++){let q=T.make(w,i),h=T.homeworkQuestion(w,i);for(let z of [q,h]){ok(z.t.length>15);ok(z.expected.length===z.labels.length);ok(z.expected.every(x=>typeof x==='number'?Number.isFinite(x):typeof x==='string'&&!/undefined|NaN/.test(x)));}if(h.kind==='proof'){ok(h.options.every((o,j)=>!o||o.includes(h.expected[j])));}}
console.log(checks+' contrôles : 140 défis hors DNB, missions DNB, 600 entraînements, 360 variantes finales et échantillonnage des modèles professeur.');
