/* V1.28 : capsule de Pythagore. Une piste audio facultative par scène. */
(function(root){
'use strict';
const scenes=[
['Le temple des hauteurs','Une leçon à Crotone','intro',['Une longueur inconnue…'],'Bienvenue, mes jeunes élèves. Ici, dans notre école, nous apprenons à comprendre le monde par les nombres et les figures. Un bâtisseur doit réparer un pont. Mais comment trouver une longueur sans la mesurer ? Approchez-vous. Nous allons observer un triangle rectangle, puis découvrir comment calculer ses longueurs et reconnaître un angle droit.'],
['Les trois côtés','Reconnaître l’hypoténuse','right',['ABC est rectangle en A.','BC est l’hypoténuse.'],'Observe ce triangle A B C. Le petit carré indique un angle droit en A. Le côté situé en face de cet angle droit, B C, est l’hypoténuse. C’est le plus long côté du triangle rectangle. Attention : on ne choisit pas le côté qui semble le plus long sur un dessin.'],
['La règle d’or','Les aires des carrés','squares',['3² + 4² = 9 + 16 = 25 = 5²','BC² = AB² + AC²'],'Imagine un triangle rectangle dont les côtés mesurent trois, quatre et cinq unités. Construisons un carré de neuf petits carreaux et un carré de seize carreaux. Déplaçons tous ces carreaux dans le grand carré : elles remplissent exactement ses vingt-cinq cases. Cet exemple illustre le théorème de Pythagore : dans tout triangle rectangle, le carré de l’hypoténuse est égal à la somme des carrés des deux autres côtés. B C au carré égale A B au carré plus A C au carré si le triangle est rectangle en A.'],
['Le pont','Calculer l’hypoténuse','direct',['ABC est rectangle en A.','D’après le théorème de Pythagore :','BC² = AB² + AC²'],'Nous connaissons deux longueurs : A B vaut six centimètres et A C vaut huit centimètres. Calculons B C. Avant tout calcul, écris que le triangle est rectangle en A, puis cite le théorème de Pythagore et écris l’égalité avec les lettres.'],
['Le pont','Du carré à la longueur','direct',['BC² = 6² + 8²','BC² = 36 + 64 = 100','BC = √100 = 10 cm'],'Remplaçons les lettres par les nombres. Six au carré vaut trente-six. Huit au carré vaut soixante-quatre. Leur somme vaut cent. Nous avons obtenu B C au carré, pas encore B C ! La longueur est positive, donc on prend la racine carrée de cent. B C mesure dix centimètres.'],
['Le treuil','Calculer un côté de l’angle droit','leg',['BC² = AB² + AC²','AC² = BC² − AB²'],'Un autre problème nous attend. Le câble mesure treize centimètres sur notre plan et le côté A B mesure cinq centimètres. Le triangle est rectangle en A. Cette fois, la longueur inconnue est A C, un côté de l’angle droit. On écrit exactement la même égalité de Pythagore, puis on isole A C au carré par une soustraction.'],
['Le treuil','Terminer le calcul','leg',['AC² = 13² − 5²','AC² = 169 − 25 = 144','AC = √144 = 12 cm'],'Treize au carré moins cinq au carré donne cent quarante-quatre. La racine carrée de cent quarante-quatre vaut douze. Le côté A C mesure donc douze centimètres. Pour trouver un côté de l’angle droit, soustrais le carré du côté connu au carré de l’hypoténuse.'],
['Le bâtisseur','Tester l’égalité','reciprocal',['ST² = 15² = 225','RS² + RT² = 9² + 12² = 225'],'Le bâtisseur affirme que son triangle R S T est rectangle. Nous ne le savons pas encore. Le plus grand côté est S T, de longueur quinze. Calcule séparément S T au carré, puis la somme de R S au carré et de R T au carré. Les deux résultats valent deux cent vingt-cinq.'],
['Le bâtisseur','Utiliser la réciproque','reciprocal',['ST² = RS² + RT²','D’après la réciproque de Pythagore,','RST est rectangle en R.'],'L’égalité est vérifiée. D’après la réciproque du théorème de Pythagore, le triangle R S T est rectangle en R, le sommet opposé au plus grand côté. Tu vois la différence ? Le théorème direct calcule une longueur dans un triangle déjà rectangle. La réciproque démontre qu’il est rectangle.'],
['La fausse rune','Comparer les carrés','counter',['JK² = 9² = 81','IJ² + IK² = 5² + 7² = 74','81 ≠ 74'],'Un autre triangle a pour côtés cinq, sept et neuf centimètres. Le plus grand côté est J K. Son carré vaut quatre-vingt-un. La somme des carrés des deux autres côtés vaut vingt-cinq plus quarante-neuf, soit soixante-quatorze. Les deux résultats sont différents.'],
['La fausse rune','Utiliser la contraposée','counter',['JK² ≠ IJ² + IK²','D’après la contraposée de Pythagore,','IJK n’est pas rectangle.'],'D’après la contraposée du théorème de Pythagore, le triangle I J K n’est pas rectangle. Ne dis pas qu’il est rectangle parce que les résultats sont proches. Une égalité doit être exacte. Dans cet exercice, aucune marque d’angle droit ne doit être dessinée avant la conclusion.'],
['Le sceau du savoir','Choisir la bonne propriété','summary',['Longueur dans un triangle rectangle → Théorème direct','Égalité vérifiée → Réciproque','Égalité non vérifiée → Contraposée'],'Retenons ces trois situations. Si le triangle est déjà rectangle et que tu cherches une longueur, utilise le théorème direct. Pour démontrer qu’il est rectangle, vérifie l’égalité et utilise la réciproque. Si l’égalité est fausse, utilise la contraposée. Maintenant, prépare ton brouillon et passe le quiz. Il est sans note : il sert à vérifier que tu es prêt à refaire une évaluation.']
];
// Dialogues fictifs : une voix par intervenant, et une question d'élève lorsque cela éclaire la notion.
const questions={
 1:['Nikos','Maître, comment reconnaître le côté que je dois utiliser ?'],
 2:['Daphné','Et si nous pouvions compter les petits carreaux pour comprendre cette égalité ?'],
 3:['Léon','Comment trouver la longueur du côté incliné sans la mesurer ?'],
 5:['Nikos','Et si je connais déjà l’hypoténuse, dois-je encore additionner ?'],
 7:['Daphné','Comment savoir si le triangle du bâtisseur est vraiment rectangle ?'],
 9:['Léon','Et si les deux résultats sont presque égaux, est-ce suffisant ?'],
 11:['Nikos','Maître, comment choisir entre les trois propriétés ?']
};
function dialogue(i){let s=scenes[i],q=questions[i];return [...(q?[{speaker:q[0],text:q[1]}]:[]),{speaker:'Pythagore',text:s[4]}]}
const quiz=[
{q:'ABC est rectangle en A. AB = 9 cm, AC = 12 cm. Calcule BC.',answer:15,hint:'BC² = 9² + 12² = 225 ; BC = √225 = 15 cm.'},
{q:'ABC est rectangle en A. BC = 17 cm, AB = 8 cm. Calcule AC.',answer:15,hint:'AC² = 17² − 8² = 225 ; AC = 15 cm.'},
{q:'Un triangle a pour côtés 6, 8 et 10 cm. Quelle propriété permet de démontrer qu’il est rectangle ?',options:['Théorème direct','Contraposée','Réciproque'],answer:'Réciproque',hint:'10² = 6² + 8² = 100. La réciproque permet de conclure qu’il est rectangle.'},
{q:'Un triangle a pour côtés 4, 6 et 8 cm. Quelle propriété permet de démontrer que ce triangle n’est pas rectangle ?',options:['Réciproque','Contraposée','Théorème direct'],answer:'Contraposée',hint:'8² = 64 et 4² + 6² = 52. La contraposée permet de conclure qu’il n’est pas rectangle.'}
];
const norm=v=>String(v??'').trim().replace(/−/g,'-').replace(/,/g,'.').replace(/\s/g,'').toLowerCase();
function equal(e,v){let a=norm(v);return typeof e==='number'?/^[-+]?\d+(?:\.\d+)?$/.test(a)&&Math.abs(Number(a)-e)<1e-8:!!a&&a===norm(e)}
function score(qs,answers){return qs.reduce((sum,q,i)=>sum+q.expected.reduce((n,e,j)=>n+Number(equal(e,answers[i]?.[j])),0)/q.expected.length,0)*3/4}
function fresh(bank,excluded=[]){return Array.from({length:4},(_,i)=>{let q;for(let t=0;t<100;t++){q=bank.homeworkQuestion(1,i);if(!excluded.includes(q.t))return q}throw Error('Impossible de tirer une nouvelle question. Réessaie.')})}
root.AstreonPythagore=Object.freeze({scenes,quiz,equal,score,fresh,dialogue});
})(globalThis);
