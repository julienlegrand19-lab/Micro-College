// P13: erreurs observées sur les champs des défis item1, sans diagnostic causal.
import {topicMap} from './catalogue.mjs';
import {candidateFor} from './capsules-candidates.mjs';
const fieldTopics={
  "CH1": [
    "vitesse",
    "vitesse"
  ],
  "CH3": [
    "multiplication",
    "multiplication",
    "multiplication"
  ],
  "CH4": [
    "aire-rectangle",
    "multiplication",
    "division"
  ],
  "MO1": [
    "fonction-affine",
    "fonction-affine",
    "fonction-affine"
  ],
  "MO2": [
    "expression",
    "expression"
  ],
  "MO3": [
    "scratch-sequence",
    "scratch-boucles"
  ],
  "MO4": [
    "fonction-lineaire",
    "fonction-lineaire",
    "fonction-lineaire"
  ],
  "RE1": [
    "translations",
    "translations"
  ],
  "RE2": [
    "fraction-decimale",
    "decimal-position",
    "decimal-position"
  ],
  "RE3": [
    "diagrammes",
    "diagrammes",
    "diagrammes"
  ],
  "RE4": [
    null,
    null,
    null,
    null
  ],
  "RA1": [
    "aire-rectangle",
    "perimetre"
  ],
  "RA3": [
    "carres",
    "carres",
    "pythagore-reciproque",
    "pythagore-reciproque"
  ],
  "RA4": [
    "multiplication",
    "expression",
    "decimal-comparer"
  ],
  "CA1": [
    "priorites"
  ],
  "CA2": [
    "arrondis",
    "arrondis",
    "arrondis"
  ],
  "CA3": [
    "distributivite",
    "distributivite"
  ],
  "CO1": [
    "expression",
    "expression"
  ],
  "CO3": [
    "statistiques-effectif",
    "statistiques-effectif",
    null
  ]
};
const objectives={
  "decimal-position": [
    2
  ],
  "fraction-decimale": [
    19
  ],
  "multiplication": [],
  "decimal-comparer": [
    22
  ],
  "arrondis": [
    24,
    25,
    42
  ],
  "diagrammes": [
    16,
    17
  ],
  "statistiques-effectif": [
    15,
    16
  ],
  "decimal-produit": [
    39,
    40,
    41
  ],
  "fraction-equivalente": [
    51
  ],
  "fraction-comparer": [
    52
  ],
  "fractions": [
    50
  ],
  "angles": [
    45
  ],
  "droite-graduee": [
    13,
    20,
    21
  ],
  "probabilites": [
    36
  ]
};
export function failureTargets(code,id,details){
 if(!Object.hasOwn(fieldTopics,code)||!Array.isArray(details)||!details.every(v=>typeof v==='boolean')||typeof id!=='string')return [];
 const match=/^item1-([A-Z]{2}[1-4])-(0|[1-9][0-9]{0,2})$/.exec(id);
 if(!match||match[1]!==code||Number(match[2])>=128||details.length!==fieldTopics[code].length)return [];
 const groups=new Map();
 details.forEach((ok,i)=>{if(ok)return;let notion=fieldTopics[code][i];if(code==='RA3'&&i>=2&&Number(match[2])%2===1)notion='pythagore-contraposee';
 if(!notion||!Object.hasOwn(topicMap,notion))return;
 const indexes=groups.get(notion)||[];indexes.push(i);groups.set(notion,indexes);
 });
 return [...groups].map(([notion,fields])=>({notion,fields}));
}
export function targetedVideos(notion,approved){
 if(!Object.hasOwn(topicMap,notion)||!Array.isArray(approved))return [];
 const ids=new Set((objectives[notion]||[]).map(o=>candidateFor(o)?.id).filter(Boolean));
 const seen=new Set();return approved.filter(v=>v&&ids.has(v.id)&&!seen.has(v.id)&&(seen.add(v.id),true));
}
export function validateFocus(){
 for(const keys of Object.values(fieldTopics))for(const n of keys)if(n!==null&&!Object.hasOwn(topicMap,n))throw Error('Notion inconnue '+n);
 for(const [n,os] of Object.entries(objectives))if(!Object.hasOwn(topicMap,n)||os.some(o=>!candidateFor(o)))throw Error('Capsule inconnue '+n);
 return true;
}
