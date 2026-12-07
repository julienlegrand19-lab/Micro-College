import {replayWorld} from './temporal-replay-worlds.mjs';
/* RPM V0.25 — algebra dungeon. All missing coefficients are exact integers. */
import {instruments,expand} from './temporal-baghdad.mjs';
export const wisdomKey='astreon-bagdad-donjon-v25';
const originalchambers=[
{id:'missing',title:'La salle du coefficient perdu',x:480,y:220,kind:'missing',answer:4,scene:'(2x + 3)(x + k) = 2x² + 11x + 12.',question:'Retrouve la valeur de k.',hint:'La constante est 3k = 12. Vérifie aussi le coefficient de x.',explain:'k = 4 et 2k + 3 = 11.'},
{id:'error',title:'La galerie des scribes',x:480,y:220,kind:'choice',answer:'b',scene:'Un scribe a développé (3x − 2)(x + 5). Il a écrit 3x² + 15x + 2x − 10.',question:'Quel produit a un signe incorrect ?',hint:'Détermine le produit de −2 par x.',explain:'(−2) × x = −2x. Le résultat réduit est 3x² + 13x − 10.',choices:[['a','3x × x'],['b','(−2) × x'],['c','3x × 5'],['d','(−2) × 5']]},
{id:'guardian',title:'Le gardien des manuscrits',x:480,y:125,kind:'coeff',answer:[6,-17,12],factors:[2,-3,3,-4],scene:'Le gardien a gravé (2x − 3)(3x − 4) sur son bouclier.',question:'Développe et réduis l’expression pour lever le sceau.',hint:'Calcule les quatre produits, puis additionne les termes en x.',explain:'6x² − 8x − 9x + 12 = 6x² − 17x + 12.'}
];
export const chambers=replayWorld('wisdom',originalchambers);
export function canEnter(s){return instruments.every((q,i)=>s?.done?.[i]===q.id)}
export function restoreWisdom(raw){let stage=Number.isInteger(raw?.stage)?Math.max(0,Math.min(3,raw.stage)):0;return {stage,secret:raw?.secret===true,seal:stage===3||stage===2&&raw?.seal===true,defeated:stage===3}}
export function answerWisdom(s,id,value){let q=chambers[s.stage];if(!q||q.id!==id)return false;let correct=q.kind==='coeff'?Array.isArray(value)&&value.length===3&&expand(q.factors).every((v,i)=>v===value[i]):value===q.answer;if(!correct)return false;if(s.stage===2){if(s.seal)return false;s.seal=true;return true}s.stage++;return true}
export function finishWisdom(s,armor){if(s.stage!==2||!s.seal||armor!==0)return false;s.stage=3;s.defeated=true;return true}
export function findSecret(s){if(s.stage<1||s.secret)return false;s.secret=true;return true}
export function hallPassable(x,y){return [x,y].every(Number.isFinite)&&x>=285&&x<=675&&y>=105&&y<=500}
