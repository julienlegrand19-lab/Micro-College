import {topics,topicMap} from './catalogue.mjs';
export const gameNotions={
  "pyramides": [
    "pyramide-vocabulaire",
    "pyramide-patron",
    "volumes",
    "pyramide-hauteur",
    "conversion-volume"
  ],
  "alchimiste": [
    "relatifs-add",
    "relatifs-mult",
    "priorites",
    "expression",
    "distributivite",
    "equation"
  ],
  "signes": [
    "relatifs-add",
    "relatifs-mult",
    "relatifs",
    "priorites"
  ],
  "pythagore": [
    "hypotenuse",
    "carres",
    "pythagore",
    "pythagore-reciproque",
    "pythagore-contraposee"
  ],
  "thales": [
    "thales-correspondance",
    "thales",
    "thales-papillon",
    "thales-reciproque",
    "thales-contraposee"
  ],
  "decimaux": [
    "decimal-position",
    "decimal-comparer",
    "decimaux",
    "decimal-produit"
  ],
  "fractions": [
    "fractions",
    "fraction-equivalente",
    "fraction-add",
    "fraction-mult",
    "fraction-div"
  ],
  "scratch": [
    "scratch-sequence",
    "scratch-boucles"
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
    "scratch-boucles"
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
 return {id:t.id,title:t.title,repere:t.repere,status:t.videoStatus,sourceVideo:t.videoId,objectif:'Comprendre et appliquer : '+t.title,prerequis:t.prereqs,plan:t.scenes.map((text,i)=>({scene:i+1,narration:text,visual:'Illustrer le raisonnement par des objets, figures ou écritures mathématiques exactes.',durationHint:20})),verification:t.check,requirements:['Une notion par capsule','Voix française naturelle','Sous-titres lisibles','Écritures mathématiques exactes','Contrôle visuel avant diffusion']};
}
