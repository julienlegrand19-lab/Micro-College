// Explicit local-only French narration. Boundaries are word events, not phonemes.
export function localFrenchVoices(voices){
 return Array.from(voices??[]).filter(v=>v.localService===true&&/^fr(?:-|_|$)/i.test(v.lang??'')).sort((a,b)=>Number(/^fr[-_]FR$/i.test(b.lang))-Number(/^fr[-_]FR$/i.test(a.lang))||String(a.name).localeCompare(String(b.name),'fr'));
}
export function wordShape(text,index,length){
 const word=String(text).slice(index,length>0?index+length:undefined).match(/^[\p{L}\p{M}]+/u)?.[0]??'';
 if(!word)return {open:0,width:1};
 const normalized=word.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'');
 if(/^[bmp]/.test(normalized))return {open:.1,width:.85};
 if(/ou|[ou]/.test(normalized))return {open:.65,width:.68};
 if(/[ae]/.test(normalized))return {open:.8,width:1.15};
 return {open:.35,width:1};
}
export function createLocalVoice({synth,Utterance,onState=()=>{},onShape=()=>{}}){
 let active=null,serial=0;
 const choices=()=>localFrenchVoices(synth?.getVoices?.());
 function stop(){serial++;const was=active;active=null;if(was){was.onstart=was.onboundary=was.onend=was.onerror=null;try{synth.cancel();}catch{}onShape(null);onState('idle');}}
 function play(line){
  stop();const voices=choices();if(!Utterance||!voices.length){onState('unavailable');return false;}
  const token=++serial,voice=voices[line.speaker==='guest'&&voices.length>1?1:0];
  const u=new Utterance(String(line.text));active=u;u.voice=voice;u.lang=voice.lang;u.rate=.94;u.pitch=1;u.volume=.85;
  const valid=()=>token===serial&&active===u;
  u.onstart=()=>{if(valid())onState('speaking');};
  u.onboundary=e=>{if(valid()&&(e.name==='word'||!e.name)&&Number.isInteger(e.charIndex)&&e.charIndex>=0&&e.charIndex<u.text.length)onShape({speaker:line.speaker,...wordShape(u.text,e.charIndex,e.charLength),index:e.charIndex});};
  const finish=status=>{if(!valid())return;active=null;onShape(null);onState(status);};
  u.onend=()=>finish('idle');u.onerror=()=>finish('error');
  onState('starting');try{synth.speak(u);}catch{finish('error');return false;}return true;
 }
 return {choices,play,stop,playing:()=>active!==null};
}
