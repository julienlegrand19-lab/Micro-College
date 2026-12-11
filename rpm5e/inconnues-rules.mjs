import {rng,accepts,newRun,score,competencies,restore as restoreSoleane} from './rules.mjs';
export {newRun,score,competencies};
export const stations=Object.freeze([
{id:'machine',name:'Manufacture des formules',keeper:'Élia',x:205,y:395,intro:'Les machines ont perdu leurs instructions. Traduis les programmes de calcul et retrouve leurs résultats.'},
{id:'scriptorium',name:'Scriptorium des identités',keeper:'Nadir',x:470,y:365,intro:'Les plans anciens contiennent des expressions équivalentes. Réduis-les, développe-les et distingue les preuves des conjectures.'},
{id:'balance',name:'Sanctuaire de l’équilibre',keeper:'Ariane',x:758,y:348,intro:'Le sceau est protégé par des balances. Isole l’inconnue en conservant l’égalité des deux membres.'}
]);
const int=(r,a,b)=>a+Math.floor(r()*(b-a+1));
const num=(prompt,answer,hint,why,skills,extra={})=>({type:'number',prompt,answer,hint,why,skills,...extra});
const linear=(a,b)=>a+'x'+(b?' + '+b:'');
function choice(r,prompt,correct,wrong,hint,why,skills,extra={}){
 const options=[correct,...wrong].map((text,i)=>({id:String(i),text}));
 for(let i=options.length-1;i>0;i--){const j=int(r,0,i);[options[i],options[j]]=[options[j],options[i]];}
 return {type:'choice',prompt,options,answer:'0',hint,why,skills,...extra};
}
export function question(station,i,seed){
 if(!stations[station]||!Number.isInteger(i)||i<0||i>4)throw Error('Étape inconnue');
 let mixed=(seed^Math.imul(i+1,0x9e3779b9)^Math.imul(station+41,0x85ebca6b))>>>0;
 mixed=Math.imul(mixed^(mixed>>>16),0x7feb352d);mixed=Math.imul(mixed^(mixed>>>15),0x846ca68b);
 const r=rng((mixed^(mixed>>>16))>>>0),a=int(r,2,6),b=int(r,2,7),c=int(r,2,5),x=int(r,1,9);
 if(station===0){
 if(i===0)return choice(r,'La machine multiplie x par '+a+', puis ajoute '+b+'. Quelle expression traduit ce programme ?',linear(a,b),[a+'(x + '+b+')',linear(b,a+b),a+'x − '+b],'Respecte l’ordre des opérations.','Multiplier puis ajouter donne '+linear(a,b)+'.',['MO','RE'],{machine:{a,b}});
 if(i===1)return num('Calcule '+linear(a,b)+' pour x = '+x+'.',a*x+b,'Remplace x par '+x+', puis effectue la multiplication.',a+' × '+x+' + '+b+' = '+(a*x+b)+'.',['CA','RE'],{machine:{a,b}});
 if(i===2)return choice(r,'Quelle est la nature de l’expression '+a+'(x + '+b+') ?','Un produit',['Une somme','Une différence','Un quotient'],'Regarde la dernière opération effectuée.','La dernière opération est une multiplication.',['RA','RE']);
 if(i===3)return num('Chaque coffre contient x pièces. Il y a '+a+' coffres et '+b+' pièces isolées. Pour x = '+x+', combien de pièces ?',a*x+b,'Traduis la situation par '+linear(a,b)+'.',a+' × '+x+' + '+b+' = '+(a*x+b)+'.',['MO','CA']);
 return choice(r,'Quel programme correspond à '+a+'(x + '+b+') ?','Ajouter '+b+' puis multiplier par '+a,['Multiplier par '+a+' puis ajouter '+b,'Soustraire '+b+' puis multiplier par '+a,'Ajouter '+a+' puis multiplier par '+(b+1)],'Commence par les parenthèses.','On calcule d’abord x + '+b+', puis on multiplie.',['RE','RA']);
 }
 if(station===1){
 if(i===0)return choice(r,'Réduis '+a+'x + '+b+'x + '+c+'.',linear(a+b,c),[linear(a+b+1,c),linear(a+b,c+1),linear(a+b+c,0)],'Additionne les coefficients des termes en x.','('+a+' + '+b+')x + '+c+' = '+linear(a+b,c)+'.',['CA','RA']);
 if(i===1)return choice(r,'Développe '+a+'(x + '+b+').',linear(a,a*b),[linear(a,b),linear(a*b,b),linear(a+1,a*b)],'Multiplie chacun des termes entre parenthèses par '+a+'.',a+' × x + '+a+' × '+b+' = '+linear(a,a*b)+'.',['CA','RA']);
 if(i===2)return choice(r,'Quelle justification prouve que '+a+'(x + '+b+') = '+linear(a,a*b)+' pour tout x ?','La distributivité',['Un seul essai avec x = 1','Les deux expressions ont une lettre','La commutativité de l’addition'],'Un exemple ne suffit pas pour prouver une égalité générale.','La distributivité établit l’égalité pour toute valeur de x.',['RA','CO']);
 if(i===3)return choice(r,'On affirme que x + '+a+' = '+a+'x pour tout x. Quel contre-exemple convient ?','x = 0',['Les deux expressions contiennent x','Elles sont toujours égales','On ne peut jamais tester une valeur'],'Cherche une valeur pour laquelle les résultats diffèrent.','Pour x = 0, le membre gauche vaut '+a+' et le membre droit vaut 0.',['CH','RA']);
 return choice(r,'Quelle expression est égale à '+a+'x + '+(a*b)+' pour tout x ?',a+'(x + '+b+')',[a+'(x + '+(b+1)+')',(a+1)+'(x + '+b+')',a+'(x − '+b+')'],'Identifie le facteur commun.','En développant '+a+'(x + '+b+'), on retrouve '+linear(a,a*b)+'.',['RA','CA']);
 }
 const mult=i===1||i===3,sol=i===4?0:x,k=mult?a:1,offset=mult?0:b,total=k*sol+offset;
 const equation=(mult?a+'x':'x + '+b)+' = '+total;
 return num(i===2?'Un coffre et '+b+' pièces pèsent ensemble '+total+' unités. Quelle est la masse du coffre ?':i===3?'On partage '+total+' pièces en '+a+' lots identiques. Combien par lot ?':'Résous '+equation+'.',sol,mult?'Divise les deux membres par '+a+'.':'Soustrais '+b+' aux deux membres.',mult?'x = '+total+' ÷ '+a+' = '+sol+'.':'x = '+total+' − '+b+' = '+sol+'.',['MO','RA','CA'],{balance:{k,offset,total}});
}
export function current(s){return s.done?null:question(s.station,s.index,s.seed);}
export function answer(s,value){if(s.done)return {state:s,ok:false};const q=current(s),ok=accepts(q,value),next={...s,first:[...s.first]};if(!s.attempted)next.first.push({station:s.station,index:s.index,correct:ok,skills:q.skills});next.attempted=true;if(ok){next.index++;next.attempted=false;if(next.index===5){next.index=0;next.station++;next.done=next.station===3;}}return {state:next,ok,why:q.why};}
export function restore(raw){const s=restoreSoleane(raw);return s?{...s,first:s.first.map((x,i)=>({...x,skills:question(Math.floor(i/5),i%5,s.seed).skills}))}:null;}
