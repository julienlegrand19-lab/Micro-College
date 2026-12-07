import {stations} from './thales-rules.mjs';
import {chambers as thalesChambers} from './temporal-thales-temple.mjs';
import {quests,rooms} from './crotone-rules.mjs';
/* V0.57 — full written guided proofs in the actual adventure, not autonomous proof grading. */
const choice=(label,options,answer,skill='RA3')=>({type:'select',label,options,answer,skill});
const num=(label,answer)=>({type:'number',label,answer,skill:'CA1'});
const pythProperties=['Théorème de Pythagore','Réciproque du théorème de Pythagore','Contraposée du théorème de Pythagore'];
const thalesProperties=['Théorème de Thalès','Réciproque du théorème de Thalès','Contraposée du théorème de Thalès'];
const premises={};
function pyth(id,a,b,h,rectangle){premises[id]='Je sais que, dans le triangle ABC, AB = '+a+', AC = '+b+' et BC = '+h+'. [BC] est le plus grand côté.';
return [
 num('D’autre part, AB² + AC² = '+a+'² + '+b+'² =',a*a+b*b),
 num('D’une part, BC² = '+h+'² =',h*h),
 choice('Je constate que',['BC² = AB² + AC²','BC² ≠ AB² + AC²'],rectangle?'BC² = AB² + AC²':'BC² ≠ AB² + AC²'),
 choice('D’après la propriété suivante :',pythProperties,pythProperties[rectangle?1:2]),
 choice('Donc',['le triangle ABC est rectangle en A.','le triangle ABC n’est pas rectangle.','le triangle ABC est rectangle en B.','le triangle ABC est rectangle en C.'],rectangle?'le triangle ABC est rectangle en A.':'le triangle ABC n’est pas rectangle.')
]}
function thales(id,{vertex,first,second,ratio1,ratio2,left,right,parallel,lines}){premises[id]='Je sais que les points '+first+' sont alignés dans cet ordre et que les points '+second+' sont alignés dans cet ordre. Je compare '+ratio1+' et '+ratio2+' à l’aide des produits en croix.';
return [
 num('D’une part, '+ratio1.split('/')[0]+' × '+ratio2.split('/')[1]+' = '+left.text+' =',left.value),
 num('D’autre part, '+ratio2.split('/')[0]+' × '+ratio1.split('/')[1]+' = '+right.text+' =',right.value),
 choice('Je constate que',[ratio1+' = '+ratio2,ratio1+' ≠ '+ratio2],ratio1+(parallel?' = ':' ≠ ')+ratio2),
 choice('D’après la propriété suivante :',thalesProperties,thalesProperties[parallel?1:2]),
 choice('Donc',[lines[0]+' et '+lines[1]+' sont parallèles.',lines[0]+' et '+lines[1]+' ne sont pas parallèles.'],lines[0]+' et '+lines[1]+(parallel?' sont parallèles.':' ne sont pas parallèles.'))
]}
const product=(a,b)=>({text:a+' × '+b,value:a*b});
const standard=(id,a,b,c,d,parallel)=>thales(id,{first:'A, D, B',second:'A, E, C',ratio1:'AD/AB',ratio2:'AE/AC',left:product(a,d),right:product(c,b),parallel,lines:['(DE)','(BC)']});
function pythFromQuest(id){const q=[...quests,...rooms].find(q=>q.id===id);return pyth('crotone:'+id,q.a,q.b,q.h,q.answer==='reciprocal');}
function thalesFromQuest(world,id,original){
 const q=(world==='thales'?stations:thalesChambers).find(q=>q.id===id),d=q?.replayData;
 if(!d)return original();const [a,b,c,e]=d.values,key=world+':'+id;
 if(d.bow)return thales(key,{first:'A, O, B',second:'C, O, D',ratio1:'OA/OB',ratio2:'OC/OD',left:product(a,e),right:product(c,b),parallel:d.parallel,lines:['(AC)','(BD)']});
 return standard(key,a,b,c,e,d.parallel);
}
export const proofs={
 'crotone:daphne':pythFromQuest('daphne'),
 'crotone:pyth':pythFromQuest('pyth'),
 'crotone:gate':pythFromQuest('gate'),
 'crotone:boss':pythFromQuest('boss'),
 'thales:gate':thalesFromQuest('thales','gate',()=>standard('thales:gate',4,10,6,15,true)),
 'thales:falsegate':thalesFromQuest('thales','falsegate',()=>standard('thales:falsegate',3,8,4,10,false)),
 'thales-temple:alignment':thalesFromQuest('thales-temple','alignment',()=>thales('thales-temple:alignment',{first:'A, O, B',second:'C, O, D',ratio1:'OA/OB',ratio2:'OC/OD',left:product(4,15),right:product(6,10),parallel:true,lines:['(AC)','(BD)']})),
 'thales-temple:guardian':thalesFromQuest('thales-temple','guardian',()=>standard('thales-temple:guardian',5,12,6,15,false))
};
export const proofPremises=Object.freeze(premises);
export function proofCorrection(world,id){let key=world+':'+id,fields=proofs[key];if(!fields)return '';let order=world==='crotone'?[1,0,2,3,4]:[0,1,2,3,4];return [proofPremises[key],...order.map(i=>fields[i].label+' '+fields[i].answer+(String(fields[i].answer).endsWith('.')?'':'.'))].join(' ')}
export function proofMarks(fields,values){if(!Array.isArray(values)||values.length!==fields.length)return null;return fields.map((f,i)=>{let v=values[i];if(f.type==='select')return f.options.includes(v)?v===f.answer:null;let s=String(v??'').trim().replace('−','-').replace(',','.');return /^[+-]?\d+(?:\.\d+)?$/.test(s)?Number(s)===f.answer:null})}
export const proofKey='astreon-rpm-proofs-v54';
export function restoreProofEvidence(raw){let result={};for(let id of Object.keys(proofs)){let r=raw?.[id];if(!r||!Number.isInteger(r.attempts)||r.attempts<1||r.attempts>10000||!Array.isArray(r.first)||r.first.length!==proofs[id].length||!r.first.every(x=>typeof x==='boolean'))continue;result[id]={attempts:r.attempts,first:r.first.slice(),complete:r.complete===true}}return result}
export function recordProof(state,id,marks){if(!Object.hasOwn(proofs,id)||!Array.isArray(marks)||marks.length!==proofs[id].length||!marks.every(x=>typeof x==='boolean'))return false;let r=state[id];if(r?.complete||r?.attempts>=10000)return false;state[id]={attempts:(r?.attempts||0)+1,first:r?.first||marks.slice(),complete:marks.every(Boolean)};return true}
export function loadProofEvidence(){try{return restoreProofEvidence(JSON.parse(localStorage.getItem(proofKey)))}catch{return {}}}
export function attachProof(form,world,q){let fields=proofs[world+':'+q.id];if(!fields)throw Error('Missing guided proof '+world+':'+q.id);let box=document.createElement('fieldset');box.style.cssText='display:grid;gap:12px;min-width:0;border:1px solid currentColor;border-radius:8px;padding:12px';let legend=document.createElement('legend');legend.textContent='Complète la démonstration';box.append(legend);let given=document.createElement('p');given.textContent=proofPremises[world+':'+q.id];given.style.cssText='margin:0 0 4px;line-height:1.55';box.append(given);let controls=[];let order=world==='crotone'?[1,0,2,3,4]:[0,1,2,3,4];for(let i of order){let f=fields[i];let l=document.createElement('label');l.style.cssText='display:block;min-width:0;margin:3px 0;line-height:1.65';l.textContent=f.label+' ';let input=document.createElement(f.type==='select'?'select':'input');input.required=true;input.setAttribute('aria-label',f.label);input.dataset.proofStep=String(i);input.style.cssText=f.type==='select'?'width:100%;min-height:44px;font:inherit;box-sizing:border-box;margin:4px 0':'width:8ch;max-width:100%;min-height:42px;font:inherit;box-sizing:border-box;text-align:center;padding:4px';if(f.type==='select'){for(let v of ['',...f.options]){let o=document.createElement('option');o.value=v;o.textContent=v||'Choisir…';input.append(o)}}else{input.type='text';input.inputMode='decimal'}l.append(input);box.append(l);controls[i]=input}form.append(box);return ()=>{let marks=proofMarks(fields,controls.map(x=>x.value));try{let state=loadProofEvidence();if(recordProof(state,world+':'+q.id,marks)){localStorage.setItem(proofKey,JSON.stringify(state));globalThis.dispatchEvent(new Event('rpm-evidence-change'))}}catch{}return marks?.every(v=>v===true)?q.answer:undefined}}
