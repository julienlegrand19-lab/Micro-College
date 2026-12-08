import {miniItem} from '../shared/item-competencies.mjs';
import {alchemySeries} from '../alchimiste/replay-variants.mjs';
import {pyramidSeries} from './replay-variants.mjs';
import {missions,alchemyMissions,correct} from './rules.mjs';
const q=(text,answer,unit,help,skill='CA')=>({text,answer,unit,help,skill});
const data={
 atelier:[
 q('Une base carrée a un côté de 8 m. Calcule son aire.',64,'m²','8 × 8 = 64.'),
 q('Une base rectangulaire mesure 9 m sur 7 m. Calcule son aire.',63,'m²','9 × 7 = 63.'),
 q('Une base triangulaire a une base de 12 m et une hauteur de 5 m. Calcule son aire.',30,'m²','12 × 5 ÷ 2 = 30.'),
 q('La base carrée a une aire de 81 m². Quelle est la longueur de son côté ?',9,'m','9 × 9 = 81.','RA')],
 rive:[
 q('Une pyramide a une aire de base de 30 m² et une hauteur de 6 m. Calcule son volume.',60,'m³','30 × 6 ÷ 3 = 60.'),
 q('La base carrée mesure 7 m de côté et la hauteur vaut 12 m. Calcule le volume.',196,'m³','7 × 7 × 12 ÷ 3 = 196.'),
 q('La base triangulaire a une aire de 18 m². La hauteur de la pyramide vaut 10 m. Calcule le volume.',60,'m³','18 × 10 ÷ 3 = 60.'),
 q('Un monument pyramidal a une base rectangulaire de 8 m sur 5 m et une hauteur de 4,5 m. Calcule son volume.',60,'m³','8 × 5 × 4,5 ÷ 3 = 60.')],
 scribe:[
 q('Le volume est de 72 m³ et l’aire de base de 24 m². Calcule la hauteur.',9,'m','72 × 3 ÷ 24 = 9.'),
 q('Le volume vaut 120 m³ et la hauteur 6 m. Calcule l’aire de la base.',60,'m²','120 × 3 ÷ 6 = 60.'),
 q('Une pyramide de base carrée de côté 5 m a un volume de 75 m³. Calcule sa hauteur.',9,'m','75 × 3 ÷ 25 = 9.'),
 q('Une pyramide de hauteur 12 m a un volume de 144 m³. Sa base est un carré. Calcule le côté de ce carré.',6,'m','144 × 3 ÷ 12 = 36 ; 6² = 36.','RA')],
 sanctuaire:[
 q('Convertis 3,5 m³ en litres.',3500,'L','3,5 × 1 000 = 3 500.'),
 q('Convertis 2 400 cm³ en litres. Rappel : 1 L = 1 000 cm³.',2.4,'L','2 400 ÷ 1 000 = 2,4.'),
 q('Une pyramide a une aire de base de 12 dm² et une hauteur de 9 dm. Calcule son volume en litres (1 dm³ = 1 L).',36,'L','12 × 9 ÷ 3 = 36 dm³.'),
 q('Trois pyramides identiques de base carrée de côté 4 m et de hauteur 3 m sont construites. Quel est leur volume total en litres ?',48000,'L','3 × (16 × 3 ÷ 3) × 1 000 = 48 000.','MO')],
 boutique:[
 q('Calcule −8 + 13.',5,'','13 − 8 = 5.'),
 q('Calcule 4 − 17 + 6.',-7,'','4 − 17 = −13, puis −13 + 6 = −7.'),
 q('Le solde d’un registre est de −12 cristaux (une dette). On reçoit 5 cristaux, puis on en prête 9. Quel est le nouveau solde ?',-16,'','−12 + 5 − 9 = −16.'),
 q('Calcule −7 − (−11) + (−8).',-4,'','−7 + 11 − 8 = −4.')],
 forge:[
 q('Calcule (−5) × 4.',-20,'','Signes contraires : résultat négatif.'),
 q('Calcule −9 + 4 × 3.',3,'','−9 + 12 = 3.'),
 q('La forge est à −6 °C. Elle chauffe de 5 °C par minute pendant 4 minutes, puis refroidit de 7 °C. Température finale ?',7,'°C','−6 + 4 × 5 − 7 = 7.'),
 q('Calcule 7 − 3 × (−4) + (−6).',13,'','7 + 12 − 6 = 13.')],
 foret:[
 q('Calcule 18 ÷ (3 + 3).',3,'','3 + 3 = 6 ; 18 ÷ 6 = 3.'),
 q('Calcule 30 ÷ (−2 + 7) − 8.',-2,'','30 ÷ 5 − 8 = −2.'),
 q('Calcule (12 − 20) ÷ (−4) + 5.',7,'','−8 ÷ (−4) + 5 = 7.'),
 q('Calcule 36 ÷ (2 × (−3)) − (−4).',-2,'','36 ÷ (−6) + 4 = −2.')],
 laboratoire:[
 q('Choisis 5, ajoute 2, puis multiplie le résultat par 3. Quel est le résultat ?',21,'','(5 + 2) × 3 = 21.'),
 q('Choisis −3, soustrais 4, puis multiplie le résultat par −2. Résultat ?',14,'','(−3 − 4) × (−2) = 14.'),
 q('Choisis 8, divise par −2, ajoute 7, multiplie par 3. Résultat ?',9,'','8 ÷ (−2) = −4 ; −4 + 7 = 3 ; 3 × 3 = 9.'),
 q('Un programme multiplie le nombre choisi par 3 puis retire 5. Le résultat est 16. Quel nombre a été choisi ?',7,'','(16 + 5) ÷ 3 = 7.','RA')],
 golem:[
 q('Calcule (−4) × (3 − 8).',20,'','−4 × (−5) = 20.'),
 q('Calcule 12 ÷ (−3) − 2 × (−5).',6,'','−4 − (−10) = 6.'),
 q('Calcule 3 × (−2 + 7) − 24 ÷ (−6).',19,'','15 − (−4) = 19.'),
 q('Calcule (−2) × (5 − 9) + (−18) ÷ 3 − 7.',-5,'','8 − 6 − 7 = −5.')],
 secret:[
 q('Calcule l’opposé de −7.',7,'','L’opposé de −7 est +7.'),
 q('Calcule −(3 − 9).',6,'','L’opposé de −6 est 6.'),
 q('Calcule (−2) × (−5) × (−3).',-30,'','Trois facteurs négatifs donnent un produit négatif.'),
 q('Calcule −(2 − 8) × (−3) + 4.',-14,'','6 × (−3) + 4 = −14.')]
};
export function miniQuestions(m){return [{...m,skill:'CA'},...data[m.id]].map((a,i)=>({...a,key:m.id+':'+i}));}
export const sourceFor=kind=>kind==='pyramides'?missions:alchemyMissions;
export function activeMiniQuestions(s,m){return Array.isArray(s.generated?.[m.id])&&s.generated[m.id].length===5?s.generated[m.id]:miniQuestions(m);}
export function restartPyramids(s,rng=Math.random){const history=Array.isArray(s.history)?s.history.slice():[];if(s.passed?.length||Object.keys(s.firstQuestions||{}).length)history.push({done:[...s.done],firstQuestions:{...s.firstQuestions},generated:s.generated||null,endedAt:new Date().toISOString()});return {...s,history,earnedDone:[...new Set([...(s.earnedDone||[]),...s.done])],done:[],passed:[],firstQuestions:{},first:{},attempts:0,generated:pyramidSeries(missions,miniQuestions,history,rng)};}
export function restartAlchemy(s,rng=Math.random){
 const history=Array.isArray(s.history)?s.history.slice():[];
 if(s.passed?.length||Object.keys(s.firstQuestions||{}).length)history.push({done:[...s.done],firstQuestions:{...s.firstQuestions},generated:s.generated||null,endedAt:new Date().toISOString()});
 return {...s,history,earnedDone:[...new Set([...(s.earnedDone||[]),...s.done])],done:[],passed:[],firstQuestions:{},first:{},attempts:0,ingredients:[],mixture:[],generated:alchemySeries(alchemyMissions,miniQuestions,history,rng)};
}
export function miniIndex(s,m){return activeMiniQuestions(s,m).findIndex(q=>!s.passed.includes(q.key));}
export function normalizeMini(kind,raw={}){
 const source=sourceFor(kind),v=raw&&typeof raw==='object'?raw:{},valid=new Set(source.flatMap(m=>miniQuestions(m).map(q=>q.key)));
 const old=Array.isArray(v.done)?v.done.filter(id=>source.some(m=>m.id===id)):[];
 if(v.schema!==2)return {...v,schema:2,done:[],passed:[],firstQuestions:{},earnedDone:old,legacy:{done:old,first:v.first||{}},first:{}};
 const passed=Array.isArray(v.passed)?[...new Set(v.passed.filter(k=>valid.has(k)))]:[];
 // Only a contiguous completed prefix counts as restored missions.
 const done=[];for(const m of source){if(!miniQuestions(m).every(q=>passed.includes(q.key)))break;done.push(m.id)}
 return {...v,schema:2,passed,done,firstQuestions:v.firstQuestions||{},earnedDone:[...new Set([...(Array.isArray(v.earnedDone)?v.earnedDone.filter(id=>source.some(m=>m.id===id)):[]),...done])]};
}
export function submitMini(kind,s,m,answer){
 const source=sourceFor(kind);if(source[s.done.length]?.id!==m.id)return {accepted:false};
 const i=miniIndex(s,m);if(i<0)return {accepted:false};
 const question=activeMiniQuestions(s,m)[i],good=correct(question,answer);s.attempts=(s.attempts||0)+1;
 if(!Object.hasOwn(s.firstQuestions,question.key))s.firstQuestions[question.key]=good;
 if(good)s.passed.push(question.key);
 const complete=good&&miniIndex(s,m)<0;
 if(complete){s.done.push(m.id);if(!s.earnedDone.includes(m.id))s.earnedDone.push(m.id)}
 return {accepted:true,good,complete,question};
}
export function miniRows(kind,first={},state={}){return sourceFor(kind).filter(m=>m.id!=='secret').flatMap(m=>activeMiniQuestions(state,m).map(q=>{const points=typeof first[q.key]==='boolean'?(first[q.key]?1:0):null;return {topic:m.name+' · '+q.text,item:miniItem(m.id,q,Number(q.key.split(':')[1])),points,max:1,details:[{skill:q.skill,points,max:1}]}}))}
