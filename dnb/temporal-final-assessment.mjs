import {variant} from './temporal-anti-copy.mjs';
/* V0.53: six mixed-format exercises, first-submission partial credit. */
import {seals,restoreFinal,answerFinal,report as legacyReport} from './temporal-finale.mjs';
const select=(label,options,answer,skill)=>({type:'select',label,options,answer,skill,points:1});
const number=(label,answer,skill='CA1')=>({type:'number',label,answer,skill,points:1});
const fraction=(label,answer)=>({type:'fraction',label,answer,skill:'CA1',points:2});
export const exercises=[
{id:'pyth',topic:'Pythagore',weight:3,question:'Le pont ABC forme un triangle rectangle en A. AB = 12 m et AC = 16 m. Calcule BC en complétant la démonstration.',fields:[
 select('Dans le triangle ABC rectangle en A, d’après…',['le théorème de Pythagore','la réciproque de Pythagore','le théorème de Thalès'],'le théorème de Pythagore','RA3'),
 select('On a…',['AB² = AC² + BC²','BC² = AB² + AC²','AC² = AB² + BC²'],'BC² = AB² + AC²','RA3'),
 number('Donc BC = … m',20)],explain:'ABC est rectangle en A. D’après le théorème de Pythagore, BC² = AB² + AC² = 144 + 256 = 400. BC = 20 m.'},
{id:'thales',topic:'Thalès',weight:3,question:'A, M, B sont alignés dans cet ordre ; A, N, C également. AM = 4 m, AB = 10 m, AN = 6 m, AC = 15 m. Complète la démonstration du parallélisme de (MN) et (BC).',fields:[
 select('Comparaison des rapports AM/AB et AN/AC',['4/10 = 6/15','4/10 ≠ 6/15','4/6 = 10/6'],'4/10 = 6/15','RA3'),
 select('Les points sont alignés dans le même ordre. On applique…',['le théorème de Thalès','la réciproque du théorème de Thalès','la contraposée du théorème de Thalès'],'la réciproque du théorème de Thalès','RA3'),
 select('On conclut que…',['(MN) ∥ (BC)','(MN) ⟂ (BC)','(MN) et (BC) ne sont pas parallèles'],'(MN) ∥ (BC)','RA3')],explain:'AM/AB = 4/10 = 0,4 et AN/AC = 6/15 = 0,4. Les points sont alignés dans le même ordre. Par la réciproque du théorème de Thalès, (MN) ∥ (BC).'},
{id:'trig',topic:'Trigonométrie',weight:4,question:'Dans ABC rectangle en A, BC = 10 m et l’angle ABC mesure 30°. Détermine la hauteur AC.',fields:[
 select('Par rapport à l’angle ABC, AC est le côté…',['adjacent','opposé','hypoténuse'],'opposé','RE1'),
 select('BC est…',['le côté adjacent','l’hypoténuse','le côté opposé'],'l’hypoténuse','RE1'),
 select('La relation correcte est…',['cos(30°) = AC/10','sin(30°) = AC/10','tan(30°) = 10/AC'],'sin(30°) = AC/10','MO2'),
 number('AC = … m',5)],explain:'AC est opposé à l’angle ABC et BC est l’hypoténuse. sin(30°) = AC/10, donc AC = 10 × sin(30°) = 5 m.'},
{id:'distrib',topic:'Double distributivité',weight:3,question:'Développe et réduis (2x − 3)(x + 4). Complète les coefficients de ax² + bx + c.',fields:[number('a, coefficient de x²',2,'CA3'),number('b, coefficient de x',5,'CA3'),number('c, constante',-12,'CA3')],explain:'2x² + 8x − 3x − 12 = 2x² + 5x − 12.'},
{id:'fraction',topic:'Fractions',weight:4,question:'Calcule exactement 2/3 − 1/6 × 3/2. Respecte les priorités opératoires.',fields:[fraction('Produit 1/6 × 3/2',[1,4]),fraction('Résultat final',[5,12])],explain:'1/6 × 3/2 = 1/4. Puis 2/3 − 1/4 = 8/12 − 3/12 = 5/12.'},
{id:'identity',topic:'Identités remarquables',weight:3,question:'Factorise 9x² − 25 sous la forme (ax − b)(ax + b), avec a et b positifs.',fields:[
 select('Identité utilisée',['a² + 2ab + b² = (a + b)²','a² − b² = (a − b)(a + b)','a² − 2ab + b² = (a − b)²'],'a² − b² = (a − b)(a + b)','RA3'),
 number('Coefficient a',3,'CA3'),number('Constante b',5,'CA3')],explain:'9x² − 25 = (3x)² − 5² = (3x − 5)(3x + 5).'}
];
export function numeric(value){let s=String(value??'').trim().replace(/−/g,'-').replace(',','.');return /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(s)?Number(s):NaN}
export function grade(q,values){if(!Array.isArray(values)||values.length!==q.fields.length)return null;let marks=[];for(let [i,f] of q.fields.entries()){let v=values[i];if(f.type==='select'){if(!f.options.includes(v))return null;marks.push(v===f.answer)}else if(f.type==='number'){let n=numeric(v);if(!Number.isFinite(n))return null;marks.push(n===f.answer)}else{if(!Array.isArray(v)||v.length!==2)return null;let [n,d]=v.map(numeric);if(![n,d].every(Number.isSafeInteger)||d===0||Math.abs(n)>1e6||Math.abs(d)>1e6)return null;marks.push(n*f.answer[1]===d*f.answer[0])}}return marks}
export function restoreAssessment(raw){if(raw?.format!=='mixed-v53'&&(raw?.stage>0||Object.keys(raw?.first||{}).length))return {...restoreFinal(raw),format:'legacy-qcm'};let stage=Number.isInteger(raw?.stage)?Math.max(0,Math.min(6,raw.stage)):0,first={};for(let q of exercises.slice(0,Math.min(6,stage+1))){let marks=raw?.first?.[q.id];if(Array.isArray(marks)&&marks.length===q.fields.length&&marks.every(v=>typeof v==='boolean'))first[q.id]=marks.slice()}return {format:'mixed-v53',stage,first,defeated:stage===6&&raw?.defeated===true,anti:raw?.anti===true,seed:Number.isSafeInteger(raw?.seed)?raw.seed:0,revisions:Array.from({length:6},(_,i)=>Number.isInteger(raw?.revisions?.[i])&&raw.revisions[i]>=0&&raw.revisions[i]<60?raw.revisions[i]:0),renewals:Number.isInteger(raw?.renewals)?Math.max(0,Math.min(100000,raw.renewals)):0}}
export function exerciseAt(s,i=s.stage){let q=exercises[i];return q&&s.anti?variant(q,s.seed+(i*11),s.revisions[i]):q}
export function submitAssessment(s,id,values){if(s.format==='legacy-qcm')return answerFinal(s,id,values);let q=exerciseAt(s);if(!q||q.id!==id)return false;let marks=grade(q,values);if(!marks)return null;if(!Object.hasOwn(s.first,id))s.first[id]=marks;if(!marks.every(Boolean))return false;s.stage++;return true}
export function assessmentReport(s){if(s.format==='legacy-qcm')return {...legacyReport(s),format:'legacy-qcm'};let rows=exercises.map((base,i)=>{let q=exerciseAt(s,i);let marks=s.first[q.id],attempted=Array.isArray(marks);return {id:q.id,topic:q.topic,max:q.weight,attempted,points:attempted?q.fields.reduce((sum,f,i)=>sum+(marks[i]?f.points:0),0):null,correct:attempted?marks.every(Boolean):null,details:q.fields.map((f,i)=>({label:f.label,skill:f.skill,max:f.points,points:attempted?(marks[i]?f.points:0):null}))}});return {format:s.format,rows,points:rows.reduce((n,r)=>n+(r.points??0),0),max:20,complete:rows.every(r=>r.attempted)}}
