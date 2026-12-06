import {topics,topicMap} from './catalogue.mjs';
import {videosFor} from './videos.mjs';
export const gameNotions={
  "pyramides": [
    "pyramide-vocabulaire",
    "pyramide-patron",
    "volumes",
    "pyramide-hauteur",
    "conversion-volume",
    "cone",
    "cylindre",
    "agrandissement-aires-volumes"
  ],
  "alchimiste": [
    "relatifs-add",
    "relatifs-mult",
    "priorites",
    "expression",
    "distributivite",
    "equation",
    "reduire",
    "factoriser",
    "puissances-negatives",
    "notation-scientifique",
    "premiers",
    "facteurs-premiers"
  ],
  "signes": [
    "relatifs-add",
    "relatifs-mult",
    "relatifs",
    "priorites",
    "relatifs-comparer"
  ],
  "pythagore": [
    "hypotenuse",
    "carres",
    "pythagore",
    "pythagore-reciproque",
    "pythagore-contraposee",
    "inegalite-triangulaire",
    "angles-triangle",
    "reperage-plan"
  ],
  "thales": [
    "thales-correspondance",
    "thales",
    "thales-papillon",
    "thales-reciproque",
    "thales-contraposee",
    "echelles",
    "homothetie",
    "agrandissement-aires-volumes"
  ],
  "decimaux": [
    "decimal-position",
    "decimal-comparer",
    "decimaux",
    "decimal-produit",
    "arrondis",
    "decimal-division",
    "fraction-decimale",
    "monnaie"
  ],
  "fractions": [
    "fractions",
    "fraction-equivalente",
    "fraction-add",
    "fraction-mult",
    "fraction-div",
    "fraction-comparer",
    "divisibilite",
    "premiers",
    "facteurs-premiers",
    "pgcd"
  ],
  "scratch": [
    "scratch-sequence",
    "scratch-boucles",
    "scratch-variables",
    "tableur"
  ],
  "dnb": [
    "pythagore",
    "pythagore-reciproque",
    "pythagore-contraposee",
    "thales",
    "thales-reciproque",
    "thales-contraposee",
    "trigo",
    "fraction-add",
    "fraction-mult",
    "fraction-div",
    "distributivite",
    "double-distributivite",
    "identites",
    "equation",
    "scratch-boucles",
    "premiers",
    "facteurs-premiers",
    "pgcd",
    "notation-scientifique",
    "puissances-negatives",
    "reduire",
    "factoriser",
    "produit-nul",
    "fonctions",
    "fonction-lineaire",
    "fonction-affine",
    "trigo-longueurs",
    "trigo-angles",
    "cone",
    "sphere-boule",
    "translations",
    "rotations",
    "homothetie",
    "agrandissement-aires-volumes",
    "vitesse",
    "echelles",
    "pourcentages-evolution",
    "moyenne",
    "mediane",
    "diagrammes",
    "probabilites",
    "evenement-contraire",
    "probabilites-arbre",
    "scratch-variables",
    "tableur"
  ]
};
export function descendants(id){return topics.filter(t=>t.prereqs.includes(id)).map(t=>t.id);}
export function validateGraph(){
 const marks=new Map(),edges=topics.reduce((s,t)=>s+t.prereqs.length,0);
 function visit(id){if(!Object.hasOwn(topicMap,id))throw Error('Prérequis inconnu : '+id);if(marks.get(id)===1)throw Error('Cycle : '+id);if(marks.get(id)===2)return;marks.set(id,1);const t=topicMap[id];if(new Set(t.prereqs).size!==t.prereqs.length)throw Error('Prérequis répété '+id);for(const pre of t.prereqs)visit(pre);marks.set(id,2);}
 if(new Set(topics.map(t=>t.id)).size!==topics.length)throw Error('Identifiant dupliqué');for(const t of topics)visit(t.id);
 for(const ids of Object.values(gameNotions))for(const id of ids)if(!Object.hasOwn(topicMap,id))throw Error('Jeu : notion inconnue '+id);
 return {notions:topics.length,edges,games:Object.keys(gameNotions).length};
}
export function capsuleBrief(id){
 const t=topicMap[id];if(!t)return null;
 const reuse=videosFor(id);return {id:t.id,title:t.title,repere:t.repere,status:reuse.length?'video_existante':t.videoStatus,sourceVideo:reuse[0]?.id??null,reuse,objectif:'Comprendre et appliquer : '+t.title,prerequis:t.prereqs,plan:t.scenes.map((text,i)=>({scene:i+1,narration:text,visual:'Illustrer le raisonnement par des objets, figures ou écritures mathématiques exactes.',durationHint:20})),verification:t.check,requirements:['Une notion par capsule','Voix française naturelle','Sous-titres lisibles','Écritures mathématiques exactes','Contrôle visuel avant diffusion']};
}
