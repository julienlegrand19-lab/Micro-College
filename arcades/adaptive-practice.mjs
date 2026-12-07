/* R06 — differentiated arcade workshops. No scored question is modified. */
import {practiceStage} from './data.mjs';
import {variantQuestion} from './replay-variants.mjs';
export function arcadeTraining(id,stage,base,level,rng=Math.random){
 const n=(lo,hi)=>lo+Math.floor(rng()*(hi-lo+1));
 if(level===2)return practiceStage(base,rng);
 const easy=level===1,q={...base,name:'Atelier d’entraînement'};
 if(id==='signes'){
  const count=easy?2:5,values=Array.from({length:count},()=>n(1,9)*(n(0,1)?1:-1));if(!easy&&n(0,4)===0)values[n(0,count-1)]=0;
  const negatives=values.filter(x=>x<0).length;q.prompt='Quel est le signe de '+values.map(x=>'('+String(x).replace('-','−')+')').join(' × ')+' ?';q.answer=values.includes(0)?'0':negatives%2?'−':'+';q.help=values.includes(0)?'Un facteur nul donne un produit nul.':negatives+' facteur(s) négatif(s). Pair : positif ; impair : négatif.';
 }else if(id==='pythagore'){
  const triples=easy?[[3,4,5],[5,12,13],[6,8,10]]:[[12,35,37],[20,21,29],[28,45,53],[33,56,65],[16,63,65]],t=triples[n(0,triples.length-1)],k=easy?1:n(1,2);
  q.a=t[0]*k;q.b=t[1]*k;q.answer=t[2]*k;q.opts=[q.answer-1,q.answer+2,q.answer,q.answer+4];q.prompt='Deux côtés de l’angle droit mesurent '+q.a+' m et '+q.b+' m. Choisis l’hypoténuse.';q.help=q.a+'² + '+q.b+'² = '+q.answer**2+' ; prends la racine carrée.';
 }else if(id==='thales'){
  const d=n(2,easy?3:7),k=n(2,easy?4:9),l=n(2,easy?4:9);q.am=k;q.ab=d*k;q.ac=d*l;q.answer=l;q.prompt='Dans ABC, M ∈ [AB], N ∈ [AC]. AM = '+k+', AB = '+q.ab+', AC = '+q.ac+'. Règle AN pour obtenir (MN) parallèle à (BC).';q.help='AN = AC × AM ÷ AB = '+l+'.';
 }else if(id==='decimaux'){
  q.start=n(0,easy?5:12);q.step=easy?.1:.01;q.answer=+(q.start+n(1,9)*q.step).toFixed(2);q.prompt='Place le vaisseau sur '+q.answer.toLocaleString('fr-FR')+'.';q.help='Chaque graduation vaut '+q.step.toLocaleString('fr-FR')+'.';
 }else if(id==='fractions'){
  const d=n(easy?2:3,easy?4:8),m=n(2,easy?3:Math.floor(36/d)),a=easy?1:n(2,Math.max(2,d-1));q.total=d*m;q.answer=a*m;q.prompt='Charge '+a+'/'+d+' des '+q.total+' caisses.';q.help=q.total+' ÷ '+d+' × '+a+' = '+q.answer+' caisses.';
 }else if(id==='scratch'){
  const v=variantQuestion(id,stage,0,base,rng);
  if(easy){v.walls=v.walls.slice(0,1);v.help='Repère la destination et évite le mur. Commence par quelques instructions.';}
  return {...v,name:q.name};
 }
 return q;
}
