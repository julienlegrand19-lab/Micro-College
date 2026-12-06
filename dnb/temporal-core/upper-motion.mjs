/* RPM V0.36 — local upper-body rig, not the native HandRig/BodyRig. */
import {solveLeg,targetGaze} from './core.mjs';
import {ActingBridge,gazeTarget} from './acting-bridge.mjs';
import {cachedHandPose} from './hand-bridge.mjs';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export function armPose(side,{swing=0,guard=0,cast=0,listen=0,gesture=0,beat=0,indexExtension=0}={}){
 if(side!==-1&&side!==1)throw new RangeError('arm side');
 if(![swing,guard,cast,listen,gesture,beat,indexExtension].every(Number.isFinite))throw new TypeError('invalid pose');
 let sh=[side*15,-48],restElbow=[side*22,-39],restHand=[side*19,-28];
 let aim=side===1?[17+swing*.5+11*cast,-30-17*cast]:[-19-swing*.35+9*guard,-31-13*guard];
 aim[0]=aim[0]*(1-.25*listen)+side*16*.25*listen;aim[1]-=2*listen;
 let g=clamp(gesture,0,1)*(1-clamp(Math.max(guard,cast),0,1));
 aim[0]+=side*(side===1?4:3)*g+side*2.0*clamp(beat,0,1)*g;aim[1]-=(side===1?12:9)*g;
 let k=solveLeg([sh,restElbow,restHand],aim);
 let angle=Math.atan2(k.ankle[1]-k.knee[1],k.ankle[0]-k.knee[0]);
 const grip=clamp(.65+.35*(side===1?cast:guard)-.37*g,0,1);
 return {side,shoulder:k.hip,elbow:k.knee,wrist:k.ankle,angle,grip,hand:cachedHandPose(grip,indexExtension*g,side),heldHand:cachedHandPose(Math.max(.86,grip),0,side),reachError:k.error};
}
export function presentationArms(gesture=0,listen=0,beat=0){return [-1,1].map(side=>armPose(side,{gesture:side===-1?gesture:0,listen,beat:side===-1?beat:0,indexExtension:side===-1?.4*beat:0}));}
export function gripLines(grip){if(!Number.isFinite(grip))throw new TypeError('grip');let g=clamp(grip,0,1);return Array.from({length:4},(_,i)=>{let x=-2.4+i*1.35;return {x,y:1.3,tipX:x+.45*g,tipY:3.3-.85*g}})}
export function lookGoal(s){if(!s?.target||![s.x,s.y,s.target.x,s.target.y].every(Number.isFinite))return 0;let dx=(s.target.x-s.x)*(s.face<0?-1:1),dy=s.target.y-s.y;return targetGaze([0,0],[Math.max(1,dx),dy],0,65)}
export class UpperMotion{
 constructor(){this.acting=new ActingBridge();this.reset()}
 reset(){this.gaze=0;this.listen=0;this.acting.reset()}
 sample(s,pose,dt,reduced=false){let a=reduced?1:1-Math.exp(-clamp(dt,0,50)/90);this.gaze+=(lookGoal(s)-this.gaze)*a;this.listen+=((s.dialog?1:0)-this.listen)*a;let values={swing:pose.swing,guard:pose.guard,cast:pose.cast,listen:this.listen};const acting=this.acting.sample(Number.isFinite(s.t)?s.t:0,gazeTarget(s.x,s.y,s.target,s.face),{reduced,moving:!!s.moving});return {arms:[armPose(-1,values),armPose(1,values)],listen:this.listen,...acting}}
}
