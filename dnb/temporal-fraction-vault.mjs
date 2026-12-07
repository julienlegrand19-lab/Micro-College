import {replayWorld} from './temporal-replay-worlds.mjs';
/* RPM V0.27 — exact fraction puzzles, independent of graphical rigs. */
import {instruments,normalize,gcd} from './temporal-pisa.mjs';
export const vaultKey='astreon-pise-donjon-v27';
const originalchambers=[
{id:'reduce',title:'La chambre des monnaies',x:480,y:220,kind:'irreducible',expression:[[18,24]],scene:'Le coffre contient 18 pièces d’argent sur un total de 24 pièces.',question:'Écris la fraction de pièces d’argent sous forme irréductible.',answer:[3,4],hint:'Cherche un diviseur commun au numérateur et au dénominateur.',explain:'18/24 = (18 ÷ 6)/(24 ÷ 6) = 3/4.'},
{id:'priority',title:'La galerie des balances',x:480,y:220,kind:'priority',expression:[[1,2],'+',[3,4],'×',[2,3]],scene:'La balance est commandée par une expression comportant trois fractions.',question:'Calcule cette expression en respectant les priorités opératoires.',answer:[1,1],hint:'Effectue d’abord la multiplication des deux dernières fractions.',explain:'3/4 × 2/3 = 1/2, puis 1/2 + 1/2 = 1.'},
{id:'guardian',title:'Le gardien des marchands',x:480,y:125,kind:'combined',expression:['(',[5,6],'−',[1,3],')','÷',[3,4]],scene:'Le gardien protège le registre des échanges avec une dernière expression.',question:'Calcule exactement le résultat et lève le sceau.',answer:[2,3],hint:'Calcule d’abord la différence entre parenthèses, puis multiplie par l’inverse du diviseur.',explain:'5/6 − 1/3 = 1/2, puis 1/2 ÷ 3/4 = 1/2 × 4/3 = 2/3.'}
];
export const chambers=replayWorld('fraction-vault',originalchambers);
export function canEnter(s){return instruments.every((q,i)=>s?.done?.[i]===q.id)}
export function restoreVault(raw){let stage=Number.isInteger(raw?.stage)?Math.max(0,Math.min(3,raw.stage)):0;return {stage,secret:raw?.secret===true,seal:stage===3||stage===2&&raw?.seal===true,defeated:stage===3}}
export function answerVault(s,id,value){let q=chambers[s.stage];if(!q||q.id!==id||!Array.isArray(value)||value.length!==2)return false;let [n,d]=value,v=normalize(n,d);if(!v||v[0]!==q.answer[0]||v[1]!==q.answer[1])return false;if(q.kind==='irreducible'&&(d<=0||gcd(n,d)!==1))return false;if(s.stage===2){if(s.seal)return false;s.seal=true;return true}s.stage++;return true}
export function finishVault(s,armor){if(s.stage!==2||!s.seal||armor!==0)return false;s.stage=3;s.defeated=true;return true}
export function findSecret(s){if(s.stage<1||s.secret)return false;s.secret=true;return true}
export function hallPassable(x,y){return [x,y].every(Number.isFinite)&&x>=285&&x<=675&&y>=105&&y<=500}
