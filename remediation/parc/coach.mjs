// V87 — local, formative, error-specific hints. No profile, score or persistence.
const side={a:'AB',b:'AC',c:'BC'};
export function constructionAdvice(m,{kind,result,compass}){
 if(kind==='bridge'){
  const shorter=result.delta<0,known=m.missing==='a'?m.b:m.a;
  return {code:shorter?'short':'long',message:'La poutre est trop '+(shorter?'courte':'longue')+'.',method:'ABC est rectangle en A. '+m.hint.split('. ').at(-1)+' Calcule les carrés avant de prendre la racine carrée.',practice:{question:'Pour préparer le calcul, combien vaut '+known+'² ?',answer:String(known*known),hint:'Multiplie '+known+' par lui-même.'}};
 }
 if(kind==='line'){
  if(!result.distinct)return {code:'same-point',message:'P et Q doivent être distincts.',method:'Une droite est déterminée par deux points distincts. Déplace un seul des deux points.',practice:{question:'Combien de points distincts suffisent pour déterminer une droite ?',answer:'2',hint:'Un seul point ne fixe pas une direction.'}};
  if(!result.perpendicular)return {code:'direction',message:'Ta droite doit être perpendiculaire à [AB].',method:'Imagine une équerre posée sur [AB]. Tourne la droite (PQ) pour former un angle droit.',practice:{question:'Quelle est la mesure d’un angle droit, en degrés ?',answer:'90',hint:'C’est le quart d’un tour complet.'}};
  return {code:'midpoint',message:'Ta droite doit passer par le milieu de [AB].',method:'Garde la direction de (PQ) et déplace la droite pour passer par I, à égale distance de A et B.',practice:{question:'Un segment mesure 14 cm. À quelle distance en cm de A se trouve son milieu ?',answer:'7',hint:'Partage la longueur du segment en deux longueurs égales.'}};
 }
 if(kind==='compass'){
  if(!compass.a||!compass.b)return {code:'arcs',message:'Trace les deux cercles, depuis A puis B.',method:'Conserve exactement la même ouverture pour les deux tracés.',practice:{question:'Si le premier cercle a pour rayon 5 cm, quel rayon en cm faut-il donner au deuxième ?',answer:'5',hint:'Les deux ouvertures doivent être égales.'}};
  if(!compass.intersections){
   const half=Math.hypot(m.b[0]-m.a[0],m.b[1]-m.a[1])/2;
   if(compass.radius<=half)return {code:'radius-small',message:'Les cercles n’ont pas deux intersections distinctes.',method:'Augmente l’ouverture : elle doit être strictement supérieure à la moitié de AB.',practice:{question:'AB mesure 8 cm. Quelle ouverture permet deux intersections : 3, 4 ou 5 cm ?',answer:'5',hint:'Il faut dépasser strictement 4 cm.'}};
   return {code:'radius-large',message:'Les intersections sont hors de la zone de dessin.',method:'Diminue un peu l’ouverture tout en restant au-dessus de la moitié de AB.',practice:{question:'AB mesure 6 cm. Quelle ouverture est trop petite : 2 ou 4 cm ?',answer:'2',hint:'Compare les ouvertures à la moitié de 6.'}};
  }
  return {code:'mark',message:'Marque les deux intersections des cercles.',method:'Marque P puis Q : les deux points sont à égale distance de A et B.',practice:{question:'Combien d’intersections distinctes faut-il marquer ?',answer:'2',hint:'Il faut deux points pour définir la droite.'}};
 }
 throw Error('Construction inconnue');
}
export function proofAdvice(m,proof,values,result,kind){
 const i=result.details.indexOf(false),f=proof.fields[i];if(!f)throw Error('Étape inconnue');
 const v=String(values[i]??'').trim();
 let method=f.hint;
 if(kind==='bridge'&&i===0){
  const first=m.missing==='c'?m.a:m.c,second=m.missing==='c'?m.b:m.missing==='a'?m.b:m.a;
  if(Number(v)===first+second||Number(v)===first-second)method='Tu sembles avoir utilisé les longueurs sans leurs carrés. Calcule chaque carré avant l’opération.';
  else if(Number(v)===(m.missing==='c'?first*first-second*second:first*first+second*second))method='Vérifie le signe : on additionne pour trouver l’hypoténuse, on soustrait pour trouver un côté de l’angle droit.';
 }else if(kind==='bridge'&&i===1&&Number(v)===proof.fields[0].answer)method='Le résultat précédent est un carré de longueur. Il faut prendre sa racine carrée.';
 const practice=kind==='bridge'?(i===0?{question:'Calcule 7².',answer:'49',hint:'7 × 7.'}:{question:'Quelle est la racine carrée de 49 ?',answer:'7',hint:'Cherche le nombre positif dont le carré vaut 49.'}):null;
 return {code:'proof-'+i,message:'Reprends l’étape '+(i+1)+' de la justification.',method,practice};
}
export function makeCoach(){
 let code=null,count=0;
 function offer(advice){if(advice.code===code)count=Math.min(3,count+1);else{code=advice.code;count=1;}
  return {...advice,level:count,visual:count>=3,practice:count>=2?advice.practice:null};}
 return {offer,reset(){code=null;count=0;}};
}
export function checkPractice(practice,value){return !!practice&&/^\d+$/.test(String(value).trim())&&Number(value)===Number(practice.answer);}
