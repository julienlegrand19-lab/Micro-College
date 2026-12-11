import {rng,accepts,newRun,score,competencies,restore as restoreSoleane} from './rules.mjs';
export {newRun,score,competencies};
export const stations=Object.freeze([
{id:'market',name:'Halle des échanges',keeper:'Inès',x:205,y:395,intro:'Les marchands ont perdu leurs tarifs. Retrouve les prix proportionnels et démasque les faux tableaux.'},
{id:'discount',name:'Comptoir des remises',keeper:'Robin',x:470,y:365,intro:'Les offres de la foire doivent être vérifiées. Calcule les pourcentages et les prix après réduction.'},
{id:'scale',name:'Capitainerie des cartes',keeper:'Dalia',x:758,y:348,intro:'Les navigateurs ont besoin de distances fiables. Utilise les échelles pour préparer leur traversée.'}
]);
const int=(r,a,b)=>a+Math.floor(r()*(b-a+1));
const fr=n=>String(n).replace('.',',');
export function cost(cents,quantity){return cents*quantity;}
export function reduction(cents,p){if(!Number.isInteger(cents)||!Number.isInteger(p)||cents<0||p<0||p>100||cents*p%100!==0)throw Error('Montant non exact au centime');return cents*p/100;}
export function realCm(cm,scale){return cm*scale;}
const num=(prompt,answer,hint,why,skills,extra={})=>({type:'number',prompt,answer,hint,why,skills,...extra});
function choice(r,prompt,correct,wrong,hint,why,skills,extra={}){
 const options=[correct,...wrong].map((text,i)=>({id:String(i),text}));for(let i=options.length-1;i>0;i--){const j=int(r,0,i);[options[i],options[j]]=[options[j],options[i]];}return {type:'choice',prompt,options,answer:'0',hint,why,skills,...extra};
}
export function question(station,i,seed){
 if(!stations[station]||!Number.isInteger(i)||i<0||i>4)throw Error('Étape inconnue');
 let mixed=(seed^Math.imul(i+1,0x9e3779b9)^Math.imul(station+81,0x85ebca6b))>>>0;mixed=Math.imul(mixed^(mixed>>>16),0x7feb352d);mixed=Math.imul(mixed^(mixed>>>15),0x846ca68b);
 const r=rng((mixed^(mixed>>>16))>>>0),c=int(r,3,18)*25,a=int(r,2,5),b=int(r,6,12),p=[5,10,15,20,25,30,40,50][int(r,0,7)],price=int(r,2,20)*500;
 if(station===0){
 const table={top:'Quantité',bottom:'Prix (€)',xs:[a,b],ys:[cost(c,a)/100,cost(c,b)/100],missing:1};
 if(i===0)return num(a+' objets coûtent '+fr(cost(c,a)/100)+' €. Quel est le prix de '+b+' objets en euros, au même tarif ?',cost(c,b)/100,'Passe par le prix d’un objet, ou utilise le coefficient de proportionnalité.',fr(c/100)+' × '+b+' = '+fr(cost(c,b)/100)+' €.',['MO','CA'],{trade:{cents:c,initial:a},table});
 if(i===1)return num('Quel est le prix d’un objet si '+a+' objets coûtent '+fr(cost(c,a)/100)+' € ?',c/100,'Divise le prix total par la quantité.',fr(cost(c,a)/100)+' ÷ '+a+' = '+fr(c/100)+' €.',['CA'],{table:{...table,xs:[a,1],ys:[cost(c,a)/100,c/100]}});
 if(i===2){const proportional=int(r,0,1)===1;return choice(r,'Ce tableau représente-t-il une situation de proportionnalité ?',proportional?'Oui':'Non',[proportional?'Non':'Oui'],'Compare les quotients des valeurs correspondantes.',proportional?'Le coefficient est identique dans les deux colonnes.':'Les quotients sont différents.',['RA','RE'],{table:{...table,ys:[cost(c,a)/100,(cost(c,b)+(proportional?0:100))/100],missing:-1}});}
 if(i===3)return num('Un sac contient '+a+' kg pour '+fr(cost(c,a)/100)+' €. Combien coûtent '+2*a+' kg au même prix par kg ?',cost(c,2*a)/100,'Double les deux grandeurs.',fr(cost(c,a)/100)+' × 2 = '+fr(cost(c,2*a)/100)+' €.',['MO','CA'],{trade:{cents:c,initial:a}});
 return num('Un article coûte '+fr(c/100)+' €. Avec '+fr(cost(c,b)/100)+' €, combien d’articles peux-tu acheter ?',b,'Divise le budget par le prix unitaire.',fr(cost(c,b)/100)+' ÷ '+fr(c/100)+' = '+b+'.',['MO','CA'],{trade:{cents:c,initial:1}});
 }
 if(station===1){
 const cut=reduction(price,p),discount={price,p};
 if(i===0)return num('Calcule '+p+' % de '+fr(price/100)+' €.',cut/100,'Multiplie le montant par le pourcentage divisé par 100.',fr(price/100)+' × '+p+' ÷ 100 = '+fr(cut/100)+' €.',['CA'],{discount});
 if(i===1)return num('Un objet coûte '+fr(price/100)+' €. Une réduction de '+p+' % est appliquée. Quel est son nouveau prix en euros ?',(price-cut)/100,'Calcule la réduction, puis soustrais-la au prix initial.',fr(price/100)+' − '+fr(cut/100)+' = '+fr((price-cut)/100)+' €.',['MO','CA'],{discount});
 if(i===2)return num('Sur 100 marchandises, '+p+' sont endommagées. Quel pourcentage cela représente-t-il ?',p,'Un pourcentage représente une proportion sur 100.',p+' sur 100 = '+p+' %.',['RE','CA'],{percent:{p}});
 if(i===3)return num('Sur '+(a*100)+' objets, '+(a*p)+' sont vendus. Quel pourcentage des objets est vendu ?',p,'Divise la partie par le total et multiplie par 100.',a*p+' ÷ '+a*100+' × 100 = '+p+' %.',['MO','CA']);
 return num('Un prix de '+fr(price/100)+' € augmente de '+p+' %. Calcule le nouveau prix en euros.',(price+cut)/100,'Ajoute le montant de l’augmentation.',fr(price/100)+' + '+fr(cut/100)+' = '+fr((price+cut)/100)+' €.',['MO','CA']);
 }
 const scale=[1000,2000,5000,10000,25000,50000][int(r,0,5)],cm=a,meters=realCm(cm,scale)/100,map={scale,cm};
 if(i===0)return num('Sur un plan à l’échelle 1 : '+scale+', une route mesure '+cm+' cm. Quelle est sa longueur réelle en mètres ?',meters,'Multiplie par le dénominateur de l’échelle, puis convertis les cm en m.',cm+' × '+scale+' ÷ 100 = '+meters+' m.',['MO','CA'],{route:map});
 if(i===1)return num('À l’échelle 1 : '+scale+', une distance réelle de '+meters+' m correspond à combien de centimètres sur la carte ?',cm,'Convertis en centimètres, puis divise par le dénominateur de l’échelle.',meters+' × 100 ÷ '+scale+' = '+cm+' cm.',['MO','CA'],{route:{scale,cm:1}});
 if(i===2)return num('Sur une carte, 1 cm représente '+a+' km. Une route mesure '+b+' cm. Quelle distance réelle en kilomètres ?',a*b,'Multiplie la distance par le nombre de kilomètres par centimètre.',a+' × '+b+' = '+a*b+' km.',['MO','CA'],{route:{scale:a*100000,cm:b}});
 if(i===3)return choice(r,'Que signifie l’échelle 1 : '+scale+' ?', '1 cm sur la carte représente '+scale+' cm en réalité.',['1 cm sur la carte représente '+scale+' m en réalité.','La carte est '+scale+' fois plus grande que la réalité.'],'Les deux longueurs du rapport sont exprimées dans la même unité.','La longueur réelle est '+scale+' fois la longueur sur la carte.',['RE','RA']);
 return num('Sur une carte à l’échelle 1 : '+scale+', un trajet mesure '+(a+b)+' cm. Quelle distance réelle en kilomètres ?',realCm(a+b,scale)/100000,'Calcule en centimètres puis divise par 100 000.',(a+b)+' × '+scale+' ÷ 100 000 = '+fr(realCm(a+b,scale)/100000)+' km.',['MO','CA'],{route:{scale,cm:a+b}});
}
export function current(s){return s.done?null:question(s.station,s.index,s.seed);}
export function answer(s,value){if(s.done)return {state:s,ok:false};const q=current(s),ok=accepts(q,value),next={...s,first:[...s.first]};if(!s.attempted)next.first.push({station:s.station,index:s.index,correct:ok,skills:q.skills});next.attempted=true;if(ok){next.index++;next.attempted=false;if(next.index===5){next.index=0;next.station++;next.done=next.station===3;}}return {state:next,ok,why:q.why};}
export function restore(raw){const s=restoreSoleane(raw);return s?{...s,first:s.first.map((x,i)=>({...x,skills:question(Math.floor(i/5),i%5,s.seed).skills}))}:null;}
