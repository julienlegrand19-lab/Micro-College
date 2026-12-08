// P08 — direct mission selection, based on the actual task, not the game genre.
// A recommendation is formative and does not constitute a competency observation.
import {attractions} from './parc/attractions.mjs';
import {parkItem} from '../shared/item-competencies.mjs';
import {skills} from '../dnb/temporal-competencies.mjs';
import {recommendations} from './items.mjs';
const a=(world,mission,reason)=>({world,mission,reason});
// Deliberately conservative: omit objectives not demonstrably exercised in a mission.
const targets={
 CH1:[a('enquetes',4,'Identifier le plus grand côté et les données utiles à une preuve.')],
 CH3:[a('city',1,'Tester plusieurs dimensions satisfaisant simultanément aire et périmètre.'),a('robots',1,'Tester les deux ordres possibles des instructions.')],
 MO2:[a('cuisine',4,'Adapter les quantités d’une recette à un autre effectif.'),a('abyssia',4,'Traduire des déplacements par des profondeurs signées.')],
 MO3:[a('robots',4,'Programmer et simuler une boucle.'),a('hasards',4,'Construire une roue puis simuler quarante tirages.')],
 RE1:[a('miroirs',2,'Relier un déplacement à la position de chaque sommet sur la grille.'),a('city',4,'Construire une figure correspondant à des contraintes numériques.')],
 RE2:[a('andromede',2,'Passer de l’écriture décimale à la notation scientifique.'),a('cuisine',1,'Représenter une fraction par des parts égales.')],
 RE4:[a('solides',4,'Construire un pavé droit en cubes et relier ses dimensions au volume.')],
 RA1:[a('city',1,'Résoudre une situation combinant aire et périmètre.'),a('solides',4,'Trouver les dimensions à partir de deux grandeurs.')],
 RA3:[a('enquetes',4,'Construire le raisonnement par les expressions littérales et les calculs.'),a('enquetes',5,'Comparer les carrés et utiliser la contraposée.')],
 CA1:[a('abyssia',4,'Calculer des déplacements avec des nombres relatifs.'),a('cuisine',4,'Calculer des quantités proportionnelles.')],
 CO2:[a('enquetes',4,'S’entraîner à organiser une démonstration guidée ; l’explication autonome sera observée par le professeur.')]
};
const byWorld=new Map(attractions.map(w=>[w.id,w]));
export function gamesForItem(code){
 if(!Object.hasOwn(skills,code))return [];
 return (targets[code]||[]).map(t=>{
  const w=byWorld.get(t.world),m=w?.missions[t.mission-1];
  if(!m||!parkItem(w.id,m)?.codes.includes(code))return null;
  return {code,world:w.id,mission:t.mission,title:w.title,missionTitle:m.title,reason:t.reason,href:'/remediation/parc/atelier.html?jeu='+encodeURIComponent(w.id)+'&mission='+t.mission,formative:true};
 }).filter(Boolean);
}
export function gameRecommendations(rows,limit=3){
 return recommendations(rows,22).filter(r=>r.level<4).flatMap(r=>gamesForItem(r.code).slice(0,1).map(g=>({...g,level:r.level,priority:r.reason}))).slice(0,limit);
}
export function validateGameTargets(){
 let count=0;for(const [code,entries] of Object.entries(targets)){if(!Object.hasOwn(skills,code)||gamesForItem(code).length!==entries.length)throw Error('Correspondance invalide '+code);count+=entries.length;}
 return {items:Object.keys(targets).length,missions:count};
}
