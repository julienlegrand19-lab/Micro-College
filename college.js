'use strict';
function appendChallengeItem(root,q){const p=document.createElement('p');p.className='small';p.textContent=q.item_detail?'Item observé : '+q.item_detail.code+' — '+q.item_detail.nom+' · '+q.item_detail.objectif:'Aucun item détaillé attribué automatiquement.';root.append(p);}
const $=id=>document.getElementById(id);let busy=false, classes=[];
function status(message='',error=false){$('status').textContent=message;$('status').classList.toggle('error',error);}
async function api(path,data){const res=await fetch('/api/college/'+path,{method:data===undefined?'GET':'POST',credentials:'same-origin',cache:'no-store',...(data===undefined?{}:{headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})});let j;try{j=await res.json();}catch{throw Error('Le serveur ne répond pas correctement.');}if(!res.ok){const e=Error(j.erreur||'Service indisponible.');e.code=res.status;throw e;}return j;}
async function run(fn){if(busy)return;busy=true;status();const buttons=[...document.querySelectorAll('button'),$('adminClass'),$('dashboardClass')].filter(b=>b&&!b.disabled);buttons.forEach(b=>b.disabled=true);try{await fn();}catch(e){status(e.message||'Erreur de communication.',true);}finally{busy=false;buttons.forEach(b=>b.disabled=false);}}
function tab(name){$('student').hidden=name!=='student';$('teacher').hidden=name!=='teacher';$('initialPw').value='';hideReset();status();}
function hideReset(){$('resetResult').hidden=true;$('resetValue').textContent='';}
// L'accueil élève ne redirige plus automatiquement vers un jeu.
const schoolGames={rpm5e:{title:'Les Gardiens des royaumes',image:'/rpm5e/astral.svg',href:'/rpm5e/index.html?compte=1',theme:'RPM · 5e · entraînement non noté'},delta:{title:'Delta — La quête des cinq cristaux',image:'/arcades/signes.svg',href:'/remediation/royaume/campagne.html?compte=1',theme:'RPM · Nombres relatifs · 4e'},dnb:{title:'Les Gardiens du Temps',image:'/catalogue/dnb.webp',href:'/dnb/chronolithe.html',theme:'Brevet · grande aventure'},pyramides:{title:'Le Secret des pyramides',image:'/catalogue/pyramides.webp',href:'/pyramides/index.html',theme:'Géométrie dans l’espace'},alchimiste:{title:'L’Alchimiste des nombres',image:'/catalogue/alchimiste.webp',href:'/alchimiste/',theme:'Nombres relatifs'},signes:{title:'Les Royaumes de Logikron',image:'/arcades/signes.svg',href:'/arcades/?jeu=signes&compte=1',theme:'Règles de signes'},pythagore:{title:'Le Temple de Pythagore',image:'/arcades/pythagore.svg',href:'/arcades/?jeu=pythagore&compte=1',theme:'Pythagore'},thales:{title:'La Tour de Thalès',image:'/arcades/thales.svg',href:'/arcades/?jeu=thales&compte=1',theme:'Thalès'},scratch:{title:'Scratch — Code Rouge',image:'/arcades/scratch.svg',href:'/arcades/?jeu=scratch&compte=1',theme:'Algorithmique'},fractions:{title:'L’Île des fractions',image:'/arcades/fractions.svg',href:'/arcades/?jeu=fractions&compte=1',theme:'Fractions'},decimaux:{title:'Planète Décimale',image:'/arcades/decimaux.svg',href:'/arcades/?jeu=decimaux&compte=1',theme:'Décimaux'}};
let competencyModule;function addWorkedCompetencies(root,id){competencyModule??=import('/shared/competences-visibles.mjs');competencyModule.then(m=>{if(root.isConnected){const panel=m.createCompetencyPanel(document,id,{compact:true});if(panel)root.append(panel);}}).catch(()=>{});}
const skillLabels=['Non évaluée','Maîtrise fragile','En progrès','Maîtrise satisfaisante','Très bonne maîtrise'];
function drawSpotlight(p,recommended=[]){const root=$('studentSpotlight');root.replaceChildren();if(!p||p.changement_obligatoire)return;const fourth=p.classe.startsWith('4 '),third=p.classe.startsWith('3 '),fifth=/^5(?:\s|e|$)/i.test(p.classe);const fallback=third?['dnb','scratch']:fourth?['delta',...(p.pyramides_pilot?['pyramides']:[]),...(p.alchimiste_pilot?['alchimiste']:[]),'pythagore','thales']:['fractions','decimaux'];const ids=[...new Set([...(fourth?['delta']:fifth?['rpm5e']:[]),...recommended.filter(id=>Object.hasOwn(schoolGames,id)),...fallback])].slice(0,2);$('spotlightReason').textContent=recommended.length?'Sélection selon tes compétences et les défis disponibles.':'Aventures choisies pour ton niveau.';for(const [i,id] of ids.entries()){const g=schoolGames[id],a=document.createElement('a');a.className='student-game-card';a.href=g.href;const img=document.createElement('img');img.src=g.image;img.alt='';img.width=640;img.height=360;const body=document.createElement('div');body.className='student-game-body';const tag=document.createElement('small');tag.textContent=(i===0?'À découvrir · ':'')+g.theme;const title=document.createElement('h3');title.textContent=g.title;const play=document.createElement('span');play.className='student-play';play.textContent='Jouer →';body.append(tag,title,play);a.append(img,body);root.append(a);addWorkedCompetencies(body,id);}}
// Read-only subskill ledger: indicators are distinct from persisted family mastery.
let detailedSequence=0;

let itemChallengeSequence=0;
function resetItemChallenge(){itemChallengeSequence++;const panel=$('itemChallenge');if(panel){panel.hidden=true;panel.replaceChildren();}}
async function openItemChallenge(code){
 const panel=$('itemChallenge'),epoch=skillEpoch,sequence=++itemChallengeSequence;
 if(!panel||!currentStudent)return;
 const valid=()=>epoch===skillEpoch&&sequence===itemChallengeSequence&&!!currentStudent;
 const el=(tag,txt)=>{const e=document.createElement(tag);if(txt)e.textContent=txt;return e;};
 const close=()=>{resetItemChallenge();};
 panel.hidden=false;panel.replaceChildren(el('h4','Défi ciblé · '+code),el('p','Chargement…'));
 try{
  const result=await api('livret/defi?item='+encodeURIComponent(code));if(!valid())return;
  const cancel=el('button','Fermer');cancel.type='button';cancel.onclick=close;
  panel.replaceChildren(el('h4','Défi ciblé · '+code));
  if(result.manual){
   panel.append(el('p',result.manual.text),el('strong','Critères d’observation du professeur'));
   const list=el('ul');for(const criterion of result.manual.criteria)list.append(el('li',criterion));
   panel.append(list,el('p','À réaliser avec ton professeur. Aucun niveau n’est attribué automatiquement.'),cancel);return;
  }
  const q=result.question;
  if(!q){panel.append(el('p',result.mastered?'Indice maximal atteint.':'Plus de nouveau défi disponible dans cette série.'),cancel);return;}
  panel.append(el('p',q.confirmation?'Confirmation · réponds sans aide.':'Défi individuel · réponds sans aide.'),el('p',q.text));appendChallengeItem(panel,q);
  const form=el('form'),fields=[];
  for(const field of q.fields){
   const label=el('label',field.label),input=el('input');input.type='text';input.required=true;input.maxLength=180;input.autocomplete='off';label.append(input);form.append(label);fields.push(input);
  }
  const submit=el('button','Valider le défi');submit.type='submit';const feedback=el('p');feedback.setAttribute('role','status');
  form.append(submit);panel.append(form,feedback,cancel);
  form.onsubmit=async e=>{
   e.preventDefault();if(!valid()||submit.disabled)return;submit.disabled=true;
   try{
    const reply=await api('livret/reponse',{item:code,id:q.id,ticket:q.ticket,answer:fields.map(i=>i.value.trim())});if(!valid())return;
    fields.forEach(i=>i.disabled=true);feedback.textContent=(reply.correct?'Réussi ! ':'À consolider. ')+reply.details.filter(Boolean).length+'/'+reply.details.length+' réponses correctes. '+reply.explain;
    renderDetailedLedger($('detailedSkillLevels'),{...reply.livret,defis_disponibles:true},true);
    const next=el('button','Défi suivant');next.type='button';next.onclick=()=>openItemChallenge(code);panel.append(next);if(!reply.correct){const review=el('button','Revoir la méthode');review.type='button';review.onclick=()=>openFailedFieldReview(code,q,reply.details);panel.append(review);}
   }catch(e){if(valid()){feedback.textContent=e.message;submit.disabled=false;}}
  };
  fields[0]?.focus();
 }catch(e){if(valid()){panel.replaceChildren(el('h4','Défi ciblé · '+code),el('p',e.message));const b=el('button','Fermer');b.type='button';b.onclick=close;panel.append(b);}}
}


