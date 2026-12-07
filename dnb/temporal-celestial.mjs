import {replayWorld} from './temporal-replay-worlds.mjs';
/* RPM V0.23 — celestial dungeon. Modern college trigonometry, fictional setting. */
import {instruments} from './temporal-alexandria.mjs';
export const starKey='astreon-alexandrie-donjon-v23';
export const stars=[
{id:'a',name:'A',angle:30,x:263,y:165},
{id:'b',name:'B',angle:45,x:220,y:108},
{id:'c',name:'C',angle:60,x:163,y:65}];
const originalchambers=[
{id:'dial',title:'La chambre du cadran',x:480,y:220,kind:'dial',answer:60,scene:'Dans un triangle rectangle, le côté adjacent à l’angle de visée mesure 5 unités et l’hypoténuse 10 unités.',question:'Oriente le cadran : quel est l’angle de visée au degré près ?',hint:'cos(α) = 5/10. Utilise arccos.',explain:'α = arccos(0,5) = 60°.'},
{id:'constellation',title:'La galerie des étoiles',x:480,y:220,kind:'star',answer:'b',scene:'Le rayon doit viser une étoile située dans la direction d’un triangle rectangle dont les côtés opposé et adjacent mesurent chacun 8 unités.',question:'Calcule l’angle et sélectionne l’étoile correspondante.',hint:'tan(α) = 8/8. Utilise arctan.',explain:'α = arctan(1) = 45°. Il faut viser l’étoile B.'},
{id:'guardian',title:'Le gardien céleste',x:480,y:125,kind:'length',answer:8,scene:'Un rayon de 14 unités forme un angle de 35° avec l’horizontale.',question:'Calcule sa hauteur verticale, arrondie au dixième.',hint:'h = 14 × sin(35°).',explain:'14 × sin(35°) ≈ 8,030 ; la hauteur est 8,0 unités.'}
];
export const chambers=replayWorld('celestial',originalchambers);
export function canEnter(s){return instruments.every((q,i)=>s?.done?.[i]===q.id)}
export function restoreStars(raw){let stage=Number.isInteger(raw?.stage)?Math.max(0,Math.min(3,raw.stage)):0;return {stage,secret:raw?.secret===true,seal:stage===3||stage===2&&raw?.seal===true,defeated:stage===3}}
export function answerStars(s,id,value){let q=chambers[s.stage];if(!q||q.id!==id||value!==q.answer)return false;if(s.stage===2){if(s.seal)return false;s.seal=true;return true}s.stage++;return true}
export function finishStars(s,armor){if(s.stage!==2||!s.seal||armor!==0)return false;s.stage=3;s.defeated=true;return true}
export function findSecret(s){if(s.stage<1||s.secret)return false;s.secret=true;return true}
export function hallPassable(x,y){return [x,y].every(Number.isFinite)&&x>=285&&x<=675&&y>=105&&y<=500}
