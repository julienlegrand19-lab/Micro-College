/* Deterministic encounter timeline; original RPM dialogue, not film transcript. */
export const scenes=Object.freeze({
 market:[{actor:'huile',text:'Démétrios, sais-tu où se trouve Pythagore ?',duration:3.3},{actor:'pain',text:'Dans la cour, au bout de la rue. Ses élèves y travaillent avec une corde.',duration:4.7}],
 pupils:[{actor:'nikos',text:'Léon, j’ai une corde de trois, quatre et cinq unités !',duration:3.4},{actor:'leon',text:'Vérifions : 3² + 4² = 25 et 5² = 25.',duration:3.8},{actor:'daphne',text:'D’après la réciproque du théorème de Pythagore, le triangle est rectangle.',duration:4.7}],
 lesson:[{actor:'maitre',text:'Voici un triangle ABC rectangle en A.',duration:3.2,stage:0},{actor:'maitre',text:'Les côtés AB et AC mesurent 3 et 4 unités.',duration:3.5,stage:1},{actor:'maitre',text:'D’après le théorème de Pythagore, BC² = AB² + AC².',duration:4.8,stage:2},{actor:'maitre',text:'À toi : calcule la longueur BC, positive, en unités.',duration:3.8,stage:3}]
});
export function sceneAt(id,t){
 const lines=scenes[id];if(!lines||!Number.isFinite(t)||t<0)throw Error('invalid scene');
 let elapsed=0;
 for(let i=0;i<lines.length;i++){const l=lines[i];if(t<elapsed+l.duration)return {...l,index:i,elapsed:t-elapsed,done:false};elapsed+=l.duration;}
 return {...lines.at(-1),index:lines.length-1,elapsed:lines.at(-1).duration,done:true};
}
export function lessonGeometry(){
 return {A:[0,0],B:[3,0],C:[0,4],lengths:[3,4,5]};
}
