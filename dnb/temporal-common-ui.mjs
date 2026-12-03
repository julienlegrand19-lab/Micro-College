import './temporal-journal-ui.mjs';
import {attachControls} from './temporal-shared-controls.mjs';
attachControls();
import {rpmWorldBridge} from './temporal-core/world-bridge.mjs';
const main=document.querySelector('main');
if(main){let details=document.createElement('details');details.className='panel';let title=document.createElement('summary');title.textContent='Diagnostic Studio Core';let p=document.createElement('p');p.className='small';p.textContent='Rendu historique actif. La passerelle locale transmet les intentions ; le moteur natif n’est pas chargé.';let button=document.createElement('button');button.type='button';button.textContent='Actualiser le diagnostic';let pre=document.createElement('pre');pre.style.cssText='white-space:pre-wrap;overflow-wrap:anywhere;font-size:12px';button.onclick=()=>{pre.textContent=JSON.stringify(rpmWorldBridge.diagnostics(),null,2)};details.append(title,p,button,pre);main.append(details)}
