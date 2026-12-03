/* RPM V0.34 — local adapter contract, NOT the native Studio Core runtime. */
import {IntentBridge,stableCore,protocol} from './intent-bridge.mjs';
export const candidate=Object.freeze({repository:'julienlegrand19-lab/astreon-engine',branch:'codex/studio-core-v1',commit:'afda92f232fde8fcb8ca8e8029284af5d77f8647',status:'import-scripts-only',native:false});
export class WorldBridge{
 constructor(){this.bridge=new IntentBridge();this.last=-Infinity;this.world=null;this.frame=null;this.adapter=null;this.motion=null}
 connect(adapter){if(adapter?.protocol!==protocol||typeof adapter.accept!=='function')throw new TypeError('Reviewed rpm.intent.v1 adapter required');this.adapter=adapter;this.bridge.connect(f=>{let packet={...f,world:this.world};adapter.accept(packet)})}
 disconnect(){this.adapter=null;this.bridge.disconnect()}
 publish(world,state){if(typeof world!=='string'||!world||!Number.isFinite(state?.t)||state.t<0)return null;this.motion={...state,world};if(world!==this.world||state.t<this.last){this.last=-Infinity;this.bridge.lastKey=''}if(state.t-this.last<80)return this.frame;this.last=state.t;this.world=world;let s=state.dialog?{...state,attack:false,shield:false,dash:false,moving:false}:state;let f=this.bridge.publish(s);this.frame={...f,world};if(this.bridge.error)this.adapter=null;return this.frame}
 diagnostics(){return {mode:this.adapter?'reviewed-local-adapter':'legacy-renderer',native:false,candidate,stableCore,frame:this.frame,error:this.bridge.error}}
}
export const rpmWorldBridge=new WorldBridge();
export function publishRPM(world,state){return rpmWorldBridge.publish(world,state)}
