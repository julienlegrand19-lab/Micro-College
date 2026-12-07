/* R06 — practice variants for the geometry and signed-number adventures.
 * Same learning target at all three levels; no scored exercise is changed. */
import {makePractice} from './edition.mjs';
export function miniTraining(kind,id,level,rng=Math.random){
 if(level===2)return makePractice(kind,id,rng);
 const easy=level===1,n=(lo,hi)=>lo+Math.floor(rng()*(hi-lo+1)),a=n(2,easy?5:12),b=n(2,easy?5:12),k=n(2,easy?4:8),h=3*k;
 const f=v=>String(v).replace('-', '−').replace('.',','),q=(text,answer,unit,explain)=>({text,answer,unit,explain});
 if(kind==='pyramides'){
  if(id==='atelier')return easy?q('Une base carrée a un côté de '+a+' m. Calcule son aire.',a*a,'m²','Aire = côté × côté = '+a+' × '+a+' = '+a*a+'.'):q('Une base triangulaire a une base de '+(2*a+1)+' m et une hauteur de '+b+' m. Calcule son aire.',(2*a+1)*b/2,'m²','Aire = base × hauteur ÷ 2 = '+f((2*a+1)*b/2)+'.');
  if(id==='rive')return easy?q('L’aire de base d’une pyramide est '+a*b+' m² et sa hauteur '+h+' m. Calcule son volume.',a*b*k,'m³','V = aire de base × hauteur ÷ 3 = '+a*b*k+'.'):q('Une pyramide a une base triangulaire de base '+(2*a+1)+' m et de hauteur '+b+' m. La hauteur de la pyramide est '+h+' m. Calcule son volume.',(2*a+1)*b*k/2,'m³','Aire de base = '+f((2*a+1)*b/2)+' m² ; multiplie par '+h+' puis divise par 3.');
  if(id==='scribe')return easy?q('Une pyramide a pour volume '+a*k+' m³ et aire de base '+a+' m². Calcule sa hauteur.',h,'m','h = 3V ÷ aire de base = '+h+'.'):q('Une pyramide de base carrée a un volume de '+a*a*k+' m³ et une hauteur de '+h+' m. Calcule le côté de sa base.',a,'m','Aire de base = 3V ÷ h = '+a*a+' m² ; côté = '+a+' m.');
  return easy?q('Le volume d’une pyramide est '+a+' m³. Convertis-le en litres (1 m³ = 1 000 L).',a*1000,'L','Multiplie par 1 000.'):q('Deux pyramides identiques ont chacune une base rectangulaire de '+a+' m sur '+b+' m et une hauteur de '+h+' m. Elles sont remplies à moitié. Quel volume total contiennent-elles en litres ?',a*b*k*1000,'L','Le volume d’une pyramide est '+a*b*k+' m³. Deux moitiés donnent un volume entier. Multiplie par 1 000.');
 }
 if(id==='boutique')return easy?q('Calcule '+a+' − '+b+'.',a-b,'','Compare les deux nombres : '+f(a-b)+'.'):q('Calcule (−'+a+') − (−'+b+') + (−'+k+') − '+h+'.',-a+b-k-h,'','Soustraire un négatif revient à ajouter son opposé. Résultat : '+f(-a+b-k-h)+'.');
 if(id==='forge')return easy?q('Calcule (−'+a+') × '+b+'.',-a*b,'','Signes contraires : résultat négatif.'):q('Calcule '+a+' − (−'+b+') × '+k+' + (−'+h+').',a+b*k-h,'','Effectue le produit en premier : −'+b*k+'.');
 if(id==='foret')return easy?q('Calcule (−'+a*b+') ÷ '+a+'.',-b,'','Signes contraires : résultat négatif.'):q('Calcule '+a*b*k+' ÷ (−'+a+' × '+b+') − (−'+h+').',h-k,'','Le diviseur vaut −'+a*b+' ; le quotient −'+k+'.');
 if(id==='laboratoire')return easy?q('Choisis −'+a+', ajoute '+b+', puis multiplie par '+k+'. Résultat ?',(-a+b)*k,'','Effectue les étapes dans l’ordre.'):q('Un programme retire '+b+' au nombre choisi, multiplie par −'+k+' puis ajoute '+h+'. Il donne '+f(-(a-b)*k+h)+'. Quel nombre a été choisi ?',a,'','Remonte les étapes : retire '+h+', divise par −'+k+' puis ajoute '+b+'.');
 if(id==='golem')return easy?q('Calcule '+a+' + (−'+b+') × '+k+'.',a-b*k,'','La multiplication est prioritaire.'):q('Calcule (−'+a+') × ('+b+' − '+(b+k)+') + (−'+b*h+') ÷ '+b+'.',a*k-h,'','Parenthèse : −'+k+' ; produit : '+a*k+' ; quotient : −'+h+'.');
 return easy?q('Calcule l’opposé de −'+a+'.',a,'','L’opposé a le signe contraire.'):q('Calcule −('+a+' − '+(a+b)+') × (−'+k+') − (−'+h+').',h-b*k,'','La parenthèse vaut −'+b+' ; son opposé vaut '+b+'.');
}