function teacherItemEditor(card,s,student){
 const classe=Number($('adminClass').value),epoch=dashboardEpoch,identifiant=student.identifiant;
 const el=(tag,txt)=>{const e=document.createElement(tag);if(txt)e.textContent=txt;return e;};
 const valid=()=>epoch===dashboardEpoch&&classe===Number($('adminClass').value)&&historySelected===identifiant&&card.isConnected;
 const panel=el('details'),head=el('summary','Évaluer cet item');panel.className='teacher-item-editor';panel.append(head);
 const form=el('form'),label=el('label','Niveau retenu par le professeur'),select=el('select');
 for(const [key,name] of [['','Choisir…'],['0','0 — Non évaluée'],['1','1 — Maîtrise fragile'],['2','2 — En progrès'],['3','3 — Maîtrise satisfaisante'],['4','4 — Très bonne maîtrise'],['remove','Retirer ma décision (indice automatique)']]){
  const o=el('option',name);o.value=key;select.append(o);
 }
 select.value=s.niveau_professeur==null?'':String(s.niveau_professeur);select.required=true;label.append(select);
 const reasonLabel=el('label','Observation pédagogique (réservée au professeur)'),reason=el('textarea');reason.required=true;reason.maxLength=500;reason.rows=3;reason.placeholder='Ex. : démonstration rédigée sans aide, exercice du 8 décembre.';reasonLabel.append(reason);
 const button=el('button','Enregistrer la décision');button.type='submit';const feedback=el('p');feedback.setAttribute('role','status');
 form.append(label,reasonLabel,button);panel.append(form,feedback);
 if(s.justification)panel.append(el('p','Dernière observation : '+s.justification));
 const history=el('button','Historique des décisions');history.type='button';const log=el('div');panel.append(history,log);
 history.onclick=async()=>{history.disabled=true;try{const data=await api('admin/items/validation?classe='+classe+'&identifiant='+encodeURIComponent(identifiant)+'&item='+encodeURIComponent(s.code));if(!valid())return;log.replaceChildren();if(!data.events.length)log.textContent='Aucune décision enregistrée.';for(const e of data.events)log.append(el('p',e.date_creation+' · '+(e.niveau==null?'Décision retirée':e.niveau+'/4')+' · '+e.justification));}catch(e){if(valid())log.textContent=e.message;}finally{if(valid())history.disabled=false;}};
 form.onsubmit=async e=>{e.preventDefault();if(!valid()||button.disabled)return;button.disabled=true;
 try{await api('admin/items/validation',{classe,identifiant,item:s.code,niveau:select.value==='remove'?null:Number(select.value),version:s.version_observation??0,justification:reason.value.trim()});if(!valid())return;feedback.textContent='Décision enregistrée.';await loadTeacherHistory(String(classe),epoch);}
 catch(e){if(valid()){feedback.textContent=e.message;button.disabled=false;}}
 };
 card.append(panel);
}


let itemSupportModule;
const getItemSupport=()=>itemSupportModule??=import('/remediation/items.mjs');

async function showItemCapsules(root,code,notions,valid){
 const el=(tag,txt)=>{const e=document.createElement(tag);if(txt)e.textContent=txt;return e;};
 root.replaceChildren(el('h5','Capsules vidéo conseillées'),el('p','Recherche des capsules approuvées…'));
 let list=[],unavailable=false;
 try{const {videosFor}=await import('/remediation/videos.mjs');list=notions.flatMap(n=>videosFor(n));}catch{unavailable=true;}
 try{const data=await api('livret/capsules?item='+encodeURIComponent(code));list.push(...data.videos);unavailable=unavailable||!data.available;}catch{unavailable=true;}
 if(!valid()||!root.isConnected)return;
 root.replaceChildren(el('h5','Capsules vidéo conseillées'));
 const seen=new Set();
 for(const v of list){if(!/^[A-Za-z0-9_-]{11}$/.test(v.id||'')||seen.has(v.id))continue;seen.add(v.id);const a=el('a',v.title);a.href='https://www.youtube.com/watch?v='+v.id;a.target='_blank';a.rel='noopener noreferrer';root.append(a);}
 if(!seen.size)root.append(el('p',unavailable?'Catalogue vidéo non disponible. La méthode et l’entraînement restent accessibles.':'Aucune capsule approuvée pour cet item. Utilise la méthode et les exercices proposés.'));
 else root.append(el('p','Regarde la capsule si nécessaire, puis entraîne-toi. La consultation ne valide aucune compétence.'));
}
// P13: remédiation ciblée sur les champs corrigés par le serveur, sans modifier le livret.
async function openFailedFieldReview(code,q,details){
 const panel=$('itemChallenge'),epoch=skillEpoch,sequence=++itemChallengeSequence;
 if(!panel||!currentStudent)return;
 const valid=()=>epoch===skillEpoch&&sequence===itemChallengeSequence&&!!currentStudent;
 const el=(tag,txt)=>{const e=document.createElement(tag);if(txt)e.textContent=txt;return e;};
 panel.hidden=false;panel.replaceChildren(el('h4','Revoir mon défi'),el('p','Recherche des notions à retravailler…'));
 try{
  const [{failureTargets,targetedVideos},{topicMap,correct}]=await Promise.all([import('/remediation/error-focus.mjs'),import('/remediation/catalogue.mjs')]);
  if(!valid())return;const targets=failureTargets(code,q.id,details);
  if(!targets.length){return openItemSupport(code,true);}
  panel.replaceChildren(el('h4','Entraînement ciblé · '+code),el('p','Ces pistes correspondent aux réponses incorrectes. Elles ne prouvent pas la cause de ton erreur. Aucun niveau n’est modifié ici.'));
  const failures=q.fields.filter((_,i)=>details[i]===false).map(f=>f.label);
  panel.append(el('p','Étapes à revoir : '+failures.join(' ; ')));
  let approved=[];try{const data=await api('livret/capsules?item='+encodeURIComponent(code));approved=data.videos||[];}catch{}
  if(!valid())return;
  const form=el('form'),fields=[];
  for(const t of targets){
   const topic=topicMap[t.notion],section=el('section');section.className='item-support-links';
   section.append(el('h5',topic.title));
   for(const scene of topic.scenes)section.append(el('p',scene));
   const a=el('a','Revoir la notion et ses exercices');a.href='/remediation/?notion='+encodeURIComponent(t.notion);a.target='_blank';a.rel='noopener noreferrer';section.append(a);
   const videos=targetedVideos(t.notion,approved);
   for(const v of videos){const link=el('a','Capsule conseillée : '+v.title);link.href='https://www.youtube.com/watch?v='+v.id;link.target='_blank';link.rel='noopener noreferrer';section.append(link);}
   if(!videos.length)section.append(el('p','Pas de capsule approuvée pour cette notion précise.'));
   for(const [question,expected] of topic.check){const label=el('label',question),input=el('input');input.type='text';input.required=true;input.maxLength=180;input.autocomplete='off';label.append(input);section.append(label);fields.push({input,expected});}
   form.append(section);
  }
  const check=el('button','Vérifier mon entraînement');check.type='submit';const feedback=el('div');feedback.setAttribute('role','status');
  const next=el('button','Nouveau défi sans aide');next.type='button';next.hidden=true;next.onclick=()=>openItemChallenge(code);
  const close=el('button','Fermer');close.type='button';close.onclick=resetItemChallenge;
  const general=el('button','Revoir la méthode générale');general.type='button';general.onclick=()=>openItemSupport(code,true);
  form.append(check,feedback);panel.append(form,next,general,close);
  form.onsubmit=e=>{e.preventDefault();if(!valid()||check.disabled)return;feedback.replaceChildren();let all=true;for(const [i,f] of fields.entries()){const good=correct(f.input.value,f.expected);all=all&&good;feedback.append(el('p','Question '+(i+1)+' : '+(good?'réussie.':'à revoir — réponse attendue : '+String(f.expected).replace(/(\\d)\\.(\\d)/g,'$1,$2'))));}next.hidden=!all;if(all){check.disabled=true;fields.forEach(f=>f.input.disabled=true);}};
  panel.scrollIntoView({block:'nearest'});
 }catch{if(valid())openItemSupport(code,true);}
}
let capsuleSequence=0;
async function loadCapsuleAdmin(){
 const root=$('capsuleAdminContent'),seq=++capsuleSequence;
 const valid=()=>seq===capsuleSequence&&!$('adminPanel').hidden&&root.isConnected;
 const el=(tag,txt)=>{const e=document.createElement(tag);if(txt)e.textContent=txt;return e;};
 root.textContent='Chargement du catalogue…';
 try{
  const data=await api('admin/capsules');if(!valid())return;root.replaceChildren();
  if(!data.available){root.textContent='Catalogue en attente de la migration 012.';return;}
  const form=el('form'),item=el('select'),url=el('input'),title=el('input'),approved=el('input');approved.type='checkbox';approved.required=true;
  const wrap=(txt,input)=>{const label=el('label',txt);label.append(input);return label;};
  item.required=true;const blank=el('option','Choisir la sous-compétence');blank.value='';item.append(blank);
  for(const s of data.items){const o=el('option',s.code+' — '+s.nom);o.value=s.code;item.append(o);}
  url.type='text';url.required=true;url.maxLength=500;url.placeholder='Lien YouTube ou identifiant de la vidéo';title.required=true;title.maxLength=200;
  const check=wrap('J’ai vérifié le contenu, le lien et l’accès pour les élèves.',approved);
  const submit=el('button','Approuver cette capsule');submit.type='submit';const feedback=el('p');feedback.setAttribute('role','status');
  form.append(wrap('Sous-compétence',item),wrap('Lien de la vidéo',url),wrap('Titre réel de la capsule',title),check,submit);root.append(form,feedback);
  for(const field of [item,url,title])field.addEventListener('input',()=>{approved.checked=false;});
  // Les QR sont des candidats : le choix préremplit seulement le formulaire.
  try{
   const {candidates,missing,candidateFor,candidateUrl,activeAssociations}=await import('/remediation/capsules-candidates.mjs');
   if(!valid())return;
   const box=el('section');box.className='capsule-admin-list';
   const select=el('select'),initial=el('option','Sélectionner un objectif de 6e');initial.value='';select.append(initial);
   for(const v of candidates){const associations=activeAssociations(v,data.videos);const o=el('option','Objectif '+v.objective+' — '+v.topic+(associations.length?' · associé : '+associations.join(', '):''));o.value=String(v.objective);select.append(o);}
   const info=el('p','QR retrouvé ; lecture et titre à vérifier. Aucun lien approuvé automatiquement.');
   const preview=el('a','Ouvrir la vidéo sur YouTube');preview.hidden=true;preview.target='_blank';preview.rel='noopener noreferrer';
   select.addEventListener('change',()=>{const v=candidateFor(select.value);approved.checked=false;item.value='';url.value='';title.value='';preview.hidden=!v;preview.removeAttribute('href');if(!v){info.textContent='Choisis une capsule à vérifier.';return;}url.value=candidateUrl(v);title.value=v.topic;preview.href=url.value;info.textContent='Source : '+v.source+' · Intitulé indicatif. Vérifie la vidéo et choisis un item pertinent avant de cocher la confirmation.';});
   box.append(el('h5',candidates.length+' capsules retrouvées dans les leçons'),wrap('Objectif à vérifier',select),info,preview,el('p','Objectifs sans lien : '+missing.join(', ')+'.'));root.insertBefore(box,form);
  }catch{if(valid())root.insertBefore(el('p','Inventaire des QR indisponible. L’ajout manuel reste possible.'),form);}
  form.onsubmit=async e=>{e.preventDefault();if(!valid()||submit.disabled||!item.value||!approved.checked)return;submit.disabled=true;
   try{await api('admin/capsules',{action:'approve',item:item.value,url:url.value.trim(),title:title.value.trim(),confirmed:approved.checked});if(valid())await loadCapsuleAdmin();}
   catch(e){if(valid()){feedback.textContent=e.message;submit.disabled=false;}}
  };
  const table=el('div');table.className='capsule-admin-list';root.append(el('h5','Associations approuvées'),table);
  if(!data.videos.length)table.textContent='Aucune association enregistrée.';
  for(const v of data.videos){
   const line=el('p');const a=el('a',v.item_code+' — '+v.title);a.href='https://www.youtube.com/watch?v='+v.video_id;a.target='_blank';a.rel='noopener noreferrer';line.append(a,document.createTextNode(v.active?' · active':' · retirée'));
   if(v.active){const b=el('button','Retirer');b.type='button';b.onclick=async()=>{if(!valid()||b.disabled)return;b.disabled=true;try{await api('admin/capsules',{action:'remove',item:v.item_code,url:v.video_id});if(valid())await loadCapsuleAdmin();}catch(e){if(valid()){feedback.textContent=e.message;b.disabled=false;}}};line.append(b);}table.append(line);
  }
 }catch(e){if(valid())root.textContent=e.message;}
}


