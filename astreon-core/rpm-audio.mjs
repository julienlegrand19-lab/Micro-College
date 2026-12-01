/* RPM adapter: shared sound event vocabulary from audio/generate_sfx.py
   and audio/sound_catalog.json. Browser synthesis is a distinct approximation. */
export const soundSpec=Object.freeze({
 'pas.pierre':{duration:.48,lo:100,hi:3000,decay:.045,body:.30,gainDb:-22},
 'jeu.validation':{notes:[523.25,659.25,783.99],gainDb:-20},
 'jeu.erreur':{notes:[392,329.63],gainDb:-20},
 'jeu.objet':{notes:[659.25,880],gainDb:-20},
 'jeu.menu':{notes:[440],gainDb:-20}
});
export function contacts(a,b){
 if(!Number.isFinite(a)||!Number.isFinite(b)||b<a||b-a>4)return [];
 const events=[];
 for(const offset of [0,.5])for(let n=Math.floor(a+offset)+1;n<=Math.floor(b+offset);n++)events.push({phase:n-offset,foot:offset===0?0:1,category:'pas.pierre'});
 return events.sort((x,y)=>x.phase-y.phase);
}
export function audioPlan(category,variant=0,dialogue=false){
 const spec=soundSpec[category];if(!spec)throw Error('Unknown sound');
 const gain=10**((spec.gainDb-(dialogue?8:0))/20);
 if(category==='pas.pierre')return {...spec,gain,frequency:75+((variant*17)%51)};
 return {...spec,gain,notes:spec.notes.map(n=>n*2**((variant%3)/24))};
}
export function createAudio(){
 let ctx=null,master=null,enabled=false,variant=0;
 async function toggle(){
  if(enabled){enabled=false;master.gain.setTargetAtTime(0,ctx.currentTime,.025);return false;}
  const AC=globalThis.AudioContext||globalThis.webkitAudioContext;if(!AC)throw Error('Audio indisponible');
  if(!ctx){ctx=new AC();master=ctx.createGain();master.gain.value=0;master.connect(ctx.destination);}
  await ctx.resume();enabled=true;master.gain.setTargetAtTime(1,ctx.currentTime,.025);return true;
 }
 function play(category,dialogue=false){
  if(!enabled||ctx.state!=='running')return;
  const p=audioPlan(category,variant++%4,dialogue),now=ctx.currentTime;
  function tone(f,start,duration,amplitude,decay){
   const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=f;g.gain.setValueAtTime(0,start);g.gain.linearRampToValueAtTime(amplitude,start+.008);g.gain.exponentialRampToValueAtTime(.00001,start+duration);o.connect(g);g.connect(master);o.start(start);o.stop(start+duration+.01);
  }
  if(category==='pas.pierre'){
   const n=Math.floor(ctx.sampleRate*p.duration),buf=ctx.createBuffer(1,n,ctx.sampleRate),data=buf.getChannelData(0);let seed=1234567+variant*997;
   for(let i=0;i<n;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const t=i/ctx.sampleRate;data[i]=(seed/2147483648-1)*Math.exp(-t/p.decay)*(1-Math.exp(-t/.008));}
   const src=ctx.createBufferSource(),bp=ctx.createBiquadFilter(),g=ctx.createGain();src.buffer=buf;bp.type='bandpass';bp.frequency.value=Math.sqrt(p.lo*p.hi);bp.Q.value=.7;g.gain.value=p.gain*.65;src.connect(bp);bp.connect(g);g.connect(master);src.start(now);tone(p.frequency,now,.16,p.gain*p.body,.045);
  }else p.notes.forEach((f,i)=>tone(f,now+i*.115,.33,p.gain*.35,.12));
 }
 return {toggle,play};
}
