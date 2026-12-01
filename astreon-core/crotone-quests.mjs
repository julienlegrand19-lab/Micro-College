/* Crotone V0.6 — independent practice quests. No access to DNB grades. */
export const objects=Object.freeze([
 {id:'corde',x:440,name:'Corde à nœuds',description:'Pour mesurer les distances.',icon:'rope',requires:'huile'},
 {id:'tablette',x:930,name:'Tablette de cire',description:'Pour noter les carrés des longueurs.',icon:'tablet',requires:'nikos'},
 {id:'sceau',x:1600,name:'Sceau de la cour',description:'Récompense du maître.',icon:'seal',requires:'master'}
]);
export const puzzles=Object.freeze([
 {id:'boulanger',npc:'pain',title:'La livraison du boulanger',requires:['corde'],question:'Pour traverser une cour rectangulaire de 6 m sur 8 m en diagonale, combien de mètres doit parcourir Démétrios ?',expected:10,hint:'La diagonale est l’hypoténuse : 6² + 8² = 100.',reward:'pain',rewardName:'Pain de voyage'},
 {id:'corde',npc:'leon',title:'Les trois piquets',requires:['corde','tablette'],question:'Les distances entre les piquets sont 5, 12 et 13 unités. Le carré de la plus grande longueur vaut combien ?',expected:169,hint:'Calcule 13 × 13, puis compare avec 5² + 12².',reward:'preuve',rewardName:'Tablette de la réciproque'},
 {id:'cour',npc:'daphne',title:'La cour du maître',requires:['tablette','preuve'],question:'Une échelle de 10 unités atteint une hauteur de 8 unités sur un mur vertical. À quelle distance du mur est son pied ?',expected:6,hint:'10² − 8² = 36. Cherche la longueur positive.',reward:'cle',rewardName:'Clé de la cour'}
]);
const inventoryIds=['corde','tablette','sceau','pain','preuve','cle','amulette'];
const npcIds=['huile','pain','nikos','leon','daphne','maitre'];
export function newQuest(){return {schema:1,visited:[],items:[],solved:[],master:false,guardian:false};}
export function normalizeQuest(raw){
 const s=newQuest();if(!raw||raw.schema!==1)return s;
 const unique=(v,allowed)=>Array.isArray(v)?[...new Set(v.filter(x=>allowed.includes(x)))]:[];
 s.visited=unique(raw.visited,npcIds);
 // Restore only reachable states, with rewards derived from solved quests.
 const found=unique(raw.items,['corde','tablette','sceau']);
 if(found.includes('corde')&&s.visited.includes('huile'))s.items.push('corde');
 if(found.includes('tablette')&&s.visited.includes('nikos'))s.items.push('tablette');
 for(const q of puzzles)if(Array.isArray(raw.solved)&&raw.solved.includes(q.id)&&q.requires.every(i=>s.items.includes(i))&&s.visited.includes(q.npc)){s.solved.push(q.id);s.items.push(q.reward);}
 s.master=raw.master===true&&s.items.includes('cle')&&s.visited.includes('maitre');
 if(s.master&&found.includes('sceau'))s.items.push('sceau');
 s.guardian=raw.guardian===true&&s.items.includes('sceau');if(s.guardian)s.items.push('amulette');
 return s;
}
export function visitQuest(s,id){if(!npcIds.includes(id))return false;if(!s.visited.includes(id))s.visited.push(id);return true;}
export function objectAt(s,x){return objects.filter(o=>!s.items.includes(o.id)&&Math.abs(o.x-x)<=65).sort((a,b)=>Math.abs(a.x-x)-Math.abs(b.x-x))[0]||null;}
export function collectQuest(s,id,x){
 const o=objects.find(o=>o.id===id);if(!o||!Number.isFinite(x)||Math.abs(o.x-x)>65||s.items.includes(id))return false;
 if(o.requires==='master'?!s.master:!s.visited.includes(o.requires))return false;s.items.push(id);return true;
}
export function puzzleFor(s,npc){const q=puzzles.find(q=>q.npc===npc);if(!q)return null;return {...q,available:s.visited.includes(npc)&&q.requires.every(i=>s.items.includes(i)),done:s.solved.includes(q.id)};}
export function numeric(value,expected){const t=String(value).trim().replace(',','.');return /^[0-9]+(?:\.[0-9]+)?$/.test(t)&&Number(t)===expected;}
export function solveQuest(s,id,value){
 const q=puzzles.find(q=>q.id===id);if(!q||!s.visited.includes(q.npc)||!q.requires.every(i=>s.items.includes(i)))return 'locked';
 if(s.solved.includes(id))return 'done';if(!numeric(value,q.expected))return 'wrong';
 s.solved.push(id);s.items.push(q.reward);return 'correct';
}
export function masterQuest(s,value){if(!s.items.includes('cle')||!s.visited.includes('maitre'))return 'locked';if(!numeric(value,5))return 'wrong';s.master=true;return 'correct';}
export function questObjective(s){
 if(s.guardian)return 'Aventure terminée — amulette du gardien obtenue !';
 if(s.items.includes('sceau'))return 'Défie le gardien de la cour, au bout de la rue.';
 if(s.master)return 'Récupère le sceau au bout de la rue.';
 if(s.items.includes('cle'))return 'Présente la clé à Pythagore et résous sa dernière énigme.';
 if(s.items.includes('preuve'))return 'Rencontre Daphné pour obtenir la clé de la cour.';
 if(s.items.includes('corde')&&s.items.includes('tablette'))return 'Montre ta corde et ta tablette à Léon.';
 if(!s.visited.includes('huile'))return 'Parle à Mélissa, la marchande d’huile.';
 if(!s.items.includes('corde'))return 'Récupère la corde à nœuds après le premier étal.';
 if(!s.visited.includes('nikos'))return 'Rencontre Nikos. La livraison du boulanger est facultative.';
 return 'Récupère la tablette de cire après Nikos.';
}
export function inventoryLabels(s){return s.items.filter(i=>inventoryIds.includes(i)).map(i=>objects.find(o=>o.id===i)?.name||puzzles.find(q=>q.reward===i)?.rewardName||(i==='amulette'?'Amulette géométrique':i));}

/* Navigation is a hint only: all actions retain the original proximity and quest guards. */
export function routeGoal(s){
 const item=id=>s.items.includes(id),seen=id=>s.visited.includes(id);
 const route=[
  [seen('huile'),'npc','huile','Mélissa'],
  [item('corde'),'object','corde','Corde à nœuds'],
  [seen('nikos'),'npc','nikos','Nikos'],
  [item('tablette'),'object','tablette','Tablette de cire'],
  [item('preuve'),'npc','leon','Léon'],
  [item('cle'),'npc','daphne','Daphné'],
  [s.master,'npc','maitre','Pythagore'],
  [item('sceau'),'object','sceau','Sceau de la cour'],
  [s.guardian,'guardian','guardian','Gardien']
 ];
 const i=route.findIndex(r=>!r[0]);
 return i<0?null:{step:i+1,total:route.length,kind:route[i][1],id:route[i][2],label:route[i][3]};
}
