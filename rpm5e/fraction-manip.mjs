// Two identical units, exact equal subdivisions; no automatic answer or common denominator.
const el=(tag,cls,txt)=>{const e=document.createElement(tag);e.className=cls||'';if(txt!==undefined)e.textContent=txt;return e;};
function band(n,d,label,interactive=false,choose=null){
 const row=el('div','fraction-row');row.append(el('span','fraction-label',label));
 const units=el('div','fraction-units');
 for(let u=0;u<(interactive?2:Math.ceil(Math.max(1,n/d)));u++){
  const unit=el('div','fraction-unit');unit.style.gridTemplateColumns='repeat('+d+',minmax(0,1fr))';
  for(let k=0;k<d;k++){const i=u*d+k;const part=el('span','fraction-part');part.dataset.filled=String(i<n);unit.append(part);}
  unit.setAttribute('aria-label','Unité '+(u+1)+' : '+Math.max(0,Math.min(d,n-u*d))+' parts sur '+d);units.append(unit);
 }
 row.append(units);return row;
}
export function mountFractions(root,q,input){
 root.className='fraction-instrument';
 for(const [i,[n,d]] of q.operands.entries())root.append(band(n,d,'Fraction '+(i+1)+' : '+n+'/'+d));
 if(!input)return;
 const title=el('strong','','Construis ta fraction'),controls=el('div','fraction-controls'),den=el('select','fraction-den');
 den.setAttribute('aria-label','Nombre de parts égales par unité');
 for(let i=1;i<=24;i++){const o=el('option','',String(i));o.value=i;den.append(o);}
 den.value='2';
 const minus=el('button','outline','− une part'),plus=el('button','outline','+ une part');minus.type=plus.type='button';
 const label=el('label','fraction-den-label','Parts par unité : ');label.append(den);controls.append(label,minus,plus);
 const result=el('div','fraction-built'),read=el('p','fraction-read');read.setAttribute('role','status');
 root.append(title,controls,result,read);let n=0,d=2;
 function paint(write=false){result.replaceChildren(band(n,d,'Ta construction',true));read.textContent=n+' / '+d;root.dataset.numerator=String(n);root.dataset.denominator=String(d);if(write)input.value=n+'/'+d;minus.disabled=n===0;plus.disabled=n===2*d;den.value=String(d);}
 den.onchange=()=>{d=Number(den.value);n=0;paint(true);};minus.onclick=()=>{n=Math.max(0,n-1);paint(true);};plus.onclick=()=>{n=Math.min(2*d,n+1);paint(true);};
 input.oninput=()=>{const m=input.value.trim().match(/^(\d+)\s*\/\s*(\d+)$/);if(!m)return;const a=Number(m[1]),b=Number(m[2]);if(b>=1&&b<=24&&a<=2*b){n=a;d=b;paint();}};
 paint();
}
