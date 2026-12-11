import {restore} from './rules.mjs';
export const worlds=Object.freeze([
['soleane','Soléane','Le sceau de l’aube','Les eaux ouvrent la route des neiges.'],
['niveria','Nivéria','Le sceau des neiges','Le cristal guide les navires vers les îles.'],
['archipel','Archipel','Le sceau des marées','Le phare indique le chemin des étoiles.'],
['astral','Astral','Le sceau stellaire','La constellation révèle un atelier oublié.'],
['inconnues','Inconnues','Le sceau de l’équilibre','Les formules restaurées dessinent la carte du Levant.'],
['cartographes','Cartographes','Le sceau des mesures','Les plans révèlent les portes des Bâtisseurs.'],
['batisseurs','Bâtisseurs','Le sceau des preuves','Les portes libèrent les archives de l’Observatoire.'],
['observatoire','Observatoire','Le sceau du hasard','Les relevés permettent à la flotte de repartir.'],
['marchand','Port marchand','Le sceau des échanges','Les navires apportent les pièces du noyau logique.'],
['automates','Automates','Le sceau des machines','Le noyau réunit la lumière des dix royaumes.']
]);
export function campaignProgress(read){
 return worlds.map(([id])=>{try{const s=restore(JSON.parse(read('rpm5e:'+id+':training-v1')||'null'));return s?{id,count:s.station,done:s.done}: {id,count:0,done:false};}catch{return {id,count:0,done:false};}});
}
export function renderCampaign(root,kingdom,state,account,read){
 const progress=account?worlds.map(([id])=>({id,count:id===kingdom?state.station:null,done:id===kingdom&&state.done})):campaignProgress(read).map(p=>p.id===kingdom?{id:kingdom,count:state.station,done:state.done}:p);
 const total=progress.filter(p=>p.done).length;root.dataset.restored=String(total);
 const summary=root.querySelector('summary');summary.textContent=account?'Journal des dix royaumes · session en cours':'Journal des dix royaumes · '+total+' / 10 sceaux';
 const list=root.querySelector('.campaign-worlds');list.replaceChildren();
 for(const [i,[id,name,seal]] of worlds.entries()){const p=progress[i],link=document.createElement('a');const params=new URLSearchParams();if(id!=='soleane')params.set('royaume',id);if(account)params.set('compte','1');link.href='index.html'+(params.size?'?'+params:'');link.className='campaign-world';if(id===kingdom)link.setAttribute('aria-current','page');link.dataset.done=String(p.done);
 const img=document.createElement('img');img.src=id+'.svg';img.alt='';img.loading='lazy';img.width=160;img.height=90;
 const title=document.createElement('strong');title.textContent=(i+1)+' · '+name;const info=document.createElement('small');info.textContent=p.done?'Sceau obtenu':p.count===null?'État non sauvegardé':p.count+' / 3 lieux';link.setAttribute('aria-label',name+' — '+seal+' — '+info.textContent);link.append(img,title,info);list.append(link);}
 const [,,seal,story]=worlds.find(w=>w[0]===kingdom);const storyLine=root.querySelector('.campaign-story');storyLine.textContent=state.done?seal+' obtenu ! '+story:'Réunis les trois fragments du royaume pour restaurer son sceau.';
 root.querySelector('.campaign-ending').hidden=account||total!==10;
}