let itemGamesModule;
const getItemGames=()=>itemGamesModule??=import('/remediation/item-games.mjs');
function itemMissionLink(g){
 const a=document.createElement('a');a.className='item-mission-link';a.href=g.href;a.target='_blank';a.rel='noopener noreferrer';
 const title=document.createElement('strong');title.textContent=g.title+' — '+g.missionTitle;
 const desc=document.createElement('span');desc.textContent=g.code+' · '+g.reason;
 a.append(title,desc);return a;
}
async function showItemGames(root,code,valid){
 try{const {gamesForItem}=await getItemGames();if(!valid()||!root.isConnected)return;
 const games=gamesForItem(code);root.replaceChildren();
 const h=document.createElement('h5');h.textContent='Missions de jeu ciblées';root.append(h);
 if(!games.length){const p=document.createElement('p');p.textContent='Pas encore de mission spécifique associée à cet item. Utilise l’entraînement et le défi proposés.';root.append(p);return;}
 for(const g of games)root.append(itemMissionLink(g));
 const p=document.createElement('p');p.textContent='Ces missions servent à s’entraîner. Pour mesurer tes progrès, reviens au livret et réalise un défi sans aide.';root.append(p);
 }catch{if(valid()&&root.isConnected)root.textContent='Missions indisponibles. L’entraînement reste accessible.';}
}
function appendGameRecommendations(root,data){
 const epoch=skillEpoch,box=document.createElement('section');box.className='item-recommendations item-game-recommendations';root.append(box);
 getItemGames().then(({gameRecommendations})=>{if(epoch!==skillEpoch||!box.isConnected||!currentStudent)return;
 const games=gameRecommendations(data.sous_competences);
 if(!games.length){box.remove();return;}
 const h=document.createElement('h4');h.textContent='Missions de jeu pour progresser';box.append(h);
 for(const g of games)box.append(itemMissionLink(g));
 const p=document.createElement('p');p.className='small';p.textContent='Entraînement formatif : les niveaux du livret ne changent pas en ouvrant une mission.';box.append(p);
 }).catch(()=>{if(box.isConnected)box.remove();});
}

async function openItemSupport(code,canChallenge){
 const panel=$('itemChallenge'),epoch=skillEpoch,sequence=++itemChallengeSequence;
 if(!panel||!currentStudent)return;
 const valid=()=>epoch===skillEpoch&&sequence===itemChallengeSequence&&!!currentStudent;
 const el=(tag,txt)=>{const e=document.createElement(tag);if(txt)e.textContent=txt;return e;};
 panel.hidden=false;panel.replaceChildren(el('h4','Remédiation · '+code),el('p','Chargement…'));
 try{
  const {supportFor,practiceCorrect}=await getItemSupport();if(!valid())return;
  const s=supportFor(code);if(!s)throw Error('Ressource inconnue.');
  panel.replaceChildren(el('h4','Remédiation · '+code),el('p','Entraînement sans note et sans validation automatique.'),el('h5','Méthode'),el('p',s.method),el('h5','Exemple expliqué'),el('p',s.example));
  const links=el('div');links.className='item-support-links';
  for(const notion of s.notions){const a=el('a','Revoir : '+notion.replaceAll('-',' '));a.href='/remediation/?notion='+encodeURIComponent(notion);a.target='_blank';a.rel='noopener';links.append(a);}
  panel.append(links);const videos=el('section');videos.className='item-video-links';panel.append(videos);showItemCapsules(videos,code,s.notions,valid);const games=el('section');games.className='item-game-links';panel.append(games);showItemGames(games,code,valid);
  const close=el('button','Fermer');close.type='button';close.onclick=resetItemChallenge;
  const next=el('button',s.practice?'Passer à un nouveau défi sans aide':'Consulter l’activité avec le professeur');next.type='button';next.hidden=!!s.practice;next.disabled=!!s.practice&&!canChallenge;next.onclick=()=>openItemChallenge(code);
  if(s.practice){
   const form=el('form'),fields=[];
   for(const exercise of s.practice){const label=el('label',exercise.text),input=el('input');input.type='text';input.required=true;input.maxLength=80;input.autocomplete='off';label.append(input);form.append(label);fields.push(input);}
   const check=el('button','Vérifier mon entraînement');check.type='submit';const feedback=el('div');feedback.setAttribute('role','status');form.append(check);panel.append(el('h5','À toi de jouer'),form,feedback);
   form.onsubmit=e=>{e.preventDefault();if(!valid()||check.disabled)return;feedback.replaceChildren();let correct=0;for(const [i,exercise] of s.practice.entries()){const good=practiceCorrect(fields[i].value,exercise.answer);correct+=Number(good);feedback.append(el('p',(good?'✓ Réussi : ':'À revoir : ')+exercise.explain));}if(correct===fields.length){check.disabled=true;fields.forEach(f=>f.disabled=true);feedback.append(el('p','Entraînement réussi. Ferme les explications avant le défi indépendant.'));next.hidden=false;}else{feedback.append(el('p','Relis la méthode et réessaie.'));next.hidden=true;}};
  }else panel.append(el('p','Cette compétence nécessite une observation en situation par le professeur.'));
  panel.append(next,close);
  panel.scrollIntoView({block:'nearest'});
 }catch(e){if(valid()){panel.replaceChildren(el('p','Remédiation indisponible : '+e.message));const close=el('button','Fermer');close.type='button';close.onclick=resetItemChallenge;panel.append(close);}}
}
function appendItemRecommendations(root,data){
 const epoch=skillEpoch;
 const box=document.createElement('section');box.className='item-recommendations';root.append(box);
 getItemSupport().then(({recommendations})=>{if(epoch!==skillEpoch||!box.isConnected||!currentStudent)return;const rows=recommendations(data.sous_competences);const h=document.createElement('h4');h.textContent='Mes priorités de travail';box.append(h);if(!rows.length){const p=document.createElement('p');p.textContent='Tous tes items sont au niveau maximal affiché.';box.append(p);return;}for(const r of rows){const b=document.createElement('button');b.type='button';b.textContent=r.code+' · '+r.reason;b.onclick=()=>openItemSupport(r.code,data.defis_disponibles&&data.sous_competences.find(s=>s.code===r.code)?.niveau!==4);box.append(b);}}).catch(()=>{if(box.isConnected)box.textContent='Priorités indisponibles.';});
}

