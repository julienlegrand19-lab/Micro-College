// Delta's legacy local save is never used as evidence for school mastery.
export const skillNames={CH:'Chercher',MO:'Modéliser',RE:'Représenter',RA:'Raisonner',CA:'Calculer',CO:'Communiquer'};
export function makeSkillClient(game,fetcher=globalThis.fetch){
 if(!['signes','pyramides'].includes(game))throw Error('Jeu inconnu.');
 async function request(path,data){
  const response=await fetcher('/api/college/'+path,{method:data===undefined?'GET':'POST',credentials:'same-origin',cache:'no-store',...(data===undefined?{}:{headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})});
  if(!response.ok){const err=Error(response.status===401?'Connecte-toi à ton espace collège.':response.status===403?'Validation indisponible ou défi expiré. Ferme et rouvre les défis.':response.status===409?'Défi déjà évalué. Passe au suivant.':'Suivi indisponible.');err.code=response.status;throw err;}
  return response.json();
 }
 return {overview:()=>request('competences'),question:(random=false)=>request('competences/defi?jeu='+encodeURIComponent(game)+(random?'&variante=1':'')),answer:(id,answer,ticket)=>request('competences/reponse',{jeu:game,id,answer,...(ticket?{ticket}:{})})};
}
export function attachSkillPanel(game,doc=document,fetcher=globalThis.fetch){
 const api=makeSkillClient(game,fetcher);
 const dialog=doc.createElement('dialog');dialog.setAttribute('aria-label','Défis de validation');dialog.style.cssText='max-width:min(660px,94vw);max-height:90vh;overflow:auto;background:#203b45;color:#f7f4df;border:1px solid #8caaa0;border-radius:12px;padding:20px;line-height:1.55';
 const el=(tag,text='')=>{const x=doc.createElement(tag);x.textContent=text;return x;};
 const h=el('h2','Mes compétences'),description=el('p','Défis autonomes : une seule réponse par exercice. Les aides et les réussites dans le monde restent de l’entraînement.'),levels=el('div'),status=el('p'),form=el('form'),fields=el('div'),submit=el('button','Valider ma réponse'),next=el('button','Défi suivant'),close=el('button','Fermer'),login=el('a','Espace collège'),review=el('a','Revoir la notion');
 status.setAttribute('role','status');status.setAttribute('aria-live','polite');submit.type='submit';next.type=close.type='button';login.href='/college?compte=1';review.href='/remediation/?notion='+(game==='pyramides'?'volumes':'relatifs');review.target='_blank';review.rel='noopener';
 login.hidden=review.hidden=next.hidden=true;form.hidden=true;form.append(fields,submit);dialog.append(h,description,levels,status,form,next,doc.createTextNode(' '),review,doc.createTextNode(' '),login,doc.createTextNode(' '),close);doc.body.append(dialog);
 let q=null,epoch=0,busy=false,controls=[];
 function updateLevels(v){
  levels.replaceChildren();const g=v.jeux.find(x=>x.id===game);if(!g)return;
  for(const s of v.competences.filter(c=>g.skills.includes(c.code))){const p=el('p',s.nom+' : '+s.niveau+'/4'+(s.recentes?' · Récent : '+s.recentes_reussies+'/'+s.recentes:'')+(s.niveau===3?' · Confirmations : '+s.confirmations+'/2':'')+(s.consolider?' · À consolider':''));const n=Number(s.niveau)||0,colors=['#e6eaf0','#fce0e0','#ffdfa8','#d7f0d7','#14532d'],ink=['#475569','#991b1b','#8a3d08','#195c33','#fff'];p.style.cssText='padding:10px;border-radius:8px;background:'+colors[n]+';color:'+ink[n];levels.append(p);}
 }
 function unavailable(e){status.textContent=e.message;form.hidden=true;login.hidden=e.code!==401;next.hidden=![403,409].includes(e.code);}
 function draw(q0){
  q=q0;fields.replaceChildren();controls=[];review.hidden=true;next.hidden=true;
  if(!q){status.textContent='Aucun défi inédit disponible pour cette aventure.';form.hidden=true;return;}
  status.textContent=(q.confirmation?'Confirmation · ':'Validation · ')+(skillNames[q.skill]||q.skill);fields.append(el('p',q.text),el('p',q.item_detail?'Item observé : '+q.item_detail.code+' — '+q.item_detail.nom:'Aucun item détaillé attribué automatiquement ; suivi par famille.'));
  const add=label=>{const l=el('label',label),input=el('input');input.type='text';input.required=true;input.maxLength=180;input.autocomplete='off';input.style.cssText='display:block;width:100%;margin:5px 0 12px;color:#15242e;background:#fff;padding:9px;min-height:44px';l.append(input);fields.append(l);controls.push(input);};
  if(q.fields)q.fields.forEach(f=>add(f.label));else if(q.choices){for(const choice of q.choices){const l=el('label'),input=el('input');input.type='radio';input.name='deltaSkillChoice';input.value=choice;input.required=true;l.append(input,doc.createTextNode(choice));l.style.display='block';fields.append(l);controls.push(input);}}else add('Ta réponse');
  form.hidden=false;submit.disabled=false;
 }
 async function load(){const mine=++epoch;busy=true;form.hidden=true;next.hidden=true;login.hidden=true;review.hidden=true;status.textContent='Chargement des défis…';try{const v=await api.overview();if(epoch!==mine)return;updateLevels(v);const data=await api.question(game==='signes');if(epoch!==mine)return;draw(data.question);}catch(e){if(epoch===mine)unavailable(e);}finally{if(epoch===mine)busy=false;}}
 for(const button of doc.querySelectorAll('[data-competence-open]'))button.addEventListener('click',()=>{if(!dialog.open){dialog.showModal();load();}});
 close.onclick=()=>dialog.close();dialog.addEventListener('close',()=>{epoch++;busy=false;q=null;});
 next.onclick=()=>{if(!busy)load();};
 form.addEventListener('submit',async e=>{e.preventDefault();if(busy||!q)return;const mine=epoch,item=q,answer=item.fields?controls.map(i=>i.value):item.choices?controls.find(i=>i.checked)?.value:controls[0]?.value;
 if(answer===undefined||Array.isArray(answer)&&answer.some(v=>!v.trim())||typeof answer==='string'&&!answer.trim())return;
 busy=true;submit.disabled=true;
 try{const v=await api.answer(item.id,answer,item.ticket);if(epoch!==mine)return;q=null;form.hidden=true;updateLevels(v);status.textContent=v.correct?'Défi réussi et compétence enregistrée.':'Défi non réussi. Revois la notion avant un nouvel essai.';if(v.details)status.textContent+=' '+v.details.filter(Boolean).length+'/'+v.details.length+' étapes correctes.';review.hidden=v.correct;if(!v.correct){const target=v.remediation?.[0]||v.notion;review.href=target?'/remediation/?notion='+encodeURIComponent(target):'/remediation/?jeu='+encodeURIComponent(game);review.textContent='Revoir : '+(target?target.replaceAll('-',' '):'la notion');}next.hidden=false;}
 catch(e){if(epoch===mine){unavailable(e);if(![401,403,409].includes(e.code)){next.hidden=false;next.textContent='Recharger les défis';}}}
 finally{if(epoch===mine){busy=false;submit.disabled=false;}}
 });
 return dialog;
}
if(typeof document!=='undefined'){const src=document.querySelector('script[type="module"][data-game][src$="competences.mjs"]');if(src)attachSkillPanel(src.dataset.game);}
