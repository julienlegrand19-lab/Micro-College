/* Cartographie pédagogique : objectifs travaillés, jamais une preuve de maîtrise. */
export const competencyNames=Object.freeze({CH:'Chercher',MO:'Modéliser',RE:'Représenter',RA:'Raisonner',CA:'Calculer',CO:'Communiquer'});
const maps={
 bat:{MO:'Modéliser un pont par un triangle rectangle.',RE:'Lire les longueurs et les côtés de la figure.',RA:'Choisir la relation de Pythagore adaptée.',CA:'Calculer la longueur manquante.'},
 leo:{CH:'Choisir une construction et tester les points.',RE:'Construire une médiatrice avec le compas.',RA:'Vérifier la perpendicularité et le passage par le milieu.'},
 pyramides:{MO:'Choisir une formule d’aire ou de volume pour une situation concrète.',RE:'Lire les figures et identifier la base et la hauteur.',RA:'Retrouver une dimension à partir du volume.',CA:'Calculer les aires, volumes et conversions.'},
 alchimiste:{MO:'Traduire les dettes, variations de température et programmes en calculs.',RA:'Retrouver le nombre de départ d’un programme de calcul.',CA:'Calculer avec les relatifs et respecter les priorités.'},
 signes:{MO:'Traduire des variations de température en produits.',RA:'Déterminer le signe à partir du nombre de facteurs négatifs.',CA:'Effectuer les opérations sur les nombres relatifs.'},
 pythagore:{MO:'Modéliser une échelle, un rectangle ou une distance par un triangle rectangle.',RE:'Identifier l’hypoténuse et les côtés sur une figure.',RA:'Choisir le théorème, la réciproque ou la contraposée.',CA:'Calculer des carrés, des racines et des longueurs.'},
 thales:{MO:'Utiliser un modèle de proportionnalité, notamment pour les ombres.',RE:'Repérer les côtés homologues et les configurations en papillon.',RA:'Choisir le théorème ou sa réciproque et comparer les rapports.',CA:'Calculer des rapports et des longueurs.'},
 scratch:{CH:'Tester et décomposer un trajet en instructions.',MO:'Traduire un déplacement en programme.',RE:'Se repérer sur une grille.',RA:'Vérifier l’ordre des instructions et le résultat d’une boucle.'},
 fractions:{MO:'Traduire un partage ou une quantité en fraction.',RE:'Identifier numérateur, dénominateur et fractions équivalentes.',RA:'Comparer des fractions et organiser les étapes d’un partage.',CA:'Effectuer des opérations sur des fractions.'},
 decimaux:{MO:'Traduire des déplacements et des mesures en opérations.',RE:'Lire et écrire des nombres décimaux et repérer les rangs.',RA:'Comparer les nombres et contrôler leur ordre.',CA:'Effectuer des opérations décimales.'},
 delta:{RE:'Utiliser les écritures et les signes des nombres relatifs.',RA:'Choisir les règles de signes et les priorités.',CA:'Calculer avec les nombres relatifs.'},
 dnb:{CH:'Extraire les données utiles et décomposer les problèmes.',MO:'Traduire une situation par une formule ou une expression.',RE:'Lire les figures et les représentations numériques.',RA:'Construire ou sélectionner les étapes d’un raisonnement.',CA:'Effectuer les calculs numériques, géométriques et littéraux.',CO:'Organiser une démonstration ou une réponse guidée.'},
 cuisine:{MO:'Adapter une recette à un effectif différent.',RE:'Représenter une fraction par des parts égales.',CA:'Calculer les parts et les quantités proportionnelles.'},
 robots:{CH:'Tester les ordres et le nombre de répétitions.',MO:'Traduire un objectif en programme.',RA:'Vérifier la suite des opérations.',CA:'Calculer les résultats intermédiaires.'},
 abyssia:{MO:'Traduire une variation de profondeur en nombre relatif.',RE:'Lire une profondeur sur un axe.',RA:'Choisir le sens de déplacement.',CA:'Calculer des différences de nombres relatifs.'},
 enquetes:{CH:'Repérer les longueurs utiles et le plus grand côté.',RE:'Identifier les côtés dans une figure.',RA:'Établir une preuve par la réciproque ou la contraposée.',CA:'Comparer les carrés des longueurs.',CO:'Assembler les étapes et la conclusion d’une démonstration guidée.'},
 andromede:{RE:'Écrire un nombre en notation scientifique.',CA:'Déterminer la puissance de dix et le coefficient.'},
 city:{CH:'Tester des dimensions compatibles avec deux contraintes.',MO:'Traduire les contraintes par une aire et un périmètre.',RE:'Construire un terrain sur un quadrillage.',RA:'Vérifier simultanément les deux contraintes.',CA:'Calculer les aires et périmètres.'},
 hasards:{MO:'Modéliser une probabilité par une roue.',RE:'Représenter une proportion par des secteurs.',RA:'Comparer fréquence expérimentale et probabilité.',CA:'Calculer les proportions et les fréquences.'},
 miroirs:{RE:'Construire une image sur le quadrillage.',RA:'Appliquer les propriétés de la transformation.',CA:'Déterminer les coordonnées ou déplacements.'},
 solides:{CH:'Tester des dimensions respectant le volume demandé.',MO:'Utiliser un assemblage de cubes comme modèle de volume.',RE:'Construire et lire un pavé droit.',RA:'Retrouver une dimension et vérifier les contraintes.',CA:'Calculer les aires de base et volumes.'}
};
export const gameCompetencies=Object.freeze(Object.fromEntries(Object.entries(maps).map(([id,map])=>[id,Object.freeze({...map})])));
export function competenciesFor(game){const map=Object.hasOwn(gameCompetencies,game)?gameCompetencies[game]:null;return Object.entries(competencyNames).map(([code,name])=>({code,name,worked:!!map?.[code],objective:map?.[code]||null}));}
export function workedNames(game){return competenciesFor(game).filter(c=>c.worked).map(c=>c.name);}
export function createCompetencyPanel(doc,game,{compact=false}={}){
 if(!Object.hasOwn(gameCompetencies,game))return null;
 const el=(tag,txt)=>{const n=doc.createElement(tag);if(txt)n.textContent=txt;return n;};
 const root=el(compact?'div':'details');root.className='game-competencies';root.dataset.gameCompetencies=game;
 const names=workedNames(game);
 root.append(el(compact?'p':'summary','Compétences travaillées : '+names.join(' · ')));
 if(!compact){
  const list=el('ul');for(const c of competenciesFor(game)){const li=el('li');li.append(el('strong',c.name+' — '),doc.createTextNode(c.worked?c.objective:'Non ciblée dans cette activité.'));list.append(li);}root.append(list,el('p','Objectifs pédagogiques de l’activité. Les résultats évalués et les niveaux validés sont distincts.'));
 }
 return root;
}
export function pageGame(path,search=''){
 const query=new URLSearchParams(search);
 if(/\/arcades\//.test(path))return ['signes','pythagore','thales','decimaux','fractions','scratch'].includes(query.get('jeu'))?query.get('jeu'):'signes';
 if(/\/remediation\/parc\/(?:atelier|jeu)\.html$/.test(path))return query.get('jeu');
 if(/\/remediation\/royaume\/campagne\.html$/.test(path))return 'delta';
 if(/\/remediation\/royaume\/pyramides\.html$/.test(path)||/\/pyramides(?:\/|$)/.test(path))return 'pyramides';
 if(/\/alchimiste(?:\/|$)/.test(path))return 'alchimiste';
 if(/\/dnb\/chronolithe\.html$/.test(path))return 'dnb';
 return null;
}
