// Exact pointer mapping in SVG model coordinates, and truthful local progress.
export function gridAction(kind,x,y){
 if(!Number.isFinite(x)||!Number.isFinite(y))return null;
 if(kind==='city'){const w=Math.floor((x-304)/39)+1,h=Math.floor((y-91)/39)+1;return w>=1&&w<=8&&h>=1&&h<=8?{type:'plot',w,h}:null;}
 if(kind==='mirror'){if(x<287||x>661||y<72||y>446)return null;const a=Math.max(0,Math.min(10,Math.round((x-304)/34))),b=Math.max(0,Math.min(10,Math.round((429-y)/34)));return {type:'point',x:a,y:b};}
 return null;
}
export function localProgress(total){
 if(!Number.isInteger(total)||total<1)throw Error('Nombre de missions invalide');
 const completed=new Set();
 return {mark(i){if(Number.isInteger(i)&&i>=0&&i<total)completed.add(i);return completed.size;},count(){return completed.size;},has(i){return completed.has(i);},next(i){for(let step=1;step<=total;step++){const j=(i+step)%total;if(!completed.has(j))return j;}return null;},clear(){completed.clear();}};
}
export function accessibleFacts(w,m){
 switch(w.kind){
 case 'mirror':return 'Sommets de départ : '+m.source.map((p,i)=>'ABC'[i]+' ('+p.join(' ; ')+')').join(' ; ')+'. '+m.story;
 case 'proof':return 'Longueurs : AB = '+m.b+' cm ; AC = '+m.a+' cm ; BC = '+m.c+' cm.';
 case 'city':return 'Aire demandée : '+m.area+' unités² ; périmètre demandé : '+m.perimeter+' unités.';
 default:return m.story;
 }
}

// QP12.1–3/6: optional observations, method prompts and a truthful visit journal.
// Nothing here is an alternate mathematical validator or a persisted learner record.
const worldStories=Object.freeze({
 parts:['La cuisine attend ses commandes.','Les tables se remplissent.','Toutes les commandes du parcours sont prêtes.','Examiner la commande'],
 program:['L’usine attend ses programmes.','Les chaînes reprennent leur activité.','Toutes les machines du parcours sont prêtes.','Examiner le pupitre'],
 depth:['Les balises attendent le sous-marin.','Les relevés arrivent au poste de recherche.','Toutes les zones du parcours ont été relevées.','Examiner le sonar'],
 proof:['Les dossiers attendent leurs preuves.','Les archives se complètent.','Tous les dossiers du parcours sont classés.','Examiner le dossier'],
 power:['Le réseau attend ses réglages.','Les relais reprennent contact.','Tous les relais du parcours sont réglés.','Examiner le relais'],
 city:['Les terrains attendent leurs plans.','Les quartiers prennent forme.','Tous les plans du parcours sont validés.','Examiner le plan'],
 chance:['La fête attend ses expériences.','Le registre des expériences se remplit.','Toutes les expériences du parcours sont terminées.','Examiner la roue'],
 mirror:['Les vitraux attendent leurs motifs.','Les couleurs retrouvent leurs places.','Tous les motifs du parcours sont restaurés.','Examiner le vitrail'],
 solid:['Le chantier attend ses constructions.','Les constructions prennent forme.','Tous les plans du parcours sont réalisés.','Examiner les blocs']
});
export function observation(w,m){
 const story=worldStories[w.kind];if(!story)return null;
 let prompt='';
 switch(w.kind){
 case 'parts':prompt=m.mode==='recipe'?'Quelles quantités se rapportent au même nombre de personnes ?':m.mode==='sum'?'Pourquoi faut-il conserver la même unité de référence pour les deux portions ?':'Quelle est l’unité entière et comment est-elle partagée ?';break;
 case 'program':prompt=m.mode==='loop'?'Quelle suite d’instructions doit être répétée ?':'Que se passe-t-il si tu inverses deux instructions ?';break;
 case 'depth':prompt=m.mode==='route'?'Dans quel ordre faut-il lire les balises ?':'Quel déplacement augmente une profondeur écrite avec un nombre négatif ?';break;
 case 'proof':prompt='Quelles longueurs faut-il comparer et quelles expressions écrire en lettres ?';break;
 case 'power':prompt='Quel rôle jouent séparément le coefficient et l’exposant ?';break;
 case 'city':prompt='Quels éléments du plan déterminent son aire et son contour ?';break;
 case 'chance':prompt='Quels secteurs sont favorables ? Comment les distinguer de la fréquence observée ?';break;
 case 'mirror':prompt='Quel repère permet de retrouver chacun des sommets de l’image ?';break;
 case 'solid':prompt='Que représente une couche et comment relier les couches au volume ?';break;
 }
 return {label:story[3],prompt};
}
export function createAdventureJournal(w,progress){
 const explored=new Set(),outcomes=new Map(),total=w.missions.length;
 function valid(i){return Number.isInteger(i)&&i>=0&&i<total;}
 return {
  observe(i){if(!valid(i))return null;explored.add(i);return observation(w,w.missions[i]);},
  seen(i){return explored.has(i);},
  record(i,outcome){if(!valid(i)||!progress.has(i)||!outcome)return false;outcomes.set(i,{title:String(outcome.title),message:String(outcome.message)});return true;},
  entries(){return w.missions.map((m,i)=>({index:i,title:m.title,seen:explored.has(i),restored:progress.has(i),outcome:progress.has(i)?outcomes.get(i)??null:null}));},
  summary(){const count=progress.count(),story=worldStories[w.kind];return {count,total,observed:explored.size,chapter:count===total?3:count>0?2:1,text:story?.[count===total?2:count>0?1:0]??''};},
  clear(){explored.clear();outcomes.clear();}
 };
}
