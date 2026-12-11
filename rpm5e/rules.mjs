// Les Gardiens des Royaumes — R5.1. No network or school-grade authority.
export const stations=Object.freeze([
 {id:'forge',name:'Forge de Soléane',keeper:'Soléane',x:233,y:383,theme:'copper',intro:'La roue de la forge tourne dans le mauvais ordre. Rétablis les cinq réglages pour rallumer les fourneaux.',goal:'Priorités, distributivité numérique et opérations'},
 {id:'locks',name:'Écluses d’Orme',keeper:'Orme',x:495,y:365,theme:'jade',intro:'Les vannes doivent partager exactement le débit. Trouve les bons réglages pour rendre son eau à la cité.',goal:'Division décimale, problèmes et contrôle'},
 {id:'tower',name:'Tour des engrenages',keeper:'Ilyane',x:768,y:350,theme:'amethyst',intro:'Les cloches se sont désynchronisées. Sélectionne les bons engrenages pour remettre la tour en marche.',goal:'Multiples, diviseurs, divisibilité et algorithme'}
]);
export const competencies=Object.freeze({CH:'Chercher',MO:'Modéliser',RE:'Représenter',RA:'Raisonner',CA:'Calculer',CO:'Communiquer'});
const int=(r,min,max)=>min+Math.floor(r()*(max-min+1));
export function rng(seed){let s=seed>>>0;return ()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296);}
const fr=n=>String(Number(n.toFixed(5))).replace('.',',');
function numeric(prompt,answer,hint,why,skills=['CA'],extra={}){return {type:'number',prompt,answer,hint,why,skills,...extra};}
function choice(prompt,options,answer,hint,why,skills=['RA'],extra={}){return {type:'choice',prompt,options,answer,hint,why,skills,...extra};}
function shuffle(a,r){for(let i=a.length-1;i>0;i--){const j=int(r,0,i);[a[i],a[j]]=[a[j],a[i]];}return a;}
export function question(station,i,seed){
 if(!stations[station]||!Number.isInteger(i)||i<0||i>4)throw Error('Étape inconnue');
 const r=rng((seed^Math.imul(i+1,0x9e3779b9)^Math.imul(station+1,0x85ebca6b))>>>0);
 const a=int(r,2,9),b=int(r,2,9),c=int(r,2,9);
 if(station===0){
  if(i===0)return numeric('Le fourneau reçoit '+a+' bûches, puis '+b+' paniers de '+c+' bûches. Combien de bûches en tout ?',a+b*c,'Calcule le contenu des paniers avant de l’ajouter.','La quantité vaut '+a+' + '+b+' × '+c+' = '+(a+b*c)+'.',['MO','CA'],{visual:'crates',a,b,c});
  if(i===1)return choice('Sélectionne le réglage qui additionne '+a+' et '+b+' avant de multiplier par '+c+'.',shuffle([{id:'ok',text:'('+a+' + '+b+') × '+c},{id:'a',text:a+' + '+b+' × '+c},{id:'b',text:a+' × '+b+' + '+c}],r),'ok','Les parenthèses rendent une addition prioritaire.','Le réglage est ('+a+' + '+b+') × '+c+'.',['RE','RA']);
  if(i===2)return numeric('Calcule ('+a+' + '+b+') × '+c+'.',(a+b)*c,'Traite d’abord les parenthèses.','('+a+' + '+b+') × '+c+' = '+(a+b)+' × '+c+' = '+((a+b)*c)+'.');
  if(i===3)return choice('Quel calcul utilise correctement la distributivité pour '+a+' × ('+b+' + '+c+') ?',shuffle([{id:'ok',text:a+' × '+b+' + '+a+' × '+c},{id:'a',text:a+' × '+b+' + '+c},{id:'b',text:a+' + '+b+' × '+c}],r),'ok','Le facteur extérieur multiplie chacun des deux termes.','On distribue '+a+' à chacun des termes de la somme.',['RE','RA']);
  const discount=Math.min(c,a*b-1);return numeric('Un minerai coûte '+a+' pièces par panier. Tu achètes '+b+' paniers et bénéficies d’une remise de '+discount+' pièces sur le total. Combien paies-tu finalement ?',a*b-discount,'Calcule le prix des paniers, puis soustrais la remise.',a+' × '+b+' − '+discount+' = '+(a*b-discount)+'.',['MO','CA']);
 }
 if(station===1){
  const price=a/2,units=b+2,volume=price*units;
  if(i===0)return numeric('Chaque vanne libère '+fr(price)+' litres par cycle. Combien de litres en '+units+' cycles ?',volume,'Multiplie le débit par le nombre de cycles.',fr(price)+' × '+units+' = '+fr(volume)+'.',['MO','CA'],{visual:'water',hydraulic:{kind:'deliver',capacity:Math.round(volume*10),unit:1,step:5,max:Math.round(volume*10)+50,label:'Volume délivré (L)'}});
  if(i===1)return numeric('Répartis '+fr(volume)+' litres en doses de '+fr(price)+' litres. Combien de doses complètes ?',units,'Divise le volume total par le volume d’une dose.',fr(volume)+' ÷ '+fr(price)+' = '+units+'.',['MO','CA'],{visual:'water',hydraulic:{kind:'divide',capacity:Math.round(volume*10),unit:Math.round(price*10),step:1,max:units+3,label:'Nombre de doses'}});
  if(i===2){const n=(a+b)*10;return numeric('Le bassin contient '+n+' L. On le vide dans des récipients de '+fr(c/10)+' L. Combien de récipients ? (arrondis à l’entier inférieur)',Math.floor(n/(c/10)+1e-8),'Le nombre de récipients pleins est la partie entière du quotient.',n+' ÷ '+fr(c/10)+' donne '+Math.floor(n/(c/10)+1e-8)+' récipients pleins.',['MO','CA'],{visual:'water',hydraulic:{kind:'divide',capacity:n*10,unit:c,step:1,max:Math.ceil(n*10/c)+2,label:'Nombre de récipients'}});}
  if(i===3)return choice('Pour calculer '+fr(volume)+' ÷ '+fr(price)+', quelle transformation conserve le quotient ?',shuffle([{id:'ok',text:fr(volume*10)+' ÷ '+fr(price*10)},{id:'a',text:fr(volume*10)+' ÷ '+fr(price)},{id:'b',text:fr(volume)+' ÷ '+fr(price*10)}],r),'ok','Multiplier les deux termes par le même nombre non nul conserve le quotient.','On multiplie dividende et diviseur par 10.',['RA','CA']);
  return numeric('Pour '+units+' maisons, le bassin fournit '+fr(volume)+' L. Chaque maison reçoit autant. Quelle quantité par maison, en litres ?',price,'Divise le volume par le nombre de maisons.',fr(volume)+' ÷ '+units+' = '+fr(price)+'.',['MO','CA'],{visual:'water',hydraulic:{kind:'share',capacity:Math.round(volume*10),unit:units,step:5,max:Math.round(price*10)+20,label:'Quantité par maison (L)'}});
 }
 if(i===0){const n=3*(10+a);return numeric('Le pignon principal possède '+n+' dents. Combien de groupes de 3 dents ?',n/3,'Cherche le quotient entier par 3.',n+' = 3 × '+(n/3)+'.',['CA'],{visual:'gear',gearTeeth:n});}
 if(i===1||i===2){const k=i===1?3:9,n=k*(a+b+1);const options=shuffle([n,n+1,n+2,n+4],r).map(v=>({id:String(v),text:String(v)}));return choice('Active le seul engrenage dont le nombre de dents est divisible par '+k+'.',options,String(n),'Additionne les chiffres du nombre et teste la divisibilité par '+k+'.',n+' = '+k+' × '+(n/k)+'.',['CA','RA'],{visual:'gear',gearUnit:' dents'});}
 if(i===3){const n=a*b;return choice('Quel nombre est un diviseur de '+n+' ?',shuffle([{id:'ok',text:String(a)},{id:'a',text:String(n+1)},{id:'b',text:String(n+2)}],r),'ok','Un diviseur donne une division exacte, de reste nul.',n+' = '+a+' × '+b+'.',['RA'],{visual:'gear'});}
 const n=a*b+c;return numeric('L’horloge avance de '+b+' crans à chaque tour. Après '+a+' tours puis '+c+' crans supplémentaires, combien de crans a-t-elle avancé ?',n,'Répète '+b+' exactement '+a+' fois, puis ajoute '+c+'.',a+' × '+b+' + '+c+' = '+n+'.',['MO','CA'],{visual:'gear'});
}
export function accepts(q,answer){
 if(q.type==='choice')return String(answer)===q.answer;
 const s=String(answer??'').trim().replace(',','.');
 if(!/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(s))return false;
 return Math.abs(Number(s)-q.answer)<1e-8;
}
export function newRun(seed){return {schema:1,seed:seed>>>0,station:0,index:0,first:[],attempted:false,done:false};}
export function current(s){return s.done?null:question(s.station,s.index,s.seed);}
export function answer(s,value){
 if(s.done)return {state:s,ok:false};
 const q=current(s),ok=accepts(q,value),next={...s,first:[...s.first]};
 if(!s.attempted)next.first.push({station:s.station,index:s.index,correct:ok,skills:q.skills});
 next.attempted=true;
 if(ok){next.index++;next.attempted=false;if(next.index===5){next.index=0;next.station++;if(next.station===stations.length)next.done=true;}}
 return {state:next,ok,why:q.why};
}
export function score(s){return Math.round(200*s.first.filter(a=>a.correct).length/15)/10;}
export function restore(raw){
 if(!raw||raw.schema!==1||!Number.isInteger(raw.seed)||raw.seed<0||raw.seed>0xffffffff||!Number.isInteger(raw.station)||!Number.isInteger(raw.index)||raw.station<0||raw.station>3||raw.index<0||raw.index>4||raw.done!==(raw.station===3)||raw.done&&raw.index!==0||typeof raw.attempted!=='boolean'||!Array.isArray(raw.first))return null;
 const completed=raw.station*5+raw.index;
 if(raw.first.length!==completed+Number(raw.attempted)||raw.first.some((x,i)=>x.station!==Math.floor(i/5)||x.index!==i%5||typeof x.correct!=='boolean'))return null;
 return {...raw,first:raw.first.map((x,i)=>({...x,skills:question(Math.floor(i/5),i%5,raw.seed).skills}))};
}
