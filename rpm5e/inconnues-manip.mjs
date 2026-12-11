// Each balance action transforms both members. Never submit automatically.
export function balanceStep(s,action){
 if(action==='remove'&&s.offset>0)return {...s,offset:s.offset-1,total:s.total-1};
 if(action==='divide'&&s.offset===0&&s.k>1&&s.total%s.k===0)return {k:1,offset:0,total:s.total/s.k};
 return s;
}
export function machineResult(a,b,x){return a*x+b;}
const el=(tag,cls,txt)=>{const e=document.createElement(tag);e.className=cls||'';if(txt!==undefined)e.textContent=txt;return e;};
function btn(text,handler){const b=el('button','outline',text);b.type='button';b.onclick=handler;return b;}
export function mountBalance(root,q){
 const start=q.balance;let s={...start};root.className='balance-instrument';
 const equation=el('p','balance-equation'),scale=el('div','balance-scale'),left=el('div','balance-pan'),right=el('div','balance-pan'),beam=el('div','balance-beam'),status=el('p','balance-status');
 status.setAttribute('role','status');scale.append(left,right,beam);
 const controls=el('div','balance-controls'),remove=btn('− 1 de chaque côté',()=>step('remove')),divide=btn('Partager en '+start.k+' groupes',()=>step('divide')),reset=btn('Recommencer',()=>{s={...start};paint();});
 controls.append(remove,divide,reset);root.append(equation,scale,controls,status);
 function step(action){s=balanceStep(s,action);paint();}
 function paint(){
  equation.textContent=(s.k===1?'x':s.k+'x')+(s.offset?' + '+s.offset:'')+' = '+s.total;
  left.replaceChildren();right.replaceChildren();
  for(let i=0;i<s.k;i++)left.append(el('span','balance-x','x'));
  if(s.offset)left.append(el('span','balance-weight','+'+s.offset));
  right.append(el('span','balance-weight',String(s.total)));
  root.dataset.k=String(s.k);root.dataset.offset=String(s.offset);root.dataset.total=String(s.total);
  remove.disabled=s.offset===0;divide.disabled=s.offset!==0||s.k===1;divide.hidden=start.k===1;
  status.textContent=s.k===1&&s.offset===0?'L’inconnue est isolée. Écris ta réponse.':'Applique la même opération aux deux membres.';
 }
 paint();
}
export function mountMachine(root,q){
 root.className='machine-instrument';const {a,b}=q.machine;
 const flow=el('div','machine-flow');for(const text of ['Entrée x','× '+a,'+ '+b,'Sortie'])flow.append(el('span','machine-stage',text));
 const label=el('label','machine-trial','Valeur à essayer : '),input=el('input');input.type='number';input.min='-20';input.max='20';input.step='1';input.value='';label.append(input);
 const output=el('p','machine-output','Choisis une valeur pour observer le programme.');output.setAttribute('role','status');
 const run=btn('Essayer',()=>{const x=Number(input.value);if(input.value.trim()===''||!Number.isInteger(x)||Math.abs(x)>20){output.textContent='Choisis un entier entre −20 et 20.';return;}const y=machineResult(a,b,x);output.textContent=x+' → '+a*x+' → '+y;root.dataset.output=String(y);});
 root.append(flow,label,run,output);
}
