/* RPM integration seam. This is NOT Studio Core V0.2.0.
   The legacy provider stays pinned until the actual Studio distribution is available.
   All methods use native pixels, y down, seconds or gait cycles as documented. */
import {solveLeg,targetGaze} from './core.mjs';
import {footGeometry} from './gait_v160.mjs';
import {behavior} from './behavior_v161.mjs';
export const contract=Object.freeze({id:'astreon.rpm.animation',version:1,methods:Object.freeze(['solveLeg','targetGaze','footGeometry','behavior'])});
export const legacyProvider=Object.freeze({id:'astreon-core-v0.1+v160+v161',contract:1,solveLeg,targetGaze,footGeometry,behavior});
let provider=legacyProvider;
export function getProvider(){return provider;}
function finitePoint(v){return Array.isArray(v)&&v.length===2&&v.every(Number.isFinite);}
function validate(p){
 if(!p||p.contract!==contract.version||typeof p.id!=='string'||!p.id.trim()||contract.methods.some(k=>typeof p[k]!=='function'))throw Error('Contrat RPM incompatible');
 const leg=p.solveLeg([[0,0],[4,5],[0,10]],[2,8],0);
 if(![leg.hip,leg.knee,leg.ankle].every(finitePoint)||!Number.isFinite(leg.error))throw Error('Cinématique incompatible');
 const gaze=p.targetGaze([0,0],[10,0],0,35);
 if(!Number.isFinite(gaze)||Math.abs(gaze)>1)throw Error('Regard incompatible');
 const f=p.footGeometry(.2,0,{stride:39,stance_fraction:.62,swing_height:6,heel_roll_deg:12,toe_roll_deg:16,roll_fraction:.12},{hipX:0,groundY:320,footWidth:23,footHeight:12});
 if(!finitePoint(f.ankle)||!finitePoint(f.pivot)||!Number.isFinite(f.pitch)||typeof f.foot?.planted!=='boolean')throw Error('Appui incompatible');
 const b=p.behavior('daphne',4.4);
 if(![b.gesture,b.nod,b.cape].every(Number.isFinite)||b.gesture<0||b.gesture>1||b.nod<0||b.nod>1||Math.abs(b.cape)>1)throw Error('Comportement incompatible');
 return p;
}
// Explicit trusted build-time adapter only. No dynamic URL loading.
export function installProvider(candidate){
 const checked=validate(candidate);
 provider=Object.freeze({id:checked.id,contract:checked.contract,...Object.fromEntries(contract.methods.map(k=>[k,checked[k].bind(checked)]))});
 return provider.id;
}
export function resetProvider(){provider=legacyProvider;}
export function rigSolve(...args){return provider.solveLeg(...args);}
export function rigGaze(...args){return provider.targetGaze(...args);}
export function rigFoot(...args){return provider.footGeometry(...args);}
export function rigBehavior(...args){return provider.behavior(...args);}
