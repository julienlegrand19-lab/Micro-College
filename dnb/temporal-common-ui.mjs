// Assistant externe désactivé dans le pilote collège.
import './temporal-evidence-ui.mjs';
import './temporal-competencies-ui.mjs';
import {attachPerformanceControls,frameBudget} from './temporal-performance.mjs';
attachPerformanceControls();
import './temporal-journal-ui.mjs';
import {attachControls} from './temporal-shared-controls.mjs';
attachControls();
import {rpmWorldBridge} from './temporal-core/world-bridge.mjs';
import {attachHeroMotion} from './temporal-core/hero-motion.mjs';
const motionAttached=attachHeroMotion(rpmWorldBridge);
const main=document.querySelector('main');
if(main){let details=document.createElement('details');details.className='panel';let title=document.createElement('summary');title.textContent='Diagnostic Studio Core';let p=document.createElement('p');p.className='small';p.textContent='Rendu historique actif, animation locale V0.37 si disponible. Le Studio Core natif n’est pas chargé.';let button=document.createElement('button');button.type='button';button.textContent='Actualiser le diagnostic';let pre=document.createElement('pre');pre.style.cssText='white-space:pre-wrap;overflow-wrap:anywhere;font-size:12px';button.onclick=()=>{pre.textContent=JSON.stringify({...rpmWorldBridge.diagnostics(),localHeroMotion:motionAttached,performance:frameBudget.diagnostics(),orientation:globalThis.AstreonHero120?.rpmLastPose??null},null,2)};details.append(title,p,button,pre);main.append(details)}

if(main&&location.pathname.endsWith('/chronolithe.html')){let p=document.createElement('p'),a=document.createElement('a');a.href='temporal-practice.html';a.textContent='Salle des démonstrations — 600 situations d’entraînement';a.className='button';p.append(a);main.prepend(p)}

import {attachMissionPresentation} from './mission-presentation.mjs';
attachMissionPresentation();

// R04: switch between original progress and an independent formative campaign.
const campaign=globalThis.__RPM_CAMPAIGN__;
if(main&&campaign&&location.pathname.endsWith('/chronolithe.html')){
 const panel=document.createElement('section');panel.className='panel';const title=document.createElement('h2');title.textContent='Rejouer les Gardiens du Temps';
 const note=document.createElement('p');note.dataset.campaignStatus='';note.textContent=campaign.active?'Nouvelle campagne formative en cours. Ta première aventure et ses objets restent conservés.':'Recommence les six mondes et les sceaux finaux sans effacer ta première aventure.';
 const button=(label,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=fn;return b};
 const actions=document.createElement('div');actions.className='controls';
 actions.append(button(campaign.hasRun?'Nouvelle campagne':'Rejouer toute l’aventure',()=>{if(confirm('Démarrer une nouvelle campagne ? La première aventure reste intacte ; la partie formative en cours sera remplacée après archivage de son bilan complet.')){if(campaign.start())location.reload();else note.textContent='Impossible de sauvegarder la nouvelle campagne.';}}));
 if(campaign.active)actions.append(button('Retour à ma première aventure',()=>{if(campaign.leave())location.reload();}));
 else if(campaign.hasRun)actions.append(button('Reprendre ma nouvelle campagne',()=>{if(campaign.resume())location.reload();}));
 panel.append(title,note,actions);
 if(campaign.history.length){const past=document.createElement('p');past.textContent='Campagnes précédentes : '+campaign.history.map((h,i)=>'n°'+(i+1)+' : '+h.points+'/20').join(' · ');panel.append(past);}
 main.prepend(panel);
}