function renderDetailedLedger(root,data,interactive=false,teacherStudent=null){
 root.replaceChildren();
 const label=document.createElement('p');label.className='small';label.textContent='Indices récents, calculés sur les défis écrits corrigés par le serveur. Une décision du professeur, lorsqu’elle existe, est affichée en priorité ; l’indice automatique reste visible.';root.append(label);
 const rows=data?.sous_competences||[];
 if(interactive&&/^([34]) /.test(currentStudent?.classe||'')){appendItemRecommendations(root,data);appendGameRecommendations(root,data);}
 for(const family of ['CH','MO','RE','RA','CA','CO']){
  const group=document.createElement('details');group.className='subskill-group';const head=document.createElement('summary');const items=rows.filter(r=>r.famille===family);
  head.textContent=({CH:'Chercher',MO:'Modéliser',RE:'Représenter',RA:'Raisonner',CA:'Calculer',CO:'Communiquer'})[family]+' · '+items.filter(r=>r.observations>0||r.niveau_professeur!=null).length+'/'+items.length+' items observés';
  group.append(head);group.open=items.some(r=>r.observations>0||r.niveau_professeur!=null);
  const grid=document.createElement('div');grid.className='skill-grid subskill-grid';
  for(const s of items){
   const n=Number.isInteger(s.niveau)&&s.niveau>=0&&s.niveau<=4?s.niveau:0;
   const displayed=s.niveau_affiche??n,manualLevel=s.niveau_professeur!=null;
   const card=document.createElement('article');card.className='skill-card';card.dataset.level=String(displayed);card.dataset.subskillCode=s.code;card.tabIndex=-1;
   const title=document.createElement('h4');title.textContent=s.code+' — '+s.nom;
   const value=document.createElement('strong');value.textContent=manualLevel?'Professeur : '+displayed+'/4 · '+skillLabels[displayed]:n===0?'Non évaluée séparément':'Indice '+n+'/4 · '+skillLabels[n];
   const p=document.createElement('p');p.textContent=s.observations?s.reussies+'/'+s.observations+' défis réussis · '+s.recentes_reussies+'/'+s.recentes+' récents'+(n===3?' · '+s.confirmations+'/2 confirmations':'')+(s.dernier_echec?' · dernier défi à revoir':''):'Pas encore de preuve ciblée.';
   card.append(title,value,p);if(manualLevel){const info=document.createElement('p');info.textContent='Indice automatique : '+n+'/4 · décision du professeur distincte.';card.append(info);}if(teacherStudent?.actif&&data.validation_professeur_disponible)teacherItemEditor(card,s,teacherStudent);if(interactive&&/^([34]) /.test(currentStudent?.classe||'')){const manual=['CH2','RA2','CO2'].includes(s.code),b=document.createElement('button');b.type='button';b.textContent=manual?'Activité avec le professeur':n===4?'Indice maximal atteint':'Défi ciblé';b.disabled=!manual&&(n===4||!data.defis_disponibles);b.onclick=()=>openItemChallenge(s.code);card.append(b);const review=document.createElement('button');review.type='button';review.textContent='Revoir la méthode';review.onclick=()=>openItemSupport(s.code,!!data.defis_disponibles&&n!==4);card.append(review);}grid.append(card);
  }
  group.append(grid);root.append(group);
 }
 const note=document.createElement('p');note.className='small';note.textContent=(data?.non_attribuees||0)+' observations non attribuées à un item précis : leur résultat par famille est conservé.';root.append(note);
}
async function loadDetailedLedger(){
 const root=$('detailedSkillLevels'),epoch=skillEpoch,sequence=++detailedSequence;
 if(!root||!currentStudent)return;
 root.textContent='Chargement des items…';
 try{const data=await api('livret/detaille');if(epoch!==skillEpoch||sequence!==detailedSequence||!currentStudent)return;renderDetailedLedger(root,data,true);}
 catch{if(epoch===skillEpoch&&sequence===detailedSequence&&currentStudent)root.textContent='Suivi détaillé indisponible. Aucun niveau n’est inventé.';}
}

function drawSkillLevels(v){loadDetailedLedger();cardLivret=v;refreshCharacterCard();const levels=$('skillLevels');levels.replaceChildren();for(const c of v.competences||[]){const n=Number.isInteger(c.niveau)&&c.niveau>=0&&c.niveau<=4?c.niveau:0;const card=document.createElement('article');card.className='skill-card';card.dataset.level=String(n);const title=document.createElement('h4');title.textContent=c.nom;const label=document.createElement('strong');label.textContent=skillLabels[n];const detail=document.createElement('p');detail.textContent=n+'/4'+(Number.isInteger(c.observees)?' · '+c.reussies+'/'+c.observees+' réponses réussies':'')+(c.recentes?' · Récent : '+c.recentes_reussies+'/'+c.recentes:'')+(n===3&&Number.isInteger(c.confirmations)?' · Confirmations : '+c.confirmations+'/2':'')+(c.consolider?' · À consolider':'');card.append(title,label,detail);levels.append(card);}}
async function loadGeneralSkills(){const epoch=skillEpoch;try{const v=await api('livret');if(epoch!==skillEpoch||!currentStudent)return;$('skillSummary').textContent='Niveaux réellement enregistrés dans ton livret. Gris signifie qu’une compétence n’a pas encore été évaluée.';drawSkillLevels(v);}catch{if(epoch===skillEpoch&&currentStudent)$('skillSummary').textContent='Livret momentanément indisponible. Aucun niveau n’est inventé.';}}
let currentStudent=null,skillEpoch=0,challenge=null,challengeGame=null;
let cardAccount=null,cardLivret=null,cardDelta=null,cardModule=null;
async function refreshCharacterCard(epoch=skillEpoch){
 if(epoch!==skillEpoch||!currentStudent||currentStudent.changement_obligatoire)return;
 try{cardModule??=import('/shared/character-card.mjs');const mod=await cardModule;if(epoch!==skillEpoch||!currentStudent)return;mod.renderCharacterCard($('characterCard'),mod.characterCardModel(currentStudent,cardAccount,cardLivret,cardDelta));}
 catch{if(epoch===skillEpoch&&currentStudent)$('characterCard').textContent='Carte de héros momentanément indisponible.';}
}
async function loadCharacterAccount(){
 const epoch=skillEpoch;try{const data=await api('avatar/state');if(epoch!==skillEpoch||!currentStudent)return;cardAccount=data;}
 catch{if(epoch!==skillEpoch)return;cardAccount=null;}
 refreshCharacterCard(epoch);
}
async function loadDeltaCollection(){
 const epoch=skillEpoch;if(!currentStudent?.classe?.startsWith('4 '))return;
 try{const data=await api('delta/state');if(epoch!==skillEpoch||!currentStudent)return;cardDelta=data;}
 catch{if(epoch!==skillEpoch)return;cardDelta=null;}
 refreshCharacterCard(epoch);
}
async function loadReplayBilans(){
 const epoch=skillEpoch,root=$('replayBilansContent');if(!currentStudent?.classe?.startsWith('4 '))return;
 $('replayBilans').hidden=false;root.textContent='Chargement des bilans…';
 try{const data=await api('replay/bilans');if(epoch!==skillEpoch||!currentStudent)return;root.replaceChildren();
 const element=(tag,text)=>{const e=document.createElement(tag);e.textContent=text;return e;};
 for(const game of data.games||[]){
  const section=element('section','');section.append(element('h4',game.game==='pyramides'?'Le Secret des pyramides':'L’Alchimiste des nombres'));
  if(game.original)section.append(element('p','Première aventure : '+game.original.score.toLocaleString('fr-FR')+'/20'));
  if(!game.attempts.length)section.append(element('p','Aucune nouvelle tentative enregistrée.'));
  else {const list=element('ol','');for(const a of game.attempts)list.append(element('li',a.complete&&Number.isFinite(a.score)?a.score.toLocaleString('fr-FR')+'/20'+(a.active?' · dernière tentative':''):(a.active?'En cours':'Interrompue')+' · '+a.answered+'/'+a.total+' premières réponses'));section.append(list);}
  root.append(section);
 }
 }catch{if(epoch===skillEpoch&&currentStudent)root.textContent='Bilans momentanément indisponibles.';}
}
async function loadFormativeBilans(){
 const epoch=skillEpoch,root=$('formativeBilansContent');if(!currentStudent)return;
 $('formativeBilans').hidden=false;root.textContent='Chargement de ta progression…';
 const element=(tag,text)=>{const e=document.createElement(tag);e.textContent=text;return e;};
 const summary=a=>a.complete&&Number.isFinite(a.score)?a.score.toLocaleString('fr-FR')+'/20':a.answered+'/'+a.total+' exercices renseignés';
 try{
  const data=await api('formative/bilans');if(epoch!==skillEpoch||!currentStudent)return;root.replaceChildren();
  for(const game of data.games||[]){
   const section=element('section','');
   if(game.game==='dnb'){
    section.append(element('h4','Les Gardiens du Temps'),element('p',game.fragments+'/6 fragments de la première aventure'));
    if(game.original)section.append(element('p','Premier combat final : '+summary(game.original)));
    for(const [title,attempts] of [['Nouvelles campagnes',game.attempts],['Combats finaux rejoués',game.finals]]){
     if(!attempts?.length)continue;section.append(element('h5',title));const list=element('ol','');for(const a of attempts)list.append(element('li',summary(a)+(a.active?' · en cours ou dernière partie':'')));section.append(list);
    }
   }else if(game.game==='delta'){
    section.append(element('h4','Delta — La quête des cinq cristaux'),element('p',game.completedWorlds+'/6 mondes terminés'));
    const levels=['Consolidation','Entraînement','Approfondissement'];
    for(const w of game.worlds||[])section.append(element('p','Monde '+(w.world+1)+' · '+levels[w.level]+' · '+w.stars+'/3 étoiles'+(w.answered?' · '+w.correct+'/'+w.answered+' réponses au premier essai':'')));
   }
   if(Object.hasOwn(schoolGames,game.game)&&Array.isArray(game.attempts)&&!['dnb','delta'].includes(game.game)){
    const info=schoolGames[game.game],link=element('a','Jouer ou reprendre');link.href=info.href;
    section.append(element('h4',info.title),link);
    if(game.earned)section.append(element('p','Trésor de l’expédition acquis.'));
    if(!game.attempts.length)section.append(element('p','Aucune tentative sur ton compte.'));
    else{const list=element('ol','');for(const a of game.attempts)list.append(element('li',summary(a)+(a.active?' · dernière tentative':'')));section.append(list);}
   }
   if(section.childNodes.length)root.append(section);
  }
  if(!root.childNodes.length)root.textContent='Aucun bilan de jeu disponible.';
 }catch{if(epoch===skillEpoch&&currentStudent)root.textContent='Progression momentanément indisponible.';}
}

