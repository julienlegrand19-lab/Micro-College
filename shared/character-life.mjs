/* RPM — expressions et gestes locaux des personnages.
 * Effets visuels uniquement, sans accès au score ni au réseau. */
import {speechCues,mouthAt} from '../dnb/temporal-core/face-director.mjs';
import {blinkEnvelope,expressionChannels} from '../dnb/temporal-core/face-bridge.mjs';
import {presentationArms} from '../dnb/temporal-core/upper-motion.mjs';
import {ActingBridge,gazeTarget} from '../dnb/temporal-core/acting-bridge.mjs';
import {explanatoryBeat} from '../dnb/temporal-core/hand-bridge.mjs';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const finite=Number.isFinite;
const moods=new Set(['success','retry','neutral']);
function hash(id){let h=2166136261;for(const c of String(id))h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;return h;}
export class CharacterLife{
 constructor(){this.states=new Map();this.reactions=new Map();this.line=null;this.resetMetrics();}
 resetMetrics(){this.armMetrics={solved:0,reused:0,skipped:0};}
 metrics(){return {...this.armMetrics};}
 reset(){this.states.clear();this.reactions.clear();this.line=null;this.resetMetrics();}
 // One finite text-driven performance shared by the world actor and portrait.
 setDialogue(id,text,t){
  if(id==null){this.line=null;return;}
  if(!finite(t)||t<0)throw new TypeError('Temps de dialogue invalide');
  const key=String(id),line=String(text??'').trim().slice(0,1200);
  if(this.line?.id===key&&this.line.text===line)return;
  this.line={id:key,text:line,start:t,track:speechCues(line)};
 }
 react(id,mood,t){if(!moods.has(mood)||!finite(t)||t<0)throw new TypeError('Réaction invalide');this.reactions.set(String(id),{mood,t});}
 sample(id,t,{x=0,y=0,hero=null,face=1,active=false,done=false,dialog=false,reduced=false,speechId=id,rigged=false}={}){
  if(!finite(t)||t<0||![x,y].every(finite)||hero&&![hero.x,hero.y].every(finite))throw new TypeError('Position ou temps invalide');
  const key=String(id),hasTarget=hero!==null;
  let s=this.states.get(key);
  if(!s||t<s.t||t-s.t>2000)s={t,hash:hash(key),face:face<0?-1:1,near:false,attention:0,expression:0,gesture:0,nod:0,acting:new ActingBridge(),armCache:null};
  const h=s.hash;
  const dt=clamp(t-s.t,0,50),dx=hasTarget?hero.x-x:0,dy=hasTarget?hero.y-y:0;
  const distance=hasTarget?Math.hypot(dx,dy):Infinity;
  s.near=hasTarget&&distance<(s.near?138:105);
  const attention=!!dialog||s.near;
  if(attention&&Math.abs(dx)>12)s.face=dx<0?-1:1;
  else if(!attention)s.face=face<0?-1:1;
  const alpha=reduced?1:1-Math.exp(-dt/155);
  s.attention+=(Number(attention)-s.attention)*alpha;
  const ev=this.reactions.get(String(speechId))??this.reactions.get(key),age=ev?t-ev.t:Infinity,mood=age>=0&&age<2600?ev.mood:'neutral',gain=mood==='neutral'?0:clamp(1-age/2600,0,1);
  const goal=mood==='success'?.95*gain:mood==='retry'?-.72*gain:done?.53:active?.21:attention?.10:0;
  s.expression+=(goal-s.expression)*alpha;
  s.t=t;this.states.set(key,s);
  const phase=t*.001+h%997/113,blink=blinkEnvelope(t,h,reduced);
  // Text-driven visual cues, not alignment to recorded audio. Close at punctuation, pauses and end.
  const line=this.line,utterance=dialog&&line?.id===String(speechId)?mouthAt(line.track,t-line.start):{open:0,width:.8,shape:'closed'};
  const mouth=reduced?0:utterance.open,mouthWidth=reduced?.8:Math.max(.4,utterance.width);
  const speaking=!reduced&&mouth>0;
  const speakingGoal=dialog&&speaking?(.24+.27*(1+Math.sin(phase*2.15))*.5):0;
  const gestureGoal=clamp(speakingGoal+(mood==='success'?.42*gain:mood==='retry'?.10*gain:0),0,.88);
  const nodGoal=clamp((speaking?Math.sin(phase*2.6)*.20:0)+(mood==='success'?.55*gain:mood==='retry'?-.3*gain:0),-.9,.9);
  const ease=reduced?1:1-Math.exp(-dt/120);
  s.gesture+=((reduced?0:gestureGoal)-s.gesture)*ease;s.nod+=((reduced?0:nodGoal)-s.nod)*ease;
  const beat=!reduced&&dialog&&line?.id===String(speechId)?explanatoryBeat(t-line.start):0;
  const gesture=s.gesture,nod=s.nod,listen=reduced?0:s.attention*(speaking?0:1);
  let arms;
  // A full HeroMotion pose owns the arms; don't solve an unused presentation rig.
  // For other actors, reuse exact input tuples only, without quantizing motion.
  if(rigged){this.armMetrics.skipped++;}
  else if(s.armCache&&s.armCache.gesture===gesture&&s.armCache.listen===listen&&s.armCache.beat===beat){
   arms=s.armCache.arms;this.armMetrics.reused++;
  }else{
   arms=presentationArms(gesture,listen,beat);
   // Returned arms are consumed read-only by the renderer; protect cached coordinates.
   for(const arm of arms){Object.freeze(arm.shoulder);Object.freeze(arm.elbow);Object.freeze(arm.wrist);Object.freeze(arm);}
   Object.freeze(arms);
   s.armCache={gesture,listen,beat,arms};this.armMetrics.solved++;
  }
  const breath=reduced?0:Math.sin(phase*1.8)*.55;
  const acting=s.acting.sample(t,gazeTarget(x,y,hasTarget&&attention?hero:null,s.face),{reduced});
  return {face:s.face,near:s.near,attention:s.attention,expression:s.expression,...expressionChannels(s.expression,s.attention),blink,mouth,mouthWidth,teeth:reduced?0:utterance.teeth??0,speaking,gesture,nod,breath,mood,arms,...acting};
 }
}
