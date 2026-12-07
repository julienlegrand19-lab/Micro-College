import {replayWorld} from './temporal-replay-worlds.mjs';
/* RPM V0.24 — algebraic mechanisms. Coefficients in order x²,x,constant. */
export const baghdadKey='astreon-bagdad-v24';
const originalinstruments=[
{id:'courtyard',name:'Le patio des mosaïques',x:200,y:315,factors:[1,3,1,5],scene:'Le patio rectangulaire a pour dimensions (x + 3) et (x + 5), avec x positif.',question:'Développe et réduis son aire.',hint:'Multiplie chacun des deux termes du premier facteur par chacun des deux termes du second.',explain:'(x + 3)(x + 5) = x² + 5x + 3x + 15 = x² + 8x + 15.'},
{id:'workshop',name:'L’atelier des artisans',x:465,y:210,factors:[2,1,1,4],scene:'Une étoffe rectangulaire a pour dimensions (2x + 1) et (x + 4), avec x positif.',question:'Développe et réduis son aire.',hint:'Commence par 2x × x, puis 2x × 4, puis les deux produits avec 1.',explain:'(2x + 1)(x + 4) = 2x² + 8x + x + 4 = 2x² + 9x + 4.'},
{id:'archive',name:'Les tablettes des scribes',x:750,y:310,factors:[1,-4,1,2],scene:'Le verrou magique porte l’expression (x − 4)(x + 2).',question:'Développe et réduis cette expression.',hint:'Attention : le terme −4 multiplie x et +2.',explain:'(x − 4)(x + 2) = x² + 2x − 4x − 8 = x² − 2x − 8.'},
{id:'seal',name:'Le sceau de la Sagesse',x:480,y:435,factors:[3,-2,2,-5],scene:'La dernière tablette porte l’expression (3x − 2)(2x − 5).',question:'Développe et réduis pour ouvrir le sceau.',hint:'Le produit de deux nombres négatifs est positif. Regroupe les deux termes en x.',explain:'(3x − 2)(2x − 5) = 6x² − 15x − 4x + 10 = 6x² − 19x + 10.'}
];
export const instruments=replayWorld('baghdad',originalinstruments);
export const mentor={id:'khwarizmi',name:'Al-Khwārizmī',x:115,y:425,text:'Je travaille sur des méthodes de résolution d’équations. Dans cette aventure fictive, tu utiliseras l’écriture algébrique moderne du collège, qui n’est pas celle de mon époque.'};
export const obstacles=[{x:60,y:145,w:110,h:65},{x:300,y:145,w:90,h:60},{x:665,y:145,w:145,h:65},{x:850,y:235,w:70,h:100},{x:310,y:360,w:80,h:55}];
export function expand([a,b,c,d]){return [a*c,a*d+b*c,b*d]}
export function products([a,b,c,d]){return [a*c,a*d,b*c,b*d]}
export function restoreBaghdad(raw){let count=0;if(Array.isArray(raw?.done))for(let q of instruments){if(raw.done[count]!==q.id)break;count++}return {done:instruments.slice(0,count).map(q=>q.id),rune:count===instruments.length&&raw?.rune===true,met:raw?.met===true}}
export function solveBaghdad(s,id,cells,coefficients){let q=instruments[s.done.length];if(!q||q.id!==id||!Array.isArray(cells)||!Array.isArray(coefficients)||cells.length!==4||coefficients.length!==3)return false;if(!products(q.factors).every((v,i)=>v===cells[i])||!expand(q.factors).every((v,i)=>v===coefficients[i]))return false;s.done.push(id);return true}
export function readInteger(text){let s=String(text).trim().replace(/−/g,'-');return /^[+-]?\d+$/.test(s)&&Number.isSafeInteger(Number(s))?Number(s):NaN}
