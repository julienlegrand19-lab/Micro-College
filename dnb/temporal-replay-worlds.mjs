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
 if(world==='thales'||world==='thales-temple'){
  const p=n(2,5),den=p+n(2,5),scale=n(2,6),other=n(2,6),m=p*scale,M=den*scale,u=p*other,V=den*other;
  if(q.id==='shadow'){
   const height=p,shadow=den,big=den*scale,answer=p*scale;
   return {...q,answer,min:1,max:answer+10,replayData:{height,shadow,big},scene:'Au même instant, un bâton vertical de '+height+' m projette une ombre de '+shadow+' m et la pyramide une ombre de '+big+' m, depuis le pied de sa hauteur. Le sol est horizontal, les rayons solaires parallèles et les hauteurs verticales.',help:'h/'+big+' = '+height+'/'+shadow+' ; h = '+answer+' m.'};
  }
  if(q.id==='bridge'){
   const oa=p*scale,ob=den*scale,ac=p*other,answer=den*other;
   return {...q,answer,min:1,max:answer+10,replayData:{oa,ob,ac},scene:'A, O, B sont alignés dans cet ordre, de même que C, O, D. Les droites (AC) et (BD) sont parallèles. OA = '+oa+', OB = '+ob+' et AC = '+ac+'.',help:'OA/OB = AC/BD ; '+oa+'/'+ob+' = '+ac+'/BD, donc BD = '+answer+'.'};
  }
  if(q.id==='measure'){
   const ad=p*scale,ab=den*scale,bc=den*other,answer=p*other;
   return {...q,answer,replayData:{ad,ab,bc},scene:'D appartient à [AB], E appartient à [AC], et (DE) est parallèle à (BC). AD = '+ad+', AB = '+ab+' et BC = '+bc+'.',hint:'Compare AD/AB et DE/BC.',explain:'DE/'+bc+' = '+ad+'/'+ab+' ; DE = '+answer+'.'};
  }
  const parallel=q.id==='gate'||q.id==='alignment',z=V+(parallel?0:1),bow=q.id==='alignment',names=bow?['OA','OB','OC','OD']:['AD','AB','AE','AC'];
  const scene=(bow?'A, O, B et C, O, D sont alignés dans cet ordre. ':'Dans le triangle ABC, D appartient à [AB] et E à [AC]. ')+names.map((name,i)=>name+' = '+[m,M,u,z][i]).join(', ')+'.';
  const explanation=names[0]+' × '+names[3]+' = '+m*z+' ; '+names[2]+' × '+names[1]+' = '+u*M+'.';
  return {...q,scene,replayData:{values:[m,M,u,z],parallel,bow},help:explanation,hint:explanation,explain:explanation};
 }
 if(world==='alexandria'||world==='celestial'){
  let ratio=q.ratio||'sin',given,sub,calc,answer,display,op='',adj='',hyp='',angle='',scene,length,angleValue;
  const fr=x=>String(x).replace('.',',');
  if(q.id==='sine'||q.id==='cosine'||q.id==='tangent'||q.id==='guardian'){
   ratio=q.id==='cosine'?'cos':q.id==='tangent'?'tan':'sin';
   angleValue=q.id==='sine'?30:q.id==='cosine'?60:n(25,50);length=q.id==='sine'||q.id==='cosine'?2*n(4,18):n(8,28);
   const side=ratio==='tan'?'AB':'BC',target=ratio==='cos'?'AB':'AC',fn=Math[ratio];
   answer=q.id==='sine'||q.id==='cosine'?length/2:Math.round(length*fn(angleValue*Math.PI/180)*10)/10;
   angle=angleValue+'°';given=side+' = '+length+' et ∠ABC = '+angle;
   sub=ratio+'('+angle+') = '+target+'/'+length;calc=target+' = '+length+' × '+ratio+'('+angle+')';display=fr(answer)+(q.id==='guardian'?' unités':' m');
   if(ratio==='tan'){adj=String(length);op='?';}else {hyp=String(length);if(ratio==='cos')adj='?';else op='?';}
   scene='Dans le triangle ABC rectangle en A, '+given+'.';
  }else if(q.id==='angle'){
   ratio='tan';const A=n(4,17),B=n(5,20);length=B;answer=Math.round(Math.atan(A/B)*180/Math.PI);angleValue=answer;
   given='AC = '+A+' et AB = '+B;sub='tan(ABC) = '+A+'/'+B;calc='∠ABC = arctan('+A+'/'+B+')';display=answer+'°';op=String(A);adj=String(B);angle='?';scene='Dans le triangle ABC rectangle en A, '+given+'.';
  }else if(q.id==='dial'){
   ratio='cos';const A=n(3,10),B=A*n(2,3);answer=Math.round(Math.acos(A/B)*180/Math.PI);
   given='AB = '+A+' et BC = '+B;sub='cos(ABC) = '+A+'/'+B;calc='∠ABC = arccos('+A+'/'+B+')';display=answer+'°';adj=String(A);hyp=String(B);angle='?';scene='Dans le triangle ABC rectangle en A, '+given+'.';
  }else{
   ratio='tan';const N=n(3,18);given='AC = '+N+' et AB = '+N;sub='tan(ABC) = '+N+'/'+N;calc='∠ABC = arctan('+N+'/'+N+')';display='45° : étoile B';op=String(N);adj=String(N);angle='?';scene='Dans le triangle ABC rectangle en A, '+given+'.';answer='b';
  }
  const spec={ratio,given,sub,calc,answer:display,op,adj,hyp,angle};
  const question=q.id==='sine'||q.id==='guardian'?'Calcule AC'+(q.id==='guardian'?', arrondie au dixième.':'.'):q.id==='cosine'?'Calcule AB.':q.id==='tangent'?'Calcule AC, arrondie au dixième.':q.id==='angle'||q.id==='dial'?'Calcule la mesure de l’angle ABC, arrondie au degré.':q.question;
  return {...q,ratio,answer,scene,question,...(Number.isFinite(length)?{length}:{}),...(Number.isFinite(angleValue)?{angle:angleValue}:{}),trigSpec:spec,hint:'Identifie le côté opposé, adjacent ou l’hypoténuse, puis choisis la relation.',explain:sub+' ; '+calc+' ; '+display+'.'};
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
