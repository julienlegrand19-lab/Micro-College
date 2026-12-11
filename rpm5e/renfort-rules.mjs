// R5.21 — Complementary practice, separate from the historical 15-item scores.
const fr=n=>String(n).replace('.',',');
const int=(r,a,b)=>a+Math.floor(r()*(b-a+1));
export const topics=Object.freeze([
['division','Opérations · division euclidienne'],['mental','Opérations · décimaux'],['estimate','Opérations · vraisemblance'],['signed','Relatifs · enchaînement'],['absolute','Relatifs · valeur absolue'],['order','Relatifs · rangement'],['fraction','Fractions · fraction d’une quantité'],['mixed','Fractions · écriture mixte'],['decimal','Fractions · écriture décimale'],['power','Puissances · produit'],['pattern','Calcul littéral · motifs évolutifs'],['distributive','Calcul littéral · différence'],['height','Triangles · hauteurs'],['circle','Triangles · cercle circonscrit'],['parallel','Angles · correspondants'],['rhombus','Parallélogrammes · propriétés'],['area','Aires · conversion'],['pie','Statistiques · diagramme circulaire'],['frequency','Statistiques · fréquence décimale'],['probability','Probabilités · échelle'],['speed','Proportionnalité · vitesse'],['recipe','Proportionnalité · recette'],['function','Fonctions · tableau de valeurs'],['graph','Fonctions · proportionnalité graphique'],['input','Programmation · entrée/sortie'],['repeat','Programmation · répétition de séquence']
]);
const num=(prompt,answer,hint,why)=>({type:'number',prompt,answer,hint,why});
const choice=(prompt,answer,options,hint,why)=>({type:'choice',prompt,answer,options,hint,why});
export function drill(id,seed){
 let v=seed>>>0;const r=()=>{v=(Math.imul(v,1664525)+1013904223)>>>0;return v/4294967296;};r();r();
 const a=int(r,2,9),b=int(r,2,9),c=int(r,1,7),n=a*b+c;
 switch(id){
 case 'division':{const rest=c%a;return num('Dans la division euclidienne de '+(a*b+rest)+' par '+a+', quel est le reste ?',rest,'Écris dividende = diviseur × quotient + reste.',''+(a*b+rest)+' = '+a+' × '+b+' + '+rest+'.');}
 case 'mental':return num('Calcule '+fr(a/10)+' × '+b+'.',a*b/10,'Calcule le produit entier puis divise par 10.',''+a+' × '+b+' ÷ 10 = '+fr(a*b/10)+'.');
 case 'estimate':return choice('Quel ordre de grandeur convient à '+(10*a+1)+' × '+(10*b-1)+' ?',100*a*b,[100*a*b,10*a*b,a*b],'Arrondis les deux facteurs à la dizaine.',''+10*a+' × '+10*b+' = '+100*a*b+'.');
 case 'signed':return num('Calcule (−'+a+') + '+b+' − (−'+c+').',-a+b+c,'Soustraire un négatif revient à ajouter son opposé.','−'+a+' + '+b+' + '+c+' = '+(-a+b+c)+'.');
 case 'absolute':return num('Quelle est la valeur absolue de −'+fr(a/2)+' ?',a/2,'La valeur absolue est une distance à zéro.','Elle vaut '+fr(a/2)+'.');
 case 'order':return choice('Range −'+a+', '+b+' et 0 dans l’ordre croissant.','−'+a+' < 0 < '+b,['−'+a+' < 0 < '+b,'0 < −'+a+' < '+b,b+' < 0 < −'+a],'Le négatif précède zéro, puis le positif.','−'+a+' < 0 < '+b+'.');
 case 'fraction':return num('Calcule '+(a-1)+'/'+a+' de '+a*b+'.',(a-1)*b,'Divise par le dénominateur, multiplie par le numérateur.',''+a*b+' ÷ '+a+' × '+(a-1)+' = '+(a-1)*b+'.');
 case 'mixed':return num('Dans '+(a*b+1)+'/'+a+' = entier + 1/'+a+', quel est l’entier ?',b,'Effectue une division euclidienne.',''+(a*b+1)+' = '+a+' × '+b+' + 1.');
 case 'decimal':return num('Écris '+a+'/10 sous forme décimale.',a/10,'Divise par 10.',''+a+'/10 = '+fr(a/10)+'.');
 case 'power':return num('Calcule '+a+' × '+b+'².',a*b*b,'Calcule d’abord le carré.',''+a+' × '+b*b+' = '+a*b*b+'.');
 case 'pattern':return num('Un motif comporte 3 carreaux au départ puis '+a+' carreaux supplémentaires par étape. Combien à l’étape '+b+' (étape 0 = départ) ?',3+a*b,'Écris 3 + '+a+'n.','3 + '+a+' × '+b+' = '+(3+a*b)+'.');
 case 'distributive':return choice('Développe '+a+'(x − '+b+').',a+'x − '+a*b,[a+'x − '+a*b,a+'x − '+b,a+'x + '+a*b],'Distribue le facteur à chacun des termes.',''+a+' × x − '+a+' × '+b+' = '+a+'x − '+a*b+'.');
 case 'height':return choice('Quelle droite est la hauteur issue de A dans ABC ?','La perpendiculaire à (BC) passant par A',['La perpendiculaire à (BC) passant par A','La droite passant par A et le milieu de [BC]','La droite (BC)'],'Une hauteur part du sommet et est perpendiculaire au côté opposé.','La hauteur issue de A passe par A et est perpendiculaire à (BC).');
 case 'circle':return choice('Dans un triangle rectangle en A, où se situe le centre du cercle circonscrit ?','Au milieu de [BC]',['Au milieu de [BC]','En A','Au milieu de [AB]'],'Identifie l’hypoténuse.','Le milieu de l’hypoténuse est équidistant des trois sommets.');
 case 'parallel':return num('Deux droites parallèles sont coupées par une sécante. Un angle mesure '+(10*a)+'°. Combien mesure l’angle correspondant ?',10*a,'Les angles correspondants ont la même mesure.',''+10*a+'°.');
 case 'rhombus':return choice('Les diagonales d’un parallélogramme sont perpendiculaires. Quelle nature peut-on affirmer ?','Losange',['Losange','Rectangle nécessairement','Carré nécessairement'],'Utilise une propriété caractéristique du losange.','Un parallélogramme à diagonales perpendiculaires est un losange.');
 case 'area':return num('Convertis '+a+' m² en dm².',a*100,'1 m² = 100 dm².',''+a+' × 100 = '+a*100+' dm².');
 case 'pie':return num('Dans un diagramme circulaire, une catégorie représente '+a+' dixièmes du total. Quel angle en degrés ?',36*a,'Un tour mesure 360°.','360 × '+a+'/10 = '+36*a+'°.');
 case 'frequency':return num('Une catégorie compte '+a+' éléments sur 20. Donne sa fréquence décimale.',a/20,'Divise l’effectif par le total.',''+a+' ÷ 20 = '+fr(a/20)+'.');
 case 'probability':return num('Une urne contient '+a+' boules bleues et '+b+' rouges. Quelle est la probabilité de tirer une boule verte ?',0,'Aucune issue favorable.','L’événement est impossible : probabilité 0.');
 case 'speed':return num('À vitesse constante de '+10*a+' km/h, quelle distance parcourt-on en '+b+' h ?',10*a*b,'Distance = vitesse × durée.',''+10*a+' × '+b+' = '+10*a*b+' km.');
 case 'recipe':return num('Une recette pour 2 personnes exige '+a*20+' g de farine. Combien pour '+2*b+' personnes ?',a*20*b,'Multiplie les deux quantités par '+b+'.',''+a*20+' × '+b+' = '+a*20*b+' g.');
 case 'function':return num('Le prix P en fonction du nombre n de billets est P = '+a+'n + '+b+'. Complète le tableau pour n = '+c+'.',a*c+b,'Remplace n par sa valeur.','P = '+a+' × '+c+' + '+b+' = '+(a*c+b)+'.');
 case 'graph':return choice('Un nuage de points non nul est aligné sur une droite qui ne passe pas par l’origine. Représente-t-il une proportionnalité ?','Non',['Oui','Non'],'Une situation de proportionnalité correspond à une droite passant par l’origine.','La droite ne passe pas par l’origine.');
 case 'input':return num('Entrée : '+c+'. Programme : multiplier l’entrée par '+a+' puis ajouter '+b+'. Prévois la sortie.',a*c+b,'Respecte l’ordre des deux opérations.',''+a+' × '+c+' + '+b+' = '+(a*c+b)+'.');
 case 'repeat':return num('Répéter '+a+' fois : avancer de '+b+' cases puis de '+c+' cases. Combien de cases au total ?',a*(b+c),'Chaque répétition contient deux déplacements.',''+a+' × ('+b+' + '+c+') = '+a*(b+c)+'.');
 default:throw Error('Atelier inconnu');
 }}
export function correct(q,v){if(q.type==='choice')return String(v)===String(q.answer);const s=String(v??'').trim().replace(/−/g,'-').replace(',','.');return /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(s)&&Math.abs(Number(s)-q.answer)<1e-8;}
