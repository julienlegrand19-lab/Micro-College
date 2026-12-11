import {rng,accepts,newRun,score,competencies,restore as restoreSoleane} from './rules.mjs';
export {newRun,score,competencies};
export const stations=Object.freeze([
{id:'maproom',name:'Salle des méridiens',keeper:'Iris',x:205,y:395,intro:'Les balises de la carte ont disparu. Retrouve les coordonnées pour guider les expéditions.'},
{id:'prism',name:'Halle des prismes',keeper:'Atlas',x:470,y:365,intro:'Les coffres de transport doivent être construits à partir de patrons exacts. Vérifie les faces et les volumes.'},
{id:'cylinder',name:'Réservoirs du levant',keeper:'Lys',x:758,y:348,intro:'Les réservoirs cylindriques attendent leur contrôle. Retrouve les aires, les volumes et les conversions.'}
]);
const int=(r,a,b)=>a+Math.floor(r()*(b-a+1));
const num=(prompt,answer,hint,why,skills,extra={})=>({type:'number',prompt,answer,hint,why,skills,...extra});
function choice(r,prompt,correct,wrong,hint,why,skills,extra={}){
 const options=[correct,...wrong].map((text,i)=>({id:String(i),text}));
 for(let i=options.length-1;i>0;i--){const j=int(r,0,i);[options[i],options[j]]=[options[j],options[i]];}
 return {type:'choice',prompt,options,answer:'0',hint,why,skills,...extra};
}
const fr=n=>String(n).replace('.',',');
export function question(station,i,seed){
 if(!stations[station]||!Number.isInteger(i)||i<0||i>4)throw Error('Étape inconnue');
 let mixed=(seed^Math.imul(i+1,0x9e3779b9)^Math.imul(station+51,0x85ebca6b))>>>0;
 mixed=Math.imul(mixed^(mixed>>>16),0x7feb352d);mixed=Math.imul(mixed^(mixed>>>15),0x846ca68b);
 const r=rng((mixed^(mixed>>>16))>>>0),a=int(r,2,6),b=int(r,2,5),h=int(r,3,8),x=int(r,-4,4),y=int(r,-4,4);
 if(station===0){
 if(i===0)return num('Lis l’abscisse du point A.',x,'Lis la graduation sur l’axe horizontal.','L’abscisse de A est '+x+'.',['RE'],{plot:{point:[x,y]}});
 if(i===1)return num('Lis l’ordonnée du point A.',y,'Lis la graduation sur l’axe vertical.','L’ordonnée de A est '+y+'.',['RE'],{plot:{point:[x,y]}});
 if(i===2)return {type:'point',prompt:'Place le point B de coordonnées ('+x+' ; '+y+').',answer:x+';'+y,hint:'Déplace-toi d’abord horizontalement, puis verticalement.',why:'B('+x+' ; '+y+').',skills:['RE'],plot:{interactive:true}};
 if(i===3)return choice(r,'Sur quel axe se trouve le point A('+x+' ; 0) ?',x===0?'Les deux axes':'L’axe des abscisses',x===0?['L’axe des abscisses seulement','L’axe des ordonnées seulement','Aucun axe']:['L’axe des ordonnées','Aucun axe','Les deux axes'],'Un point d’ordonnée nulle est sur l’axe horizontal.','A appartient à '+(x===0?'l’intersection des deux axes.':'l’axe des abscisses.'),['RE','RA']);
 return num('La balise A est au repère '+x+'. Elle se déplace de '+a+' unités vers la droite. Donne sa nouvelle abscisse.',x+a,'Vers la droite, les abscisses augmentent.',x+' + '+a+' = '+(x+a)+'.',['MO','CA']);
 }
 if(station===1){
 const box={kind:'box',a,b,h},tri={kind:'triangle',a,b,h};
 if(i===0)return num('Combien de faces possède ce prisme droit à base triangulaire ?',5,'Deux bases triangulaires et des faces latérales.','2 + 3 = 5 faces.',['RE'],{solid:tri});
 if(i===1)return choice(r,'Quelles faces composent le patron d’un prisme droit à base triangulaire ?','2 triangles et 3 rectangles',['3 triangles et 2 rectangles','2 disques et 1 rectangle','6 triangles'],'Identifie les deux bases identiques.','Deux triangles identiques et trois rectangles.',['RE','RA'],{solid:tri});
 if(i===2)return num('Un pavé droit mesure '+a+' cm de longueur, '+b+' cm de largeur et '+h+' cm de hauteur. Calcule son volume en cm³.',a*b*h,'Volume = aire de base × hauteur.',a+' × '+b+' × '+h+' = '+a*b*h+' cm³.',['MO','CA'],{solid:box});
 if(i===3)return num('La base triangulaire rectangle a des côtés perpendiculaires de '+a+' cm et '+(2*b)+' cm. La hauteur du prisme est '+h+' cm. Calcule son volume en cm³.',a*b*h,'Aire du triangle = base × hauteur ÷ 2, puis multiplie par la hauteur du prisme.',a+' × '+(2*b)+' ÷ 2 × '+h+' = '+a*b*h+' cm³.',['MO','CA'],{solid:{...tri,b:2*b}});
 return num('Convertis '+a+' dm³ en cm³.',a*1000,'1 dm³ = 1 000 cm³.',a+' × 1 000 = '+a*1000+' cm³.',['CA']);
 }
 const cyl={kind:'cylinder',a,b:a,h};
 if(i===0)return choice(r,'Quels éléments constituent le patron du cylindre ?','2 disques et 1 rectangle',['2 cercles et 2 rectangles','1 disque et 1 triangle','3 disques'],'Les bases sont des disques et la surface latérale se déroule.','Deux disques identiques et un rectangle.',['RE'],{solid:cyl});
 if(i===1)return num('Un disque a un rayon de '+a+' cm. Donne le coefficient de π dans son aire en cm² (réponse exacte).',a*a,'Aire du disque = π × r².','A = '+a*a+'π cm².',['CA','RE'],{solid:cyl});
 if(i===2)return num('Un cylindre a un rayon de '+a+' cm et une hauteur de '+h+' cm. Donne le coefficient de π dans son volume en cm³.',a*a*h,'Volume = π × r² × hauteur.','V = '+a*a*h+'π cm³.',['MO','CA'],{solid:cyl});
 if(i===3)return num('Un réservoir cylindrique a une aire de base de '+(a*b)+' dm² et une hauteur de '+h+' dm. Quelle est sa capacité en litres ?',a*b*h,'Calcule le volume en dm³. 1 dm³ = 1 L.',a*b+' × '+h+' = '+a*b*h+' dm³, soit '+a*b*h+' L.',['MO','CA'],{solid:cyl});
 return num('Convertis '+a+' m³ en litres.',a*1000,'1 m³ = 1 000 dm³ = 1 000 L.',a+' × 1 000 = '+a*1000+' L.',['CA']);
}
export function check(q,value){if(q.type==='point')return String(value).trim().replace(/\s/g,'')===q.answer;return accepts(q,value);}
export function current(s){return s.done?null:question(s.station,s.index,s.seed);}
export function answer(s,value){if(s.done)return {state:s,ok:false};const q=current(s),ok=check(q,value),next={...s,first:[...s.first]};if(!s.attempted)next.first.push({station:s.station,index:s.index,correct:ok,skills:q.skills});next.attempted=true;if(ok){next.index++;next.attempted=false;if(next.index===5){next.index=0;next.station++;next.done=next.station===3;}}return {state:next,ok,why:q.why};}
export function restore(raw){const s=restoreSoleane(raw);return s?{...s,first:s.first.map((x,i)=>({...x,skills:question(Math.floor(i/5),i%5,s.seed).skills}))}:null;}
