/* R01 — varied formative questions, immutable during an attempt.
 * Keep type/skill/mission identity; never alter the original bank or school mastery. */
import {practiceStage} from './data.mjs';
import {selectFresh,normalizedText} from '../shared/replay-fresh.mjs';
const fr=x=>String(x).replace('.',',').replace('-','−');
const fmt=x=>'('+fr(x)+')';
// Exact integer triples, limited to three-digit lengths and small multipliers.
const TRIPLES=[[3,4,5],[5,12,13],[8,15,17],[7,24,25],[9,40,41],[12,35,37],[20,21,29],[11,60,61],[28,45,53],[33,56,65],[16,63,65],[13,84,85],[36,77,85],[39,80,89],[48,55,73],[65,72,97]];
function triple(n){const [a,b,c]=TRIPLES[n(0,TRIPLES.length-1)],k=n(1,Math.min(4,Math.floor(160/c)));return n(0,1)?[a*k,b*k,c*k]:[b*k,a*k,c*k];}
export function variantQuestion(id,stage,index,base,rng=Math.random){
 const n=(a,b)=>a+Math.floor(rng()*(b-a+1)),signed=()=>n(2,12)*(n(0,1)?1:-1);
 const randomLabels=count=>{const pool=[...'ABCDEFGHJKLMNPQRSTUVWXYZ'];return Array.from({length:count},()=>pool.splice(n(0,pool.length-1),1)[0]);};
 let q={...base};const set=(prompt,answer,help)=>Object.assign(q,{prompt,answer:Object.is(answer,-0)?0:answer,help});
 if(base.type==='robot'){
  const rot=n(0,3),mirror=n(0,1),point=([x,y])=>{if(mirror)x=4-x;for(let i=0;i<rot;i++)[x,y]=[4-y,x];return [x,y]};
  q.start=point(base.start);q.goal=point(base.goal);q.walls=base.walls.map(point);
  // Move obstacles while preserving a playable grid and an appropriate path length.
  const key=p=>p.join(','),distance=(start,goal,walls)=>{
   const blocked=new Set(walls.map(key)),seen=new Set([key(start)]),queue=[[start,0]];
   for(let j=0;j<queue.length;j++){const [[x,y],d]=queue[j];if(x===goal[0]&&y===goal[1])return d;
    for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const p=[x+dx,y+dy],k=key(p);if(p.every(v=>v>=0&&v<=4)&&!blocked.has(k)&&!seen.has(k)){seen.add(k);queue.push([p,d+1]);}}
   }return Infinity;
  };
  const expected=distance(q.start,q.goal,q.walls);
  for(let tries=0;tries<24;tries++){const cells=Array.from({length:25},(_,i)=>[i%5,Math.floor(i/5)]).filter(p=>key(p)!==key(q.start)&&key(p)!==key(q.goal));
   const walls=[];while(walls.length<base.walls.length&&cells.length)walls.push(cells.splice(n(0,cells.length-1),1)[0]);
   const length=distance(q.start,q.goal,walls);
   if(Number.isFinite(length)&&Math.abs(length-expected)<=2){q.walls=walls;break;}
  }

  q.prompt='Programme un trajet jusqu’au terminal sur cette grille.';q.help='Repère un chemin sans mur puis traduis chaque déplacement en instruction.';
 }else if(base.type==='bridge'||base.type==='scale'||base.type==='cargo'||base.type==='line'||base.type==='sign'){
  q={...base,...practiceStage(base,rng),name:base.name};
  if(base.type==='bridge'){const [a,b,h]=triple(n);q.a=a;q.b=b;q.opts=[h-1,h+2,h,h+4];set('Deux côtés de l’angle droit mesurent '+a+' m et '+b+' m. Choisis l’hypoténuse.',h,a+'² + '+b+'² = '+h*h+'.');}
  if(base.type==='cargo'){const d=n(2,8),m=n(2,Math.floor(36/d)),a=n(1,d-1);q.total=d*m;set('Charge '+a+'/'+d+' des '+q.total+' caisses.',a*m,q.total+' ÷ '+d+' × '+a+' = '+a*m+' caisses.');}
  if(base.type==='sign'){
   // QP05: preserve the increasing number of factors at each original slot.
   const count=stage===0?2:stage===1?(index===0?3:index===1?4:3):(index===0?3:5);
   const values=Array.from({length:count},signed);
   if(stage===1&&index===4)values[n(0,count-1)]=0;
   const negatives=values.filter(v=>v<0).length,zero=values.includes(0);
   set('Quel est le signe de '+values.map(fmt).join(' × ')+' ?',zero?'0':negatives%2?'−':'+',
    zero?'Un facteur est nul : le produit est nul, quel que soit le signe des autres facteurs.':
    'Le produit contient '+negatives+' facteur(s) négatif(s). '+(negatives%2?'Ce nombre est impair : le produit est négatif.':'Ce nombre est pair : le produit est positif.'));
  }
 }else if(id==='signes'){
  if(base.type==='number'){
   const a=signed(),b=signed(),c=n(2,9);
   if(stage===2&&index===2)set('Calcule '+fmt(a*b)+' ÷ '+fmt(b)+'.',a,'Les nombres sont de '+((a*b>0)===(b>0)?'même signe : quotient positif.':'signes contraires : quotient négatif.')+' '+Math.abs(a*b)+' ÷ '+Math.abs(b)+' = '+Math.abs(a)+'. Donc '+fmt(a*b)+' ÷ '+fmt(b)+' = '+fr(a)+'.');
   else if(stage===2&&index===3){let d=n(1,9),e=n(1,9);const diff=d-e;set('Calcule '+fmt(a)+' × ('+d+' − '+e+').',a*diff,'Calcule d’abord la parenthèse : '+d+' − '+e+' = '+fr(diff)+'. Puis '+fmt(a)+' × '+fmt(diff)+' = '+fr(a*diff)+'.');}
   else if(stage===0&&index===3){const d=n(2,9);set('La température baisse de '+d+' °C chaque heure pendant '+c+' heures. Quelle est la variation totale ?',-d*c,c+' × '+fmt(-d)+' = '+fr(-d*c)+'.');}
   else if(stage===1&&index===3){const third=signed();set('Calcule '+fmt(a)+' × '+fmt(b)+' × '+fmt(third)+'.',a*b*third,'Calcule d’abord '+fmt(a)+' × '+fmt(b)+' = '+fr(a*b)+'. Puis '+fmt(a*b)+' × '+fmt(third)+' = '+fr(a*b*third)+'.');}
   else set('Calcule '+fmt(a)+' × '+fmt(b)+'.',a*b,'Les deux facteurs sont de '+((a>0)===(b>0)?'même signe : produit positif.':'signes contraires : produit négatif.')+' '+Math.abs(a)+' × '+Math.abs(b)+' = '+Math.abs(a*b)+'. Donc le produit vaut '+fr(a*b)+'.');
  }else if(index===4&&stage===0){const a=n(2,12),b=n(2,12);q.opts=[fmt(-a)+' × '+fmt(-b),a+' × '+b,fmt(-a)+' × '+b];set('Quel produit est négatif ?',q.opts[2],'Un seul facteur négatif donne un produit négatif.');}
  else if(index===4&&stage===2){const a=n(2,8),b=n(a,12);set('Un produit non nul de '+b+' facteurs dont '+a+' sont négatifs est…',a%2?'négatif':'positif','La parité du nombre de facteurs négatifs détermine le signe.');}
 }else if(id==='pythagore'){
  const [A,B,C]=triple(n);
  if(base.type==='number'){
   // QP02: garder la modélisation des situations du parcours initial.
   if(stage===0&&index===4){
    const [a,b,c]=[[3,4,5],[5,12,13],[8,15,17]][n(0,2)],k=n(5,10),swap=n(0,1),height=(swap?a:b)*k,foot=(swap?b:a)*k,length=c*k;
    const metres=v=>fr(v/10),square=v=>fr(v*v/100);
    set('Une échelle de '+metres(length)+' m est appuyée contre un mur vertical, perpendiculaire au sol horizontal. Son sommet est à '+metres(height)+' m du sol. À quelle distance du mur se trouve son pied (en m) ?',foot/10,'Le mur, le sol et l’échelle forment un triangle rectangle. Carré de la distance = '+metres(length)+'² − '+metres(height)+'² = '+square(foot)+'. Donc la distance vaut '+metres(foot)+' m.');
   }
   else if(stage===1&&index===1)set('Un triangle rectangle a une hypoténuse de '+C+' cm et un côté de '+A+' cm. Calcule l’autre côté (en cm).',B,C+'² − '+A+'² = '+B**2+' ; la longueur vaut '+B+' cm.');
   else if(stage===1&&index===3)set('Une cour rectangulaire mesure '+A+' m sur '+B+' m. Calcule sa diagonale (en m).',C,'La diagonale est l’hypoténuse d’un triangle rectangle : '+A+'² + '+B+'² = '+C**2+' ; sa longueur vaut '+C+' m.');
   else if(stage===2&&index===2){const width=Math.min(A,B),length=Math.max(A,B);set('Un rectangle de diagonale '+C+' m a une largeur de '+width+' m. Calcule sa longueur (en m).',length,'La diagonale est l’hypoténuse : '+C+'² − '+width+'² = '+length**2+' ; la longueur vaut '+length+' m.');}
   else if(stage===2&&index===3){const x=A/10,y=B/10,z=C/10;set('Les côtés de l’angle droit mesurent '+fr(x)+' m et '+fr(y)+' m. Calcule l’hypoténuse.',z,fr(x)+'² + '+fr(y)+'² = '+fr(+(z*z).toFixed(2))+'.');}
   else set('Les côtés de l’angle droit mesurent '+A+' m et '+B+' m. Calcule l’hypoténuse.',C,A+'² + '+B+'² = '+C**2+'.');
  }else if(stage===0&&(index===1||index===2)){
   const labels=randomLabels(3),[x,y,z]=labels,ab=x+y,ac=x+z,bc=y+z;
   q.diagram='rightA';q.triangleLabels=labels;
   if(index===1){q.opts=[ab,ac,bc];set('Dans un triangle '+labels.join('')+' rectangle en '+x+', quelle est l’hypoténuse ?',bc,'Le côté opposé à l’angle droit est '+bc+'.');}
   else{q.opts=[ab+'² = '+ac+'² + '+bc+'²',bc+'² = '+ab+'² + '+ac+'²',ac+'² = '+ab+'² + '+bc+'²'];set(labels.join('')+' est un triangle rectangle en '+x+'. Quelle égalité traduit le théorème de Pythagore ?',q.opts[1],'Le carré de '+bc+' est égal à la somme des carrés de '+ab+' et '+ac+'.');}
  }else if(stage===2&&index===1){
   const yes=n(0,1)===1,h=C+(yes?0:1);
   q.opts=['Théorème de Pythagore direct','Réciproque de Pythagore','Contraposée de Pythagore'];
   set('Dans un triangle de côtés '+A+', '+B+' et '+h+', quelle propriété permet de démontrer '+(yes?'qu’il est rectangle':'qu’il n’est pas rectangle')+' ?',q.opts[yes?1:2],A+'² + '+B+'² = '+C*C+' ; '+h+'² = '+h*h+'.');
  }else if(stage===1&&(index===2||index===4)){const yes=n(0,1)===1,z=C+(yes?0:1);set('Les longueurs '+A+', '+B+' et '+z+' forment-elles un triangle rectangle ?',yes?'Oui':'Non',A+'² + '+B+'² = '+C**2+' ; '+z+'² = '+z**2+'.');}
  else if(stage===2&&index===4){const i=n(0,2),sides=[A,B,C];if(i===0)sides.splice(0,3,A,B,C);else if(i===1)sides.splice(0,3,A,C,B);else sides.splice(0,3,C,A,B);set('ABC : AB = '+sides[0]+', AC = '+sides[1]+', BC = '+sides[2]+'. Où est l’angle droit ?',['A','B','C'][i],'L’angle droit est opposé au plus grand côté.');}
 }else if(id==='thales'){
  const d=n(2,5),k=n(2,7),l=n(2,8),am=k,ab=d*k,ac=d*l,an=l;
  const intro='Dans le triangle ABC, M ∈ [AB], N ∈ [AC] et (MN) ∥ (BC). ';
  if(base.type==='number'){
   if(stage===1&&index===2)set('Une tige verticale de '+k+' m projette une ombre de '+l+' m. Sur le même sol horizontal, une tour verticale projette au même instant une ombre de '+(d*l)+' m. Calcule sa hauteur (en m).',d*k,d*l+' × '+k+' ÷ '+l+' = '+d*k+'.');
   else if(stage===1&&index===4)set(intro+'AM = '+am+', AN = '+an+', AC = '+ac+'. Calcule AB.',ab,am+' × '+ac+' ÷ '+an+' = '+ab+'.');
   else if(stage===2&&index===1)set(intro+'AM = '+am+', AB = '+ab+', MN = '+an+'. Calcule BC.',ac,an+' × '+ab+' ÷ '+am+' = '+ac+'.');
   else if(stage===2&&index===3)set('En nœud papillon, B, A, M sont alignés dans cet ordre, de même que C, A, N, et (BC) ∥ (MN). AM = '+am+', AB = '+ab+', AC = '+ac+'. Calcule AN.',an,ac+' × '+am+' ÷ '+ab+' = '+an+'.');
   else{const mn=stage===0&&index===3||stage===1&&index===1;set(intro+'AM = '+am+', AB = '+ab+', '+(mn?'BC':'AC')+' = '+ac+'. Calcule '+(mn?'MN':'AN')+'.',an,ac+' × '+am+' ÷ '+ab+' = '+an+'.');}
  }else if((stage===0&&index===1)||(stage===2&&index===2)){
  const [A,B,C,M,N]=randomLabels(5);
  const a=A+M,b=A+B,c=A+N,d=A+C;
  const intro=stage===0?'Dans '+A+B+C+', '+M+' ∈ ['+b+'], '+N+' ∈ ['+d+'] et ('+M+N+') ∥ ('+B+C+').':'En nœud papillon, '+B+', '+A+', '+M+' sont alignés dans cet ordre, de même que '+C+', '+A+', '+N+'. ('+B+C+') ∥ ('+M+N+').';
  q.opts=[c+'/'+d,d+'/'+c,b+'/'+a];set(intro+' Quel rapport est égal à '+a+'/'+b+' ?',q.opts[0],'Compare les longueurs correspondantes.');
 }else if((stage===2&&index===4)||(stage===0&&index===4)||(stage===1&&index===3)){
  // QP04: points distincts, alignements explicites, rapports comparés exactement.
  const yes=n(0,1)===1,z=an+(yes?0:1),bow=stage===2&&index===4&&n(0,1)===1;
  const setup=bow?'ABC est un triangle. B, A, M sont alignés dans cet ordre, de même que C, A, N. ':'ABC est un triangle. M appartient à [AB] et N à [AC], avec M et N distincts des extrémités. ';
  const prompt=setup+'AM = '+am+', AB = '+ab+', AN = '+z+', AC = '+ac+'. ';
  const help='D’une part AM × AC = '+am+' × '+ac+' = '+(am*ac)+'. D’autre part AN × AB = '+z+' × '+ab+' = '+(z*ab)+'. Donc AM/AB '+(yes?'=':'≠')+' AN/AC. '+(yes?'Les points sont alignés dans le même ordre : d’après la réciproque du théorème de Thalès, (MN) et (BC) sont parallèles.':'D’après la contraposée du théorème de Thalès, (MN) et (BC) ne sont pas parallèles.');
  if(stage===2){q.opts=['Thalès direct','Réciproque de Thalès','Contraposée de Thalès'];set(prompt+'Quelle propriété permet de conclure sur le parallélisme ?',q.opts[yes?1:2],help);}
  else set(prompt+'Les droites (MN) et (BC) sont-elles parallèles ?',yes?'Oui':'Non',help);
 }
 }else if(id==='decimaux'){
  const a=n(1,9),b=n(1,9),c=n(1,9);
  if(base.type==='number'){
   if(stage===2&&index===4){
    const forward=n(1000,1900),extra=n(15,95),back=n(110,390);
    const km=v=>fr(v/100);
    set('Sur une trajectoire rectiligne, le vaisseau avance de '+km(forward)+' km puis de '+km(extra)+' km, et recule de '+km(back)+' km. À quelle distance du point de départ se trouve-t-il (en km) ?',(forward+extra-back)/100,km(forward)+' + '+km(extra)+' − '+km(back)+' = '+km(forward+extra-back)+' km.');
   }
   else if(index===1&&stage===1)set('Écris '+a+' unités et '+b+' centièmes.',a+b/100,b+' centièmes = '+fr(b/100)+'.');
   else if(stage===0&&index===2)set('Écris '+a+' unités et '+b+' dixièmes.',a+b/10,b+' dixièmes = '+fr(b/10)+'.');
   else{let x=a+b/10,y=c/100,sub=stage===2&&index===2,mult=stage===2&&index===3;if(mult){set('Trois modules de '+fr(+(x+y).toFixed(2))+' kg chacun : masse totale en kg ?',+(3*(x+y)).toFixed(2),'Multiplie la masse par trois.');}else set('Calcule '+fr(x)+(sub?' − ':' + ')+fr(y)+'.',+(sub?x-y:x+y).toFixed(2),'Aligne les virgules et calcule.');}
  }else if(stage===0&&index===1){q.opts=[String(a),String(b),String(c)];if(new Set(q.opts).size<3){q.opts=[String(b),String((b+1)%10),String((b+2)%10)];}set('Dans '+a+','+b+c+', quel est le chiffre des dixièmes ?',String(b),'Premier chiffre après la virgule.');}
  else if(stage===0&&index===3){q.opts=[a+',0'+b,a+','+b,a+',0'+c];if(q.opts[0]===q.opts[2])q.opts[2]=a+',0'+((c+1)%10);set('Quel nombre est le plus grand ?',q.opts[1],'Compare les chiffres en alignant les virgules.');}
  else if(stage===1&&index===2){q.opts=[a+',0'+b,a+','+b+'0',a+',00'+b];set('Quel nombre vaut '+a+','+b+' ?',q.opts[1],'Un zéro final ne change pas la valeur.');}
 }else if(id==='fractions'){
  const d=n(3,12),a=n(1,d-1),k=n(2,10),total=d*k;
  if(base.type==='number'){
   // QP03: garder les contextes et expliciter le résultat final.
   if(stage===2&&index===3){const b=n(3,7),c=n(3,8),m=n(1,4),t=b*c*m,u=c*m,v=b*m;set('Sur '+t+' caisses, on réserve 1/'+b+' puis 1/'+c+' du total, sans chevauchement. Combien de caisses sont réservées au total ?',u+v,'Première réserve : '+t+' ÷ '+b+' = '+u+' caisses. Deuxième réserve : '+t+' ÷ '+c+' = '+v+' caisses. Au total : '+u+' + '+v+' = '+(u+v)+' caisses.');}
   else if(stage===2&&index===4){const d=n(3,8),m=n(2,7),t=2*d*m,a=n(2,d-1),u=2*a*m,v=m;set('On utilise '+a+'/'+d+' puis 1/'+(2*d)+' de '+t+' litres (lots distincts, fractions du total initial). Combien de litres restent ?',t-u-v,'Premier lot : '+t+' ÷ '+d+' × '+a+' = '+u+' L. Deuxième lot : '+t+' ÷ '+(2*d)+' = '+v+' L. Il reste '+t+' − '+u+' − '+v+' = '+(t-u-v)+' L.');}
   else if((stage===0&&(index===2||index===3))||(stage===1&&index===1)){
    const numerator=stage===0&&index===2?1:Math.max(2,a);
    set('Calcule '+numerator+'/'+d+' de '+total+'.',numerator*k,total+' ÷ '+d+' = '+k+' ; '+k+' × '+numerator+' = '+(numerator*k)+'.');
   }
   else if(stage===1&&index===3)set('Un équipage consomme '+a+'/'+d+' de '+total+' litres. Combien de litres ?',a*k,total+' ÷ '+d+' × '+a+' = '+(a*k)+' L.');
   else if(stage===1&&index===4)set('Sur '+total+' caisses de provisions, '+a+'/'+d+' sont données à un autre navire. Combien de caisses restent ?',total-a*k,'Caisses données : '+total+' ÷ '+d+' × '+a+' = '+(a*k)+'. Il reste '+total+' − '+(a*k)+' = '+(total-a*k)+' caisses.');
   else{const remain=index===4;set('Sur '+total+' caisses, '+a+'/'+d+' sont réservées. Combien '+(remain?'restent disponibles':'sont réservées')+' ?',remain?total-a*k:a*k,total+' ÷ '+d+' × '+a+' = '+(a*k)+(remain?'. Il reste '+total+' − '+(a*k)+' = '+(total-a*k)+' caisses.':' caisses.'));}
  }else if(stage===0&&index===1)set('Dans la fraction '+a+'/'+d+', que représente '+d+' ?','Le dénominateur','Il indique le nombre de parts égales.');
  else if(stage===1&&index===2){q.opts=[(a*k)+'/'+(d*k),(a*k+1)+'/'+(d*k),a+'/'+(d*k)];set('Quelle fraction est égale à '+a+'/'+d+' ?',q.opts[0],'Multiplie le numérateur et le dénominateur par le même nombre.');}
  else if(stage===2&&index===1){const b=n(1,d-1);q.opts=[(a+b)+'/'+d,(a+b)+'/'+(2*d),(a+b+1)+'/'+d];set('Calcule '+a+'/'+d+' + '+b+'/'+d+'.',q.opts[0],'Les dénominateurs sont identiques.');}
  else if(stage===2&&index===2){const b=n(2,9),v=n(2,5),d=v*b;q.opts=[(b+1)+'/'+d,'2/'+(d+v),'1/'+d];set('Calcule 1/'+v+' + 1/'+d+'.',q.opts[0],'Mets les fractions au même dénominateur.');}
 }else if(id==='scratch'&&base.type==='choice'){
  const a=n(2,5);if(stage===0){const right=n(0,1)===1,x=n(1,3),y=n(0,4);q.opts=['Droite','Haut','Gauche'];set('Sur une grille où x augmente vers la droite, le robot est en ('+x+' ; '+y+'). Quelle instruction le mène en ('+(x+(right?1:-1))+' ; '+y+') ?',right?'Droite':'Gauche','Un déplacement horizontal modifie x.');}
  if(stage===1){const dir=n(0,1)?'R':'L',steps=n(2,4),y=n(0,4),x=dir==='R'?0:4;q.opts=[dir.repeat(steps),(dir==='R'?'L':'R').repeat(steps),dir+'U'+dir.repeat(steps-1)];set('Le robot est en ('+x+' ; '+y+'). Quelle suite le déplace de '+steps+' cases vers la '+(dir==='R'?'droite':'gauche')+', sans changer de ligne ? (R : droite, L : gauche, U : haut)',q.opts[0],'Répète la même instruction '+steps+' fois.');}
  if(stage===2){const count=n(2,12),step=n(1,4),total=count*step;q.opts=['Avance de '+total+' cases','Avance de '+step+' case(s)','Avance de '+(total+1)+' cases'];set('Sur un parcours suffisamment long, que fait une boucle « répéter '+count+' fois : avancer de '+step+' case(s) » ?',q.opts[0],'La même instruction est répétée '+count+' fois : '+count+' × '+step+' = '+total+'.');}
 }
 // Preserve the original bank's identifiers and skill mapping.
 if(Array.isArray(q.opts)){q.opts=q.opts.slice();for(let i=q.opts.length-1;i>0;i--){const j=n(0,i);[q.opts[i],q.opts[j]]=[q.opts[j],q.opts[i]];}}
 return {...q,id:base.id,name:base.name,skill:base.skill};
}
export function questionFingerprint(q){return JSON.stringify([normalizedText(q.prompt),q.type,q.start,q.goal,q.walls?.map(p=>p.join(',')).sort(),q.a,q.b,q.am,q.ab,q.ac,q.total,q.step,q.triangleLabels, q.opts?.map(normalizedText).sort()]);}
export function chooseVariant(id,stage,index,base,history=[],rng=Math.random,used=[]){
 return selectFresh(()=>variantQuestion(id,stage,index,base,rng),questionFingerprint,history,used,64).question;
}
