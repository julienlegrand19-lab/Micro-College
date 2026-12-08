import {arcadeItem} from '../shared/item-competencies.mjs';
import {games,executeRobot} from './data.mjs';
import {chooseVariant,questionFingerprint} from './replay-variants.mjs';
export const FIVE=5;
const num=(prompt,answer,help,skill='CA')=>({type:'number',prompt,answer,help,skill});
const pick=(prompt,opts,answer,help,skill='RA')=>({type:'choice',prompt,opts,answer,help,skill});
const sign=(values)=>({type:'sign',prompt:'Quel est le signe de '+values.map(n=>'('+String(n).replace('-','−')+')').join(' × ')+' ?',answer:values.includes(0)?'0':values.reduce((a,b)=>a*b,1)<0?'−':'+',help:'Un facteur nul donne zéro. Sinon, compte les facteurs négatifs.',skill:'CA'});
const robot=(start,goal,walls)=>({type:'robot',start,goal,walls,prompt:'Programme le robot pour atteindre le terminal sans toucher les murs.',help:'Trace un chemin sur la grille puis traduis chaque déplacement en instruction.',skill:'CH'});
const bank={
signes:[
 [sign([4,-2]),num('Calcule (−6) × 3.',-18,'Signes contraires : résultat négatif.'),num('La température baisse de 4 °C chaque heure pendant 3 heures. Quelle est la variation totale ?',-12,'3 × (−4) = −12.'),pick('Quel produit est négatif ?',['(−2) × (−3)','2 × 3','(−2) × 3'],'(−2) × 3','Un seul facteur négatif donne un produit négatif.')],
 [sign([-3,-5,-2,4]),num('Calcule (−4) × (−6).',24,'Deux facteurs négatifs donnent un produit positif.'),num('Calcule (−2) × (−3) × 5.',30,'Le produit des deux premiers facteurs vaut 6.'),sign([-8,0,-7])],
 [sign([-1,-2,-3,-4,-5]),num('Calcule (−48) ÷ (−6).',8,'Deux signes identiques donnent un quotient positif.'),num('Calcule (−3) × (2 − 7).',15,'Calcule d’abord 2 − 7 = −5.'),pick('Un produit non nul de 7 facteurs dont 4 sont négatifs est…',['positif','négatif','nul'],'positif','Quatre est pair.')]
],
pythagore:[
 [{...pick('Dans un triangle ABC rectangle en A, quelle est l’hypoténuse ?',['AB','AC','BC'],'BC','Le côté opposé à l’angle droit est BC.','RE'),diagram:'rightA'},{...pick('ABC est un triangle rectangle en A. Quelle égalité traduit le théorème de Pythagore ?',['AB² = AC² + BC²','BC² = AB² + AC²','AC² = AB² + BC²'],'BC² = AB² + AC²','ABC est rectangle en A : le carré de l’hypoténuse BC est égal à la somme des carrés de AB et AC.'),diagram:'rightA',formulaOptions:true},num('Deux côtés de l’angle droit mesurent 8 m et 15 m. Calcule l’hypoténuse (en m).',17,'8² + 15² = 289.'),num('Une échelle de 10 m est appuyée contre un mur vertical, perpendiculaire au sol horizontal. Son sommet est à 8 m du sol. À quelle distance du mur se trouve son pied (en m) ?',6,'10² − 8² = 36.')],
 [num('Un triangle rectangle a une hypoténuse de 13 cm et un côté de 5 cm. Calcule l’autre côté (en cm).',12,'13² − 5² = 144.'),pick('Les longueurs 7, 24 et 25 forment-elles un triangle rectangle ?',['Oui','Non'],'Oui','7² + 24² = 25².'),num('Une cour rectangulaire mesure 12 m sur 16 m. Calcule sa diagonale (en m).',20,'12² + 16² = 400.'),pick('Un triangle de côtés 6, 8 et 11 est-il rectangle ?',['Oui','Non'],'Non','6² + 8² = 100, différent de 121.')],
 [pick('Quel théorème permet de prouver qu’un triangle est rectangle à partir de ses trois longueurs ?',['Théorème de Pythagore direct','Réciproque de Pythagore','Théorème de Thalès'],'Réciproque de Pythagore','La réciproque conclut à l’angle droit.'),num('Un rectangle de diagonale 25 m a une largeur de 7 m. Calcule sa longueur (en m).',24,'25² − 7² = 576.'),num('Un triangle rectangle a des côtés de l’angle droit de 1,5 m et 2 m. Calcule l’hypoténuse (en m).',2.5,'1,5² + 2² = 6,25.'),pick('ABC : AB = 9, AC = 12, BC = 15. Où est l’angle droit ?',['A','B','C'],'A','BC² = AB² + AC², donc l’angle droit est en A.')]
],
thales:[
 [pick('Dans le triangle ABC, M ∈ [AB], N ∈ [AC] et (MN) ∥ (BC). Quel rapport est égal à AM/AB ?',['AN/AC','AC/AN','AB/AM'],'AN/AC','Compare les longueurs correspondantes.'),num('Dans le triangle ABC, M appartient à [AB], N appartient à [AC] et (MN) ∥ (BC). AM = 2, AB = 8 et AC = 20. Calcule AN.',5,'AN = 20 × 2 ÷ 8.'),num('Dans le triangle ABC, M appartient à [AB], N appartient à [AC] et (MN) ∥ (BC). AM = 3, AB = 6 et BC = 14. Calcule MN.',7,'MN = 14 × 3 ÷ 6.'),pick('Dans le triangle ABC, M appartient à [AB] et N à [AC]. AM/AB = 2/5 et AN/AC = 4/10. Les droites (MN) et (BC) sont-elles parallèles ?',['Oui','Non'],'Oui','Les deux rapports sont égaux : réciproque de Thalès.')],
 [num('Dans le triangle ABC, M appartient à [AB], N appartient à [AC] et (MN) ∥ (BC). AM = 4, AB = 12 et BC = 18. Calcule MN.',6,'18 × 4 ÷ 12.'),num('Sur un sol horizontal, une tige verticale de 2 m projette une ombre de 3 m. Au même moment, une tour verticale projette une ombre de 18 m. Quelle est la hauteur de la tour (en m) ?',12,'Les rayons sont parallèles : 18 × 2 ÷ 3.','MO'),pick('Dans le triangle ABC, M appartient à [AB] et N à [AC]. AM/AB = 3/7 et AN/AC = 4/7. Les droites (MN) et (BC) peuvent-elles être parallèles ?',['Oui','Non'],'Non','Les rapports sont différents : contraposée.'),num('Dans le triangle ABC, M appartient à [AB], N appartient à [AC] et (MN) ∥ (BC). AM = 6, AN = 8 et AC = 20. Calcule AB.',15,'AB = 6 × 20 ÷ 8.')],
 [num('Dans le triangle ABC, M appartient à [AB], N appartient à [AC] et (MN) ∥ (BC). AM = 2, AB = 5 et MN = 6. Calcule BC.',15,'BC = 6 × 5 ÷ 2.'),pick('Deux triangles en nœud papillon ont A pour sommet commun. Les points B, A, M sont alignés dans cet ordre, de même que C, A, N, et (BC) ∥ (MN). Quelle égalité est vraie ?',['AM/AB = AN/AC','AM/AB = AC/AN','AM/AN = AC/AB'],'AM/AB = AN/AC','Respecte les côtés correspondants.'),num('Dans une configuration en nœud papillon, B, A, M sont alignés dans cet ordre, de même que C, A, N. Les droites (BC) et (MN) sont parallèles. AM = 4, AB = 10 et AC = 15. Calcule AN.',6,'15 × 4 ÷ 10.'),pick('Quel énoncé permet de démontrer un parallélisme avec des rapports égaux et des points alignés dans le même ordre ?',['Thalès direct','Réciproque de Thalès','Contraposée'],'Réciproque de Thalès','On vérifie l’alignement et les rapports.')]
],
decimaux:[
 [pick('Dans 7,34, quel est le chiffre des dixièmes ?',['7','3','4'],'3','Le premier chiffre après la virgule.','RE'),num('Écris 5 unités et 8 dixièmes sous forme décimale.',5.8,'8 dixièmes = 0,8.','RE'),pick('Quel nombre est le plus grand ?',['3,09','3,9','3,19'],'3,9','3,90 est plus grand que 3,19.'),num('La balise est à 2,4 km. Avance de 0,3 km. Nouvelle position ?',2.7,'2,4 + 0,3 = 2,7.')],
 [num('Écris 6 unités et 7 centièmes.',6.07,'7 centièmes = 0,07.','RE'),pick('Quel nombre vaut 4,7 ?',['4,07','4,70','4,007'],'4,70','Un zéro final ne change pas la valeur.','RE'),num('Calcule 4,09 + 0,06.',4.15,'9 + 6 = 15 centièmes.'),num('Une sonde avance de 0,08 km depuis 3,97 km. Nouvelle position ?',4.05,'3,97 + 0,08 = 4,05.')],
 [num('Calcule 2,4 + 1,08.',3.48,'Aligne les virgules.'),num('Calcule 5,2 − 0,75.',4.45,'5,20 − 0,75 = 4,45.'),num('Trois modules de 1,25 kg chacun : masse totale en kg ?',3.75,'3 × 1,25 = 3,75.'),num('Sur une trajectoire rectiligne, le vaisseau avance de 12,5 km puis de 0,75 km, et recule de 2,3 km. À quelle distance du point de départ se trouve-t-il (en km) ?',10.95,'12,50 + 0,75 − 2,30 = 10,95.')]
],
fractions:[
 [pick('Dans la fraction 3/4, que représente 4 ?',['Le numérateur','Le dénominateur','Le nombre de parts prises'],'Le dénominateur','Le dénominateur indique le nombre de parts égales.','RE'),num('Calcule 1/4 de 20.',5,'20 ÷ 4 = 5.'),num('Calcule 3/5 de 25.',15,'25 ÷ 5 × 3 = 15.'),num('Sur 28 caisses, 3/7 sont réservées. Combien restent disponibles ?',16,'28 − 28 ÷ 7 × 3 = 16.')],
 [num('Calcule 2/3 de 21.',14,'21 ÷ 3 × 2 = 14.'),pick('Quelle fraction est égale à 2/3 ?',['4/6','3/4','2/6'],'4/6','Multiplie numérateur et dénominateur par 2.'),num('Un équipage consomme 5/8 de 32 litres. Combien de litres ?',20,'32 ÷ 8 × 5 = 20.'),num('Sur 45 caisses de provisions, 2/5 sont données à un autre navire. Combien de caisses restent ?',27,'45 − 18 = 27.')],
 [pick('Calcule 1/4 + 2/4.',['3/4','3/8','2/8'],'3/4','Les dénominateurs sont identiques.'),pick('Calcule 1/2 + 1/4.',['2/6','3/4','2/4'],'3/4','1/2 = 2/4.'),num('Sur 24 caisses, on réserve 1/3 puis 1/4 du total, sans chevauchement. Combien de caisses sont réservées au total ?',14,'8 + 6 = 14.'),num('On utilise 2/5 puis 1/10 de 40 litres (lots distincts). Combien de litres restent ?',20,'40 − 16 − 4 = 20.')]
],
scratch:[
 [pick('Sur une grille où x augmente vers la droite, le robot est en (0, 0). Quelle instruction augmente x de 1 ?',['Droite','Haut','Bas'],'Droite','La droite augmente x.','RE'),robot([0,4],[2,2],[[1,3]]),robot([0,0],[4,2],[[2,0],[2,1]]),robot([4,4],[0,1],[[2,4],[2,3],[2,2]])],
 [pick('Les instructions R, L et U signifient respectivement droite, gauche et haut, d’une case. Quelle suite déplace le robot de 3 cases vers la droite, sans changer de ligne ?',['RRR','RUR','LLL'],'RRR','Chaque R correspond à une case vers la droite.','CH'),robot([0,4],[4,4],[[2,4],[2,3]]),robot([4,0],[0,4],[[2,0],[2,1],[2,2],[2,3]]),robot([0,2],[4,2],[[1,2],[2,2],[3,2],[3,1]])],
 [pick('Que fait une boucle « répéter 4 fois : avancer de 1 case » ?',['Avance de 4 cases','Avance de 1 case','Avance de 5 cases'],'Avance de 4 cases','La même instruction est répétée quatre fois.','CH'),robot([0,0],[4,4],[[1,0],[1,1],[3,3]]),robot([4,0],[0,3],[[3,0],[3,1],[2,2],[1,3]]),robot([0,4],[4,0],[[1,4],[1,3],[1,2],[3,0],[3,1],[3,2]])]
]};
export function questions(id,stage){const base=games[id].stages[stage];return [{...base,skill:id==='scratch'?'CH':id==='decimaux'&&stage<2?'RE':'CA'},...bank[id][stage]].map((q,i)=>({...q,id:stage+':'+i,name:base.name}));}
export function attemptQuestions(id,stage,state){const stored=state?.generated?.[stage];return Array.isArray(stored)&&stored.length===FIVE?stored:questions(id,stage);}
export function createAttempt(id,state,rng=Math.random){
 const recent=(state.history||[]).slice(-8),used=[];
 const seen=recent.flatMap(old=>[0,1,2].flatMap(stage=>attemptQuestions(id,stage,old).map(questionFingerprint)));
 state.generated=[0,1,2].map(stage=>questions(id,stage).map((base,index)=>{
  const q=chooseVariant(id,stage,index,base,seen,rng,used);used.push(questionFingerprint(q));return q;
 }));
 return state.generated;
}
export function questionRows(id,first,state){return [0,1,2].flatMap(stage=>attemptQuestions(id,stage,state).map(q=>({topic:q.name+' · '+q.prompt,item:arcadeItem(id,q,stage,Number(q.id.split(':')[1])),points:typeof first[q.id]==='boolean'?(first[q.id]?1:0):null,max:1,details:[{skill:q.skill,points:typeof first[q.id]==='boolean'?(first[q.id]?1:0):null,max:1}]})))}
export function nextIndex(state,stage){for(let i=0;i<FIVE;i++)if(!state.passed.includes(stage+':'+i))return i;return FIVE;}
export function freshState(raw){const v=raw&&typeof raw==='object'?raw:{};let history=Array.isArray(v.history)?v.history.slice():[];const first=v.first&&typeof v.first==='object'?v.first:{};
 if(v.schema!==2){if((v.done?.length||Object.keys(first).length))history.push({schema:1,done:v.done||[],first:{...first},earned:v.earned===true});return {schema:2,done:[],passed:[],earned:v.earned===true,first:{},history,generated:null}}
 const passed=Array.isArray(v.passed)?[...new Set(v.passed.filter(k=>typeof k==='string'&&/^[0-2]:[0-4]$/.test(k)))]:[];
 const generated=Array.isArray(v.generated)&&v.generated.length===3&&v.generated.every((row,s)=>Array.isArray(row)&&row.length===5&&row.every((q,i)=>q&&q.id===s+':'+i&&typeof q.prompt==='string'&&typeof q.type==='string'))?v.generated:null;
 return {schema:2,passed,done:[0,1,2].filter(s=>Array.from({length:5},(_,i)=>s+':'+i).every(k=>passed.includes(k))),earned:v.earned===true,first:{...first},history,generated};
}
export function answerQuestion(state,stage,index,ok){const key=stage+':'+index;if(!Number.isInteger(stage)||stage<0||stage>2||!Number.isInteger(index)||index<0||index>=5||index!==nextIndex(state,stage))return false;
 if(!Object.hasOwn(state.first,key))state.first[key]=!!ok;
 if(ok){state.passed.push(key);if(nextIndex(state,stage)===FIVE&&!state.done.includes(stage))state.done.push(stage);if(state.done.length===3)state.earned=true;}return true;}

export function parseAnswer(raw){const v=String(raw).trim().replace(/−/g,'-').replace(',','.');return /^[+-]?[0-9]+(?:[.][0-9]+)?$/.test(v)&&Number.isFinite(Number(v))?Number(v):null;}
