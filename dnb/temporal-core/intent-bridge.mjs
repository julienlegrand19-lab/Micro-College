/* RPM V0.19 — local handoff only. NOT the Studio Core V0.8.6 interface.
 No joint solver, finger skeleton, direct transforms, or native attachment logic.
 The architect can translate this versioned intent contract when the native deltas are available. */
export const protocol='rpm.intent.v1';
export const stableCore={repository:'julienlegrand19-lab/astreon-engine',commit:'efff1a55230d6fa5fb1f423180a3f724507949bd',modules:['core.mjs','behavior_v161.mjs','gait_v160.mjs']};
const valid=(x)=>Number.isFinite(x);
export function intentFrame(s){
 if(![s.t,s.x,s.y,s.face].every(valid)||s.t<0)throw new TypeError('Invalid RPM frame');
 const combat=s.zone==='dungeon',shield=combat&&!!s.shield,attack=combat&&!!s.attack;
 const action=s.dialog?'listen':shield?'guard':attack?'attack':s.dash?'dodge':s.moving?'walk':'idle';
 return {protocol,time_ms:s.t,actor:'hero',space:'rpm_world_px',axes:'x_right_y_down',root:[s.x,s.y],facing:s.face<0?-1:1,zone:String(s.zone),action,
 channels:{locomotion:s.dialog?'stop':s.dash?'dodge':s.moving?'walk':'idle',body:action,hands:shield?'request_shield_grip':attack?'request_weapon_grip':s.dialog?'relaxed':'rest',face:s.dialog?'listen':'neutral',interaction:shield?{object:'shield',intent:'hold',hand:'left'}:attack?{object:'sword',intent:'hold',hand:'right'}:null},
 target:s.target&&[s.target.x,s.target.y].every(valid)?{id:String(s.target.id||''),position:[s.target.x,s.target.y]}:null,
 equipment:String(s.equipment||'travel'),lod:combat||s.dialog?'near':'world'};
}
export class IntentBridge{
 constructor(){this.latest=null;this.sink=null;this.lastKey='';this.error=null}
 connect(sink){if(typeof sink!=='function')throw new TypeError('A reviewed adapter function is required');this.sink=sink;this.lastKey='';this.error=null}
 disconnect(){this.sink=null;this.lastKey=''}
 publish(state){let f=intentFrame(state);this.latest=f;const key=JSON.stringify({...f,time_ms:0});if(this.sink&&key!==this.lastKey){try{this.sink(JSON.parse(JSON.stringify(f)));this.lastKey=key}catch(e){this.error=String(e);this.disconnect()}}return f}
}
