/* RPM V0.40 — text-driven local facial cues, not audio/phoneme alignment. */
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
import {coarticulate,blinkEnvelope,expressionChannels} from './face-bridge.mjs';
export function speechCues(text){const words=String(text??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').slice(0,2000);let cues=[],at=0;for(let i=0;i<words.length;i++){let c=words[i],next=words[i+1],shape='rest',duration=65;if(/[\s]/.test(c)){shape='closed';duration=80}else if(/[.,;:!?]/.test(c)){shape='closed';duration=200}else if(/[bmp]/.test(c))shape='closed';else if(c==='o'||c==='u'||c==='q'){shape='round';if(c==='o'&&next==='u')i++}else if(c==='a')shape='open';else if(c==='e'||c==='i'||c==='y')shape='wide';else if(/[fvsz]/.test(c))shape='narrow';cues.push({at,end:at+duration,shape});at+=duration}return {cues,duration:at}}
export function mouthAt(track,time){return coarticulate(track,time);}
export class FaceDirector{
 constructor(){this.reset()}
 reset(){this.dialog=null;this.states=new Map()}
 speak(id,text,t){this.dialog={id,track:speechCues(text),start:t}}
 close(){this.dialog=null}
 react(id,mood,t){if(!['success','retry','neutral'].includes(mood))return;let s=this.states.get(id)||{};s.reaction={mood,t};this.states.set(id,s)}
 sample(id,t,{reduced=false,ambientText='',ambientAge=0,attention=0}={}){let s=this.states.get(id)||{},dt=Number.isFinite(s.t)?clamp(t-s.t,0,50):0;s.t=t;let reaction=s.reaction,age=reaction?t-reaction.t:Infinity,mood=age>=0&&age<2200?reaction.mood:'neutral',target=mood==='success'?1:mood==='retry'?-1:0;let alpha=reduced?1:1-Math.exp(-dt/110);s.expression=(s.expression||0)+(target-(s.expression||0))*alpha;let mouth={open:0,width:.8,shape:'closed'};if(this.dialog?.id===id)mouth=mouthAt(this.dialog.track,t-this.dialog.start);else if(ambientText){if(s.text!==ambientText){s.text=ambientText;s.track=speechCues(ambientText)}mouth=mouthAt(s.track,ambientAge)}s.open=reduced?0:mouth.open;s.width=reduced?.8:mouth.width;let hash=Array.from(String(id)).reduce((n,c)=>(n*31+c.charCodeAt(0))>>>0,7);let blink=blinkEnvelope(t,hash,reduced);this.states.set(id,s);return {mood,expression:s.expression,mouth:s.open,mouthWidth:s.width,teeth:reduced?0:mouth.teeth??0,blink,attention:clamp(attention,0,1),speaking:!reduced&&s.open>0,...expressionChannels(s.expression,attention)}}
}
