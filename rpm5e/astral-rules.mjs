import {rng,accepts,newRun,score,competencies,restore as restoreSoleane} from './rules.mjs';
export {newRun,score,competencies};
export const stations=Object.freeze([
{id:'square',name:'Jardin des étoiles',keeper:'Sélène',x:205,y:395,intro:'Les étoiles doivent former des carrés parfaits. Rétablis les matrices lumineuses.'},
{id:'cube',name:'Chambre des volumes',keeper:'Orion',x:470,y:365,intro:'Les cristaux d’énergie se rangent en couches cubiques. Reconstruis les réserves.'},
{id:'orbit',name:'Observatoire des formules',keeper:'Astra',x:758,y:348,intro:'Le grand télescope attend les bons paramètres. Calcule les expressions pour rallumer la constellation.'}
]);
const int=(r,a,b)=>a+Math.floor(r()*(b-a+1));
export const power=(n,e)=>n**e;
const num=(prompt,answer,hint,why,skills,construction=null)=>({type:'number',prompt,answer,hint,why,skills,construction});
export function question(station,i,seed){
 if(!stations[station]||!Number.isInteger(i)||i<0||i>4)throw Error('Étape inconnue');
 // Avalanche the seed before the LCG so nearby seeds cover the whole square table.
 let mixed=(seed^Math.imul(i+1,0x9e3779b9)^Math.imul(station+31,0x85ebca6b))>>>0;
 mixed=Math.imul(mixed^(mixed>>>16),0x7feb352d);mixed=Math.imul(mixed^(mixed>>>15),0x846ca68b);
 const r=rng((mixed^(mixed>>>16))>>>0);
 const n=int(r,0,12),a=int(r,2,8),b=int(r,2,5);
 if(station===0){
  if(i===0)return num('Calcule '+n+'².',power(n,2),'Un carré est le produit de deux facteurs égaux.',n+'² = '+n+' × '+n+' = '+power(n,2)+'.',['CA'],{mode:'inspect',side:n,dimension:2});
  if(i===1)return num('Construis un carré de '+a*a+' étoiles. Combien d’étoiles sur chaque côté ?',a,'Cherche un entier dont le carré est le nombre demandé.',a+' × '+a+' = '+a*a+'.',['RE','RA'],{mode:'build',dimension:2,max:12});
  if(i===2){const m=int(r,9,12);return num('Calcule mentalement '+m+'².',m*m,'Multiplie le nombre par lui-même.',m+'² = '+m+' × '+m+' = '+m*m+'.',['CA']);}
  if(i===3)return num('Une mosaïque carrée comporte '+a+' rangées de '+a+' étoiles. Combien d’étoiles ?',a*a,'Utilise le carré de la longueur d’un côté.',a+'² = '+a*a+'.',['MO','CA'],{mode:'inspect',side:a,dimension:2});
  return num('Calcule '+n+'² + '+b+'.',n*n+b,'Calcule le carré avant l’addition.',n*n+' + '+b+' = '+(n*n+b)+'.',['CA']);
 }
 if(station===1){
  if(i===0){const m=int(r,0,5);return num('Calcule '+m+'³.',m**3,'Un cube est le produit de trois facteurs égaux.',m+'³ = '+m+' × '+m+' × '+m+' = '+m**3+'.',['CA'],{mode:'inspect',side:m,dimension:3});}
  if(i===1)return num('Construis un cube de '+b**3+' cristaux. Combien de cristaux sur une arête ?',b,'Cherche un entier dont le cube est la quantité demandée.',b+' × '+b+' × '+b+' = '+b**3+'.',['RE','RA'],{mode:'build',dimension:3,max:10});
  if(i===2)return num('Calcule 10³.',1000,'Multiplie 10 par 10, puis encore par 10.','10³ = 10 × 10 × 10 = 1 000.',['CA'],{mode:'inspect',side:10,dimension:3});
  if(i===3)return num('Une réserve cubique contient '+b+' couches de '+b+' rangées de '+b+' cristaux. Combien de cristaux ?',b**3,'Multiplie les trois dimensions.',b+'³ = '+b**3+'.',['MO','CA'],{mode:'inspect',side:b,dimension:3});
  return num('Calcule '+b+'³ − '+a+'.',b**3-a,'Calcule d’abord le cube.',b**3+' − '+a+' = '+(b**3-a)+'.',['CA']);
 }
 if(i===0)return num('Pour x = '+a+', calcule x² + '+b+'.',a*a+b,'Remplace x par sa valeur, puis calcule le carré.',a+'² + '+b+' = '+(a*a+b)+'.',['CA','RE']);
 if(i===1)return num('Pour x = '+b+', calcule 2 × x³.',2*b**3,'Calcule le cube avant la multiplication.', '2 × '+b**3+' = '+2*b**3+'.',['CA','RE']);
 if(i===2)return num('Calcule ('+a+' + '+b+')².',(a+b)**2,'Calcule la somme entre parenthèses avant le carré.','('+a+' + '+b+')² = '+(a+b)+'² = '+(a+b)**2+'.',['CA','RA']);
 if(i===3)return num('La formule E = 3 × n² donne l’énergie du télescope. Calcule E pour n = '+a+'.',3*a*a,'Remplace n par sa valeur dans la formule.','E = 3 × '+a*a+' = '+3*a*a+'.',['MO','CA']);
 return num('Calcule '+a+'² + '+b+'³.',a*a+b**3,'Calcule séparément le carré et le cube avant l’addition.',a*a+' + '+b**3+' = '+(a*a+b**3)+'.',['CA']);
}
export function current(s){return s.done?null:question(s.station,s.index,s.seed);}
export function answer(s,value){if(s.done)return {state:s,ok:false};const q=current(s),ok=accepts(q,value),next={...s,first:[...s.first]};if(!s.attempted)next.first.push({station:s.station,index:s.index,correct:ok,skills:q.skills});next.attempted=true;if(ok){next.index++;next.attempted=false;if(next.index===5){next.index=0;next.station++;next.done=next.station===3;}}return {state:next,ok,why:q.why};}
export function restore(raw){const s=restoreSoleane(raw);return s?{...s,first:s.first.map((x,i)=>({...x,skills:question(Math.floor(i/5),i%5,s.seed).skills}))}:null;}
