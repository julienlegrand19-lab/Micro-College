import {selectFresh,normalizedText} from '../shared/replay-fresh.mjs';
// R02: all twenty pyramid exercises, with stable skill and question keys.
export function pyramidVariant(id,index,base,rng=Math.random){
 const n=(lo,hi)=>lo+Math.floor(rng()*(hi-lo+1)),a=n(3,19),b=n(2,15),h=3*n(2,9),k=n(2,9),d=n(2,8),fr=x=>String(x).replace('.',',');
 const q=(text,answer,unit,help)=>({...base,text,answer,unit,help,explain:help});
 if(id==='atelier'){
  if(index===0||index===1)return q('Une base carrée a un côté de '+a+' m. Calcule son aire.',a*a,'m²',a+' × '+a+' = '+a*a+'.');
  if(index===2)return q('Une base rectangulaire mesure '+a+' m sur '+b+' m. Calcule son aire.',a*b,'m²',a+' × '+b+' = '+a*b+'.');
  if(index===3)return q('Une base triangulaire a une base de '+(2*a)+' m et une hauteur de '+b+' m. Calcule son aire.',a*b,'m²',2*a+' × '+b+' ÷ 2 = '+a*b+'.');
  return q('La base carrée a une aire de '+a*a+' m². Quelle est la longueur de son côté ?',a,'m',a+'² = '+a*a+'.');
 }
 if(id==='rive'){
  if(index===0)return q('Une pyramide a une base rectangulaire de '+a+' m sur '+b+' m et une hauteur de '+h+' m. Calcule son volume.',a*b*h/3,'m³',a+' × '+b+' × '+h+' ÷ 3 = '+a*b*h/3+'.');
  if(index===1)return q('Une pyramide a une aire de base de '+a*b+' m² et une hauteur de '+h+' m. Calcule son volume.',a*b*h/3,'m³',a*b+' × '+h+' ÷ 3 = '+a*b*h/3+'.');
  if(index===2)return q('La base carrée mesure '+a+' m de côté et la hauteur vaut '+h+' m. Calcule le volume.',a*a*h/3,'m³',a+'² × '+h+' ÷ 3 = '+a*a*h/3+'.');
  if(index===3)return q('La base triangulaire a une aire de '+a*b+' m². La hauteur de la pyramide vaut '+h+' m. Calcule le volume.',a*b*h/3,'m³',a*b+' × '+h+' ÷ 3 = '+a*b*h/3+'.');
  const z=3*k/2;return q('Un monument pyramidal a une base rectangulaire de '+(2*a)+' m sur '+b+' m et une hauteur de '+fr(z)+' m. Calcule son volume.',a*b*k,'m³',2*a+' × '+b+' × '+fr(z)+' ÷ 3 = '+a*b*k+'.');
 }
 if(id==='scribe'){
  if(index===0||index===1)return q('Une pyramide a un volume de '+a*b*k+' m³ et une aire de base de '+a*b+' m². Calcule sa hauteur.',3*k,'m',a*b*k+' × 3 ÷ '+a*b+' = '+3*k+'.');
  if(index===2)return q('Le volume vaut '+a*b*k+' m³ et la hauteur '+3*k+' m. Calcule l’aire de base.',a*b,'m²',a*b*k+' × 3 ÷ '+3*k+' = '+a*b+'.');
  if(index===3)return q('Une pyramide de base carrée de côté '+a+' m a un volume de '+a*a*k+' m³. Calcule sa hauteur.',3*k,'m',a*a*k+' × 3 ÷ '+a*a+' = '+3*k+'.');
  return q('Une pyramide de hauteur '+h+' m a un volume de '+a*a*h/3+' m³. Sa base est un carré. Calcule son côté.',a,'m','Aire = '+a*a+' m² ; '+a+'² = '+a*a+'.');
 }
 if(index===0)return q('Une pyramide a une base carrée de côté '+a+' m et une hauteur de '+h+' m. Quel est son volume en litres ? (1 m³ = 1 000 L)',a*a*h/3*1000,'L',a+'² × '+h+' ÷ 3 × 1 000 = '+a*a*h/3*1000+'.');
 if(index===1){const z=a+k/10;return q('Convertis '+fr(z)+' m³ en litres.',a*1000+k*100,'L','Multiplie par 1 000.');}
 if(index===2){const z=a*1000+b*100;return q('Convertis '+z+' cm³ en litres. Rappel : 1 L = 1 000 cm³.',z/1000,'L','Divise par 1 000.');}
 if(index===3)return q('Une pyramide a une aire de base de '+a*b+' dm² et une hauteur de '+h+' dm. Calcule son volume en litres (1 dm³ = 1 L).',a*b*h/3,'L',a*b+' × '+h+' ÷ 3 = '+a*b*h/3+' dm³.');
 return q(d+' pyramides identiques de base carrée de côté '+a+' m et de hauteur '+h+' m sont construites. Quel est leur volume total en litres ?',d*a*a*h/3*1000,'L',d+' × ('+a+'² × '+h+' ÷ 3) × 1 000.');
}
export function pyramidSeries(missions,questionBank,history=[],rng=Math.random){
 const used=[],seen=history.slice(-8).flatMap(x=>Object.values(x.generated||{}).flat().map(q=>normalizedText(q.text)));
 return Object.fromEntries(missions.map(m=>[m.id,questionBank(m).map((base,i)=>{
  const result=selectFresh(()=>pyramidVariant(m.id,i,base,rng),q=>normalizedText(q.text),[...seen,normalizedText(base.text)],used,64);
  used.push(result.key);return result.question;
 })]));
}
