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
