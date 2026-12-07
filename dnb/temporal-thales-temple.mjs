import {replayWorld} from './temporal-replay-worlds.mjs';
/* V0.21 — Temple of Thales. Legacy completion is preserved. */
import {stations} from './thales-rules.mjs';
export const templeKey='astreon-thales-temple-v21';
const originalchambers=[
{id:'measure',title:'La salle des cordes',x:480,y:220,scene:'Dans le triangle ABC, D est sur [AB], E sur [AC] et (DE) est parallèle à (BC). AD = 6, AB = 15 et BC = 20.',question:'Quelle longueur DE faut-il régler pour ouvrir le passage ?',answer:8,hint:'Compare AD/AB et DE/BC.',explain:'DE/20 = 6/15, donc DE = 8.',kind:'length'},
{id:'alignment',title:'La galerie des obélisques',x:480,y:220,scene:'A, O, B sont alignés dans cet ordre. C, O, D sont alignés dans cet ordre. OA = 4, OB = 10, OC = 6 et OD = 15.',question:'Les droites (AC) et (BD) sont-elles parallèles ?',answer:'yes',hint:'Compare OA/OB et OC/OD et vérifie l’ordre des points.',explain:'4/10 = 6/15 = 0,4 ; la réciproque du théorème de Thalès permet de conclure que (AC) et (BD) sont parallèles.',kind:'proof'},
{id:'guardian',title:'Le gardien des proportions',x:480,y:125,scene:'A, D, B sont alignés dans cet ordre ; A, E, C sont alignés dans cet ordre. AD = 5, AB = 12, AE = 6, AC = 15.',question:'Peut-on ouvrir le sceau en affirmant que (DE) et (BC) sont parallèles ?',answer:'no',hint:'Compare les produits 5 × 15 et 6 × 12.',explain:'75 ≠ 72, donc AD/AB ≠ AE/AC. Par la contraposée du théorème de Thalès, les droites ne sont pas parallèles.',kind:'proof'}];
export const chambers=replayWorld('thales-temple',originalchambers);
export function canEnter(s){return stations.every((q,i)=>s?.done?.[i]===q.id)}
export function restoreTemple(raw){let stage=Number.isInteger(raw?.stage)?Math.max(0,Math.min(3,raw.stage)):0;return {stage,secret:raw?.secret===true,seal:stage>=2&&raw?.seal===true,defeated:stage===3}}
export function answerTemple(s,id,v){let q=chambers[s.stage];if(!q||q.id!==id||v!==q.answer)return false;if(s.stage===2){s.seal=true;return true}s.stage++;return true}
export function finishTemple(s,armor){if(s.stage!==2||!s.seal||armor!==0)return false;s.stage=3;s.defeated=true;return true}
export function templePassable(x,y){return Number.isFinite(x)&&Number.isFinite(y)&&x>=285&&x<=675&&y>=105&&y<=500}
export function findSecret(s){if(s.stage<1||s.secret)return false;s.secret=true;return true}
