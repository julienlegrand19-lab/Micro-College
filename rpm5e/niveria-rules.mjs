// Nivéria: all generated quantities are integer half-units internally.
import {rng,accepts,newRun,score,competencies,restore as restoreSoleane} from './rules.mjs';
export {newRun,score,competencies};
export const stations=Object.freeze([
 {id:'refuge',name:'Refuge du zéro',keeper:'Ysée',x:205,y:398,intro:'Les repères de la station ont disparu sous la neige. Retrouve les températures, les opposés et les distances au zéro.'},
 {id:'ascenseur',name:'Ascenseur des crêtes',keeper:'Boran',x:470,y:365,intro:'La cabine doit franchir les niveaux au-dessus et au-dessous du repère zéro. Rétablis ses cinq trajets.'},
 {id:'grotte',name:'Grotte du cristal',keeper:'Maëlys',x:758,y:344,intro:'Le cristal de Nivéria répond aux variations signées. Calcule les dernières différences pour rallumer le phare.'}
]);
const int=(r,a,b)=>a+Math.floor(r()*(b-a+1));
const fr=n=>String(n/2).replace('-', '−').replace('.',',');
const signed=n=>n>0?'+'+fr(n):fr(n);
const q=(prompt,t,hint,why,skills,from=null)=>({type:'number',prompt,answer:t/2,hint,why,skills,relative:{from,unit:'',step:.5,min:-25,max:25}});
function choice(prompt,a,b,r){
 const options=[{id:'lt',text:'<'},{id:'eq',text:'='},{id:'gt',text:'>'}];
 const answer=a<b?'lt':a>b?'gt':'eq';
 return {type:'choice',prompt,answer,options,hint:'Sur la droite graduée, le nombre le plus à gauche est le plus petit.',why:fr(a)+' '+options.find(o=>o.id===answer).text+' '+fr(b)+'.',skills:['RE','RA']};
}
export function question(station,i,seed){
 if(!stations[station]||!Number.isInteger(i)||i<0||i>4)throw Error('Étape inconnue');
 const r=rng((seed^Math.imul(i+1,0x9e3779b9)^Math.imul(station+11,0x85ebca6b))>>>0);
 const a=int(r,1,16),b=int(r,1,14),x=int(r,-16,16),y=int(r,-14,14);
 if(station===0){
  if(i===0)return q('Place sur le thermomètre la température '+fr(-a)+' °C.',-a,'Une température négative est sous zéro.','Le repère '+fr(-a)+' est sous zéro.',['RE'],null);
  if(i===1)return choice('Compare les deux températures : '+fr(-a)+' °C … '+fr(-b)+' °C.',-a,-b,r);
  if(i===2)return q('Quel est l’opposé de '+signed(x||a)+' ?',-(x||a),'Deux nombres opposés sont à égale distance de zéro, de part et d’autre.','L’opposé est '+signed(-(x||a))+'.',['RE','RA']);
  if(i===3)return q('Quelle est la distance à zéro de '+fr(-a)+' ?',a,'Une distance est positive ou nulle.','La distance à zéro est '+fr(a)+'.',['RE','CA']);
  return choice('Compare '+fr(x)+' et '+fr(y)+' : '+fr(x)+' … '+fr(y)+'.',x,y,r);
 }
 if(station===1){
  const starts=[-a,a,-a,a,x],deltas=[b,-b,-b,b,y],s=starts[i],d=deltas[i],end=s+d;
  return q('La cabine est au niveau '+signed(s)+'. Elle '+(d===0?'reste immobile. Elle ne se déplace pas':(d<0?'descend de ':'monte de ')+fr(Math.abs(d))+' unités')+'. À quel niveau arrive-t-elle ?',end,'Pars du niveau initial. Ajoute la variation signée.',fr(s)+' + ('+signed(d)+') = '+fr(end)+'.',['MO','CA'],s/2);
 }
 if(i===0)return q('Calcule '+fr(x)+' − ('+fr(-b)+').',x+b,'Soustraire un nombre revient à ajouter son opposé.',fr(x)+' + '+fr(b)+' = '+fr(x+b)+'.',['CA'],x/2);
 if(i===1)return q('Calcule '+fr(-a)+' − ('+fr(b)+').',-a-b,'Soustrais la quantité positive en te déplaçant vers les nombres plus petits.',fr(-a)+' − '+fr(b)+' = '+fr(-a-b)+'.',['CA'],-a/2);
 if(i===2)return q('La température passe de '+fr(-a)+' °C à '+fr(b)+' °C. Calcule la variation finale moins initiale.',a+b,'Variation = température finale − température initiale.',fr(b)+' − ('+fr(-a)+') = '+fr(a+b)+'.',['MO','CA']);
 if(i===3)return q('Calcule ('+fr(x)+' + ('+fr(y)+')) − ('+fr(-a)+').',x+y+a,'Calcule la somme entre parenthèses, puis ajoute l’opposé du terme soustrait.',fr(x+y)+' + '+fr(a)+' = '+fr(x+y+a)+'.',['RA','CA'],null);
 return q('Un cristal est au niveau '+fr(-a)+'. La plateforme doit atteindre '+fr(b)+'. Quelle variation signée doit-on programmer ?',a+b,'Le déplacement vaut niveau final moins niveau initial.',fr(b)+' − ('+fr(-a)+') = '+fr(a+b)+'.',['MO','CA']);
}
export function current(s){return s.done?null:question(s.station,s.index,s.seed);}
export function answer(s,value){
 if(s.done)return {state:s,ok:false};
 const q=current(s),ok=accepts(q,value),next={...s,first:[...s.first]};
 if(!s.attempted)next.first.push({station:s.station,index:s.index,correct:ok,skills:q.skills});
 next.attempted=true;if(ok){next.index++;next.attempted=false;if(next.index===5){next.index=0;next.station++;next.done=next.station===3;}}
 return {state:next,ok,why:q.why};
}
export function restore(raw){const s=restoreSoleane(raw);return s?{...s,first:s.first.map((x,i)=>({...x,skills:question(Math.floor(i/5),i%5,s.seed).skills}))}:null;}
