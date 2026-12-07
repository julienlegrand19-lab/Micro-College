/* R06 — formative differentiation, independent from marks, rewards and mastery.
 * Each topic has its own level. Only the first submitted answer to a practice
 * question changes the profile. A hint counts as supported practice, not mastery. */
export const labels=Object.freeze({1:'Consolidation',2:'Entraînement',3:'Approfondissement'});
export function restoreTraining(raw){
 const out={};for(const [key,v] of Object.entries(raw&&typeof raw==='object'?raw:{})){
  if(!/^[a-z0-9:-]{1,60}$/.test(key)||!v||typeof v!=='object')continue;
  const level=[1,2,3].includes(v.level)?v.level:2;
  out[key]={level,success:Math.max(0,Math.min(1,Number.isInteger(v.success)?v.success:0)),miss:Math.max(0,Math.min(1,Number.isInteger(v.miss)?v.miss:0)),seen:Array.isArray(v.seen)?v.seen.filter(x=>typeof x==='string'&&x.length<=1000).slice(-8):[]};
 }return out;
}
export function trainingLevel(profile,key){return profile[key]?.level||2;}
export function observePractice(profile,key,ok,{assisted=false}={}){
 const previous=profile[key]||{level:2,success:0,miss:0,seen:[]};
 let {level,success,miss}=previous;
 if(assisted&&ok){success=0;miss=0;}
 else if(ok){miss=0;if(++success===2){level=Math.min(3,level+1);success=0;}}
 else{success=0;if(++miss===2){level=Math.max(1,level-1);miss=0;}}
 profile[key]={...previous,level,success,miss};
 return level;
}
export function createTraining(raw={},persist=()=>{}){
 const profile=restoreTraining(raw);let current=null;
 return {profile,level:key=>trainingLevel(profile,key),
  start(key,generate,fingerprint=q=>String(q.text??q.prompt)){
   const level=trainingLevel(profile,key),old=profile[key]||{level,success:0,miss:0,seen:[]};
   let q,fp;for(let i=0;i<32;i++){q=generate(level);fp=fingerprint(q);if(!old.seen.includes(fp))break;}
   profile[key]={...old,seen:[...old.seen,fp].slice(-8)};
   current={key,recorded:false,assisted:false};persist(profile);return {...q,trainingLevel:level};
  },
  hint(){if(current)current.assisted=true;},
  answer(ok){if(!current||current.recorded)return false;current.recorded=true;observePractice(profile,current.key,!!ok,{assisted:current.assisted});persist(profile);return true;},
  cancel(){current=null;}
 };
}
export function localTraining(storage,key){
 let raw={};try{raw=JSON.parse(storage.getItem(key)||'{}');}catch{}
 return createTraining(raw,p=>{try{storage.setItem(key,JSON.stringify(p));}catch{}});
}
