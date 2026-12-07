import {selectFresh,normalizedText} from '../shared/replay-fresh.mjs';
// R03: thirty signed-integer exercises; all answers fit the interactive station [-99,99].
export function alchemyVariant(id,i,base,rng=Math.random){
 const n=(lo,hi)=>lo+Math.floor(rng()*(hi-lo+1)),a=n(2,9),b=n(2,9),c=n(2,9),d=n(2,5),k=n(2,7);
 const f=x=>String(x).replace('-','−'),q=(text,answer,help)=>({...base,text,answer,unit:id==='forge'&&(i===0||i===3)?'°C':'',help,explain:help});
 const expr=(text,answer,help)=>q('Calcule '+text+'.',answer,help);
 if(id==='boutique'){
  if(i===0)return expr(a+' − '+(a+b)+' + '+c,c-b,'Calcule de gauche à droite : −'+b+' + '+c+' = '+f(c-b)+'.');
  if(i===1)return expr('−'+a+' + '+b,b-a,'Compare les distances à zéro.');
  if(i===2)return expr(a+' − '+(a+b)+' + '+c,c-b,'La première différence vaut −'+b+'.');
  if(i===3)return q('Le solde est de −'+a+' cristaux. On reçoit '+b+' cristaux puis on en prête '+c+'. Quel est le nouveau solde ?',-a+b-c,'−'+a+' + '+b+' − '+c+' = '+f(-a+b-c)+'.');
  return expr('−'+a+' − (−'+b+') + (−'+c+')',-a+b-c,'Soustraire un négatif revient à ajouter son opposé.');
 }
 if(id==='forge'){
  if(i===0||i===3)return q('La forge est à −'+a+' °C. Elle chauffe de '+b+' °C par minute pendant '+d+' minutes puis refroidit de '+c+' °C. Température finale ?',-a+d*b-c,'−'+a+' + '+d+' × '+b+' − '+c+' = '+f(-a+d*b-c)+'.');
  if(i===1)return expr('(−'+a+') × '+b,-a*b,'Signes contraires : résultat négatif.');
  if(i===2)return expr('−'+a+' + '+d+' × '+b,-a+d*b,'Le produit vaut '+d*b+'.');
  return expr(a+' − '+d+' × (−'+b+') + (−'+c+')',a+d*b-c,'Le produit vaut −'+d*b+'.');
 }
 if(id==='foret'){
  if(i===0||i===2)return expr((k*b)+' ÷ (−'+a+' + '+(a+b)+') − '+c,k-c,'Parenthèses : '+b+' ; quotient : '+k+'.');
  if(i===1)return expr((k*(a+b))+' ÷ ('+a+' + '+b+')',k,'Calcule d’abord '+a+' + '+b+' = '+(a+b)+'.');
  if(i===3)return expr('('+a+' − '+(a+b*d)+') ÷ (−'+d+') + '+c,b+c,'La différence vaut −'+b*d+' ; le quotient vaut '+b+'.');
  return expr((k*b*d)+' ÷ ('+b+' × (−'+d+')) − (−'+c+')',c-k,'Le diviseur vaut −'+b*d+' et le quotient vaut −'+k+'.');
 }
 if(id==='laboratoire'){
  if(i===0)return q('Choisis −'+a+', soustrais '+b+', multiplie par −'+d+', puis ajoute '+c+'. Quel est le résultat ?', (a+b)*d+c,'−'+a+' − '+b+' = −'+(a+b)+' ; multiplie puis ajoute '+c+'.');
  if(i===1)return q('Choisis '+a+', ajoute '+b+', puis multiplie le résultat par '+d+'. Quel est le résultat ?', (a+b)*d,'('+a+' + '+b+') × '+d+'.');
  if(i===2)return q('Choisis −'+a+', soustrais '+b+', puis multiplie le résultat par −'+d+'. Résultat ?', (a+b)*d,'−'+(a+b)+' × (−'+d+').');
  if(i===3)return q('Choisis '+(k*d)+', divise par −'+d+', ajoute '+b+', multiplie par '+c+'. Résultat ?', (b-k)*c,'Le quotient vaut −'+k+' ; ajoute '+b+' puis multiplie par '+c+'.');
  return q('Un programme multiplie le nombre choisi par '+d+' puis retire '+b+'. Le résultat est '+f(d*a-b)+'. Quel nombre a été choisi ?',a,'Ajoute '+b+' puis divise par '+d+'.');
 }
 if(id==='golem'){
  if(i===0)return expr('(−'+d+') × ('+a+' − '+(a+b)+') + '+k*c+' ÷ (−'+c+')',d*b-k,'La parenthèse vaut −'+b+' ; le quotient vaut −'+k+'.');
  if(i===1)return expr('(−'+d+') × ('+a+' − '+(a+b)+')',d*b,'Deux facteurs négatifs donnent un produit positif.');
  if(i===2)return expr(k*c+' ÷ (−'+c+') − '+d+' × (−'+b+')',d*b-k,'Quotient : −'+k+' ; produit : −'+d*b+'.');
  if(i===3)return expr(d+' × (−'+a+' + '+(a+b)+') − '+k*c+' ÷ (−'+c+')',d*b+k,'Parenthèse : '+b+' ; quotient : −'+k+'.');
  return expr('(−'+d+') × ('+a+' − '+(a+b)+') + (−'+k*c+') ÷ '+c+' − '+a,d*b-k-a,'Produit : '+d*b+' ; quotient : −'+k+'.');
 }
 if(i===0)return expr('−('+a+' − '+(a+b)+') × (−'+d+')',-b*d,'La parenthèse vaut −'+b+' ; son opposé vaut '+b+'.');
 if(i===1)return q('Calcule l’opposé de −'+a+'.',a,'L’opposé de −'+a+' est '+a+'.');
 if(i===2)return expr('−('+a+' − '+(a+b)+')',b,'Prends l’opposé de −'+b+'.');
 if(i===3)return expr('(−'+a+') × (−'+b+') × (−'+d+')',-a*b*d,'Trois facteurs négatifs donnent un produit négatif.');
 return expr('−('+a+' − '+(a+b)+') × (−'+d+') + '+c,-b*d+c,'L’opposé de la parenthèse vaut '+b+'.');
}
export function boundedAlchemyVariant(id,i,base,rng=Math.random){
 // Sample until the existing physical controls can express the exact answer.
 for(let j=0;j<64;j++){const q=alchemyVariant(id,i,base,rng);if(Number.isInteger(q.answer)&&Math.abs(q.answer)<=99)return q;}
 return alchemyVariant(id,i,base,()=>0);
}
export function alchemySeries(missions,questionBank,history=[],rng=Math.random){
 const used=[],seen=history.slice(-8).flatMap(x=>Object.values(x.generated||{}).flat().map(q=>normalizedText(q.text)));
 return Object.fromEntries(missions.map(m=>[m.id,questionBank(m).map((base,i)=>{
  const result=selectFresh(()=>boundedAlchemyVariant(m.id,i,base,rng),q=>normalizedText(q.text),[...seen,normalizedText(base.text)],used,64);
  used.push(result.key);return result.question;
 })]));
}
