import {rng,accepts,newRun,score,competencies,restore as restoreSoleane} from './rules.mjs';
export {newRun,score,competencies};
export const stations=Object.freeze([
{id:'robot',name:'Hangar des robots',keeper:'Nova',x:205,y:395,intro:'Les robots de livraison ne retrouvent plus leur chemin. Construis des suites d’instructions pour les guider.'},
{id:'loops',name:'Forge des boucles',keeper:'Tess',x:470,y:365,intro:'Les machines répètent inutilement les mêmes blocs. Utilise des boucles pour simplifier leurs programmes.'},
{id:'logic',name:'Noyau logique',keeper:'Eden',x:758,y:348,intro:'Le cœur de la cité a perdu ses paramètres. Rétablis les variables et corrige les programmes.'}
]);
const int=(r,a,b)=>a+Math.floor(r()*(b-a+1));
export const directions=Object.freeze({E:[1,0],W:[-1,0],N:[0,-1],S:[0,1]});
export const blocks=Object.freeze(['E','W','N','S','E2','N2','S2','W2','E3','N3','S3','W3']);
export function execute(program,task){
 let [x,y]=task.start;const trace=[[x,y]];
 if(!Array.isArray(program)||program.length>12)return {ok:false,trace,error:'Programme trop long'};
 for(const block of program){
  if(!blocks.includes(block)||(!task.loop&&block.length>1))return {ok:false,trace,error:'Bloc non autorisé'};
  const [dx,dy]=directions[block[0]],n=Number(block[1]||1);
  for(let k=0;k<n;k++){x+=dx;y+=dy;if(x<0||y<0||x>=6||y>=6||task.walls.some(p=>p[0]===x&&p[1]===y))return {ok:false,trace,error:'Obstacle ou sortie de la grille'};trace.push([x,y]);}
 }
 return {ok:x===task.goal[0]&&y===task.goal[1],trace,error:''};
}
export function machine(start,ops){
 let x=start;const trace=[x];for(const [op,n] of ops){if(op==='add')x+=n;else if(op==='mul')x*=n;else if(op==='set')x=n;else throw Error('Instruction inconnue');trace.push(x);}return trace;
}
const num=(prompt,answer,hint,why,skills,extra={})=>({type:'number',prompt,answer,hint,why,skills,...extra});
function choice(r,prompt,correct,wrong,hint,why,skills,extra={}){
 const options=[correct,...wrong].map((text,i)=>({id:String(i),text}));for(let i=options.length-1;i>0;i--){const j=int(r,0,i);[options[i],options[j]]=[options[j],options[i]];}return {type:'choice',prompt,options,answer:'0',hint,why,skills,...extra};
}
function robot(start,goal,walls,solution,loop=false,budget=solution.length){
 return {type:'program',prompt:'Programme le robot pour atteindre la balise. Maximum '+budget+' blocs'+(loop?' ; utilise les répétitions.':'.'),answer:solution.join(','),robot:{start,goal,walls,loop,budget},hint:loop?'Un bloc répété compte comme un seul bloc.':'Chaque flèche déplace le robot d’une case. Évite les obstacles.',why:'Le robot atteint la balise sans collision.',skills:['CH','RE','RA']};
}
export function question(station,i,seed){
 if(!stations[station]||!Number.isInteger(i)||i<0||i>4)throw Error('Étape inconnue');
 let mixed=(seed^Math.imul(i+1,0x9e3779b9)^Math.imul(station+91,0x85ebca6b))>>>0;mixed=Math.imul(mixed^(mixed>>>16),0x7feb352d);mixed=Math.imul(mixed^(mixed>>>15),0x846ca68b);
 const r=rng((mixed^(mixed>>>16))>>>0),a=int(r,2,4),b=int(r,2,5),x=int(r,1,6),row=int(r,0,3);
 if(station===0){
 if(i===0)return robot([0,row],[a,row],[],Array(a).fill('E'));
 if(i===1)return robot([0,row],[2,row+2],[[1,row]],['S','S','E','E']);
 if(i===2)return robot([4,row+2],[2,row],[[3,row+2]],['N','N','W','W']);
 if(i===3)return choice(r,'Le robot commence en (1 ; 1). Il avance de '+a+' cases vers la droite. Quelle est son abscisse finale ?',String(1+a),[String(a),String(a-1),String(a+2)],'Ajoute le déplacement à l’abscisse initiale.','1 + '+a+' = '+(1+a)+'.',['RE','CA']);
 return robot([0,row],[3,row+2],[[1,row],[1,row+1]],['S','S','E','E','E']);
 }
 if(station===1){
 if(i===0)return robot([0,row],[3,row],[],['E3'],true,1);
 if(i===1)return robot([0,row],[3,row+2],[],['E3','S2'],true,2);
 if(i===2)return num('Un bloc « répéter '+a+' fois » contient '+b+' déplacements. Combien de déplacements sont exécutés ?',a*b,'Multiplie le nombre de répétitions par le nombre de déplacements.',''+a+' × '+b+' = '+a*b+'.',['CA','RA']);
 if(i===3)return robot([5,row+2],[2,row],[[4,row+2]],['N2','W3'],true,2);
 return choice(r,'Quel programme fait avancer le robot de '+(a*b)+' cases en répétant '+a+' fois une instruction de '+b+' cases ?', 'Répéter '+a+' fois : avancer de '+b+' cases',['Avancer de '+(a*b-1)+' cases','Répéter '+a+' fois : avancer d’une case','Avancer de '+(a*b+1)+' cases'],'Développe mentalement les répétitions.','Le déplacement total est '+a+' × '+b+'.',['RE','RA']);
 }
 if(i===0)return num('La variable énergie vaut '+x+'. On ajoute '+a+', puis on multiplie par '+b+'. Quelle est sa valeur finale ?',(x+a)*b,'Exécute les instructions dans l’ordre.', '('+x+' + '+a+') × '+b+' = '+(x+a)*b+'.',['CA','RE'],{machine:{start:x,ops:[['add',a],['mul',b]]}});
 if(i===1)return num('La variable score vaut '+x+'. Répéter '+a+' fois : ajouter '+b+' au score. Quelle est la valeur finale ?',x+a*b,'La variable conserve sa valeur entre deux répétitions.',x+' + '+a+' × '+b+' = '+(x+a*b)+'.',['CA','RA'],{machine:{start:x,ops:Array.from({length:a},()=>['add',b])}});
 if(i===2)return choice(r,'Si énergie = '+x+', le test énergie > '+(x+1)+' est-il vrai ?', 'Non',['Oui'],'Compare les deux nombres.',''+x+' est inférieur à '+(x+1)+'.',['RA']);
 if(i===3)return num('Le programme fixe score à '+x+', ajoute '+a+', puis fixe score à '+b+'. Quelle est sa valeur finale ?',b,'Fixer une variable remplace sa valeur précédente.','La dernière affectation fixe score à '+b+'.',['RE','CA'],{machine:{start:x,ops:[['add',a],['set',b]]}});
 return robot([0,row],[3,row+2],[[1,row],[1,row+1]],['S2','E3'],true,2);
}
export function check(q,value){
 if(q.type==='program'){const p=String(value??'').split(',');return p.length<=q.robot.budget&&execute(p,q.robot).ok;}
 return accepts(q,value);
}
export function current(s){return s.done?null:question(s.station,s.index,s.seed);}
export function answer(s,value){if(s.done)return {state:s,ok:false};const q=current(s),ok=check(q,value),next={...s,first:[...s.first]};if(!s.attempted)next.first.push({station:s.station,index:s.index,correct:ok,skills:q.skills});next.attempted=true;if(ok){next.index++;next.attempted=false;if(next.index===5){next.index=0;next.station++;next.done=next.station===3;}}return {state:next,ok,why:q.why};}
export function restore(raw){const s=restoreSoleane(raw);return s?{...s,first:s.first.map((x,i)=>({...x,skills:question(Math.floor(i/5),i%5,s.seed).skills}))}:null;}
