// R12: server-corrected competence challenges, separate from the formative game.
export function mountSkillPanel(game,scope){
 const $=id=>document.getElementById(id),root=$('expeditionSkillPanel'),form=$('expeditionSkillForm'),status=$('expeditionSkillStatus'),start=$('expeditionSkillStart'),submit=$('expeditionSkillSubmit');
 if(!root||!scope)return;root.hidden=false;let q=null,busy=false;
 const names={CH:'Chercher',MO:'Modéliser',RE:'Représenter',RA:'Raisonner',CA:'Calculer',CO:'Communiquer'};
 const request=async(action,body)=>{
  const response=await fetch('/api/college/expeditions/'+action+(body===undefined?'?jeu='+encodeURIComponent(game)+'&scope='+encodeURIComponent(scope):''),{credentials:'same-origin',cache:'no-store',...(body===undefined?{}:{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({jeu:game,scope,...body})})});
  const data=await response.json();if(!response.ok)throw Error(data.error||data.message||'Défi indisponible.');return data;
 };
 start.onclick=async()=>{if(busy)return;busy=true;start.disabled=true;form.hidden=true;q=null;status.textContent='Chargement…';
  try{const r=await request('defi');$('expeditionSkillTitle').textContent=names[r.skill]+' · '+r.level+'/4';q=r.question;
   if(!q){status.textContent=r.level===4?'Très bonne maîtrise acquise !':'Aucune nouvelle variante disponible à ce niveau.';return;}
   $('expeditionSkillQuestion').textContent=q.text;status.textContent=q.confirmation?'Confirmation · toutes les étapes doivent être correctes.':'Défi de validation · réponds sans aide.';
   const fields=$('expeditionSkillFields');fields.replaceChildren();const info=document.createElement('p');info.textContent=q.item_detail?'Item observé : '+q.item_detail.code+' — '+q.item_detail.nom+' · '+q.item_detail.objectif:'Aucun item détaillé attribué automatiquement.';fields.append(info);
   for(const f of q.fields){const label=document.createElement('label');label.textContent=f.label;const input=document.createElement('input');input.type='text';input.name='response';input.required=true;input.maxLength=180;input.autocomplete='off';label.append(input);fields.append(label);}
   form.hidden=false;
  }catch(e){status.textContent=e.message;}finally{busy=false;start.disabled=false;}
 };
 form.onsubmit=async e=>{e.preventDefault();if(busy||!q)return;busy=true;submit.disabled=true;start.disabled=true;
  try{const r=await request('reponse',{id:q.id,ticket:q.ticket,answer:[...$('expeditionSkillFields').querySelectorAll('input')].map(e=>e.value.trim())});
   const skill=r.competences.find(c=>c.code===q.skill);$('expeditionSkillTitle').textContent=names[q.skill]+' · '+skill.niveau+'/4'+(skill.niveau===3?' · '+skill.confirmations+'/2 confirmations':'');
   status.textContent=(r.correct?'Réussi ! ':'À consolider. ')+r.details.filter(Boolean).length+'/'+r.details.length+' étapes correctes. '+r.explain;form.hidden=true;q=null;start.textContent='Nouveau défi de compétence';
  }catch(e){status.textContent=e.message;}finally{busy=false;submit.disabled=false;start.disabled=false;}
 };
}
