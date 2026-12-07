// Formative diagnostics. State remains in memory, separate from the canonical game.
import {expectedPoints} from './atelier-moteur.mjs';
import {makeCoach,checkPractice} from './coach.mjs';
const drill=(question,answer,hint)=>({question,answer:String(answer),hint});
const advice=(code,message,method,practice)=>({code,message,method,practice});
const fractionDrill=()=>drill('Combien de parts représentent 3/4 de 16 parts ?',12,'Divise 16 par 4, puis multiplie par 3.');
const squareDrill=()=>drill('Combien vaut 7² ?',49,'7 × 7.');
export function diagnose(w,m,s){
 const n=s.chosen?.filter(Boolean).length;
 switch(w.kind){
 case 'parts':
  if(m.mode==='recipe'){const i=s.grams.findIndex((g,i)=>g*m.base!==m.ingredients[i][1]*m.guests);if(i<0)return null;return advice('recipe-'+i,'Vérifie la quantité de '+m.ingredients[i][0]+'.','Calcule la quantité pour une personne, puis multiplie par le nombre de convives.',drill('Pour 4 personnes, il faut 80 g. Combien de grammes pour 3 personnes ?',60,'80 ÷ 4 × 3.'));}
  if(m.mode==='sum'&&!s.reserved)return advice('sum-first','Réserve d’abord la première portion.','Toutes les fractions désignent le gâteau entier. Compte les parts correspondant à la première fraction, puis utilise le bouton Réserver.',fractionDrill());
  if(n*m.den===m.n*m.num)return null;
  if(m.mode==='sum')return advice('sum-second','Reprends la deuxième portion.','Les parts bleues restent réservées. Ajoute la deuxième fraction du gâteau entier, pas du reste.',drill('Combien de douzièmes dans 1/3 + 1/4 ?',7,'1/3 = 4/12 et 1/4 = 3/12.'));
  return advice(n*m.den<m.n*m.num?'parts-few':'parts-many','Il y a '+(n*m.den<m.n*m.num?'trop peu':'trop')+' de parts sélectionnées.','Le dénominateur donne le nombre de groupes égaux ; le numérateur donne le nombre de groupes à prendre.',fractionDrill());
 case 'chance':
  if(m.mode==='complement'&&n*m.den!==m.n*m.num)return advice('chance-complement','Reprends l’événement contraire.','La probabilité d’un événement et celle de son contraire ont pour somme 1.',drill('La probabilité de ne pas gagner est 3/5. Combien de cinquièmes pour gagner ?',2,'5/5 − 3/5.'));
  if(n*m.den!==m.n*m.num)return advice('chance-sector','Reprends le nombre de secteurs favorables.','Probabilité = nombre de secteurs favorables ÷ nombre total de secteurs équiprobables.',drill('Sur 12 secteurs égaux, combien sont favorables pour une probabilité de 1/3 ?',4,'12 ÷ 3.'));
  if(s.trials.length!==(m.drawCount??20))return advice('chance-trials','La composition de ta roue est correcte.','Termine les tirages demandés. Une fréquence expérimentale peut différer de la probabilité.',drill('Sur 20 tirages, 5 sont favorables. Combien ne le sont pas ?',15,'20 − 5.'));
  return null;
 case 'program':
  if(s.steps.length!==m.ops.length)return advice('program-block','Le bloc d’instructions est incomplet.','Place chaque instruction exactement une fois avant de lancer le programme.',drill('On part de 4, on ajoute 2, puis on multiplie par 3. Quel résultat ?',18,'(4 + 2) × 3.'));
  if(!s.trace.length)return advice('program-run','Exécute le programme pour observer la trace.','La valeur obtenue après une instruction devient celle de départ de la suivante.',null);
  if(s.trace.at(-1)!==m.target)return advice(m.mode==='loop'?'program-loop':'program-order','Le résultat final n’est pas celui attendu.',m.mode==='loop'?'Vérifie la première exécution, puis le nombre de répétitions du bloc.':'Teste l’autre ordre des instructions et compare les étapes.',drill('En partant de 1, on répète trois fois le bloc ajouter 2. Quel résultat ?',7,'1 + 2 + 2 + 2.'));
  return null;
 case 'depth':{
  const target=m.mode==='route'&&s.visited<m.route.length?m.route[s.visited]:m.target;
  if(s.position===target){if(m.mode==='route'&&s.visited<m.route.length)return advice('depth-collect','Tu es à la bonne profondeur.','Relève la balise avant de passer à la suivante.',null);return null;}
  return advice(s.position>target?'depth-down':'depth-up',s.position>target?'La prochaine cible est plus profonde.':'La prochaine cible est moins profonde.','Calcule le déplacement signé : profondeur cible − profondeur actuelle.',drill('Un plongeur est à −12 m et remonte de 5 m. À quelle profondeur est-il ?',-7,'−12 + 5.'));}
 case 'proof':{
  if(m.mode==='dossier'&&s.longest!=='BC')return advice('proof-longest','Identifie d’abord le plus grand côté.','Compare les trois longueurs avant de choisir les expressions.',drill('Quel est le plus grand des nombres 8, 15 et 17 ?',17,'Compare les longueurs.'));
  if(m.mode==='dossier'&&s.expression!=='AB² + AC² / BC²')return advice('proof-expression','Reprends les expressions en lettres.','D’une part, la somme des carrés des deux plus petits côtés ; d’autre part, le carré du plus grand.',squareDrill());
  const left=m.a*m.a+m.b*m.b,right=m.c*m.c;
  if(s.left===''||Number(s.left)!==left)return advice('proof-left','Reprends le calcul de la somme des carrés.','Calcule les deux carrés séparément avant de les additionner.',squareDrill());
  if(s.right===''||Number(s.right)!==right)return advice('proof-right','Reprends le carré du plus grand côté.','Multiplie la longueur par elle-même, pas par deux.',squareDrill());
  if(s.conclusion!==(left===right?'reciproque':'contraposee'))return advice('proof-conclusion','Les calculs sont corrects ; reprends le choix de propriété.','Une égalité permet d’utiliser la réciproque ; une inégalité conduit à la contraposée.',null);
  return null;}
 case 'power':{
  const e=Math.floor(Math.log10(m.target)),c=Math.round(m.target/10**e*10);
  if(s.exponent!==e)return advice('power-exponent','Vérifie l’exposant.','Pour une valeur inférieure à 1, l’exposant est négatif ; compte les déplacements de la virgule.',drill('Quel exposant faut-il dans 3 × 10ⁿ = 0,003 ?',-3,'0,003 = 3 ÷ 1000.'));
  if(s.coefficient!==c)return advice('power-coefficient','L’exposant est correct ; reprends le coefficient.','Le coefficient est compris entre 1 inclus et 10 exclu et doit restituer la valeur initiale.',drill('Quel coefficient entier dans a × 10³ = 7000 ?',7,'7000 ÷ 1000.'));
  return null;}
 case 'city':{
  const area=s.w*s.h===m.area,perim=2*(s.w+s.h)===m.perimeter;
  if(area&&perim)return null;
  return advice(!area&&!perim?'city-both':!area?'city-area':'city-perimeter',!area&&!perim?'Reprends les deux contraintes.':!area?'Le périmètre est correct, mais pas l’aire.':'L’aire est correcte, mais pas le périmètre.','L’aire est le produit des dimensions ; le périmètre est le double de leur somme.',!area?drill('Quelle est l’aire d’un rectangle de 3 sur 5 unités ?',15,'3 × 5.'):drill('Quel est le périmètre d’un rectangle de 3 sur 5 unités ?',16,'2 × (3 + 5).'));}
 case 'mirror':{
  const expected=expectedPoints(m),i=s.points.findIndex((p,i)=>p.some((v,j)=>v!==expected[i][j]));
  if(i<0)return null;
  const methods={axial:'Le segment reliant un point à son image est perpendiculaire à l’axe, qui le coupe en son milieu.',central:'Le centre est le milieu du segment reliant chaque point à son image.',translation:'Applique le même déplacement horizontal et vertical à chaque sommet.',rotationCCW:'Tourne le rayon reliant O au sommet de 90° dans le sens inverse des aiguilles d’une montre.',rotationCW:'Tourne le rayon reliant O au sommet de 90° dans le sens des aiguilles d’une montre.'};
  const practice=m.transform==='axial'?drill('A a pour abscisse 2. Son image par symétrie d’axe x = 5 a quelle abscisse ?',8,'Compte 3 unités de l’autre côté de l’axe.'):m.transform==='translation'?drill('Un point d’abscisse 3 est déplacé de 4 unités vers la droite. Nouvelle abscisse ?',7,'3 + 4.'):m.transform==='central'?drill('A(2 ; 5) est symétrique par rapport à O(5 ; 5). Quelle est l’abscisse de son image ?',8,'O est le milieu.'):drill('Combien de degrés représente un quart de tour ?',90,'360 ÷ 4.');
  return advice('mirror-'+i,'Reprends le sommet '+'ABC'[i]+'′.',methods[m.transform],practice);}
 case 'solid':
  if(m.mode==='design'&&s.w*s.d!==m.baseArea)return advice('solid-base','Reprends les dimensions de la base.','L’aire de base d’un pavé droit est longueur × largeur.',drill('Quelle est l’aire d’une base de 4 sur 5 unités ?',20,'4 × 5.'));
  if(m.unit==='dm³'&&s.w*s.d*s.layers!==m.volume)return advice('solid-conversion','Vérifie la conversion de volume avant de compter les couches.','Un cube de 1 dm de côté contient 1 000 cm³ : divise le volume en cm³ par 1 000.',drill('Combien de dm³ représentent 8 000 cm³ ?',8,'8 000 ÷ 1 000.'));
  if(s.w*s.d*s.layers!==m.volume)return advice('solid-volume','Le nombre de couches n’est pas encore correct.','Le volume est aire de base × hauteur.',drill('Une couche contient 6 cubes. Combien de cubes dans 4 couches ?',24,'6 × 4.'));
  return null;
 default:return null;
 }}
export function createAttractionCoach(){
 const coach=makeCoach();let current=null;
 return {offer(w,m,s){const a=diagnose(w,m,s);current=a?coach.offer(a):null;if(!a)coach.reset();return current;},reset(){coach.reset();current=null;},answer(value){const p=current?.practice;if(!p)return false;const v=String(value).trim().replace('−','-');return /^-?\d+$/.test(v)&&Number(v)===Number(p.answer);}};
}
