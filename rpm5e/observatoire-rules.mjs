import {rng,accepts,newRun,score,competencies,restore as restoreSoleane} from './rules.mjs';
export {newRun,score,competencies};
export const stations=Object.freeze([
{id:'archive',name:'Archives des relevés',keeper:'Cléo',x:205,y:395,intro:'Les registres des expéditions ont été mélangés. Reconstitue les effectifs et les fréquences.'},
{id:'charts',name:'Galerie des graphiques',keeper:'Milo',x:470,y:365,intro:'Les instruments de mesure sont désaccordés. Lis les graphiques et calcule les moyennes.'},
{id:'chance',name:'Dôme du hasard',keeper:'Sofia',x:758,y:348,intro:'Les machines du hasard sont arrêtées. Expérimente avec des dés et des roues, puis calcule les probabilités exactes.'}
]);
const int=(r,a,b)=>a+Math.floor(r()*(b-a+1));
export const sum=xs=>xs.reduce((a,b)=>a+b,0);
export const mean=xs=>sum(xs)/xs.length;
export function frequency(count,total){return count/total;}
const num=(prompt,answer,hint,why,skills,extra={})=>({type:'number',prompt,answer,hint,why,skills,...extra});
function choice(r,prompt,correct,wrong,hint,why,skills,extra={}){
 const options=[correct,...wrong].map((text,i)=>({id:String(i),text}));for(let i=options.length-1;i>0;i--){const j=int(r,0,i);[options[i],options[j]]=[options[j],options[i]];}return {type:'choice',prompt,options,answer:'0',hint,why,skills,...extra};
}
function frac(prompt,n,d,hint,why,skills,experiment){return {type:'fraction',prompt,answer:n+'/'+d,target:[n,d],hint,why,skills,experiment};}
export function question(station,i,seed){
 if(!stations[station]||!Number.isInteger(i)||i<0||i>4)throw Error('Étape inconnue');
 let mixed=(seed^Math.imul(i+1,0x9e3779b9)^Math.imul(station+71,0x85ebca6b))>>>0;mixed=Math.imul(mixed^(mixed>>>16),0x7feb352d);mixed=Math.imul(mixed^(mixed>>>15),0x846ca68b);
 const r=rng((mixed^(mixed>>>16))>>>0),a=int(r,2,8),b=int(r,2,8),c=int(r,2,8),d=30-a-b-c;
 const data={labels:['Nord','Sud','Est','Ouest'],counts:[a,b,c,d],mode:'table'};
 if(station===0){
 if(i===0)return num('Combien d’expéditions figurent dans ce relevé ?',30,'Additionne tous les effectifs.',a+' + '+b+' + '+c+' + '+d+' = 30.',['RE','CA'],{data});
 if(i===1)return num('Quel est l’effectif des expéditions vers le Sud ?',b,'Lis la ligne Sud du tableau.','L’effectif demandé est '+b+'.',['RE'],{data});
 if(i===2){const n=int(r,1,19);return num('Sur 20 relevés, '+n+' concernent le Nord. Donne leur fréquence en pourcentage.',5*n,'Fréquence = effectif ÷ effectif total. Multiplie par 100.',n+' ÷ 20 × 100 = '+5*n+' %.',['CA','MO'],{data:{labels:['Nord','Autres'],counts:[n,20-n],mode:'table'}});}
 if(i===3)return frac('Quelle fraction des 30 expéditions part vers l’Est ?',c,30,'Divise l’effectif de la catégorie par l’effectif total.',c+'/30.',['RE','CA'],nullWithData(data));
 return num('Le registre annonce 30 expéditions. Retrouve l’effectif manquant pour Ouest.',d,'Soustrais la somme des effectifs connus à 30.','30 − '+(a+b+c)+' = '+d+'.',['CA','RA'],{data:{...data,missing:3}});
 }
 if(station===1){
 if(i===0)return num('Lis l’effectif de la catégorie Est sur le diagramme.',c,'Lis la hauteur de la barre Est.','La barre Est atteint '+c+'.',['RE'],{data:{...data,mode:'bar'}});
 if(i===1)return num('Combien d’expéditions sont parties vers Nord ou Sud ?',a+b,'Additionne les deux effectifs.',a+' + '+b+' = '+(a+b)+'.',['RE','CA'],{data:{...data,mode:'bar'}});
 const m=int(r,4,12),delta=int(r,1,3),values=[m-delta,m,m+delta,m+2,m-2];
 if(i===2)return num('Calcule la moyenne des cinq mesures.',m,'Additionne les cinq valeurs puis divise par 5.',sum(values)+' ÷ 5 = '+m+'.',['CA'],{data:{labels:['1','2','3','4','5'],counts:values,mode:'bar'}});
 if(i===3)return num('Quelle est la moyenne des trois mesures '+a+', '+b+' et '+c+' ? Donne le résultat arrondi au dixième.',Math.round((a+b+c)/3*10)/10,'Divise la somme par 3 puis arrondis au dixième.','('+a+' + '+b+' + '+c+') ÷ 3 ≈ '+String(Math.round((a+b+c)/3*10)/10).replace('.',',')+'.',['CA','RA']);
 return num('Quatre notes ont une moyenne de '+m+'. Quelle est leur somme ?',4*m,'Somme = moyenne × effectif.','4 × '+m+' = '+4*m+'.',['MO','CA']);
 }
 const die={kind:'die',labels:['1','2','3','4','5','6'],weights:[1,1,1,1,1,1]};
 const red=int(r,1,5),wheel={kind:'wheel',labels:['Ambre','Azur'],weights:[red,8-red]};
 if(i===0)return frac('Avec un dé équilibré à six faces, quelle est la probabilité d’obtenir un 6 ?',1,6,'Une seule issue favorable parmi six équiprobables.','P(6) = 1/6.',['RA','CA'],die);
 if(i===1)return frac('Avec ce dé équilibré, quelle est la probabilité d’obtenir un nombre pair ?',3,6,'Les issues favorables sont 2, 4 et 6.','P(pair) = 3/6 = 1/2.',['RA','CA'],die);
 if(i===2)return frac('La roue possède 8 secteurs égaux, dont '+red+' ambre. Quelle est la probabilité de tomber sur ambre ?',red,8,'Compte les secteurs favorables parmi les 8 secteurs égaux.',red+'/8.',['RE','CA'],wheel);
 if(i===3)return choice(r,'Après 20 lancers, le 6 est apparu 5 fois. Peut-on en déduire que la probabilité exacte du 6 vaut 1/4 ?','Non, c’est une fréquence observée.',['Oui, toujours.','Oui, le dé a nécessairement quatre faces.'],'Distingue fréquence expérimentale et probabilité théorique.','La fréquence observée est 5/20, mais la probabilité théorique du dé équilibré reste 1/6.',['RA','CO'],{experiment:die});
 return frac('Sur cette roue, quelle est la probabilité de ne pas obtenir ambre ?',8-red,8,'Compte les secteurs azur, ou soustrais la probabilité d’ambre à 1.', '(8 − '+red+')/8 = '+(8-red)+'/8.',['RA','CA'],wheel);
}
function nullWithData(data){return {kind:'data',data};}
export function check(q,value){
 if(q.type==='fraction'){const m=String(value??'').trim().match(/^([+]?\d{1,7})\s*\/\s*(\d{1,7})$/);return !!m&&Number(m[2])>0&&Number(m[1])*q.target[1]===Number(m[2])*q.target[0];}
 return accepts(q,value);
}
export function current(s){return s.done?null:question(s.station,s.index,s.seed);}
export function answer(s,value){if(s.done)return {state:s,ok:false};const q=current(s),ok=check(q,value),next={...s,first:[...s.first]};if(!s.attempted)next.first.push({station:s.station,index:s.index,correct:ok,skills:q.skills});next.attempted=true;if(ok){next.index++;next.attempted=false;if(next.index===5){next.index=0;next.station++;next.done=next.station===3;}}return {state:next,ok,why:q.why};}
export function restore(raw){const s=restoreSoleane(raw);return s?{...s,first:s.first.map((x,i)=>({...x,skills:question(Math.floor(i/5),i%5,s.seed).skills}))}:null;}
