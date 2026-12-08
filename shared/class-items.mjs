// P09 — read-only class view. No storage, no inferred levels, no changes to evidence.
import {skills,families} from '../dnb/temporal-competencies.mjs';
export const codes=Object.freeze(Object.keys(skills));
export const familyNames=Object.freeze(Object.fromEntries(Object.entries(families).map(([k,v])=>[k,v.label])));
export const levelNames=Object.freeze(['Non évaluée','Maîtrise fragile','En progrès','Maîtrise satisfaisante','Très bonne maîtrise']);
const validLevel=n=>Number.isInteger(n)&&n>=0&&n<=4;
export function classModel(data,{includeInactive=false}={}){
 const students=Array.isArray(data?.eleves)?data.eleves:[];
 return students.filter(e=>e.actif||includeInactive).map(e=>{
  const by=new Map((e.livret_detaille?.sous_competences||[]).map(s=>[s.code,s]));
  const cells=Object.fromEntries(codes.map(code=>{
   const s=by.get(code),n=s?.niveau_affiche??s?.niveau;
   return [code,{level:validLevel(n)?n:null,source:validLevel(n)?s.source_niveau==='professeur'?'professeur':'indice-automatique':null,automatic:validLevel(s?.niveau_automatique??s?.niveau)?s.niveau_automatique??s.niveau:null}];
  }));
  return {id:e.identifiant,active:!!e.actif,cells};
 });
}
export function counts(rows,code){
 const levels=[0,0,0,0,0];let unknown=0;
 for(const r of rows){const n=r.cells[code]?.level;if(validLevel(n))levels[n]++;else unknown++;}
 return {levels,unknown,total:rows.length,fragile:levels[1]+levels[2],observed:levels.slice(1).reduce((a,b)=>a+b,0),mastered:levels[3]+levels[4]};
}
export function groups(rows){
 return codes.map(code=>({code,label:skills[code].label,...counts(rows,code),students:rows.filter(r=>[1,2].includes(r.cells[code].level)).map(r=>r.id),unassessed:rows.filter(r=>r.cells[code].level===0).map(r=>r.id)})).sort((a,b)=>b.fragile-a.fragile||b.levels[1]-a.levels[1]||codes.indexOf(a.code)-codes.indexOf(b.code));
}
export function selectRows(rows,{item='all',filter='all',query='',sort='id'}={}){
 const selected=codes.includes(item)?[item]:codes;
 const matches=(r)=>selected.some(code=>{const n=r.cells[code].level;return filter==='fragile'?[1,2].includes(n):filter==='unassessed'?n===0:filter==='mastered'?[3,4].includes(n):filter==='unknown'?n===null:filter==='all';});
 const count=r=>selected.filter(code=>[1,2].includes(r.cells[code].level)).length;
 return rows.filter(r=>String(r.id).toLowerCase().includes(String(query).trim().toLowerCase())&&matches(r)).sort((a,b)=>(sort==='need'?count(b)-count(a):0)||String(a.id).localeCompare(String(b.id),'fr',{numeric:true}));
}
