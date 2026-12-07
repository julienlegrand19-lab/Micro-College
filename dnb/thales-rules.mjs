import {replayWorld} from './temporal-replay-worlds.mjs';
/* Chapter 2 — Thalès: three mechanisms, no change to DNB grading. */
const originalstations=[
{id:'shadow',name:'L’ombre de la pyramide',x:230,y:360,scene:'Thalès te montre une pyramide. Au même instant, un bâton vertical de 2 m projette une ombre de 3 m et la pyramide une ombre de 45 m, mesurée depuis le pied de sa hauteur. Le sol est horizontal, la hauteur de la pyramide est verticale et les rayons solaires sont supposés parallèles.',question:'Règle la hauteur de la pyramide (en mètres).',kind:'length',min:5,max:60,answer:30,help:'Les rapports des hauteurs aux ombres sont égaux : h/45 = 2/3, donc h = 30 m.'},
{id:'bridge',name:'Le pont des deux rives',x:480,y:240,scene:'Les points A, O, B sont alignés dans cet ordre et les points C, O, D aussi. Les droites (AC) et (BD) sont parallèles. OA = 6, OB = 9 et AC = 8.',question:'Calcule BD pour ajuster le pont en nœud papillon.',kind:'length',min:4,max:20,answer:12,help:'OA/OB = AC/BD, donc 6/9 = 8/BD et BD = 12.'},
{id:'gate',name:'Le sceau du Sphinx',x:735,y:155,scene:'Dans un triangle ABC, D appartient à [AB] et E à [AC]. AD = 4, AB = 10, AE = 6 et AC = 15.',question:'Quelle propriété permet de démontrer que (DE) et (BC) sont parallèles ?',kind:'proof',answer:'reciprocal',help:'AD/AB = AE/AC = 0,4 ; D et E sont placés dans le même ordre. La réciproque de Thalès permet de conclure.'},
{id:'falsegate',name:'La fausse porte de Vesper',x:735,y:350,scene:'Dans un triangle ABC, D appartient à [AB] et E à [AC]. AD = 3, AB = 8, AE = 4 et AC = 10.',question:'Quelle propriété permet de démontrer que (DE) et (BC) ne sont pas parallèles ?',kind:'proof',answer:'contra',help:'3/8 ≠ 4/10 ; la contraposée du théorème de Thalès permet de conclure.'}
];
export const stations=replayWorld('thales',originalstations);
export const key='astreon-thales-v07';
export function restore(raw){let count=0;if(Array.isArray(raw?.done))for(let q of stations){if(!raw.done.includes(q.id))break;count++}return {done:stations.slice(0,count).map(q=>q.id),rune:count===stations.length&&raw?.rune===true}}
export function solve(s,id,v){let q=stations[s.done.length];if(!q||q.id!==id||v!==q.answer)return false;s.done.push(id);return true}
export function claim(s){if(s.done.length!==stations.length)return false;s.rune=true;return true}