// R10 — server-owned assessment. Ignore late replies from a previous login.
let brevetState=null,brevetBusy=false;
function resetBrevet(){
 brevetState=null;brevetBusy=false;$('brevetPanel').hidden=true;$('brevetForm').hidden=true;$('brevetCorrection').hidden=true;$('brevetStart').hidden=false;$('brevetStart').disabled=false;$('brevetSubmit').disabled=false;$('brevetFields').replaceChildren();$('brevetHistory').replaceChildren();$('brevetStatus').textContent='';$('brevetFeedback').textContent='';
}
async function loadBrevetHistory(epoch=skillEpoch){
 try{const r=await api('brevet/history');if(epoch!==skillEpoch)return;const list=$('brevetHistory');list.replaceChildren();for(const a of r.attempts){const li=document.createElement('li');li.textContent=a.complete&&Number.isFinite(a.score)?a.score.toLocaleString('fr-FR')+'/20':'Partie en cours';list.append(li);}if(!r.attempts.length){const li=document.createElement('li');li.textContent='Aucune évaluation enregistrée.';list.append(li);}}catch{if(epoch===skillEpoch)$('brevetHistory').textContent='Historique indisponible.';}
}
function drawBrevet(state){
 brevetState=state;$('brevetCorrection').hidden=true;$('brevetFields').replaceChildren();$('brevetForm').hidden=!state.question||!!state.terminee;$('brevetStart').hidden=!!state.question&&!state.terminee;
 $('brevetStart').textContent=state.terminee?'Nouvelle évaluation':state.partie?'Reprendre':'Commencer les dix défis';
 $('brevetStatus').textContent=state.terminee?'Évaluation terminée : '+Number(state.note).toLocaleString('fr-FR')+'/20.':state.partie?state.fait+'/'+state.total+' défis corrigés.':'Prêt à commencer ?';
 if(!state.question||state.terminee)return;const q=state.question;$('brevetTitle').textContent='Défi '+(state.fait+1)+' / '+state.total+' — '+q.world;$('brevetQuestion').textContent=q.text;
 for(const f of q.fields){const label=document.createElement('label');label.textContent=f.label;const input=document.createElement(f.choices?'select':'input');input.required=true;input.name='response';if(f.choices){const empty=document.createElement('option');empty.value='';empty.textContent='Choisis une réponse';input.append(empty);for(const v of f.choices){const option=document.createElement('option');option.value=v;option.textContent=v;input.append(option);}}else{input.type='text';input.maxLength=160;input.autocomplete='off';}label.append(input);$('brevetFields').append(label);}
}
async function loadBrevet(){
 if(!currentStudent?.classe?.startsWith('3 '))return;const epoch=skillEpoch;$('brevetPanel').hidden=false;$('brevetStart').disabled=true;
 try{const r=await api('brevet/state');if(epoch!==skillEpoch)return;drawBrevet(r);await loadBrevetHistory(epoch);}catch(e){if(epoch===skillEpoch)$('brevetStatus').textContent=e.message;}finally{if(epoch===skillEpoch)$('brevetStart').disabled=false;}
}
$('brevetStart').onclick=async()=>{if(brevetBusy)return;const epoch=skillEpoch;brevetBusy=true;$('brevetStart').disabled=true;try{const r=await api('brevet/start',{});if(epoch===skillEpoch)drawBrevet(r);}catch(e){if(epoch===skillEpoch)$('brevetStatus').textContent=e.message;}finally{if(epoch===skillEpoch){brevetBusy=false;$('brevetStart').disabled=false;}}};
$('brevetForm').onsubmit=async e=>{e.preventDefault();if(brevetBusy||!brevetState?.question)return;const epoch=skillEpoch;brevetBusy=true;$('brevetSubmit').disabled=true;
 try{const r=await api('brevet/answer',{partie:brevetState.partie,code:brevetState.question.code,reponses:[...$('brevetFields').querySelectorAll('[name=response]')].map(e=>e.value.trim())});if(epoch!==skillEpoch)return;brevetState=r.etat;$('brevetForm').hidden=true;$('brevetCorrection').hidden=false;$('brevetFeedback').textContent=Number(r.bilan.points).toLocaleString('fr-FR',{maximumFractionDigits:2})+'/2. '+r.bilan.explication;$('brevetNext').textContent=r.etat.terminee?'Voir mon bilan':'Défi suivant';if(r.etat.terminee){loadBrevetHistory(epoch);loadBrevetSkills();}}
 catch(e){if(epoch===skillEpoch)$('brevetStatus').textContent=e.message;}finally{if(epoch===skillEpoch){brevetBusy=false;$('brevetSubmit').disabled=false;}}
};
$('brevetNext').onclick=()=>{if(brevetState)drawBrevet(brevetState);};

// R11 — explicit server-checked skill challenges.
let brevetSkill=null,brevetSkillBusy=false;
function resetBrevetSkills(){brevetSkill=null;brevetSkillBusy=false;$('brevetSkillsPanel').hidden=true;$('brevetSkillForm').hidden=true;$('brevetSkillSubmit').disabled=false;$('brevetSkillFields').replaceChildren();$('brevetSkillButtons').replaceChildren();$('brevetSkillStatus').textContent='';}
function drawBrevetSkills(data){
 drawSkillLevels(data);const box=$('brevetSkillButtons');box.replaceChildren();
 for(const c of data.competences){
  const b=document.createElement('button');b.type='button';b.textContent=c.nom+' · '+c.niveau+'/4'+(c.niveau===3?' · '+c.confirmations+'/2 confirmations':'');b.disabled=!c.available||c.niveau>=4;if(!c.available)b.textContent+=' · pas de défi automatique';b.onclick=()=>openBrevetSkill(c.code);box.append(b);
 }
}
async function loadBrevetSkills(){
 if(!currentStudent?.classe?.startsWith('3 '))return;const epoch=skillEpoch;$('brevetSkillsPanel').hidden=false;
 try{const r=await api('brevet/skills');if(epoch===skillEpoch)drawBrevetSkills(r);}catch(e){if(epoch===skillEpoch)$('brevetSkillStatus').textContent=e.message;}
}
async function openBrevetSkill(code){
 if(brevetSkillBusy)return;const epoch=skillEpoch;brevetSkillBusy=true;brevetSkill=null;$('brevetSkillForm').hidden=true;$('brevetSkillStatus').textContent='Chargement du défi…';
 try{
  const {question:q}=await api('brevet/skills/challenge?skill='+encodeURIComponent(code));if(epoch!==skillEpoch)return;
  if(!q){$('brevetSkillStatus').textContent='Aucun nouveau défi disponible à ce niveau.';return;}
  brevetSkill=q;$('brevetSkillStatus').textContent='Réponds sans aide pour mesurer ta maîtrise.';$('brevetSkillTitle').textContent=q.confirmation?'Défi de confirmation — 100 % requis':'Défi de validation';$('brevetSkillText').textContent=q.text;
  const fields=$('brevetSkillFields');fields.replaceChildren();appendChallengeItem(fields,q);
  for(const f of q.fields){const label=document.createElement('label');label.textContent=f.label;const input=document.createElement('input');input.type='text';input.name='response';input.required=true;input.maxLength=180;input.autocomplete='off';label.append(input);fields.append(label);}
  $('brevetSkillForm').hidden=false;
 }catch(e){if(epoch===skillEpoch)$('brevetSkillStatus').textContent=e.message;}finally{if(epoch===skillEpoch)brevetSkillBusy=false;}
}
$('brevetSkillForm').onsubmit=async e=>{
 e.preventDefault();if(!brevetSkill||brevetSkillBusy)return;const epoch=skillEpoch,q=brevetSkill;brevetSkillBusy=true;$('brevetSkillSubmit').disabled=true;
 try{const r=await api('brevet/skills/answer',{skill:q.skill,id:q.id,ticket:q.ticket,answer:[...$('brevetSkillFields').querySelectorAll('input')].map(x=>x.value.trim())});if(epoch!==skillEpoch)return;brevetSkill=null;$('brevetSkillForm').hidden=true;drawBrevetSkills(r);$('brevetSkillStatus').textContent=(r.correct?'Défi réussi ! ':'À consolider. ')+r.details.filter(Boolean).length+'/'+r.details.length+' étapes correctes. '+r.explain;}
 catch(e){if(epoch===skillEpoch)$('brevetSkillStatus').textContent=e.message;}finally{if(epoch===skillEpoch){brevetSkillBusy=false;$('brevetSkillSubmit').disabled=false;}}
};

