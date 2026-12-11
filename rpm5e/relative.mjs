// Nivéria: one vertical signed scale, synchronized with the answer field.
export function mountRelative(root,q,input){
 const h=q.relative,lo=Math.min(h.min,q.answer),hi=Math.max(h.max,q.answer);
 root.className='relative-instrument';
 const el=(tag,cls,txt)=>{const e=document.createElement(tag);e.className=cls||'';if(txt!==undefined)e.textContent=txt;return e;};
 const fmt=n=>String(n).replace('.',',');
 const panel=el('div','relative-panel'),scale=el('div','relative-scale'),rail=el('div','relative-rail');
 const pct=n=>(hi-n)/(hi-lo)*100;
 for(const n of [hi,10,0,-10,lo].filter((n,i,a)=>n>=lo&&n<=hi&&a.indexOf(n)===i)){const tick=el('span','relative-tick',fmt(n));tick.style.top=pct(n)+'%';scale.append(tick);}
 const cabin=el('span','relative-cabin');cabin.setAttribute('aria-hidden','true');rail.append(cabin);
 if(h.from!==null){const start=el('span','relative-start','Départ');start.style.top=pct(h.from)+'%';rail.append(start);}
 scale.append(rail);
 const read=el('div','relative-read'),title=el('strong','','Position choisie'),value=el('div','relative-value'),info=el('p','','Déplace le curseur ou saisis ton résultat.');value.setAttribute('role','status');
 const minus=el('button','outline','− 0,5'),plus=el('button','outline','+ 0,5'),controls=el('div','relative-buttons');minus.type=plus.type='button';controls.append(minus,plus);
 const range=el('input','relative-range');range.type='range';range.min=lo;range.max=hi;range.step=.5;range.setAttribute('aria-label','Position sur la droite graduée');
 read.append(title,value,info,range,controls);panel.append(scale,read);root.append(panel);
 let pos=h.from??0;
 function paint(n,write=false){if(!Number.isFinite(n)||n<lo||n>hi)return;pos=n;cabin.style.top=pct(n)+'%';range.value=n;value.textContent=fmt(n);root.dataset.position=String(n);if(write)input.value=fmt(n);minus.disabled=n<=lo;plus.disabled=n>=hi;}
 range.oninput=()=>paint(Number(range.value),true);minus.onclick=()=>paint(Math.max(lo,pos-.5),true);plus.onclick=()=>paint(Math.min(hi,pos+.5),true);
 input.addEventListener('input',()=>{if(input.value.trim()!=='')paint(Number(input.value.replace(',','.')));});paint(pos);
}
