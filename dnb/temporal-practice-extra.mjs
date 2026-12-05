/* V0.62: six new exercise families, 20 variants per difficulty tier. */
export const extraFamilies=[
{id:'trig-length',label:'Trigonométrie — longueurs'},{id:'trig-angle',label:'Trigonométrie — angles'},
{id:'fractions-op',label:'Fractions — opérations'},{id:'fractions-mix',label:'Fractions — priorités'},
{id:'algebra-expand',label:'Calcul littéral — développer'},{id:'algebra-factor',label:'Identités remarquables — factoriser'}];
const ch=(label,answer,options,skill='RA3')=>({type:'select',label,answer,options:[...new Set(options)],skill});
const num=(label,answer,skill='CA1')=>({type:'number',label,answer,skill});
const frac=(label,n,d,exact=false)=>({type:exact?'fractionExact':'fraction',label,answer:[n,d],skill:'CA1'});
const round=(x,p)=>Math.round(x*10**p)/10**p;
const signed=x=>x<0?' − '+Math.abs(x):' + '+x;
const polynomial=(a,b,c)=>a+'x²'+(b?signed(b)+'x':'')+(c?signed(c):'');
const rad=x=>x*Math.PI/180;
export function extraExercise(family,index){let level=1+Math.floor(index/20),j=index%20,q={id:family+':'+index,family,index,level},fields;
if(family.startsWith('trig')){
let angleMode=family==='trig-angle',ratio=['sin','cos','tan'][(j+level-1)%3],angle=level===1?[30,45,60][j%3]:21+j+level*5,known=10+index,other=level===1?known+5:7+j+level,opp=ratio==='sin'||ratio==='tan',unknown=angleMode?'∠ABC':opp?'AC':'AB',denom=ratio==='tan'?'AB':'BC',numer=opp?'AC':'AB';
let formula=ratio+'(∠ABC) = '+numer+'/'+denom,sub=angleMode?ratio+'(∠ABC) = '+known+'/'+(known+other):ratio+'('+angle+'°) = '+numer+'/'+known;
let value=angleMode?round(Math[ratio==='sin'?'asin':ratio==='cos'?'acos':'atan'](known/(known+other))*180/Math.PI,0):round(known*Math[ratio](rad(angle)),1);
let calc=angleMode?'∠ABC = arc'+ratio+'('+known+'/'+(known+other)+')':numer+' = '+known+' × '+ratio+'('+angle+'°)';
let data=angleMode?numer+' = '+known+' cm ; '+denom+' = '+(known+other)+' cm':denom+' = '+known+' cm ; ∠ABC = '+angle+'°';
q.type='trig';q.question='Triangle ABC rectangle en A. '+data+'. Calcule '+unknown+' et arrondis '+(angleMode?'au degré':'au dixième de cm')+'.';q.premise='Je sais que les longueurs et angles donnés sont '+data+'.';q.diagram={numer,denom,known,other,angle,angleMode};
fields=[ch('Je sais que ABC est…','rectangle en A',['rectangle en B','rectangle en A','rectangle en C']),ch('La relation utile est…',formula,['sin(∠ABC) = AC/BC','cos(∠ABC) = AB/BC','tan(∠ABC) = AC/AB'],'MO2'),ch('En remplaçant :',sub,[sub,sub.split(' = ')[0]+' = '+sub.split(' = ')[1].split('/').reverse().join('/')]),ch('En isolant la mesure :',calc,[calc,angleMode?'∠ABC = '+ratio+'('+known+'/'+(known+other)+')':numer+' = '+known+' ÷ '+ratio+'('+angle+'°)']),num('Résultat arrondi',value),ch('L’unité est…',angleMode?'degré':'cm',['cm','cm²','degré'],'CO1')];
}else if(family.startsWith('fractions')){
let a=2+j,b=3+level+j,c=1+level,d=2+j%5+level,e=2+j%4,f=3+level;
if(family==='fractions-op'){let op=['+','−','×','÷'][(j+level)%4],n=op==='+'?a*d+c*b:op==='−'?a*d-c*b:op==='×'?a*c:a*d,den=op==='+'||op==='−'||op==='×'?b*d:b*c,add=op==='+'||op==='−';
q.question='Calcule exactement '+a+'/'+b+' '+op+' '+c+'/'+d+'.';q.premise='Je conserve une écriture fractionnaire exacte.';
fields=[ch('Je choisis la règle :',add?'mettre au même dénominateur':op==='×'?'multiplier numérateurs et dénominateurs':'multiplier par l’inverse',['mettre au même dénominateur','multiplier numérateurs et dénominateurs','multiplier par l’inverse']),frac('Premier facteur ou terme préparé'+(add?' (dénominateur '+b*d+')':' (écriture non simplifiée)'),add?a*d:a,add?b*d:b,true),frac('Second facteur ou terme préparé'+(add?' (dénominateur '+b*d+')':' (écriture non simplifiée)'),add?c*b:op==='÷'?d:c,add?d*b:op==='÷'?c:d,true),num('Numérateur du résultat avec ces écritures',n),num('Dénominateur du résultat avec ces écritures',den),frac('Résultat exact (fraction équivalente acceptée)',n,den)];
}else{let n=a*d*f+(level===3?-1:1)*c*e*b,den=b*d*f,op=level===3?'−':'+';
q.question='Calcule exactement '+a+'/'+b+' '+op+' '+c+'/'+d+' × '+e+'/'+f+'.';q.premise='Je respecte les priorités opératoires.';
fields=[ch('Je calcule en premier…','le produit de fractions',['la somme ou différence','le produit de fractions','de gauche à droite']),frac('Produit des deux dernières fractions',c*e,d*f),frac('Premier terme écrit avec le dénominateur '+den,a*d*f,den,true),num('Numérateur de la somme ou différence au dénominateur '+den,n),num('Dénominateur commun',den),frac('Résultat exact',n,den)]}
q.type='fraction';
}else{let a=1+level,b=2+j,c=level===1?1:2+j%3,d=3+index,sg=level===1?1:-1; if(family==='algebra-expand'){let B=sg*b,D=d;q.question='Développe et réduis ('+a+'x'+signed(B)+')('+c+'x'+signed(D)+').';q.premise='J’utilise la double distributivité.';fields=[num('Coefficient de x² obtenu en multipliant les deux termes en x',a*c,'CA3'),num('Coefficient du premier produit en x',a*D,'CA3'),num('Coefficient du second produit en x',B*c,'CA3'),num('Produit des constantes',B*D,'CA3'),num('Coefficient de x après réduction',a*D+B*c,'CA3'),ch('Forme finale réduite (coefficients dans l’ordre x², x, constante)',polynomial(a*c,a*D+B*c,B*D),[polynomial(a*c,a*D+B*c,B*D),polynomial(a*c,a*D-B*c,B*D),polynomial(a*c,a*D+B*c,-B*D)],'CA3')]}else{let kind=level===1?'diff':level===2?'sum':'minus',mid=kind==='diff'?0:kind==='sum'?2*a*b:-2*a*b,constant=kind==='diff'?-b*b:b*b,answer=kind==='diff'?'('+a+'x − '+b+')('+a+'x + '+b+')':'('+a+'x'+signed(kind==='sum'?b:-b)+')²';q.question='Factorise '+a*a+'x²'+(mid?signed(mid)+'x':'')+signed(constant)+'. '+(kind==='diff'?'Choisis la forme (ax − b)(ax + b), avec a et b strictement positifs.':'Choisis la forme (ax '+(kind==='sum'?'+':'−')+' b)², avec a et b strictement positifs.');q.premise='Je reconnais une identité remarquable.';fields=[num('Coefficient de x dans le terme au carré',a,'CA3'),num('Valeur de b, racine carrée de la valeur absolue du terme constant',b,'CA3'),num('Coefficient de x²',a*a,'CA3'),num('Coefficient de x (0 si absent)',mid,'CA3'),ch('Identité',kind==='diff'?'a² − b²':kind==='sum'?'a² + 2ab + b²':'a² − 2ab + b²',['a² − b²','a² + 2ab + b²','a² − 2ab + b²']),ch('Factorisation',answer,[answer,'('+a+'x'+signed(kind==='sum'?-b:b)+')²','('+a+'x − '+(b+1)+')('+a+'x + '+(b+1)+')'],'CA3')]}q.type='algebra';
}
q.fields=fields.map((f,i)=>{if(!f.options)return f;let options=[...new Set(f.options)],n=(index+i)%options.length;return {...f,options:options.slice(n).concat(options.slice(0,n))}});return q}
