/* RPM V62.4 — wrist-local pickup, adapted from Astréon character_3d/reach.py.
 * Source 3051976d2fdb2b7f82383b2754e54d852cba7f82, reach_arm/tablet_reach.
 * A 2D visual action only: inventory is committed by the original rules.
 * No 3D collision/contact or physical grasp is claimed. */
import {solveLeg} from './core.mjs';
import {cachedHandPose,ease} from './hand-bridge.mjs';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const finite=Number.isFinite;
const mix=(a,b,u)=>a+(b-a)*u;
export const PICKUP_MS=920;
export const CONTACT_MS=340;
export function localToWorld(point,rig,actor,scale=.88){
 const body=rig.body||{shift:0,lean:0,lower:0},x=point[0],y=point[1]+34;
 const cs=Math.cos(body.lean),sn=Math.sin(body.lean);
 return {x:actor.x+(body.shift+x*cs-y*sn)*scale*(rig.face===-1?-1:1)*(rig.width??1),
  y:actor.y+(x*sn+y*cs-34+body.lower+(rig.bob??0))*scale};
}
export function reachWrist(arm,target,blend,closure){
 const sh=arm.shoulder,restElbow=arm.elbow,restWrist=arm.wrist;
 const aim=restWrist.map((v,i)=>mix(v,target[i],clamp(blend,0,1)));
 const k=solveLeg([sh,restElbow,restWrist],aim);
 const grip=clamp(closure,0,1);
 return {...arm,shoulder:k.hip,elbow:k.knee,wrist:k.ankle,angle:Math.atan2(k.ankle[1]-k.knee[1],k.ankle[0]-k.knee[0]),
  grip,hand:cachedHandPose(grip,0,arm.side),reachError:k.error};
}
export function pickupFrame(event,t,rig,actor,{scale=.88,reduced=false,blocked=false}={}){
 if(!event||!rig||!actor||reduced||blocked||![t,event.start,event.x,event.y,actor.x,actor.y,scale].every(finite)||scale<=0)return null;
 const age=t-event.start;if(age<0||age>=PICKUP_MS)return null;
 const arm=rig.arms?.find(a=>a.side===-1);if(!arm)return null;
 const lift=ease(age/CONTACT_MS),stow=ease((age-600)/320);
 const carry=ease((age-CONTACT_MS)/260);
 const target=[mix(-28,-15,carry),mix(-43,-32,carry)];
 const blend=lift*(1-stow),grip=mix(.18,.93,ease((age-250)/150))*(1-stow)+arm.grip*stow;
 const next=reachWrist(arm,target,blend,grip);
 const pose={...rig,pickupSide:-1,arms:rig.arms.map(a=>a.side===-1?next:a)};
 const anchor=localToWorld(next.wrist,pose,actor,scale);
 const contact=age>=CONTACT_MS,travel=ease(age/CONTACT_MS),bag=localToWorld([-9,-30],pose,actor,scale);
 // The floating crystal approaches the hand, follows the solved wrist, then
 // fades towards the belt. Its movement is continuous at the attachment.
 const x=contact?mix(anchor.x,bag.x,stow):mix(event.x,anchor.x,travel);
 const y=contact?mix(anchor.y,bag.y,stow):mix(event.y,anchor.y,travel)-Math.sin(Math.PI*travel)*12;
 return {rig:pose,anchor,x,y,attached:contact&&stow===0,size:mix(10,4,travel)*(1-.55*stow),alpha:1-stow,color:event.color};
}