function profile(p){currentStudent=p;skillEpoch++;resetBrevet();resetBrevetSkills();$('formativeBilans').hidden=true;$('formativeBilansContent').replaceChildren();$('replayBilans').hidden=true;$('replayBilansContent').replaceChildren();cardAccount=null;cardLivret=null;cardDelta=null;$('characterCard').replaceChildren();challenge=null;$('validationChallenge').hidden=true;$('fourthSkills').hidden=true;$('studentWelcome').hidden=true;$('studentSpotlight').replaceChildren();$('skillSummary').textContent='';$('skillLevels').replaceChildren();detailedSequence++;resetItemChallenge();$('detailedSkillLevels')?.replaceChildren();$('recommendedGames').replaceChildren();$('studentLogin').hidden=!!p;$('studentProfile').hidden=!p;if(!p)return;$('profileTitle').textContent=p.identifiant+' — '+p.classe;$('profileInfo').textContent=p.changement_obligatoire?'Première connexion : tu dois changer ton mot de passe.':'Compte actif. Bienvenue !';$('changeTitle').textContent=p.changement_obligatoire?'Choisis ton mot de passe personnel':'Modifier mon mot de passe';$('gameInfo').hidden=true;$('passwordPanel').open=!!p.changement_obligatoire;$('studentWelcome').hidden=p.changement_obligatoire;$('dnbLink').hidden=!p.classe.startsWith('3 ');$('fourthInfo').hidden=p.classe.startsWith('3 ')||!p.pyramides_pilot;$('alchemyInfo').hidden=!p.classe.startsWith('4 ')||!p.alchimiste_pilot;if(!p.changement_obligatoire){loadCharacterAccount();loadDeltaCollection();loadReplayBilans();loadFormativeBilans();loadBrevet();loadBrevetSkills();drawSpotlight(p);$('fourthSkills').hidden=false;const fourth=p.classe.startsWith('4 ');$('nextLearning').hidden=!fourth;$('moreGames').hidden=!fourth;$('skillSummary').textContent='Chargement de ton livret…';if(fourth)loadFourthSkills();else if(!p.classe.startsWith('3 '))loadGeneralSkills();}}
// R14: no student details survive a logout or a class switch.
let historyData=null,historySelected=null;

let classItemsModule,classItemsSequence=0;
function clearClassItems(){
 classItemsSequence++;$('classItemsContent')?.replaceChildren();
 for(const [id,value] of [['classItem','all'],['classItemFilter','all'],['classItemSearch',''],['classItemSort','id']])if($(id))$(id).value=value;
}
async function renderClassItemsPanel(){
 const root=$('classItemsContent'),seq=++classItemsSequence,epoch=dashboardEpoch,data=historyData;
 if(!root||!data||$('adminPanel').hidden)return;
 try{
  const {renderClassItems}=await (classItemsModule??=import('/shared/class-items-ui.mjs'));
  if(seq!==classItemsSequence||epoch!==dashboardEpoch||data!==historyData||$('adminPanel').hidden)return;
  renderClassItems(root,data,{includeInactive:$('showInactive').checked,item:$('classItem').value,filter:$('classItemFilter').value,query:$('classItemSearch').value,sort:$('classItemSort').value},(id,code)=>{
   if(epoch!==dashboardEpoch||!historyData)return;
   const student=historyData.eleves.find(e=>e.identifiant===id&&(e.actif||$('showInactive').checked));if(!student)return;
   r14Detail(student);
   const target=$('historyDetail').querySelector('[data-subskill-code="'+code+'"]');
   if(target){const group=target.closest('details.subskill-group');if(group)group.open=true;target.scrollIntoView({block:'center'});target.focus();}
   else $('historyDetail').scrollIntoView({block:'start'});
  });
 }catch{if(seq===classItemsSequence&&epoch===dashboardEpoch)root.textContent='Tableau détaillé indisponible. Le suivi général reste accessible.';}
}

function clearHistory(){clearClassItems();historyData=null;historySelected=null;$('historyRows').replaceChildren();$('historyDetail').replaceChildren();$('historyDetail').hidden=true;$('historyStatus').textContent='';}
function r14Element(tag,text){const e=document.createElement(tag);e.textContent=text;return e;}
function r14Score(a){return a.complete&&Number.isFinite(a.score)?a.score.toLocaleString('fr-FR',{maximumFractionDigits:2})+'/20':a.answered!=null?a.answered+'/'+a.total+' réponses':'En cours';}
function r14Detail(e){
 historySelected=e.identifiant;const root=$('historyDetail');root.hidden=false;root.replaceChildren(r14Element('h3',e.identifiant+' — suivi individuel'));
 const skills=document.createElement('div');skills.className='skill-grid';
 for(const c of e.competences){const card=r14Element('article','');card.className='skill-card';card.dataset.level=String(c.niveau);card.append(r14Element('h4',c.nom),r14Element('strong',c.niveau+'/4 · '+skillLabels[c.niveau]),r14Element('p',c.observations+' observations · '+c.recentes_reussies+'/'+c.recentes+' récentes'+(c.niveau===3?' · '+c.confirmations+'/2 confirmations':'')));skills.append(card);}root.append(skills);
 if(e.livret_detaille){const sub=document.createElement('section');sub.className='subskill-ledger';sub.append(r14Element('h4','Compétences détaillées — 22 items'));const detail=document.createElement('div');renderDetailedLedger(detail,e.livret_detaille,false,e);sub.append(detail);root.append(sub);}
 root.append(r14Element('h4','Évaluations corrigées par le serveur'));
 if(!e.notes.length)root.append(r14Element('p','Aucune évaluation enregistrée.'));else{const list=document.createElement('ol');for(const n of e.notes)list.append(r14Element('li',n.titre+' · tentative '+n.id+' · '+r14Score(n)));root.append(list);}
 root.append(r14Element('h4','Historique des aventures — formatif'));
 for(const g of e.jeux){const group=document.createElement('section');group.append(r14Element('h5',g.titre),r14Element('p',g.source==='serveur-formatif'?'Bilan formatif corrigé sur le serveur':'Bilan formatif déclaré par le jeu'));
 if(g.original)group.append(r14Element('p','Première aventure : '+r14Score(g.original)));
 for(const [name,attempts] of [['Tentatives',g.attempts],['Combats finaux',g.finals]])if(attempts?.length){group.append(r14Element('p',name));const list=document.createElement('ol');for(const a of attempts)list.append(r14Element('li',r14Score(a)+(a.active?' · dernière tentative':'')));group.append(list);}
 if(Number.isInteger(g.fragments))group.append(r14Element('p',g.fragments+'/6 fragments'));
 if(Number.isInteger(g.completedWorlds))group.append(r14Element('p',g.completedWorlds+'/6 mondes terminés'));
 for(const w of g.worlds||[])group.append(r14Element('p','Monde '+(w.world+1)+' · niveau '+(w.level+1)+' · '+w.stars+'/3 étoiles'));
 root.append(group);}
 root.append(r14Element('h4','Notions et remédiations proposées'));if(!e.notions.length)root.append(r14Element('p','Pas encore assez d’observations renseignées.'));
 for(const n of e.notions){const p=r14Element('p',n.id.replaceAll('-',' ')+' : '+n.reussies+'/'+n.recentes+' récentes'+(n.fragile?' · à consolider':n.dernier_echec?' · dernier exercice à revoir':''));
 if((n.fragile||n.dernier_echec)&&n.remediation){const a=r14Element('a',' — atelier conseillé');a.href='/remediation/?notion='+encodeURIComponent(n.remediation);a.target='_blank';a.rel='noopener';p.append(a);}root.append(p);}
}
function renderHistory(){const rows=$('historyRows');rows.replaceChildren();if(!historyData)return;renderClassItemsPanel();
 for(const e of historyData.eleves.filter(e=>e.actif||$('showInactive').checked)){const row=rows.insertRow();td(row,e.identifiant);for(const code of ['CH','MO','RE','RA','CA','CO']){const n=e.competences.find(c=>c.code===code)?.niveau||0,cell=td(row,n+'/4');cell.dataset.level=String(n);cell.title=skillLabels[n];cell.className='r14-skill-cell';}
 td(row,e.notes.filter(n=>n.complete).length+' terminées');td(row,e.notions.filter(n=>n.fragile||n.dernier_echec).length);const c=td(row,'');const b=r14Element('button','Voir le détail');b.type='button';b.onclick=()=>r14Detail(e);c.append(b);}
 const selected=historyData.eleves.find(e=>e.identifiant===historySelected&&(e.actif||$('showInactive').checked));if(selected)r14Detail(selected);else{$('historyDetail').hidden=true;$('historyDetail').replaceChildren();}
}
async function loadTeacherHistory(classe=$('adminClass').value,epoch=dashboardEpoch){try{const r=await api('admin/historique?classe='+encodeURIComponent(classe));if(epoch!==dashboardEpoch||classe!==$('adminClass').value)return;historyData=r;renderHistory();$('historyStatus').textContent=r.classe+' · '+new Date().toLocaleTimeString('fr-FR');}catch(e){if(epoch===dashboardEpoch){clearHistory();$('historyStatus').textContent='Suivi indisponible : '+e.message;}}}
for(const id of ['classItem','classItemFilter','classItemSort'])$(id).addEventListener('change',renderClassItemsPanel);
$('classItemSearch').addEventListener('input',renderClassItemsPanel);
$('refreshHistory').onclick=()=>run(()=>loadTeacherHistory());
$('showInactive').addEventListener('change',renderHistory);

