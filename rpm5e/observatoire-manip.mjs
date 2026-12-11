// Experiment counts are independent of the question generator and the grading authority.
export function drawOutcome(weights,u){if(!Number.isFinite(u)||u<0||u>=1||!weights.length||weights.some(w=>!Number.isInteger(w)||w<=0))throw Error('Tirage invalide');let v=u*weights.reduce((a,b)=>a+b,0);for(let i=0;i<weights.length;i++){if(v<weights[i])return i;v-=weights[i];}return weights.length-1;}
export function simulate(weights,counts,n,random=Math.random){const out=[...counts];for(let i=0;i<n;i++)out[drawOutcome(weights,random())]++;return out;}
const el=(tag,cls,txt)=>{const e=document.createElement(tag);e.className=cls||'';if(txt!==undefined)e.textContent=txt;return e;};
const btn=(text,fn)=>{const b=el('button','outline',text);b.type='button';b.onclick=fn;return b;};
export function mountData(root,data){
 root.className='observatoire-instrument';const table=el('table','observatoire-table'),head=el('thead'),hr=el('tr');for(const name of ['Catégorie','Effectif / valeur']){const th=el('th','',name);th.scope='col';hr.append(th);}head.append(hr);table.append(head);const body=el('tbody');
 for(let i=0;i<data.labels.length;i++){const tr=el('tr');tr.append(el('td','',data.labels[i]),el('td','',data.missing===i?'?':String(data.counts[i])));body.append(tr);}table.append(body);
 if(data.mode==='table'){root.append(table);return;}
 const panel=el('div','observatoire-chart');const max=Math.ceil(Math.max(...data.counts)/2)*2;let art='';
 for(let k=0;k<=max;k+=2){const y=152-120*k/max;art+='<path d="M37 '+y+'H292" stroke="#b8d5d24d"/><text x="29" y="'+(y+4)+'" text-anchor="end" fill="#dbe9df" font-size="10">'+k+'</text>';}
 const step=250/data.counts.length;
 for(let i=0;i<data.counts.length;i++){const h=120*data.counts[i]/max,x=39+i*step+step*.18;art+='<rect data-bar="'+i+'" x="'+x+'" y="'+(152-h)+'" width="'+step*.64+'" height="'+h+'" rx="2" fill="#75b6b4" stroke="#c5e0d7"/><text x="'+(x+step*.32)+'" y="168" text-anchor="middle" fill="#e1eadc" font-size="10">'+data.labels[i]+'</text>';}
 panel.innerHTML='<svg viewBox="0 0 300 180" role="img" aria-label="Diagramme en bâtons">'+art+'<path d="M37 24V152H292" fill="none" stroke="#e1eadc"/></svg>';
 const details=el('details','observatoire-data');details.append(el('summary','','Afficher les données du graphique'),table);root.append(panel,details);
}
function wheelArt(weights){let a=-Math.PI/2,art='',total=weights.reduce((s,n)=>s+n,0),k=0;for(let i=0;i<weights.length;i++)for(let j=0;j<weights[i];j++){const b=a+Math.PI*2/total;art+='<path d="M90 90L'+(90+73*Math.cos(a))+' '+(90+73*Math.sin(a))+'A73 73 0 0 1 '+(90+73*Math.cos(b))+' '+(90+73*Math.sin(b))+'Z" fill="'+(i===0?'#d9b477':'#5f9fb9')+'" stroke="#233d4b" stroke-width="2"/>';a=b;k++;}return '<svg viewBox="0 0 180 180" aria-hidden="true">'+art+'<circle cx="90" cy="90" r="6" fill="#e1e9d7"/></svg>';}
export function mountExperiment(root,e){
 if(e.kind==='data'){mountData(root,e.data);return;}
 root.className='observatoire-instrument';let counts=e.weights.map(()=>0),last=null;
 const panel=el('div','experiment-panel'),device=el('div','experiment-device'),result=el('p','experiment-last','Aucun tirage'),stats=el('div','experiment-stats'),controls=el('div','experiment-controls'),total=el('p','experiment-total');
 result.setAttribute('role','status');
 const run=n=>{const before=counts.reduce((s,x)=>s+x,0);if(before+n>10000)return;counts=simulate(e.weights,counts,n,()=>{const u=Math.random();last=drawOutcome(e.weights,u);return u;});paint();};
 const one=btn(e.kind==='die'?'Lancer le dé':'Tourner la roue',()=>run(1)),batch=btn('100 essais',()=>run(100)),reset=btn('Réinitialiser',()=>{counts=e.weights.map(()=>0);last=null;paint();});
 controls.append(one,batch,reset);panel.append(device,result);root.append(panel,controls,total,stats);
 function paint(){const n=counts.reduce((s,x)=>s+x,0);device.innerHTML=e.kind==='wheel'?wheelArt(e.weights):'<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="12" y="12" width="76" height="76" rx="14" fill="#e8e4d3" stroke="#a1b6b1" stroke-width="3"/>'+((last===null?[]:[[],[[50,50]],[[30,30],[70,70]],[[30,30],[50,50],[70,70]],[[30,30],[70,30],[30,70],[70,70]],[[30,30],[70,30],[50,50],[30,70],[70,70]],[[30,26],[70,26],[30,50],[70,50],[30,74],[70,74]]][last+1]).map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="7" fill="#315360"/>').join(''))+'</svg>';
 result.textContent=last===null?'Aucun tirage':'Dernière issue : '+e.labels[last];total.textContent=n+' essais · fréquences observées';stats.replaceChildren();
 for(let i=0;i<counts.length;i++){const row=el('div','experiment-row'),label=el('span','',e.labels[i]),bar=el('span','experiment-bar'),fill=el('span'),value=el('span','',counts[i]+' · '+(n?(100*counts[i]/n).toLocaleString('fr-FR',{maximumFractionDigits:1})+' %':'—'));fill.style.width=(n?100*counts[i]/n:0)+'%';bar.append(fill);row.append(label,bar,value);stats.append(row);}
 root.dataset.trials=String(n);root.dataset.counts=counts.join(',');one.disabled=n>=10000;batch.disabled=n>9900;
 }
 paint();
}
