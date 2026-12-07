import {instruments} from './temporal-alexandria.mjs';
import {chambers} from './temporal-celestial.mjs';
import {writtenChoice,attachWrittenChoices} from './temporal-written-choices.mjs';
/* V0.58 : hypothèses, égalité littérale, substitution, calcul, conclusion. */
const formulas={sin:'sin(ABC) = AC/BC',cos:'cos(ABC) = AB/BC',tan:'tan(ABC) = AC/AB'};
const specs={
 sine:{ratio:'sin',given:'BC = 12 m et ∠ABC = 30°',sub:'sin(30°) = AC/12',calc:'AC = 12 × sin(30°)',answer:'6 m',op:'?',adj:'',hyp:'12',angle:'30°'},
 cosine:{ratio:'cos',given:'BC = 20 m et ∠ABC = 60°',sub:'cos(60°) = AB/20',calc:'AB = 20 × cos(60°)',answer:'10 m',op:'',adj:'?',hyp:'20',angle:'60°'},
 tangent:{ratio:'tan',given:'AB = 18 m et ∠ABC = 40°',sub:'tan(40°) = AC/18',calc:'AC = 18 × tan(40°)',answer:'environ 15,1 m',op:'?',adj:'18',hyp:'',angle:'40°'},
 angle:{ratio:'tan',given:'AC = 6 et AB = 8',sub:'tan(ABC) = 6/8',calc:'∠ABC = arctan(6/8)',answer:'environ 37°',op:'6',adj:'8',hyp:'',angle:'?'},
 dial:{ratio:'cos',given:'AB = 5 et BC = 10',sub:'cos(ABC) = 5/10',calc:'∠ABC = arccos(5/10)',answer:'60°',op:'',adj:'5',hyp:'10',angle:'?'},
 constellation:{ratio:'tan',given:'AC = 8 et AB = 8',sub:'tan(ABC) = 8/8',calc:'∠ABC = arctan(8/8)',answer:'45° : étoile B',op:'8',adj:'8',hyp:'',angle:'?'},
 guardian:{ratio:'sin',given:'BC = 14 et ∠ABC = 35°',sub:'sin(35°) = AC/14',calc:'AC = 14 × sin(35°)',answer:'environ 8,0 unités',op:'?',adj:'',hyp:'14',angle:'35°'}
};
for(const q of [...instruments,...chambers])if(q.trigSpec)specs[q.id]=q.trigSpec;
export const trigWriting=Object.freeze(Object.fromEntries(Object.entries(specs).map(([id,s])=>[id,{...s,formula:formulas[s.ratio],premise:'Je sais que le triangle ABC est rectangle en A, avec '+s.given+'.'}])));
export function trigCorrection(id){let s=trigWriting[id];return s.premise+' Donc '+s.formula+'. En remplaçant : '+s.sub+'. Ainsi '+s.calc+'. On obtient '+s.answer+'.'}
export function namedTriangle(id){let s=trigWriting[id],e=document.createElement('div');e.innerHTML='<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Triangle ABC rectangle en A"><rect width="320" height="180" rx="8" fill="#e9dcc1"/><path d="M45 145H270V25Z M255 145V130H270" fill="none" stroke="#324751" stroke-width="2.5"/><g fill="#243f49" font-size="15"><text x="32" y="162">B</text><text x="275" y="162">A</text><text x="277" y="23">C</text><text x="75" y="139">'+s.angle+'</text><text x="285" y="90">'+s.op+'</text><text x="155" y="165">'+s.adj+'</text><text x="135" y="73">'+s.hyp+'</text></g></svg>';return e}
function p(t){let node=document.createElement('p');node.textContent=t;return node}
export function trigSteps(id){let s=trigWriting[id];let sub=s.sub.replace('(ABC)','(∠ABC)');let parts=sub.split(' = '),rhs=parts[1].split('/').reverse().join('/');return [
 writtenChoice('Je sais que le triangle ABC est…','rectangle en A',['rectangle en B','rectangle en C']),
 writtenChoice('Pour déterminer la mesure recherchée à partir des données, je choisis :',s.formula.replace('(ABC)','(∠ABC)'),Object.values(formulas).filter(v=>v!==s.formula).map(v=>v.replace('(ABC)','(∠ABC)'))),
 writtenChoice('En remplaçant par les valeurs :',sub,[parts[0]+' = '+rhs,parts[0].replace(s.ratio,s.ratio==='sin'?'cos':'sin')+' = '+parts[1]]),
 writtenChoice('Ainsi :',s.calc,[s.calc.includes('arctan')?s.calc.replace('arctan','arccos'):s.calc.includes('arccos')?s.calc.replace('arccos','arcsin'):s.calc.replace(' × ',' ÷ '),s.calc.includes('arctan')?s.calc.replace('arctan','arcsin'):s.calc.includes('arccos')?s.calc.replace('arccos','arctan'):s.calc.replace(s.ratio,s.ratio==='sin'?'cos':'sin')])
]}
export function attachTrigWriting(form,id,{existingRatio=null,figure=false}={}){if(figure)form.append(namedTriangle(id));let check=attachWrittenChoices(form,trigSteps(id));return ()=>check()&&(!existingRatio||existingRatio.value===trigWriting[id].ratio)}
