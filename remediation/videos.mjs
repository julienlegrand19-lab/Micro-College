import {topics,topicMap} from './catalogue.mjs';
// No fabricated YouTube IDs. Entries are added only after manual verification.
// Each entry: {id,title,notions:[...],checkedAt:"YYYY-MM-DD",source:"youtube-watch",approved:true}
// approved means the instructor has confirmed both video ownership and content mapping.
export const verifiedVideos=Object.freeze([]);
export const channelInventory=Object.freeze({status:'source_inaccessible',attemptedAt:'2026-12-06',verified:0,complete:false});
export function youtubeId(input){
 if(typeof input!=='string')return null;
 const s=input.trim();if(/^[A-Za-z0-9_-]{11}$/.test(s))return s;
 let u;try{u=new URL(s);}catch{return null;}
 if(u.protocol!=='https:'||u.username||u.password||u.port)return null;
 let id=null;
 if(u.hostname==='youtu.be'){const m=/^\/([A-Za-z0-9_-]{11})\/?$/.exec(u.pathname);id=m?.[1];}
 else if(['youtube.com','www.youtube.com','m.youtube.com'].includes(u.hostname)){
  if(u.pathname==='/watch'&&u.searchParams.getAll('v').length===1)id=u.searchParams.get('v');
  else id=/^\/(?:shorts|embed)\/([A-Za-z0-9_-]{11})\/?$/.exec(u.pathname)?.[1];
 }
 return typeof id==='string'&&/^[A-Za-z0-9_-]{11}$/.test(id)?id:null;
}
export function validateVideos(entries){
 if(!Array.isArray(entries))throw Error('Inventaire non valide');
 const ids=new Set();
 for(const v of entries){
  if(!v||typeof v.id!=='string'||!/^[A-Za-z0-9_-]{11}$/.test(v.id)||ids.has(v.id)||typeof v.title!=='string'||!v.title.trim()||v.title.length>200||v.approved!==true||v.source!=='youtube-watch'||typeof v.checkedAt!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(v.checkedAt)||!Number.isFinite(Date.parse(v.checkedAt))||new Date(v.checkedAt).toISOString().slice(0,10)!==v.checkedAt||!Array.isArray(v.notions)||!v.notions.length||new Set(v.notions).size!==v.notions.length||v.notions.some(k=>typeof k!=='string'||!Object.hasOwn(topicMap,k)))throw Error('Vidéo non validée ou association invalide');
  ids.add(v.id);
 }
 return entries;
}
export function videosFor(id,entries=verifiedVideos){
 return validateVideos(entries).filter(v=>v.notions.includes(id)).map(v=>({id:v.id,title:v.title,url:'https://www.youtube.com/watch?v='+v.id,checkedAt:v.checkedAt}));
}
export function videoCoverage(entries=verifiedVideos){
 validateVideos(entries);
 const covered=new Set(entries.flatMap(v=>v.notions));
 const levels={};for(const t of topics){const x=levels[t.repere]??={total:0,covered:0};x.total++;if(covered.has(t.id))x.covered++;}
 return {notions:topics.length,covered:covered.size,unlinked:topics.length-covered.size,videos:entries.length,levels};
}
