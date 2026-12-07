import {stations} from './thales-rules.mjs';
import {chambers as thalesChambers} from './temporal-thales-temple.mjs';
/* V0.59 — sentence completion without exposing the answer on selection. */
export function writtenChoice(label,answer,distractors){let opts=[...new Set([answer,...distractors])];if(opts.length<2)throw Error(label);let shift=[...label].reduce((n,c)=>n+c.charCodeAt(0),0)%opts.length;return {label,answer,options:opts.slice(shift).concat(opts.slice(0,shift))}}
export function attachWrittenChoices(form,steps){let section=document.createElement('fieldset');section.style.cssText='min-width:0;border:1px solid currentColor;border-radius:8px;padding:10px;margin:8px 0';let legend=document.createElement('legend');legend.textContent='Complète la rédaction';section.append(legend);let controls=steps.map((s,i)=>{let l=document.createElement('label');l.style.cssText='display:block;margin:8px 0;line-height:1.5';l.textContent=s.label;let sel=document.createElement('select');sel.required=true;sel.dataset.writingStep=String(i);sel.setAttribute('aria-label',s.label);sel.style.cssText='display:block;width:100%;min-height:44px;font:inherit;box-sizing:border-box';for(let v of ['',...s.options]){let o=document.createElement('option');o.value=v;o.textContent=v||'Choisir…';sel.append(o)}l.append(sel);section.append(l);return sel});form.append(section);return ()=>{let all=true;for(let [i,step] of steps.entries()){let correct=controls[i].value===step.answer;controls[i].setAttribute('aria-invalid',String(!correct));controls[i].style.outline=correct?'2px solid #6da990':'2px solid #e29b7a';all=all&&correct}return all}}
export function pythWriting(q){let a=q.a,b=q.b;return [writtenChoice('Je sais que le triangle ABC est…','rectangle en A',['rectangle en B','rectangle en C']),writtenChoice('D’après…','le théorème de Pythagore',['la réciproque du théorème de Pythagore','le théorème de Thalès']),writtenChoice('On a :','BC² = AB² + AC²',['AB² = AC² + BC²','BC = AB + AC']),writtenChoice('En remplaçant :','BC² = '+a+'² + '+b+'²',['BC² = '+a+' + '+b,'BC² = '+b+'² − '+a+'²']),writtenChoice('Puis :','BC = √'+(a*a+b*b),['BC = '+(a*a+b*b),'BC = √'+(a+b)])]}
export const thalesWriting={
 bridge:[writtenChoice('Je sais que (AC) et (BD) sont…','parallèles',['perpendiculaires','sécantes']),writtenChoice('D’après…','le théorème de Thalès',['la réciproque du théorème de Thalès','le théorème de Pythagore']),writtenChoice('On a :','OA/OB = OC/OD = AC/BD',['OA/OB = OD/OC = AC/BD','OA/OB = OC/OD = BD/AC']),writtenChoice('En remplaçant :','6/9 = 8/BD',['9/6 = 8/BD','6/8 = BD/9']),writtenChoice('Donc :','BD = (9 × 8)/6',['BD = (6 × 8)/9','BD = (6 × 9)/8'])],
 measure:[writtenChoice('Je sais que (DE) et (BC) sont…','parallèles',['perpendiculaires','sécantes']),writtenChoice('D’après…','le théorème de Thalès',['la réciproque du théorème de Thalès','le théorème de Pythagore']),writtenChoice('On a :','AD/AB = AE/AC = DE/BC',['AD/AB = AC/AE = DE/BC','AD/AB = AE/AC = BC/DE']),writtenChoice('En remplaçant :','6/15 = DE/20',['15/6 = DE/20','6/20 = 15/DE']),writtenChoice('Donc :','DE = (6 × 20)/15',['DE = (15 × 20)/6','DE = (6 × 15)/20'])],
 shadow:[writtenChoice('Les rayons solaires sont…','parallèles',['perpendiculaires','sécants']),writtenChoice('On utilise…','la proportionnalité des hauteurs et des ombres',['la somme des hauteurs','le théorème de Pythagore']),writtenChoice('On a :','hauteur pyramide / ombre pyramide = hauteur bâton / ombre bâton',['hauteur pyramide / hauteur bâton = ombre bâton / ombre pyramide','hauteur pyramide + ombre pyramide = hauteur bâton + ombre bâton']),writtenChoice('En remplaçant :','h/45 = 2/3',['45/h = 2/3','h/45 = 3/2']),writtenChoice('Donc :','h = (45 × 2)/3',['h = (45 × 3)/2','h = (3 × 2)/45'])]
};