function adminPanel(on){$('adminLogin').hidden=on;$('adminPanel').hidden=!on;if(!on){capsuleSequence++;$('capsuleAdminContent')?.replaceChildren();$('capsuleAdmin').open=false;dashboardEpoch++;clearHistory();$('initialPw').value='';$('rows').replaceChildren();$('rpgRows').replaceChildren();$('miniRows').replaceChildren();$('miniDashboard').hidden=true;$('alchemyDashboard').hidden=true;$('alchemyRows').replaceChildren();$('skillRows').replaceChildren();$('skillDashboard').hidden=true;rpgData=null;selectedId=null;hideReset();$('rpgDetail').hidden=true;$('rpgDetail').replaceChildren();$('metrics').replaceChildren();$('lastRefresh').textContent='';}}
function option(value,label){const o=document.createElement('option');o.value=value;o.textContent=label;return o;}
function td(row,v){const cell=row.insertCell();cell.textContent=v;return cell;}
function action(cell,label,fn,style=''){const b=document.createElement('button');b.type='button';b.textContent=label;b.className=style;b.onclick=()=>run(fn);cell.append(b);}
let rpgData=null, selectedId=null, refreshBusy=false, dashboardEpoch=0;
async function list(){const j=await api('admin/students?classe='+encodeURIComponent($('adminClass').value));const active=j.eleves.filter(e=>e.actif).length;$('summary').textContent=active+' comptes actifs / '+j.eleves.length+' emplacements';$('rows').replaceChildren();for(const e of j.eleves){const row=$('rows').insertRow();td(row,e.identifiant);td(row,!e.actif?'Inactif':e.changement_obligatoire?'Mot de passe à changer':'Actif');const c=td(row,'');if(!e.actif){action(c,'Activer',async()=>{hideReset();const password=$('initialPw').value;if(password.length<12)throw Error('Saisis un mot de passe provisoire de 12 caractères minimum.');await api('admin/activate',{id:e.id,password});await list();status(e.identifiant+' activé.');});}else{action(c,'Réinitialiser',async()=>{hideReset();if(!confirm('Réinitialiser '+e.identifiant+' et fermer ses sessions ?'))return;const r=await api('admin/reset',{id:e.id});$('resetValue').textContent=r.mot_de_passe_provisoire;$('resetResult').hidden=false;await list();status(e.identifiant+' : nouveau mot de passe provisoire.');},'quiet');action(c,'Désactiver',async()=>{hideReset();if(!confirm('Désactiver '+e.identifiant+' ?'))return;await api('admin/disable',{id:e.id});await list();status(e.identifiant+' désactivé.');},'danger');}}await listRpg();}
$('studentTab').onclick=()=>tab('student');$('teacherTab').onclick=()=>tab('teacher');$('hideReset').onclick=hideReset;function changeClass(value){dashboardEpoch++;clearHistory();$('adminClass').value=value;$('dashboardClass').value=value;selectedId=null;rpgData=null;$('rpgDetail').hidden=true;$('rpgRows').replaceChildren();$('metrics').replaceChildren();return run(async()=>{hideReset();while(refreshBusy)await new Promise(r=>setTimeout(r,50));await list();});}
$('adminClass').onchange=()=>changeClass($('adminClass').value);$('dashboardClass').onchange=()=>changeClass($('dashboardClass').value);
$('studentLogin').onsubmit=e=>{e.preventDefault();run(async()=>{const password=$('studentPw').value;$('studentPw').value='';const j=await api('login',{classe_id:Number($('studentClass').value),identifiant:$('studentId').value,password});profile(j.profil);status('Connexion réussie.');});};
$('changeForm').onsubmit=e=>{e.preventDefault();run(async()=>{const actuel=$('oldPw').value,nouveau=$('newPw').value;if(nouveau!==$('confirmPw').value)throw Error('Les nouveaux mots de passe ne correspondent pas.');$('changeForm').reset();const j=await api('password',{actuel,nouveau});profile(j.profil);status('Mot de passe modifié.');});};
$('studentLogout').onclick=()=>run(async()=>{await api('logout',{});$('changeForm').reset();profile(null);status('Déconnexion réussie.');});
$('adminLogin').onsubmit=e=>{e.preventDefault();run(async()=>{const password=$('adminPw').value;$('adminPw').value='';await api('admin/login',{password});adminPanel(true);await list();status('Connexion professeur réussie.');});};
$('capsuleAdmin').addEventListener('toggle',()=>{if($('capsuleAdmin').open&&!$('adminPanel').hidden)loadCapsuleAdmin();});
$('adminLogout').onclick=()=>run(async()=>{await api('admin/logout',{});adminPanel(false);status('Déconnexion réussie.');});
for(let i=1;i<=25;i++){$('studentId').append(option('E'+String(i).padStart(2,'0'),'E'+String(i).padStart(2,'0')));}
run(async()=>{const r=await api('classes');classes=r.classes;for(const c of classes){for(const id of ['studentClass','adminClass','dashboardClass'])$(id).append(option(c.id,c.nom+' — '+c.annee_scolaire));}try{profile((await api('me')).profil);}catch(e){if(e.code!==401)throw e;}try{await list();adminPanel(true);}catch(e){if(e.code!==401)throw e;adminPanel(false);}});
window.addEventListener('pagehide',()=>{$('initialPw').value='';hideReset();$('studentPw').value='';$('adminPw').value='';$('changeForm').reset();});


const worlds=['Crotone · Pythagore','Gizeh · Thalès','Alexandrie · Trigonométrie','Bagdad · Double distributivité','Pise · Fractions','Euclide · Identités remarquables'];
const skillNames={CH:'Chercher',MO:'Modéliser',RE:'Représenter',RA:'Raisonner',CA:'Calculer',CO:'Communiquer'};
function textEl(tag,text,cls=''){const e=document.createElement(tag);e.textContent=text;e.className=cls;return e;}
function displayDate(s){if(!s)return '—';const d=new Date(s.replace(' ','T')+(s.includes('Z')?'':'Z'));return Number.isNaN(+d)?s:new Intl.DateTimeFormat('fr-FR',{dateStyle:'short',timeStyle:'short',timeZone:'Europe/Paris'}).format(d);}
function renderDetail(){const panel=$('rpgDetail'),e=rpgData?.eleves.find(x=>x.id===selectedId);panel.replaceChildren();if(!e||(!e.actif&&!$('showInactive').checked)){panel.hidden=true;return;}panel.hidden=false;panel.append(textEl('h3',e.identifiant+' — Détail individuel'));const close=textEl('button','Fermer','quiet');close.type='button';close.onclick=()=>{selectedId=null;panel.hidden=true;};panel.append(close);const list=document.createElement('ul');for(let i=0;i<worlds.length;i++)list.append(textEl('li',(e.detail.worlds[i]?'✓ ':'○ ')+worlds[i]));panel.append(list,textEl('p',e.detail.reussies+' / '+e.detail.observations+' situations observées réussies · '+e.detail.exercices+' exercices d’entraînement distincts renseignés ('+e.detail.complets+' terminés).'));const table=document.createElement('table'),head=table.insertRow();for(const n of ['Compétence','Observées','Réussies','Autonome*','Avec aide*']){head.append(textEl('th',n));}for(const [k,n] of Object.entries(skillNames)){const v=e.detail.skills[k],r=table.insertRow();[n,v.observations,v.reussies,v.autonomes,v.avec_aide].forEach(x=>td(r,x));}const wrap=document.createElement('div');wrap.className='scroll';wrap.append(table);panel.append(wrap,textEl('p','* Réponses construites uniquement. Les choix de reconnaissance ne sont pas assimilés à une maîtrise. Aucune note certifiée ni niveau officiel n’est calculé.','small'));}
function renderRpg(){if(!rpgData)return;const active=rpgData.eleves.filter(e=>e.actif),saved=active.filter(e=>e.fragments!==null);$('metrics').replaceChildren();for(const [label,value] of [['Élèves actifs',active.length],['Aventure sauvegardée',saved.length],['Fragments cumulés',saved.reduce((n,e)=>n+e.fragments,0)],['Finales déclarées',saved.filter(e=>e.fini).length]]){const box=textEl('div','','metric');box.append(textEl('small',label),textEl('strong',value));$('metrics').append(box);}$('rpgRows').replaceChildren();const visible=$('showInactive').checked?rpgData.eleves:active;for(const e of visible){const r=$('rpgRows').insertRow(),c=td(r,'');const b=textEl('button',e.identifiant,'quiet');b.type='button';b.onclick=()=>{selectedId=e.id;renderDetail();$('rpgDetail').scrollIntoView({block:'nearest'});};c.append(b);td(r,e.fragments==null?'—':e.fragments+'/6');td(r,e.fini?'Terminée':'—');td(r,displayDate(e.date_modification));}if(!visible.length){const c=$('rpgRows').insertRow().insertCell();c.colSpan=4;c.textContent='Aucun élève actif. Ouvre la gestion des comptes pour en activer un.';}renderDetail();}
async function listRpg(){while(refreshBusy)await new Promise(r=>setTimeout(r,50));refreshBusy=true;const classe=$('adminClass').value,epoch=dashboardEpoch;try{const r=await api('admin/rpm?classe='+encodeURIComponent(classe));if(classe!==$('adminClass').value||epoch!==dashboardEpoch)return;rpgData=r;renderRpg();await loadTeacherHistory(classe,epoch);if(classe!==$('adminClass').value||epoch!==dashboardEpoch)return;const fourth=classes.find(c=>String(c.id)===classe)?.nom.startsWith('4 ');$('miniDashboard').hidden=!fourth;$('alchemyDashboard').hidden=!fourth;$('skillDashboard').hidden=!fourth;$('skillRows').replaceChildren();$('alchemyRows').replaceChildren();$('miniRows').replaceChildren();if(fourth){try{const v=await api('admin/competences?classe='+encodeURIComponent(classe));if(classe!==$('adminClass').value||epoch!==dashboardEpoch)return;const by=new Map();for(const e of v.eleves){if(!by.has(e.identifiant))by.set(e.identifiant,{});by.get(e.identifiant)[e.code]=e.niveau;}for(const [id,levels] of by){const row=$('skillRows').insertRow();[id,...['CH','MO','RE','RA','CA','CO'].map(k=>levels[k]??0)].forEach(x=>td(row,x));}}catch{if(epoch===dashboardEpoch){const c=$('skillRows').insertRow().insertCell();c.colSpan=7;c.textContent='Base compétences non disponible.';}}const m=await api('admin/pyramides?classe='+encodeURIComponent(classe));if(classe!==$('adminClass').value||epoch!==dashboardEpoch)return;for(const e of m.eleves){const row=$('miniRows').insertRow();[e.identifiant,e.done+'/4',e.score??'—',e.attempts,e.practice,displayDate(e.date_modification)].forEach(v=>td(row,v));}const a=await api('admin/alchimiste?classe='+encodeURIComponent(classe));if(classe!==$('adminClass').value||epoch!==dashboardEpoch)return;for(const e of a.eleves){const row=$('alchemyRows').insertRow();[e.identifiant,e.done+'/5',e.score??'—',e.practice,e.secret?'Oui':'—'].forEach(v=>td(row,v));}}$('lastRefresh').textContent='Dernière actualisation : '+new Date().toLocaleTimeString('fr-FR');}finally{refreshBusy=false;}}
$('refreshRpg').onclick=()=>run(listRpg);$('showInactive').onchange=renderRpg;
setInterval(()=>{if(!busy&&!document.hidden&&!$('adminPanel').hidden&&!$('teacher').hidden)listRpg().catch(e=>{$('lastRefresh').textContent='Actualisation indisponible : '+e.message;});},15000);
$('exportRpg').onclick=()=>run(async()=>{await listRpg();if(!rpgData)return;const lines=[['Identifiant','Fragments','Finale déclarée','Sauvegarde (UTC)','Situations observées','Situations réussies','Entraînements distincts',...Object.keys(skillNames).flatMap(k=>[k+' observées',k+' réussies'])]];for(const e of rpgData.eleves.filter(e=>e.actif||$('showInactive').checked)){lines.push([e.identifiant,e.fragments??'',e.fini?'Oui':'Non',e.date_modification||'',e.detail.observations,e.detail.reussies,e.detail.exercices,...Object.keys(skillNames).flatMap(k=>[e.detail.skills[k].observations,e.detail.skills[k].reussies])]);}const csv='\uFEFF'+lines.map(r=>r.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(';')).join('\r\n');const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='RPM-classe-'+$('adminClass').value+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});

