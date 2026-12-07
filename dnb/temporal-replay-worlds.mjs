/* R04: deterministic numerical variants for the algebra and fraction worlds.
 * Original instruments remain unchanged outside the separate replay campaign. */
const fmt=n=>String(n).replace('-','−');
const term=a=>a===1?'x':a+'x';
const bin=(a,b)=>'('+term(a)+(b<0?' − ':' + ')+Math.abs(b)+')';
const poly=(a,b,c)=> (a===1?'x²':a+'x²')+(b===0?'':(b<0?' − ':' + ')+Math.abs(b)+'x')+(c===0?'':(c<0?' − ':' + ')+Math.abs(c));
const frac=p=>p[0]+'/'+p[1];
function gcd(a,b){while(b)[a,b]=[b,a%b];return Math.abs(a)}
function reduce(a,b){const g=gcd(a,b);return [a/g,b/g]}
function rngFor(seed,tag){let x=seed>>>0;for(const c of tag)x=Math.imul(x^c.charCodeAt(0),16777619)>>>0;return (a,b)=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return a+Math.floor(x/4294967296*(b-a+1))}}
export function worldVariant(world,q,seed){
 if(!Number.isSafeInteger(seed)||seed<=0)return q;
 const n=rngFor(seed,world+':'+q.id);let a=n(2,7),b=n(2,9),c=n(2,5),d=n(2,9),k=n(2,8);
 if(world==='crotone'){
  const triples=[[3,4,5],[5,12,13],[8,15,17],[7,24,25],[9,40,41]];
  const t=triples[n(0,4)],scale=n(1,3),[A,B,H]=t.map(x=>x*scale),right=q.type==='length'||q.answer==='reciprocal',h=H+(right?0:1);
  if(q.type==='length')return {...q,a:A,b:B,answer:H,min:1,max:H+8,intro:'Le support ABC est rectangle en A, avec AB = '+A+' et AC = '+B+' unités. La traverse relie B à C.',help:A+'² + '+B+'² = '+H*H+'. Quelle longueur a pour carré '+H*H+' ?'};
  return {...q,a:A,b:B,h,intro:'Le cadre ABC a pour côtés AB = '+A+', AC = '+B+' et BC = '+h+'.',question:'Détermine si le triangle ABC est rectangle.',help:A+'² + '+B+'² = '+H*H+' ; '+h+'² = '+h*h+'.'};
 }
 if(world==='baghdad'){
  if(q.id==='courtyard'){a=1;c=1;}if(q.id==='workshop')c=1;if(q.id==='archive'){a=1;c=1;b=-b;}if(q.id==='seal'){b=-b;d=-d;}
  const factors=[a,b,c,d],e=bin(a,b)+bin(c,d),result=poly(a*c,a*d+b*c,b*d);
  return {...q,factors,scene:'Le mécanisme porte l’expression '+e+'.',hint:'Multiplie chaque terme du premier facteur par chaque terme du second.',explain:e+' = '+result+'.'};
 }
 if(world==='pisa'){
  let parts;
  if(q.op==='add')parts=[[1,a+2],[1,c+2]];
  if(q.op==='subtract')parts=[[a,a+1],[1,c+2]];
  if(q.op==='multiply')parts=[[a,a+2],[c,c+2]];
  if(q.op==='divide')parts=[[a,a+1],[1,(a+1)*2]];
  const [[u,v],[w,z]]=parts;
  const result=q.op==='add'?reduce(u*z+w*v,v*z):q.op==='subtract'?reduce(u*z-w*v,v*z):q.op==='multiply'?reduce(u*w,v*z):reduce(u*z,v*w);
  const scene=q.op==='add'?'Deux clients commandent '+frac(parts[0])+' et '+frac(parts[1])+' d’une même pièce de tissu.':q.op==='subtract'?'Le grenier contient '+frac(parts[0])+' de sa capacité. On retire '+frac(parts[1])+' de sa capacité totale.':q.op==='multiply'?'Une fraction '+frac(parts[0])+' de la cargaison est réservée. Les épices représentent '+frac(parts[1])+' de cette part.':'Il reste '+frac(parts[0])+' d’une jarre. Chaque fiole contient '+frac(parts[1])+' de la jarre.';
  const op={add:'+',subtract:'−',multiply:'×',divide:'÷'}[q.op];
  return {...q,parts,scene,hint:q.op==='add'||q.op==='subtract'?'Utilise un dénominateur commun.':q.op==='multiply'?'Multiplie les numérateurs et les dénominateurs.':'Multiplie par l’inverse du diviseur.',explain:frac(parts[0])+' '+op+' '+frac(parts[1])+' = '+frac(result)+'.'};
 }
 if(world==='euclid'){
  const A=term(a),s=q.shape==='sum'?1:q.shape==='difference'?-1:0,expanded=poly(a*a,2*a*b*s,s===0?-b*b:b*b);
  const factor=q.shape==='conjugate'?bin(a,b)+bin(a,-b):bin(a,s*b)+'²';
  const expression=q.kind==='factor'?expanded:factor;
  return {...q,a,b,expression,scene:q.kind==='factor'?'Le sceau porte l’expression '+expression+'.':'La mosaïque représente '+expression+'.'+(s<=0?' On suppose '+A+' > '+b+'.':''),hint:q.shape==='conjugate'?'Utilise la différence de deux carrés.':'Identifie le carré de chaque terme et le double produit.',explain:factor+' = '+expanded+'.'};
 }
 if(world==='wisdom'){
  if(q.id==='missing'){const mid=a*k+b;return {...q,answer:k,scene:bin(a,b)+'(x + k) = '+poly(a,mid,b*k)+'.',hint:'La constante est '+b+'k = '+b*k+'.',explain:'k = '+k+' ; vérification : '+a+' × '+k+' + '+b+' = '+mid+'.'};}
  if(q.id==='error'){const e=bin(a,-b)+bin(1,d);return {...q,answer:'b',scene:'Un scribe a développé '+e+'. Il a écrit '+a+'x² + '+a*d+'x + '+b+'x − '+b*d+'.',choices:[['a',a+'x × x'],['b','(−'+b+') × x'],['c',a+'x × '+d],['d','(−'+b+') × '+d]],hint:'Vérifie le signe du produit de −'+b+' par x.',explain:e+' = '+poly(a,a*d-b,-b*d)+'.'};}
  const factors=[a,-b,c,-d],answer=[a*c,-a*d-b*c,b*d],e=bin(a,-b)+bin(c,-d);
  return {...q,factors,answer,scene:'Le gardien a gravé '+e+' sur son bouclier.',explain:e+' = '+poly(...answer)+'.'};
 }
 if(world==='fraction-vault'){
  if(q.id==='reduce'){const den=a+1,part=a*k,total=den*k;return {...q,expression:[[part,total]],answer:[a,den],scene:'Le coffre contient '+part+' pièces d’argent sur '+total+' pièces.',explain:part+'/'+total+' = '+a+'/'+den+'.'};}
  if(q.id==='priority'){const expression=[[1,a],'+',[b,b+1],'×',[1,b]],answer=reduce(a+b+1,a*(b+1));return {...q,expression,answer,explain:'Le produit vaut 1/'+(b+1)+', puis le total vaut '+frac(answer)+'.'};}
  const expression=['(',[a,a+1],'−',[1,a+1],')','÷',[c,c+1]],answer=reduce((a-1)*(c+1),(a+1)*c);
  return {...q,expression,answer,explain:'La différence vaut '+(a-1)+'/'+(a+1)+', puis le quotient vaut '+frac(answer)+'.'};
 }
 if(world==='geometry-vault'){
  if(q.id==='missing')return {...q,answer:2*a*b,scene:bin(a,b)+'² = '+a*a+'x² + kx + '+b*b+'.',hint:'Calcule le double produit.',explain:'k = 2 × '+a+' × '+b+' = '+2*a*b+'.'};
  if(q.id==='error'){const e='(x − '+b+')²',correct=poly(1,-2*b,b*b);return {...q,answer:'b',scene:'Un apprenti affirme que '+e+' = x² − '+b*b+'.',choices:[['a','x² − '+b*b],['b',correct],['c',poly(1,2*b,b*b)],['d',poly(1,-2*b,-b*b)]],explain:e+' = '+correct+'.'};}
  return {...q,answer:[a*a,0,-b*b],scene:bin(a,b)+bin(a,-b),explain:bin(a,b)+bin(a,-b)+' = '+poly(a*a,0,-b*b)+'.'};
 }
 return q;
}
export function replayWorld(world,bank,seed=globalThis.__RPM_CAMPAIGN__?.seed){return Number.isSafeInteger(seed)&&seed>0?bank.map(q=>worldVariant(world,q,seed)):bank;}
