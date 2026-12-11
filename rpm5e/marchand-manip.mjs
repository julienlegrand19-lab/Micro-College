import {cost,realCm} from './marchand-rules.mjs';
const el=(tag,cls,txt)=>{const e=document.createElement(tag);e.className=cls||'';if(txt!==undefined)e.textContent=txt;return e;};
const btn=(text,fn)=>{const b=el('button','outline',text);b.type='button';b.onclick=fn;return b;};
const euros=c=>(c/100).toLocaleString('fr-FR',{minimumFractionDigits:2,maximumFractionDigits:2})+' €';
export function mountMarket(root,q){
 root.className='merchant-instrument';
 if(q.table){const t=el('table','merchant-table');for(const [i,[name,values]] of [[q.table.top,q.table.xs],[q.table.bottom,q.table.ys]].entries()){const tr=el('tr'),th=el('th','',name);th.scope='row';tr.append(th);values.forEach((v,j)=>tr.append(el('td','',i===1&&j===q.table.missing?'?':String(v).replace('.',','))));t.append(tr);}root.append(t);}
 if(q.trade){
 const details=el('details','merchant-help');details.append(el('summary','','Manipuler les paniers au comptoir'));let n=q.trade.initial;
 const basket=el('div','merchant-baskets'),read=el('p','merchant-read'),controls=el('div','merchant-controls');
 const minus=btn('− 1 objet',()=>{n--;paint();}),plus=btn('+ 1 objet',()=>{n++;paint();});controls.append(minus,plus);read.setAttribute('role','status');
 function paint(){basket.replaceChildren();for(let i=0;i<n;i++)basket.append(el('span','merchant-crate'));read.textContent=n+' objets · '+euros(cost(q.trade.cents,n));root.dataset.quantity=String(n);root.dataset.cents=String(cost(q.trade.cents,n));minus.disabled=n===0;plus.disabled=n===24;}
 details.append(basket,controls,read);root.append(details);paint();
 }
 if(q.discount||q.percent){const p=q.discount?.p??q.percent.p;const grid=el('div','merchant-percent');for(let i=0;i<100;i++){const cell=el('span');cell.dataset.filled=String(i<p);grid.append(cell);}grid.setAttribute('role','img');grid.setAttribute('aria-label',p+' cases colorées sur 100');root.append(grid,el('p','merchant-read',p+' % = '+p+' parts sur 100'));if(q.discount)root.append(el('p','merchant-read','Prix de référence : '+euros(q.discount.price)));}
 if(q.route){
 const {scale}=q.route;let cm=q.route.cm;const panel=el('div','merchant-route'),read=el('p','merchant-read'),controls=el('div','merchant-controls'),minus=btn('− 1 cm',()=>{cm--;paint()}),plus=btn('+ 1 cm',()=>{cm++;paint()});
 controls.append(minus,plus);read.setAttribute('role','status');root.append(el('strong','','Carte schématique · 1 : '+scale),panel,controls,read);
 function paint(){const x=18+cm*15;panel.innerHTML='<svg viewBox="0 0 300 94" role="img" aria-label="Segment de '+cm+' cm sur la carte"><path d="M0 17Q90 2 154 34T300 17V94H0Z" fill="#426d65"/><path d="M0 60Q110 25 190 58T300 35V94H0Z" fill="#527e87"/><path d="M18 45H'+x+'" stroke="#f1d5a1" stroke-width="4" stroke-dasharray="6 3"/><circle cx="18" cy="45" r="5" fill="#e1c48b"/><circle cx="'+x+'" cy="45" r="5" fill="#e1c48b"/><path d="M18 75H'+x+'" stroke="#d8e6d3"/>'+Array.from({length:cm+1},(_,i)=>'<path d="M'+(18+i*15)+' 70v10" stroke="#d8e6d3"/>').join('')+'</svg>';read.textContent=cm+' cm sur la carte';root.dataset.cm=String(cm);root.dataset.realCm=String(realCm(cm,scale));minus.disabled=cm===1;plus.disabled=cm===18;}
 paint();
 }
}