function showFourthSkills(v){
 $('fourthSkills').hidden=false;$('skillSummary').textContent='Les niveaux sont ceux enregistrés sur ton compte. Les résultats récents signalent les besoins de révision ; deux confirmations sont nécessaires pour passer du niveau 3 au niveau 4.';drawSkillLevels(v);if(currentStudent)drawSpotlight(currentStudent,v.jeux.map(g=>g.id));
 const objective=$('nextLearning');objective.replaceChildren();const plan=v.parcours;if(plan){const heading=document.createElement('h4'),p=document.createElement('p');heading.textContent=plan.phase==='decouverte'?'Découvrir les compétences : '+plan.observed+'/'+plan.total:plan.phase==='entretien'?'Entretenir mes acquis':'Consolider mes connaissances';objective.append(heading);if(plan.action){const act=plan.action,game=v.jeux.find(g=>g.id===act.game);p.textContent=act.reason+(act.skill?' · '+(v.competences.find(c=>c.code===act.skill)?.nom||act.skill):'');objective.append(p);if(act.type==='validation'&&game){const b=document.createElement('button');b.type='button';b.textContent='Commencer le défi recommandé';b.onclick=()=>run(()=>openFourthChallenge(game.id));objective.append(b);}else{const a=document.createElement('a');a.href=act.notion?'/remediation/?notion='+encodeURIComponent(act.notion):'/remediation/';a.textContent=act.notion?'Vérifier mes prérequis : '+act.notion.replaceAll('-',' '):'Ouvrir l’Atelier des savoirs';objective.append(a);}}}
 const games=$('recommendedGames');games.replaceChildren();for(const g of v.jeux){
  const card=document.createElement('section'),h=document.createElement('h4'),p=document.createElement('p'),a=document.createElement('a'),b=document.createElement('button');
  h.textContent=(g.priority&&g.id===v.jeux[0]?.id?'À privilégier · ':'')+g.title;p.textContent=(g.prioritaires?.length?'Priorités : '+g.prioritaires.map(k=>v.competences.find(c=>c.code===k)?.nom||k).join(', '):g.remaining.length?'Compétences à renforcer : '+g.remaining.join(', '):'Compétences ciblées déjà au niveau 4')+' · '+g.pending+' défi(s) de validation disponible(s).'+(g.renewable?' Variantes de renouvellement disponibles.':'');
  a.href=g.href;a.textContent='Jouer à l’aventure';b.type='button';b.textContent='Défi de validation';b.disabled=!g.pending;b.onclick=()=>run(()=>openFourthChallenge(g.id));
  const image=document.createElement('img');image.className='recommended-thumb';image.alt='';image.src=schoolGames[g.id]?.image||'/catalogue/dnb.webp';image.width=640;image.height=360;card.append(image,h,p,a,document.createTextNode(' '),b);const validation=document.createElement('p');validation.textContent='Défis de validation : '+(g.skills||[]).map(k=>v.competences.find(c=>c.code===k)?.nom||k).join(' · ');if(g.skills?.length)card.append(validation);addWorkedCompetencies(card,g.id);if(g.id==='pyramides'||g.id==='signes'){const original=document.createElement('a');original.href='/remediation/royaume/'+(g.id==='pyramides'?'pyramides.html':'campagne.html?compte=1');original.textContent=' · Campagne de Delta';card.append(original);}games.append(card);
 }
}
async function loadFourthSkills(){const epoch=skillEpoch;try{const v=await api('competences');if(epoch===skillEpoch&&currentStudent)showFourthSkills(v);}catch{if(epoch===skillEpoch&&currentStudent){$('fourthSkills').hidden=false;$('skillSummary').textContent='Le suivi des compétences est momentanément indisponible. Tu peux toujours jouer.';}}}
async function openFourthChallenge(game){const epoch=skillEpoch,v=await api('competences/defi?jeu='+encodeURIComponent(game));if(epoch!==skillEpoch)return;challengeGame=game;challenge=v.question;$('validationChallenge').hidden=false;$('challengeForm').hidden=!challenge;$('challengeNext').hidden=true;$('challengeFeedback').textContent=challenge?'Première réponse uniquement : prends le temps de réfléchir.':'Aucun défi de validation adapté disponible. Tu peux continuer à t’entraîner.';if(!challenge)return;
 $('challengeTitle').textContent=(challenge.confirmation?'Défi de confirmation — ':'Défi de validation — ')+challenge.skill;$('challengeText').textContent=challenge.text;$('challengeChoices').replaceChildren();$('challengeAnswer').value='';$('challengeNumeric').hidden=!!(challenge.choices||challenge.fields);$('challengeAnswer').required=!(challenge.choices||challenge.fields);$('challengeFields').replaceChildren();
 for(const field of challenge.fields||[]){const l=document.createElement('label'),i=document.createElement('input');i.type='text';i.maxLength=180;i.autocomplete='off';i.required=true;l.append(document.createTextNode(field.label),i);$('challengeFields').append(l);}
 for(const choice of challenge.choices||[]){const l=document.createElement('label'),i=document.createElement('input');i.type='radio';i.name='fourthChoice';i.value=choice;i.required=true;l.append(i,document.createTextNode(choice));$('challengeChoices').append(l);}
 $('validationChallenge').scrollIntoView({block:'nearest'});
}
$('challengeForm').onsubmit=e=>{e.preventDefault();run(async()=>{if(!challenge)return;const epoch=skillEpoch,q=challenge,answer=q.fields?[...$('challengeFields').querySelectorAll('input')].map(i=>i.value):q.choices?$('challengeChoices').querySelector('input:checked')?.value:$('challengeAnswer').value;if(!answer||Array.isArray(answer)&&answer.some(v=>!v.trim()))throw Error('Saisis une réponse.');const v=await api('competences/reponse',{jeu:challengeGame,id:q.id,answer,...(q.ticket?{ticket:q.ticket}:{})});if(epoch!==skillEpoch)return;challenge=null;$('challengeForm').hidden=true;$('challengeFeedback').textContent=v.correct?'Réponse correcte, enregistrée dans tes compétences.':'Réponse incorrecte, enregistrée comme observation. Entraîne-toi puis essaie un autre défi.';if(v.details)$('challengeFeedback').textContent+=' '+v.details.filter(Boolean).length+'/'+v.details.length+' étapes correctes. '+(v.correct?'Défi entièrement réussi.':'Étapes à revoir : '+v.details.flatMap((ok,i)=>ok?[]:[q.fields[i].label]).join(' ; ')+'.');if(!v.correct){const targets=Array.isArray(v.remediation)?v.remediation:[];for(const [i,id] of targets.entries()){const a=document.createElement('a');a.href='/remediation/?notion='+encodeURIComponent(id);a.textContent=' Réviser '+(i+1)+' : '+id.replaceAll('-',' ');a.target='_blank';a.rel='noopener';$('challengeFeedback').append(a,document.createTextNode(' '));}if(!targets.length){const a=document.createElement('a');a.href='/remediation/?jeu='+encodeURIComponent(challengeGame);a.textContent=' Revoir la notion';$('challengeFeedback').append(a);}}$('challengeNext').hidden=false;showFourthSkills(v);});};
$('challengeNext').onclick=()=>run(()=>openFourthChallenge(challengeGame));
