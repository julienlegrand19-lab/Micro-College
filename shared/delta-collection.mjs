/* A25 stability: read-only projection of Delta's formative saved collection.
 * The game remains the authority for equipment and rewards. Never used for grades.
 * Catalog synchronized by tests against campagne.html. */
export const deltaSpells=Object.freeze([{"id":"light","name":"Lumière","color":"#c4ffe2"},{"id":"fire","name":"Feu","color":"#ff9761"},{"id":"water","name":"Eau","color":"#80d9ff"},{"id":"earth","name":"Terre","color":"#d4ad78"},{"id":"air","name":"Air","color":"#b9dafa"},{"id":"heal","name":"Soin","color":"#8ff5b5"},{"id":"astral","name":"Éclipse","color":"#d9b3ff"},{"id":"lightning","name":"Foudre","color":"#ffe18b"},{"id":"crystal","name":"Cristal","color":"#a7eaff"},{"id":"metal","name":"Métal","color":"#d4dfe8"},{"id":"shadow","name":"Ombre","color":"#af8cdb"},{"id":"rune","name":"Rune","color":"#f5b2ff"}]);
export const deltaArmors=Object.freeze([{"id":"basic","name":"Aventurier","color":"#b6a28b"},{"id":"phoenix","name":"Phénix","color":"#ef9369"},{"id":"ocean","name":"Océan","color":"#71c8ed"},{"id":"titan","name":"Titan","color":"#a8bc85"},{"id":"tempest","name":"Tempête","color":"#b6d7f4"},{"id":"aurora","name":"Aurore","color":"#f5d58a"},{"id":"eclipse","name":"Éclipse","color":"#c5a7ef"},{"id":"insulator","name":"Isolante","color":"#dfcc79"},{"id":"prism","name":"Prisme","color":"#9ddcf3"},{"id":"alloy","name":"Alliage","color":"#b6c8d6"},{"id":"night","name":"Nocturne","color":"#aa8bcf"},{"id":"scribe","name":"Runique","color":"#e8b3ee"}]);
export const deltaWorldSpellRewards=Object.freeze(["fire","water","earth","air","heal","astral"]);
export const deltaWorldArmorRewards=Object.freeze(["ocean","phoenix","tempest","titan","aurora","eclipse"]);
export function deltaCollection(progress){
 if(progress===null)return {armors:[],spells:[],equipped:null,worlds:0};
 if(!progress||typeof progress!=='object'||Array.isArray(progress))return null;
 const completed=deltaWorldArmorRewards.map((_,i)=>Object.values(progress.records?.[i]||{}).some(r=>Number.isInteger(r?.stars)&&r.stars>=1&&r.stars<=3));
 const armors=new Set(Array.isArray(progress.armors)?progress.armors:[]),spells=new Set(Array.isArray(progress.spells)?progress.spells:[]);
 completed.forEach((done,i)=>{if(done){armors.add(deltaWorldArmorRewards[i]);spells.add(deltaWorldSpellRewards[i]);}});
 const armorList=deltaArmors.filter(a=>a.id!=='basic'&&armors.has(a.id)),spellList=deltaSpells.filter(a=>a.id!=='light'&&spells.has(a.id));
 return {armors:armorList,spells:spellList,equipped:armorList.find(a=>a.id===progress.armor)||null,worlds:completed.filter(Boolean).length};
}