/* V0.60: actual number entry, no suggested answer or slider range. */
export function readMeasure(value){let s=String(value??'').trim().replace(',','.');return /^\d+(?:\.\d+)?$/.test(s)&&Number.isFinite(Number(s))?Number(s):NaN}
export function attachMeasure(form,label,{unit='unités',onInput=null}={}){let l=document.createElement('label');l.style.cssText='display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:12px 0';let t=document.createElement('span');t.textContent=label+' =';let input=document.createElement('input');input.type='text';input.inputMode='decimal';input.required=true;input.setAttribute('aria-label',label);input.setAttribute('autocomplete','off');input.dataset.measure='true';input.placeholder='…';input.style.cssText='width:10ch;max-width:100%;min-height:44px;font:inherit;box-sizing:border-box;text-align:center';let u=document.createElement('span');u.textContent=unit;input.oninput=()=>{let n=readMeasure(input.value);input.removeAttribute('aria-invalid');input.style.outline='';onInput?.(n)};l.append(t,input,u);form.append(l);return {input,get:()=>{let v=readMeasure(input.value);let valid=Number.isFinite(v);input.setAttribute('aria-invalid',String(!valid));return v}}}
export function pythCorrection(q){let a=q.a,b=q.b,n=a*a+b*b;return 'Je sais que le triangle ABC est rectangle en A. D’après le théorème de Pythagore, BC² = AB² + AC². En remplaçant : BC² = '+a+'² + '+b+'² = '+a*a+' + '+b*b+' = '+n+'. BC = √'+n+' = '+q.answer+'. Donc BC mesure '+q.answer+' unités.'}
export const thalesCorrections={
bridge:'Je sais que les points A, O, B et C, O, D sont alignés dans cet ordre et que (AC) et (BD) sont parallèles. D’après le théorème de Thalès, OA/OB = OC/OD = AC/BD. En remplaçant : 6/9 = 8/BD. Donc BD = (9 × 8)/6 = 12 unités.',
measure:'Je sais que D appartient à [AB], E appartient à [AC] et que (DE) et (BC) sont parallèles. D’après le théorème de Thalès, AD/AB = AE/AC = DE/BC. En remplaçant : 6/15 = DE/20. Donc DE = (6 × 20)/15 = 8 unités.',
shadow:'Je sais que les rayons solaires sont parallèles, que le bâton et la hauteur de la pyramide sont verticaux et que les ombres sont mesurées depuis leur pied sur le sol horizontal. Les hauteurs sont proportionnelles aux ombres. Hauteur de la pyramide / ombre de la pyramide = hauteur du bâton / ombre du bâton. En remplaçant : h/45 = 2/3. Donc h = (45 × 2)/3 = 30 m.'
};

 // R04 — keep the letter formula, change only substitution, calculation and conclusion.
 for(const q of [...stations,...thalesChambers]){
  const d=q.replayData;if(!d||q.kind!=='length')continue;
  const steps=thalesWriting[q.id];let correct,wrong,calc,wrongCalc,conclusion;
  if(q.id==='shadow'){
   correct='h/'+d.big+' = '+d.height+'/'+d.shadow;wrong=[d.big+'/h = '+d.height+'/'+d.shadow,'h/'+d.big+' = '+d.shadow+'/'+d.height];
   calc='h = ('+d.big+' × '+d.height+')/'+d.shadow;wrongCalc=['h = ('+d.big+' × '+d.shadow+')/'+d.height,'h = ('+d.height+' × '+d.shadow+')/'+d.big];conclusion=q.answer+' m';
  }else if(q.id==='bridge'){
   correct=d.oa+'/'+d.ob+' = '+d.ac+'/BD';wrong=[d.ob+'/'+d.oa+' = '+d.ac+'/BD',d.oa+'/'+d.ac+' = BD/'+d.ob];
   calc='BD = ('+d.ob+' × '+d.ac+')/'+d.oa;wrongCalc=['BD = ('+d.oa+' × '+d.ac+')/'+d.ob,'BD = ('+d.oa+' × '+d.ob+')/'+d.ac];conclusion=q.answer+' unités';
  }else{
   correct=d.ad+'/'+d.ab+' = DE/'+d.bc;wrong=[d.ab+'/'+d.ad+' = DE/'+d.bc,d.ad+'/'+d.bc+' = '+d.ab+'/DE'];
   calc='DE = ('+d.ad+' × '+d.bc+')/'+d.ab;wrongCalc=['DE = ('+d.ab+' × '+d.bc+')/'+d.ad,'DE = ('+d.ad+' × '+d.ab+')/'+d.bc];conclusion=q.answer+' unités';
  }
  thalesWriting[q.id]=[...steps.slice(0,3),writtenChoice('En remplaçant :',correct,wrong),writtenChoice('Donc :',calc,wrongCalc)];
  thalesCorrections[q.id]=steps.slice(0,3).map(s=>s.label+' '+s.answer+'.').join(' ')+' En remplaçant : '+correct+'. '+calc+' = '+conclusion+'.';
 }
