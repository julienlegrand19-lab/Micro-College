/* Crotone practice duel. No timer, no lost quest items, no grades.
   Correct strategy and calculation unlock a geometric seal. */
export const guardianX=1660;
export const powers=Object.freeze([
 {id:'equerre',name:'Éclair du théorème',description:'Calculer une longueur dans un triangle rectangle.'},
 {id:'bouclier',name:'Bouclier de la réciproque',description:'Démontrer qu’un triangle est rectangle.'},
 {id:'prisme',name:'Prisme de la contraposée',description:'Démontrer qu’un triangle n’est pas rectangle.'}
]);
const rounds=Object.freeze([
 {title:'La dalle fissurée',prompt:'Un triangle rectangle possède deux côtés de l’angle droit de 9 et 12 unités. Calcule son hypoténuse.',power:'equerre',answers:['15'],hint:'9² + 12² = 225. Quelle est la racine carrée de 225 ?',explanation:'15² = 225 = 9² + 12².'},
 {title:'Le sceau de l’angle droit',prompt:'Un triangle a pour côtés 8, 15 et 17 unités. Calcule 8² + 15², puis compare le résultat à 17².',power:'bouclier',answers:['289'],hint:'8² = 64 et 15² = 225. La somme doit être comparée à 289.',explanation:'8² + 15² = 289 = 17². La réciproque établit que le triangle est rectangle.'},
 {title:'Le miroir du gardien',prompt:'Un triangle possède des côtés de 7, 9 et 12 unités. Calcule 7² + 9², puis compare à 12².',power:'prisme',answers:['130'],hint:'7² = 49, 9² = 81 et 12² = 144.',explanation:'7² + 9² = 130 ≠ 144. La contraposée établit que le triangle n’est pas rectangle.'}
]);
export function newDuel(){return {round:0,energy:3,attempts:0,won:false,failed:false};}
export function duelAllowed(quest,x){return Boolean(quest?.master&&quest.items.includes('sceau')&&Number.isFinite(x)&&Math.abs(x-guardianX)<=85);}
export function duelChallenge(s){return !s||s.won||s.failed?null:rounds[s.round]||null;}
export function strike(s,power,value){
 const q=duelChallenge(s);if(!q)return {type:'closed'};
 if(!powers.some(p=>p.id===power))return {type:'choose',message:'Choisis un pouvoir.'};
 const n=String(value).trim().replace(',','.');
 if(!/^[0-9]+(?:\.[0-9]+)?$/.test(n))return {type:'choose',message:'Entre une réponse numérique.'};
 s.attempts++;
 if(power!==q.power||!q.answers.some(a=>Number(a)===Number(n))){
  s.energy--;s.failed=s.energy===0;
  return {type:s.failed?'lost':'wrong',message:(power!==q.power?'Ce pouvoir ne correspond pas à la propriété recherchée. ':'')+q.hint};
 }
 s.round++;s.won=s.round===rounds.length;
 return {type:s.won?'victory':'hit',message:q.explanation,power};
}
export function duelPose(t,kind='idle',reduced=false){
 const u=Math.max(0,Math.min(1,Number.isFinite(t)?t:0)),wave=Math.sin(Math.PI*u);
 if(reduced)return {lean:0,arm:0,glow:kind==='victory'?1:.45,burst:0,projectile:0};
 return {lean:kind==='wrong'?-5*wave:kind==='hit'||kind==='victory'?6*wave:0,arm:kind==='hit'||kind==='victory'?35*wave:0,glow:kind==='wrong'?.35:kind==='idle'?.35:.4+.6*wave,burst:kind==='hit'||kind==='victory'?wave:0,projectile:kind==='hit'||kind==='victory'?u:0};
}
