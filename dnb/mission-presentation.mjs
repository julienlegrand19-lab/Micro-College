/* Mission presentation layer. No answer access, storage, scoring or submission changes. */
export const chapters=Object.freeze({
 'crotone-rpm':['CROTONE','Pythagore','I','#e6bc81','#263d49','#172b37'],
 'thales-rpm':['RIVES DU NIL','Thalès','II','#efc17d','#4b3b32','#282d38'],
 'thales-temple':['TEMPLE DU NIL','Thalès','II','#efc17d','#4b3b32','#282d38'],
 'alexandria-rpm':['ALEXANDRIE','Trigonométrie','III','#a9dce6','#254355','#182a40'],
 'alexandria-temple':['SANCTUAIRE CÉLESTE','Trigonométrie','III','#a9dce6','#254355','#182a40'],
 'baghdad-rpm':['BAGDAD','Calcul littéral','IV','#a5d9bb','#28463e','#1a2e36'],
 'baghdad-temple':['MAISON DE LA SAGESSE','Calcul littéral','IV','#a5d9bb','#28463e','#1a2e36'],
 'pisa-rpm':['PISE','Fractions','V','#e5c4a0','#4b3f3c','#252e3d'],
 'pisa-temple':['COFFRE DES MARCHANDS','Fractions','V','#e5c4a0','#4b3f3c','#252e3d'],
 'euclid-rpm':['ACADÉMIE','Identités remarquables','VI','#d6ccf7','#424059','#282e44'],
 'euclid-temple':['TEMPLE DES FORMES','Identités remarquables','VI','#d6ccf7','#424059','#282e44'],
 'vesper-rpm':['CITADELLE DE VESPER','Épreuve finale','✦','#e8c19d','#453b55','#25263b']
});
export function chapterFor(path){return chapters[String(path).split('/').pop()?.replace(/\.html$/,'')]??null}
export function filledGroups(fields){
 const groups=new Map();
 for(let [i,f] of fields.entries()){
  if(f.disabled||['hidden','button','submit','reset','file','range'].includes(f.type)||f.hidden)continue;
  const type=f.type||'text',key=type==='radio'&&f.name?'radio:'+f.name:'field:'+i;
  const v=type==='radio'||type==='checkbox'?!!f.checked:String(f.value??'').trim().length>0;
  groups.set(key,(groups.get(key)||false)||v);
 }
 return {filled:[...groups.values()].filter(Boolean).length,total:groups.size};
}
export function feedbackKind(text,submitted=false){
 const v=String(text??'').trim();if(!v)return 'empty';
 if(/^(?:Réussi\s*!|Bravo\s*!|Correct\s*!|Victoire\s*!|✓\s*(?:Correct|Réussi))/i.test(v))return 'success';
 if(/^(?:Indice\s*:|Aide\s*:|Réessaie|À revoir|Complète toutes|Incorrect)/i.test(v)||submitted)return 'guide';
 return 'neutral';
}
function el(tag,cls,txt){let e=document.createElement(tag);if(cls)e.className=cls;if(txt)e.textContent=txt;return e}
export function attachMissionPresentation({path=location.pathname,doc=document}={}){
 const chapter=chapterFor(path),d=doc.getElementById('dialog'),body=doc.getElementById('body'),reply=doc.getElementById('reply');
 if(!chapter||!d||!body||!reply||d.dataset.missionPresentation)return null;
 if(!doc.getElementById('dnb-mission-style')){let link=doc.createElement('link');link.id='dnb-mission-style';link.rel='stylesheet';link.href='/shared/dnb-mission.css';doc.head.append(link)}
 d.dataset.missionPresentation='true';doc.body.classList.add('dnb-mission-world');d.classList.add('dnb-mission');
 const [place,topic,act,accent,surface,deep]=chapter;
 for(let [k,v] of [['--mission-accent',accent],['--mission-surface',surface],['--mission-deep',deep]])d.style.setProperty(k,v);
 const header=el('div','dnb-mission-banner'),seal=el('span','dnb-mission-seal',act),tag=el('div','dnb-mission-chapter'),kicker=el('span','dnb-mission-kicker','ASTRÉON · '+place),subject=el('span','dnb-mission-subject',topic);
 seal.setAttribute('aria-hidden','true');tag.append(kicker,subject);header.append(seal,tag);d.prepend(header);
 const tracker=el('section','dnb-mission-tracker'),row=el('div','dnb-mission-tracker-row'),hint=el('span',null,'Rédaction en cours'),counter=el('span','dnb-mission-count'),bar=el('progress','dnb-mission-progress');
 bar.setAttribute('aria-label','Champs renseignés, indépendamment de leur exactitude');row.append(hint,counter);tracker.append(row,bar);tracker.hidden=true;body.before(tracker);
 let submitted=false,lastForm=null,scheduled=false,closed=false;
 function refresh(){
  scheduled=false;if(closed)return;
  const form=body.querySelector('form');
  if(form!==lastForm){lastForm=form;submitted=false}
  const fields=form?[...form.querySelectorAll('input,select,textarea')]:[],count=filledGroups(fields);
  let kind=feedbackKind(reply.textContent,submitted);
  const successful=kind==='success';
  tracker.hidden=!form||(!count.total&&!successful);
  if(!tracker.hidden){bar.max=successful?1:count.total;bar.value=successful?1:count.filled;hint.textContent=successful?'Mission réussie':'Champs renseignés';counter.textContent=successful?'Validée':count.filled+' / '+count.total;}
  reply.dataset.feedback=kind;d.dataset.missionState=successful?'success':'normal';
  // This is a purely visual state. No answer is evaluated or changed here.
  const title=d.querySelector('h2');if(title)title.classList.add('dnb-mission-heading');
  if(form)form.classList.add('dnb-mission-form');
 }
 function queue(){if(!scheduled){scheduled=true;queueMicrotask(refresh)}}
 function onSubmit(){submitted=true;queue()}
 function onInput(e){if(e.target.matches('input,select,textarea'))queue()}
 const observer=new MutationObserver(queue);observer.observe(body,{childList:true,subtree:true,attributes:true,attributeFilter:['disabled','hidden']});observer.observe(reply,{childList:true,characterData:true,subtree:true});observer.observe(d,{attributes:true,attributeFilter:['open']});
 d.addEventListener('submit',onSubmit,true);d.addEventListener('input',onInput);d.addEventListener('change',onInput);
 d.addEventListener('close',()=>{submitted=false;queue()});
 refresh();
 return {refresh,disconnect(){closed=true;observer.disconnect();d.removeEventListener('submit',onSubmit,true);d.removeEventListener('input',onInput);d.removeEventListener('change',onInput)}};
}
