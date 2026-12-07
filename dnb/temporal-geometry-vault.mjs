import {replayWorld} from './temporal-replay-worlds.mjs';
import {instruments,coefficients} from './temporal-euclid.mjs';
export const geometryKey='astreon-euclide-donjon-v29';
const originalchambers=[
{id:'missing',title:'La dalle manquante',x:480,y:220,kind:'missing',answer:20,scene:'(2x + 5)² = 4x² + kx + 25',question:'Retrouve le coefficient k de la double aire.',hint:'Le double produit vaut 2 × 2x × 5.',explain:'2 × 2 × 5 = 20.'},
{id:'error',title:'La galerie des carrés',x:480,y:220,kind:'choice',answer:'b',scene:'Un apprenti affirme que (x − 7)² = x² − 49.',question:'Quelle est l’expression correcte ?',hint:'Le carré d’une différence comporte trois termes.',explain:'(x − 7)² = x² − 14x + 49.',choices:[['a','x² − 49'],['b','x² − 14x + 49'],['c','x² + 14x + 49'],['d','x² − 14x − 49']]},
{id:'guardian',title:'Le gardien des formes',x:480,y:125,kind:'coeff',answer:[16,0,-9],scene:'(4x + 3)(4x − 3)',question:'Développe et réduis pour ouvrir le sceau.',hint:'Utilise la différence de deux carrés.',explain:'(4x)² − 3² = 16x² − 9.'}
];
export const chambers=replayWorld('geometry-vault',originalchambers);
export function canEnter(s){return instruments.every((q,i)=>s?.done?.[i]===q.id)}
export function restoreGeometry(raw){let stage=Number.isInteger(raw?.stage)?Math.max(0,Math.min(3,raw.stage)):0;return {stage,secret:raw?.secret===true,seal:stage===3||stage===2&&raw?.seal===true,defeated:stage===3}}
export function answerGeometry(s,id,v){let q=chambers[s.stage];if(!q||q.id!==id)return false;let correct=q.kind==='coeff'?Array.isArray(v)&&v.length===3&&q.answer.every((a,i)=>a===v[i]):v===q.answer;if(!correct)return false;if(s.stage===2){if(s.seal)return false;s.seal=true}else s.stage++;return true}
export function finishGeometry(s,armor){if(s.stage!==2||!s.seal||armor!==0)return false;s.stage=3;s.defeated=true;return true}
export function findSecret(s){if(s.stage<1||s.secret)return false;s.secret=true;return true}
export function hallPassable(x,y){return [x,y].every(Number.isFinite)&&x>=285&&x<=675&&y>=105&&y<=500}
