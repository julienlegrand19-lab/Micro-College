import {codes,familyNames,levelNames,classModel,groups,counts,selectRows} from './class-items.mjs';
import {skills} from '../dnb/temporal-competencies.mjs';
const el=(d,tag,txt)=>{const n=d.createElement(tag);if(txt!==undefined)n.textContent=txt;return n;};
export function renderClassItems(root,data,options={},onSelect=()=>{}){
 const d=root.ownerDocument,rows=classModel(data,{includeInactive:!!options.includeInactive}),visible=selectRows(rows,options),selected=codes.includes(options.item)?[options.item]:codes;
 root.replaceChildren();
 const summary=el(d,'p',visible.length+' élève(s) affiché(s) / '+rows.length+' · '+selected.length+' item(s)');summary.className='small';root.append(summary);
 if(!rows.length){root.append(el(d,'p','Aucun élève dans cette sélection.'));return;}
 const scroll=el(d,'div');scroll.className='item-class-scroll';scroll.tabIndex=0;scroll.setAttribute('role','region');scroll.setAttribute('aria-label','Tableau des niveaux détaillés, défilement horizontal');
 const table=el(d,'table');table.className='item-class-table';
 const caption=el(d,'caption','Niveaux affichés du livret · P = décision professeur · ? = donnée indisponible');table.append(caption);
 const head=el(d,'thead'),groupRow=el(d,'tr'),left=el(d,'th','Élève');left.rowSpan=2;left.scope='col';groupRow.append(left);
 for(const [family,name] of Object.entries(familyNames)){const n=selected.filter(c=>c.startsWith(family)).length;if(!n)continue;const th=el(d,'th',name);th.colSpan=n;th.scope='colgroup';groupRow.append(th);}
 const codeRow=el(d,'tr');
 for(const code of selected){const th=el(d,'th',code);th.scope='col';th.title=skills[code].label;th.setAttribute('aria-label',code+' — '+skills[code].label);codeRow.append(th);}
 head.append(groupRow,codeRow);table.append(head);
 const body=el(d,'tbody');
 for(const r of visible){const tr=el(d,'tr'),th=el(d,'th',r.id+(r.active?'':' (inactif)'));th.scope='row';tr.append(th);
  for(const code of selected){const c=r.cells[code],td=el(d,'td'),b=el(d,'button',c.level===null?'?':String(c.level)+(c.source==='professeur'?' P':''));b.type='button';b.className='item-class-cell';if(c.level!==null)b.dataset.level=String(c.level);else b.dataset.unknown='true';
   const label=r.id+' · '+code+' — '+skills[code].label+' · '+(c.level===null?'Donnée indisponible':levelNames[c.level]+' · '+(c.source==='professeur'?'Décision professeur':'Indice automatique'));
   b.title=label;b.setAttribute('aria-label',label);b.onclick=()=>onSelect(r.id,code);td.append(b);tr.append(td);}
  body.append(tr);}
 table.append(body);
 if(!visible.length){const tr=el(d,'tr'),td=el(d,'td','Aucun résultat pour ce filtre.');td.colSpan=selected.length+1;tr.append(td);body.append(tr);}
 scroll.append(table);root.append(scroll);
 const h=el(d,'h4','Groupes de remédiation — classe entière sélectionnée');root.append(h);
 const note=el(d,'p','Rouge et orange : élèves à accompagner. Gris : à observer, sans présumer une difficulté. Les données indisponibles restent distinctes. Les groupes peuvent se chevaucher.');note.className='small';root.append(note);
 const list=el(d,'div');list.className='item-class-groups';
 const g=groups(rows).filter(x=>selected.includes(x.code));
 const groupList=g.filter(x=>x.fragile||x.levels[0]||x.unknown);
 if(!groupList.length)list.append(el(d,'p','Aucun item fragile, non évalué ou indisponible dans cette sélection.'));
 for(const x of groupList){const section=el(d,'details');section.className='item-class-group';section.open=x.fragile>0&&groupList.indexOf(x)<3;section.append(el(d,'summary',x.code+' — '+x.fragile+' à accompagner · '+x.levels[0]+' à observer'+(x.unknown?' · '+x.unknown+' indisponible(s)':'')),el(d,'p',x.label));
  const stats=el(d,'div');stats.className='item-class-counts';for(let n=0;n<5;n++){const span=el(d,'span',n+' : '+x.levels[n]);span.dataset.level=String(n);span.title=levelNames[n];stats.append(span);}section.append(stats);
  if(x.students.length)section.append(el(d,'p','Groupe remédiation : '+x.students.join(', ')));
  if(x.unassessed.length)section.append(el(d,'p','À observer : '+x.unassessed.join(', ')));
  list.append(section);}
 root.append(list);
}
