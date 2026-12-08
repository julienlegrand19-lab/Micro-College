/* Per-item pedagogical metadata, not evidence. Internal Cycle 4 codes. */
import {skills,families} from '../dnb/temporal-competencies.mjs';
const a=(codes,objective)=>({codes:codes.split(' '),objective});
const signs=a('CA1 RA1','Déterminer le signe d’un produit de nombres relatifs.');
const calc=a('CA1','Effectuer un calcul avec des nombres relatifs.');
const priority=a('CA1 RA1','Respecter les priorités opératoires avec des relatifs.');
const contextual=a('MO2 CA1','Traduire une variation signée en calcul et déterminer le résultat.');
const hyp=a('RA3 CA1','Calculer une longueur à l’aide du théorème de Pythagore.');
const inverse=a('RA3 CA1','Calculer un côté de l’angle droit connaissant l’hypoténuse.');
const rec=a('RA3 CA1','Comparer les carrés des longueurs pour déterminer si le triangle est rectangle.');
const th=a('RA3 CA1','Déterminer une longueur dans une configuration de Thalès.');
const ratio=a('RA3 RE1','Identifier les rapports de longueurs correspondants.');
const parallel=a('RA3 CA1','Déduire le parallélisme ou le non-parallélisme en comparant les rapports.');
const dec=a('RE2','Passer entre différentes écritures d’un nombre décimal.');
const line=a('RE2','Repérer un nombre décimal sur une droite graduée.');
const decCalc=a('CA1','Effectuer une opération sur les nombres décimaux.');
const frac=a('CA1 MO2','Calculer une fraction d’une quantité.');
const fracSum=a('CA1','Additionner des fractions en utilisant des dénominateurs communs.');
const robot=a('CH3 CH4 MO3 RE1 RA1','Construire et tester une suite d’instructions sur une grille.');
const arcade={
 signes:[[signs,signs,calc,contextual,signs],[signs,signs,calc,calc,signs],[signs,signs,calc,priority,signs]],
 pythagore:[[hyp,a('RE1','Identifier l’hypoténuse d’un triangle rectangle.'),a('RA3 CO1','Reconnaître l’égalité littérale du théorème de Pythagore.'),hyp,inverse],[hyp,inverse,rec,hyp,rec],[hyp,a('RA3','Choisir entre théorème direct, réciproque et contraposée.'),inverse,hyp,a('RA3 CA1 RE1','Déterminer le sommet de l’angle droit à partir des longueurs.')]],
 thales:[[th,ratio,th,th,parallel],[th,th,a('MO2 CA1','Modéliser une hauteur à partir des ombres.'),parallel,th],[th,th,ratio,th,a('RA3','Choisir la propriété adaptée pour conclure sur le parallélisme.')]],
 decimaux:[[line,dec,dec,a('RE2 RA1','Comparer des nombres décimaux.'),decCalc],[line,dec,dec,decCalc,decCalc],[a('CA1 RE2','Calculer puis placer un nombre décimal.'),decCalc,decCalc,decCalc,decCalc]],
 fractions:[[frac,a('RE2 CO1','Identifier le dénominateur et son rôle.'),frac,frac,a('CA1 MO2','Calculer la quantité restante après un partage.')],[frac,frac,a('RE2 CA1','Reconnaître une fraction équivalente.'),frac,a('CA1 MO2','Calculer la quantité restante après un partage.')],[fracSum,fracSum,fracSum,a('CA1 MO2','Calculer la quantité totale réservée.'),a('CA1 MO2','Calculer la quantité restante après deux prélèvements.')]],
 scratch:[[robot,a('RE1 MO3','Associer un déplacement sur la grille à une instruction.'),robot,robot,robot],[robot,a('MO3 CH4','Traduire un déplacement en suite d’instructions.'),robot,robot,robot],[robot,a('MO3 RA1','Interpréter une boucle de répétition.'),robot,robot,robot]]
};
const area=a('MO1 CA1','Calculer l’aire d’une figure plane.');
const volume=a('MO1 CA1','Calculer le volume d’une pyramide à partir de sa base et de sa hauteur.');
const height=a('RA1 CA1','Retrouver la hauteur à partir du volume et de l’aire de base.');
const convert=a('CA1','Convertir une unité de volume en capacité.');
const volConvert=a('MO1 CA1 CH4','Calculer un volume puis le convertir en litres.');
const program=a('CH4 CA1','Exécuter les instructions d’un programme de calcul.');
const mini={
 atelier:[area,area,area,area,a('RA1 CA1','Retrouver le côté d’un carré à partir de son aire.')],
 rive:[volume,volume,volume,volume,volume],
 scribe:[height,height,a('RA1 CA1','Retrouver l’aire de base à partir du volume et de la hauteur.'),height,a('RA1 CH4 CA1','Retrouver le côté de la base carrée en deux étapes.')],
 sanctuaire:[volConvert,convert,convert,volConvert,volConvert],
 boutique:[calc,calc,calc,contextual,calc],
 forge:[contextual,calc,priority,contextual,priority],
 foret:[priority,priority,priority,priority,priority],
 laboratoire:[program,program,program,program,a('RA1 CA1','Retrouver le nombre initial d’un programme de calcul.')],
 golem:[priority,priority,priority,priority,priority],
 secret:[priority,a('CA1','Déterminer l’opposé d’un nombre relatif.'),a('CA1','Déterminer l’opposé d’une différence.'),signs,priority]
};
function normalize(q){return String(q?.prompt??q?.text??'').toLowerCase();}
export function arcadeItem(game,q,stage,index){
 const text=normalize(q);
 if(q?.type==='robot')return robot;
 if(q?.type==='line')return /calcule/.test(text)?a('CA1 RE2','Calculer puis placer un nombre décimal.'):line;
 if(q?.type==='cargo')return /puis/.test(text)?a('CA1 MO2','Additionner deux fractions d’une quantité.'):frac;
 if(q?.type==='bridge')return hyp;
 if(q?.type==='scale')return th;
 if(q?.type==='sign')return signs;
 if(game==='pythagore'&&q?.type==='number'&&!/hypoténuse|triangle/.test(text))return a('MO2 RA3 CA1','Modéliser la situation par un triangle rectangle et calculer la longueur.');
 if(game==='pythagore'&&q?.type==='number'&&/hypoténuse.*(?:et un côté|et un autre côté)/.test(text))return inverse;
 return arcade[game]?.[stage]?.[index]??null;
}
export function miniItem(mission,q,index){
 return mini[mission]?.[index]??null;
}
export function parkItem(world,m){
 switch(world){
 case 'cuisine':return m.mode==='recipe'?a('MO2 CA1','Adapter des quantités par proportionnalité.'):m.mode==='sum'?a('RE2 CA1','Représenter et additionner deux fractions.'):a('RE2 CA1','Représenter une fraction par des parts égales.');
 case 'robots':return a('CH3 MO3 RA1 CA1',m.mode==='loop'?'Construire et tester une boucle de calcul.':'Choisir l’ordre des opérations et tester le programme.');
 case 'abyssia':return a('MO2 RE2 CA1',m.mode==='route'?'Déterminer plusieurs déplacements à partir de profondeurs signées.':'Déterminer le déplacement entre deux profondeurs signées.');
 case 'enquetes':return a('CH1 RA3 CA1 CO2','Comparer les carrés des longueurs et assembler une démonstration guidée.');
 case 'andromede':return a('RE2 CA1','Écrire un nombre en notation scientifique.');
 case 'city':return a('CH3 RE1 RA1 CA1','Construire un rectangle satisfaisant une contrainte d’aire et de périmètre.');
 case 'hasards':return a('MO3 RE1 CA1',m.mode==='complement'?'Modéliser la probabilité d’un événement contraire puis expérimenter.':'Construire une roue de probabilité donnée puis expérimenter des tirages.');
 case 'miroirs':return a('RE1 RA1','Construire l’image d’une figure par une transformation géométrique.');
 case 'solides':return a('RE4 RA1 CA1',m.mode==='design'?'Choisir les dimensions d’un pavé droit selon deux contraintes.':m.unit==='dm³'?'Convertir un volume et construire le pavé droit correspondant.':'Construire un pavé droit de volume donné.');
 case 'bat':return hyp;
 case 'leo':return a('RE1 RA3','Construire une médiatrice et vérifier ses propriétés.');
 default:return null;
 }
}
export function itemLabels(item){return (item?.codes||[]).map(code=>({code,family:families[skills[code]?.family]?.label,label:skills[code]?.label})).filter(x=>x.label);}
export function showItemCompetencies(anchor,item){
 if(!anchor)return;
 const doc=anchor.ownerDocument,parent=anchor.parentElement;if(!parent)return;
 let node=parent.querySelector(':scope > [data-item-competencies]');
 if(!item){if(node)node.hidden=true;return;}
 if(!node){node=doc.createElement('details');node.className='game-competencies item-competencies';node.dataset.itemCompetencies='true';anchor.after(node);}
 node.hidden=false;node.replaceChildren();
 const summary=doc.createElement('summary');summary.textContent='Compétences de cet item : '+itemLabels(item).map(x=>x.code).join(' · ');
 const p=doc.createElement('p');p.textContent=item.objective;
 const list=doc.createElement('ul');for(const s of itemLabels(item)){const li=doc.createElement('li');li.textContent=s.code+' — '+s.family+' : '+s.label;list.append(li);}
 const note=doc.createElement('p');note.textContent='Compétences mobilisées ; une réponse ne les valide pas toutes séparément.';
 node.append(summary,p,list,note);node.open=false;
}
