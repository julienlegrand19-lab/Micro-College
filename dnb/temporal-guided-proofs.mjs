/* V0.54 — guided proofs in the actual adventure, not autonomous proof grading. */
const choice=(label,options,answer,skill='RA3')=>({type:'select',label,options,answer,skill});
const num=(label,answer)=>({type:'number',label,answer,skill:'CA1'});
const pythProperties=['Théorème de Pythagore','Réciproque du théorème de Pythagore','Contraposée du théorème de Pythagore'];
const thalesProperties=['Théorème de Thalès','Réciproque du théorème de Thalès','Contraposée du théorème de Thalès'];
function pyth(a,b,h,rectangle){return [
 num('Somme des carrés des deux plus petits côtés',a*a+b*b),
 num('Carré du plus grand côté',h*h),
 choice('Comparaison des deux résultats',['Ils sont égaux','Ils sont différents'],rectangle?'Ils sont égaux':'Ils sont différents'),
 choice('Propriété à appliquer',pythProperties,pythProperties[rectangle?1:2]),
 choice('Conclusion',['Le triangle est rectangle au sommet opposé au plus grand côté','Le triangle n’est pas rectangle'],rectangle?'Le triangle est rectangle au sommet opposé au plus grand côté':'Le triangle n’est pas rectangle')
]}
function thales(left,right,parallel){return [
 num('Premier produit en croix : '+left.text,left.value),
 num('Second produit en croix : '+right.text,right.value),
 choice('Comparaison des rapports',['Les rapports sont égaux','Les rapports sont différents'],parallel?'Les rapports sont égaux':'Les rapports sont différents'),
 choice('Propriété à appliquer',thalesProperties,thalesProperties[parallel?1:2]),
 choice('Conclusion',['Les droites sont parallèles','Les droites ne sont pas parallèles'],parallel?'Les droites sont parallèles':'Les droites ne sont pas parallèles')
]}
const product=(a,b)=>({text:a+' × '+b,value:a*b});
export const proofs={
 'crotone:daphne':pyth(5,12,13,true),
 'crotone:pyth':pyth(6,8,11,false),
 'crotone:gate':pyth(8,15,17,true),
 'crotone:boss':pyth(7,24,26,false),
 'thales:gate':thales(product(4,15),product(6,10),true),
 'thales:falsegate':thales(product(3,10),product(4,8),false),
 'thales-temple:alignment':thales(product(4,15),product(6,10),true),
 'thales-temple:guardian':thales(product(5,15),product(6,12),false)
};
export function proofMarks(fields,values){if(!Array.isArray(values)||values.length!==fields.length)return null;return fields.map((f,i)=>{let v=values[i];if(f.type==='select')return f.options.includes(v)?v===f.answer:null;let s=String(v??'').trim().replace('−','-').replace(',','.');return /^[+-]?\d+(?:\.\d+)?$/.test(s)?Number(s)===f.answer:null})}
export const proofKey='astreon-rpm-proofs-v54';
export function restoreProofEvidence(raw){let result={};for(let id of Object.keys(proofs)){let r=raw?.[id];if(!r||!Number.isInteger(r.attempts)||r.attempts<1||r.attempts>10000||!Array.isArray(r.first)||r.first.length!==proofs[id].length||!r.first.every(x=>typeof x==='boolean'))continue;result[id]={attempts:r.attempts,first:r.first.slice(),complete:r.complete===true}}return result}
export function recordProof(state,id,marks){if(!Object.hasOwn(proofs,id)||!Array.isArray(marks)||marks.length!==proofs[id].length||!marks.every(x=>typeof x==='boolean'))return false;let r=state[id];if(r?.complete||r?.attempts>=10000)return false;state[id]={attempts:(r?.attempts||0)+1,first:r?.first||marks.slice(),complete:marks.every(Boolean)};return true}
export function loadProofEvidence(){try{return restoreProofEvidence(JSON.parse(localStorage.getItem(proofKey)))}catch{return {}}}
export function attachProof(form,world,q){let fields=proofs[world+':'+q.id];if(!fields)throw Error('Missing guided proof '+world+':'+q.id);let box=document.createElement('fieldset');box.style.cssText='display:grid;gap:12px;min-width:0;border:1px solid currentColor;border-radius:8px;padding:12px';let legend=document.createElement('legend');legend.textContent='Complète la démonstration';box.append(legend);let controls=fields.map((f,i)=>{let l=document.createElement('label');l.style.cssText='display:grid;gap:4px;min-width:0';l.textContent=(i+1)+'. '+f.label;let input=document.createElement(f.type==='select'?'select':'input');input.required=true;input.setAttribute('aria-label',f.label);input.dataset.proofStep=String(i);input.style.cssText='width:100%;min-height:44px;font:inherit;box-sizing:border-box';if(f.type==='select'){for(let v of ['',...f.options]){let o=document.createElement('option');o.value=v;o.textContent=v||'Choisir…';input.append(o)}}else{input.type='text';input.inputMode='decimal'}l.append(input);box.append(l);return input});form.append(box);return ()=>{let marks=proofMarks(fields,controls.map(x=>x.value));try{let state=loadProofEvidence();if(recordProof(state,world+':'+q.id,marks)){localStorage.setItem(proofKey,JSON.stringify(state));globalThis.dispatchEvent(new Event('rpm-evidence-change'))}}catch{}return marks?.every(v=>v===true)?q.answer:undefined}}
