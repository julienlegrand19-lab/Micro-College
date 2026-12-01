/* Crotone DNB V1.0 pilot — read-only navigation bridge.
 * No grade writes, API calls, tokens, student identifiers or cross-window messages.
 * A local UI guard is not a secure exam lock. */
(function(root){
 'use strict';
 const SAVE='astreon-rpm-crotone-practice-v1',DNB='gardiens-dnb-v1';
 function read(storage){
  try{
   storage=storage??root.localStorage;
   const raw=storage.getItem(DNB),record=raw===null?null:JSON.parse(raw);
   if(record!==null&&(!record||typeof record!=='object'||Array.isArray(record)))return {readable:false};
   let quest=null;try{quest=JSON.parse(storage.getItem(SAVE)||'null')}catch{}
   const items=quest?.schema===1&&Array.isArray(quest.items)?quest.items:[];
   const complete=quest?.guardian===true&&quest?.master===true&&items.includes('sceau')&&items.includes('amulette');
   return {readable:true,homework:record?.hw||null,progress:complete?'Amulette acquise · aventure terminée':items.includes('sceau')?'Sceau acquis · gardien à défier':items.length?'Aventure en cours':'Aventure à découvrir'};
  }catch{return {readable:false};}
 }
 function allowed({online=false,session=null,homework=null,readable=true}={}){
  return readable===true&&!online&&!(session?.mode==='hw'&&session.finished!==true)&&!(homework&&homework.finished!==true);
 }
 function link(doc,label,check){
  const a=doc.createElement('a');a.className='scratch-link crotone-link';a.href='../astreon-core/crotone.html?v=100';a.target='_blank';a.rel='noopener noreferrer';a.textContent=label;
  a.setAttribute('aria-label',label+' (nouvel onglet)');
  a.addEventListener('click',e=>{if(!check()){e.preventDefault();a.hidden=true;}});
  return a;
 }
 root.AstreonCrotoneEntry=Object.freeze({read,allowed,link});
})(globalThis);
