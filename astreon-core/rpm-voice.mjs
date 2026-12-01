/* Text-based French viseme approximation for browser speech.
 * Inspired by the film's protected consonant closures, not its audio alignment.
 * No recording, remote TTS, or external dependencies. */
export const REST=Object.freeze({open:0,width:1,round:0});
export function spokenText(text){return String(text).replace(/²/g,' au carré').replace(/\+/g,' plus ').replace(/=/g,' égale ').replace(/\b(AB|AC|BC|ABC)\b/g,s=>s.split('').join(' '));}
export function compileMouth(text){
 const tokens=spokenText(text).toLowerCase().match(/eau|ou|oi|au|eu|ch|[a-zàâäéèêëîïôöùûüçœæ]|[,.!?;:]|\s+/gu)||[];
 let time=0;const segments=[];
 for(const token of tokens){
  let duration=.085,shape=REST;
  if(/^\s+$/.test(token)){duration=.045;}
  else if(/^[,.!?;:]$/.test(token)){duration=.17;}
  else if(/^[pbm]$/.test(token)){duration=.075;}
  else if(/^(ou|eau|au|eu|o|ô|ö|u|ù|û|ü|œ|w|oi)$/.test(token)){duration=.12;shape={open:.52,width:.65,round:1};}
  else if(/^[iîïyéèêëe]$/.test(token)){duration=.105;shape={open:.28,width:1.27,round:0};}
  else if(/^[aàâäæ]$/.test(token)){duration=.13;shape={open:.86,width:1,round:0};}
  else if(/^[fv]$/.test(token)){shape={open:.12,width:1.1,round:0};}
  else {shape={open:.22,width:1,round:0};}
  segments.push({start:time,end:time+duration,shape});time+=duration;
 }
 return {segments,duration:time+.12};
}
const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
export function mouthAt(plan,seconds,duration=plan.duration){
 if(!Number.isFinite(seconds)||!Number.isFinite(duration)||duration<=0||seconds<0||seconds>=duration)return REST;
 const t=seconds*plan.duration/duration,seg=plan.segments.find(s=>t>=s.start&&t<s.end);
 if(!seg||seg.shape===REST)return REST;
 const q=smooth((t-seg.start)/.026)*smooth((seg.end-t)/.026);
 return {open:seg.shape.open*q,width:1+(seg.shape.width-1)*q,round:seg.shape.round*q};
}
export function selectFrenchVoices(voices){return voices.filter(v=>v.localService===true&&String(v.lang).toLowerCase().replace('_','-')==='fr-fr');}
export function createVoice(onStatus=()=>{},engine=globalThis.speechSynthesis,Utterance=globalThis.SpeechSynthesisUtterance){
 let enabled=false,serial=0,current=null;
 const voices=()=>selectFrenchVoices(engine?.getVoices?.()||[]);
 function stop(){serial++;current=null;engine?.cancel?.();}
 function toggle(){
  if(enabled){enabled=false;stop();onStatus('Voix coupées');return false;}
  if(!engine||!Utterance||!voices().length){onStatus('Aucune voix locale fr-FR disponible');return false;}
  enabled=true;onStatus('Voix françaises locales activées');return true;
 }
 function speak(actor,text){
  stop();
  if(!enabled)return false;
  const list=voices();if(!list.length){enabled=false;onStatus('Voix locale indisponible');return false;}
  const index={huile:1,pain:0,nikos:2,leon:3,daphne:1,maitre:0}[actor]??0;
  const u=new Utterance(spokenText(text)),id=serial;
  u.voice=list[index%list.length];u.lang='fr-FR';u.rate=actor==='maitre'?.9:.98;u.pitch=actor==='maitre'?.86:actor==='daphne'?1.09:actor==='nikos'?1.05:1;
  current={actor,plan:compileMouth(text),started:false,elapsed:0,waiting:0};
  u.onstart=()=>{if(serial===id&&current){current.started=true;current.elapsed=0;}};
  u.onboundary=e=>{if(serial===id&&current&&Number.isFinite(e.elapsedTime)&&e.elapsedTime>=0)current.elapsed=Math.max(current.elapsed,e.elapsedTime);};
  u.onend=()=>{if(serial===id)current=null;};u.onerror=()=>{if(serial===id){current=null;onStatus('Lecture vocale interrompue ; texte conservé');}};
  try{engine.speak(u);}catch(e){current=null;onStatus('Lecture vocale indisponible');return false;}
  return true;
 }
 function tick(dt){if(!current||!Number.isFinite(dt)||dt<0)return;current.waiting+=dt;if(current.started)current.elapsed+=dt;if((!current.started&&current.waiting>4)||current.waiting>Math.max(20,current.plan.duration*3+5)){stop();onStatus('Lecture vocale arrêtée : délai dépassé. Texte conservé.');}}
 function sample(actor){return current?.started&&current.actor===actor?mouthAt(current.plan,current.elapsed):REST;}
 return {toggle,speak,stop,tick,sample,active:()=>!!current,enabled:()=>enabled};
}
