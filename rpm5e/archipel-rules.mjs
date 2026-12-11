// R5.11: exact rational arithmetic; never grade by decimal rounding.
import {rng,newRun,score,competencies,restore as restoreSoleane} from './rules.mjs';
export {newRun,score,competencies};
export const stations=Object.freeze([
 {id:'port',name:'Port des partages',keeper:'Naïa',x:205,y:395,intro:'Les cargaisons ont été réparties en parts inégales. Représente et compare les fractions pour préparer le départ.'},
 {id:'bridge',name:'Pont des marées',keeper:'Télio',x:470,y:365,intro:'Il manque des portions au pont. Rassemble des segments de même longueur pour reconstruire les passages.'},
 {id:'lighthouse',name:'Phare des navigateurs',keeper:'Liora',x:758,y:348,intro:'Les réserves du phare s’épuisent. Calcule les parts restantes et rassemble les provisions pour rallumer sa lumière.'}
]);
const int=(r,a,b)=>a+Math.floor(r()*(b-a+1));
export function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a||1;}
export function normalize(n,d){if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||d<=0)throw Error('Fraction invalide');const g=gcd(n,d);return [n/g,d/g];}
export const add=(a,b)=>normalize(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
export const sub=(a,b)=>normalize(a[0]*b[1]-b[0]*a[1],a[1]*b[1]);
export const compare=(a,b)=>Math.sign(a[0]*b[1]-b[0]*a[1]);
const fmt=([n,d])=>n+'/'+d;
const pairs=[[2,3],[3,4],[4,6],[3,8],[5,10],[4,5],[6,8],[2,5],[3,6],[4,8],[2,7]];
const frac=(prompt,target,operands,hint,why,skills=['CA'])=>({type:'fraction',prompt,answer:fmt(target),target,operands,hint,why,skills});
function comp(a,b){const sign=compare(a,b);return {type:'choice',prompt:'Compare '+fmt(a)+' et '+fmt(b)+'.',answer:sign<0?'lt':sign>0?'gt':'eq',options:[{id:'lt',text:'<'},{id:'eq',text:'='},{id:'gt',text:'>'}],operands:[a,b],hint:'Compare les deux fractions sur des bandes de même longueur.',why:fmt(a)+' '+(sign<0?'<':sign>0?'>':'=')+' '+fmt(b)+'.',skills:['RE','RA']};}
function calc(a,b,subtract,prompt,skills=['CA','RE']){
 const d=a[1]*b[1]/gcd(a[1],b[1]),an=a[0]*d/a[1],bn=b[0]*d/b[1],n=subtract?an-bn:an+bn,t=normalize(n,d),sign=subtract?' − ':' + ';
 return frac(prompt||('Calcule '+fmt(a)+sign+fmt(b)+'.'),t,[a,b],'Cherche un dénominateur commun, puis '+(subtract?'soustrais':'additionne')+' les numérateurs.',fmt(a)+sign+fmt(b)+' = '+an+'/'+d+sign+bn+'/'+d+' = '+n+'/'+d+(fmt(t)!==n+'/'+d?' = '+fmt(t):'')+'.',skills);
}
export function question(station,i,seed){
 if(!stations[station]||!Number.isInteger(i)||i<0||i>4)throw Error('Étape inconnue');
 const r=rng((seed^Math.imul(i+1,0x9e3779b9)^Math.imul(station+21,0x85ebca6b))>>>0);
 const [d,e]=pairs[int(r,0,pairs.length-1)];let a=[int(r,1,d-1),d],b=[int(r,1,e-1),e];
 if(station===0){
  if(i===0)return frac('Charge exactement '+fmt(a)+' de la soute.',normalize(...a),[],'Le dénominateur indique le nombre de parts égales dans une unité.','La soute contient '+fmt(a)+' de son unité.',['RE']);
  if(i===1)return comp(a,b);
  if(i===2){const k=int(r,2,3);return frac('Donne une fraction égale à '+fmt(a)+'. Tu peux changer le nombre de parts.',normalize(...a),[a],'Multiplie ou divise les deux termes par un même nombre non nul.',fmt(a)+' = '+fmt([a[0]*k,a[1]*k])+'.',['RE','RA']);}
  if(i===3)return comp([a[0],d],[a[0]+1,d]);
  return comp([a[0],d],[a[0]*2,d*2]);
 }
 if(station===1){
  if(i===0)b=[int(r,1,d-1),d];
  if(i===2)b=[int(r,1,d*2-1),d*2];
  return calc(a,b,false,i===4?'Deux équipages réparent '+fmt(a)+' et '+fmt(b)+' d’une même longueur de référence. Quelle longueur totale ont-ils réparée, en unité de référence ?':null,i===4?['MO','CA']:['RE','CA']);
 }
 if(i===0)b=[int(r,1,d-1),d];
 if(i===2)a=[1,1];
 if(compare(a,b)<0)[a,b]=[b,a];
 const story=i===3?'Le phare possède '+fmt(a)+' d’une réserve de référence. Il consomme '+fmt(b)+' de cette même réserve. Quelle fraction de la réserve de référence reste-t-il ?':i===4?'Une corde mesure '+fmt(a)+' d’une unité. On coupe '+fmt(b)+' de cette même unité. Quelle longueur reste-t-il, en unité de référence ?':null;
 return calc(a,b,true,story,story?['MO','CA']:['RE','CA']);
}
export function accepts(q,value){
 if(q.type==='choice')return String(value)===q.answer;
 const m=String(value??'').trim().match(/^([+]?\d{1,7})\s*\/\s*(\d{1,7})$/);
 if(!m)return false;const n=Number(m[1]),d=Number(m[2]);return d>0&&compare([n,d],q.target)===0;
}
export function current(s){return s.done?null:question(s.station,s.index,s.seed);}
export function answer(s,value){if(s.done)return {state:s,ok:false};const q=current(s),ok=accepts(q,value),next={...s,first:[...s.first]};if(!s.attempted)next.first.push({station:s.station,index:s.index,correct:ok,skills:q.skills});next.attempted=true;if(ok){next.index++;next.attempted=false;if(next.index===5){next.index=0;next.station++;next.done=next.station===3;}}return {state:next,ok,why:q.why};}
export function restore(raw){const s=restoreSoleane(raw);return s?{...s,first:s.first.map((x,i)=>({...x,skills:question(Math.floor(i/5),i%5,s.seed).skills}))}:null;}
