import {solveLeg,footTarget} from './core.mjs';
export const W=760,H=380,ground=305;
const stride=78,duty=.62,lift=14;
export function geometry(q){
 const feet=[footTarget(q,0,stride,duty,lift),footTarget(q,.5,stride,duty,lift)];
 const center=q*stride,hips=feet.map((f,i)=>[center+(i?5:-5),ground-69+2*(1-Math.cos(q*4*Math.PI))]);
 const legs=feet.map((f,i)=>{const h=hips[i],p=[h,[h[0]+5,h[1]+38],[h[0],h[1]+76]];return solveLeg(p,[f.x+(i?5:-5),ground-f.lift]);});
 return {center,feet,hips,legs};
}
