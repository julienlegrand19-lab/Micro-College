import {execute,machine,blocks} from './automates-rules.mjs';
const el=(tag,cls,txt)=>{const e=document.createElement(tag);e.className=cls||'';if(txt!==undefined)e.textContent=txt;return e;};
const btn=(text,fn)=>{const b=el('button','outline',text);b.type='button';b.onclick=fn;return b;};
const arrows={E:'→',W:'←',N:'↑',S:'↓'},names={E:'droite',W:'gauche',N:'haut',S:'bas'};
export function mountRobot(root,q,response){
 root.className='robot-instrument';const task=q.robot;let program=[],result=null;
 const hidden=el('input');hidden.type='hidden';hidden.name='answer';response.append(hidden);
 const grid=el('div','robot-grid'),palette=el('div','robot-palette'),programUI=el('div','robot-program'),controls=el('div','robot-controls'),status=el('p','robot-status');
 status.setAttribute('role','status');
 const buttons=[];
 for(const block of blocks.filter(b=>task.loop||b.length===1)){
 const b=btn(block.length===1?arrows[block]:block[1]+' × '+arrows[block[0]],()=>{if(program.length<task.budget){program.push(block);result=null;paint();}});
 b.dataset.block=block;b.setAttribute('aria-label',(block[1]?'Répéter '+block[1]+' fois : ':'')+'aller vers '+names[block[0]]);buttons.push(b);palette.append(b);
 }
 const run=btn('▶ Exécuter',()=>{result=execute(program,task);paint();}),undo=btn('Retirer le dernier bloc',()=>{program.pop();result=null;paint();}),reset=btn('Effacer',()=>{program=[];result=null;paint();});
 controls.append(run,undo,reset);root.append(grid,el('strong','','Blocs disponibles'),palette,el('strong','','Ton programme'),programUI,controls,status);
 function paint(){
 hidden.value=program.join(',');grid.replaceChildren();const pos=result?.trace.at(-1)??task.start;
 for(let y=0;y<6;y++)for(let x=0;x<6;x++){const cell=el('span','robot-cell');const wall=task.walls.some(p=>p[0]===x&&p[1]===y),goal=task.goal[0]===x&&task.goal[1]===y,here=pos[0]===x&&pos[1]===y,visited=result?.trace.some(p=>p[0]===x&&p[1]===y);
 cell.dataset.kind=wall?'wall':goal?'goal':visited?'trail':'floor';if(here){cell.innerHTML='<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="4" y="7" width="24" height="20" rx="6" fill="#9cc7cf" stroke="#416779" stroke-width="2"/><rect x="8" y="12" width="16" height="9" rx="3" fill="#213f55"/><circle cx="12" cy="16" r="2" fill="#e3f7d8"/><circle cx="20" cy="16" r="2" fill="#e3f7d8"/><path d="M16 7V3" stroke="#416779" stroke-width="2"/><circle cx="16" cy="3" r="2" fill="#d5b57a"/></svg>';cell.dataset.robot='true';}else if(goal)cell.textContent='⚑';grid.append(cell);}
 grid.setAttribute('role','img');grid.setAttribute('aria-label','Grille 6 par 6. Robot colonne '+(pos[0]+1)+', ligne '+(pos[1]+1)+'. Balise colonne '+(task.goal[0]+1)+', ligne '+(task.goal[1]+1)+'.');
 programUI.replaceChildren();program.forEach((b,i)=>{const item=el('span','robot-block',b.length===1?arrows[b]:b[1]+' × '+arrows[b[0]]);item.setAttribute('aria-label','Bloc '+(i+1)+' : '+b);programUI.append(item);});
 status.textContent=program.length+' / '+task.budget+' blocs'+(result?' · '+(result.ok?'Balise atteinte !':result.error||'La balise n’est pas encore atteinte.'):'');
 root.dataset.program=program.join(',');root.dataset.reached=String(!!result?.ok);buttons.forEach(b=>b.disabled=program.length>=task.budget);undo.disabled=reset.disabled=run.disabled=program.length===0;
 }
 paint();
}
export function mountVariable(root,q){
 root.className='robot-instrument';const m=q.machine,trace=machine(m.start,m.ops);let i=0;
 const display=el('div','variable-read'),list=el('ol','variable-list'),controls=el('div','robot-controls'),next=btn('Instruction suivante',()=>{i++;paint()}),reset=btn('Recommencer',()=>{i=0;paint()});
 display.setAttribute('role','status');controls.append(next,reset);root.append(display,list,controls);
 function paint(){display.textContent='Variable = '+trace[i];list.replaceChildren();m.ops.forEach(([op,n],j)=>{const li=el('li','', (op==='add'?'Ajouter ':op==='mul'?'Multiplier par ':'Fixer à ')+n);li.dataset.executed=String(j<i);list.append(li);});next.disabled=i>=m.ops.length;root.dataset.step=String(i);root.dataset.value=String(trace[i]);}
 paint();
}
