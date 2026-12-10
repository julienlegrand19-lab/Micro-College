// V85 — original, deterministic procedural sound. No recordings or remote dependencies.
const TAU=2*Math.PI;
const profiles={
 bat:{seed:715,wind:.046,water:.083,hum:.012,notes:[[1,196],[4,293.665],[8,246.942],[13,220],[17,293.665],[21,196]],bird:true},
 leo:{seed:182,wind:.018,water:.012,hum:.021,notes:[[2,261.626],[6,329.628],[10,392],[14,293.665],[19,349.228],[22,261.626]],bird:false},
 cuisine:{seed:301,wind:.012,water:.024,hum:.008,notes:[[1,261.626],[5,329.628],[9,392],[14,349.228],[19,293.665]],bird:false},
 robots:{seed:302,wind:.02,water:.009,hum:.024,notes:[[2,146.832],[5,220],[9,293.665],[15,196],[21,146.832]],bird:false},
 abyssia:{seed:303,wind:.06,water:.072,hum:.019,notes:[[2,110],[8,164.814],[14,146.832],[20,110]],bird:false},
 enquetes:{seed:304,wind:.014,water:.012,hum:.01,notes:[[3,196],[7,233.082],[12,261.626],[18,220]],bird:false},
 andromede:{seed:305,wind:.025,water:.008,hum:.027,notes:[[1,130.813],[7,196],[13,293.665],[19,261.626]],bird:false},
 city:{seed:306,wind:.031,water:.017,hum:.012,notes:[[2,220],[6,261.626],[12,329.628],[18,293.665]],bird:true},
 hasards:{seed:307,wind:.013,water:.009,hum:.008,notes:[[1,349.228],[4,440],[8,523.251],[13,392],[18,440],[21,349.228]],bird:false},
 miroirs:{seed:308,wind:.01,water:.006,hum:.014,notes:[[2,293.665],[8,440],[14,349.228],[20,293.665]],bird:false},
 solides:{seed:309,wind:.018,water:.009,hum:.016,notes:[[1,196],[6,261.626],[12,293.665],[18,220]],bird:false}
};
// QP11.1: original low-level acoustic textures, independent of the musical bed.
// Every event has a smooth attack/release; no impulse, voice or external recording.
const textures=Object.freeze({
 cuisine:{name:'simmer',period:3.2,duration:1.6,frequency:340},
 robots:{name:'servo',period:4.2,duration:.65,frequency:180},
 abyssia:{name:'bubbles',period:3.6,duration:.95,frequency:115},
 enquetes:{name:'paper',period:5.2,duration:.65,frequency:240},
 andromede:{name:'telemetry',period:4.7,duration:.8,frequency:510},
 city:{name:'leaves',period:4.4,duration:1.8,frequency:320},
 hasards:{name:'chime',period:5.6,duration:1.2,frequency:660},
 miroirs:{name:'glass',period:6.1,duration:1.45,frequency:440},
 solides:{name:'workshop',period:4.9,duration:.8,frequency:145}
});
export function ambienceTexture(world,t,slow=0,fast=0){
 const p=Object.hasOwn(textures,world)?textures[world]:null;
 if(!p||!Number.isFinite(t)||t<0)return 0;
 const u=t%p.period;if(u>=p.duration)return 0;
 const e=Math.sin(Math.PI*u/p.duration)**2,f=p.frequency;
 const tone=(hz)=>Math.sin(TAU*hz*u);
 let v=0;
 switch(p.name){
  case 'simmer':v=(fast-slow)*.65+tone(f)*.08;break;
  case 'servo':v=.45*Math.sin(TAU*(f*u+90*u*u))+.18*tone(2*f);break;
  case 'bubbles':v=.48*Math.sin(TAU*(f*u+180*u*u));break;
  case 'paper':v=(fast-slow)*(.55+.35*Math.sin(TAU*7*u));break;
  case 'telemetry':v=.35*tone(f)+.16*tone(1.5*f);break;
  case 'leaves':v=(fast-slow)*(.5+.4*Math.sin(TAU*2*u));break;
  case 'chime':v=.36*tone(f)+.13*tone(2.01*f);break;
  case 'glass':v=.3*tone(f)+.2*tone(2.76*f);break;
  case 'workshop':v=.37*tone(f)+.12*tone(2.4*f);break;
 }
 return .018*e*Math.max(-1,Math.min(1,v));
}
export function renderAmbience(world,rate=22050){
 const p=Object.hasOwn(profiles,world)?profiles[world]:null;if(!p||!Number.isInteger(rate)||rate<8000||rate>48000)throw Error('Profil sonore invalide');
 const duration=24,n=rate*duration,out=new Float32Array(n);let seed=p.seed,slow=0,fast=0;
 const noise=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2147483648-1;};
 for(let i=0;i<n;i++){
  const t=i/rate,x=noise();slow+=.008*(x-slow);fast+=.12*(x-fast);
  const edge=Math.min(1,t/.35,(duration-t)/.35),fade=Math.sin(Math.PI/2*edge)**2;
  const wind=p.wind*slow*3*(.65+.35*Math.sin(TAU*t/8));
  const water=p.water*(fast-slow)*1.25*(.72+.28*Math.sin(TAU*t/6));
  const hum=p.hum*Math.sin(TAU*(world==='bat'?98:130.5)*t)*(.6+.4*Math.sin(TAU*t/12));
  let music=0;for(const [at,f] of p.notes){const u=t-at;if(u>=0&&u<1.6){const env=Math.min(1,u/.035)*Math.exp(-u*(world==='bat'?3.8:3.1))*Math.min(1,(1.6-u)/.2);music+=.032*env*(Math.sin(TAU*f*u)+.18*Math.sin(TAU*f*2*u)+.07*Math.sin(TAU*f*3*u));}}
  let birds=0;if(p.bird){for(const at of [3.1,11.8,19.5]){const u=t-at;if(u>=0&&u<.21)birds+=.019*Math.sin(Math.PI*u/.21)**2*Math.sin(TAU*(1100*u+1400*u*u));}}
  const hearth=world==='leo'?.024*Math.max(0,fast-.22):0;
  out[i]=(wind+water+hum+music+birds+hearth+ambienceTexture(world,t,slow,fast))*fade;
 }out[0]=out[n-1]=0;return out;
}
// QP11.2: short, quiet, original cues for actual accepted manipulations.
// Preserve the old public renderCue(kind,rate) behavior for other games.
const interactionProfiles=Object.freeze({
 cuisine:[330,1.3],robots:[180,2.1],abyssia:[140,.7],enquetes:[280,1.1],
 andromede:[520,1.5],city:[220,.9],hasards:[440,1.8],miroirs:[390,2.7],solides:[160,.8]
});
const actionSounds=Object.freeze({
 weigh:'place',reserve:'collect',toggle:'place',draw:'draw',append:'place',run:'run',
 move:'move',collect:'collect',setCoefficient:'place',setExponent:'place',
 coefficient:'place',exponent:'place',plot:'place',size:'place',point:'place',
 baseSize:'place',layer:'build'
});
export function interactionCue(type){return Object.hasOwn(actionSounds,type)?actionSounds[type]:null;}
export function renderInteraction(kind,world,rate=22050){
 const profile=Object.hasOwn(interactionProfiles,world)?interactionProfiles[world]:null;
 const shapes={place:[.18,1,1.15],collect:[.28,1,1.75],draw:[.23,1.3,.8],
  run:[.32,.8,1.8],move:[.20,1.2,.7],build:[.24,1,.65],gate:[.32,.65,1.3]};
 const shape=Object.hasOwn(shapes,kind)?shapes[kind]:null;
 if(!profile||!shape)return null;
 if(!Number.isInteger(rate)||rate<8000||rate>48000)throw Error('Fréquence invalide');
 const [base,harmonic]=profile,[duration,start,end]=shape,n=Math.ceil(rate*duration),out=new Float32Array(n);
 for(let i=0;i<n;i++){
  const t=i/rate,u=t/duration,e=Math.sin(Math.PI*u)**2;
  const phase=TAU*base*(start*t+(end-start)*t*t/(2*duration));
  const body=.65*Math.sin(phase)+.23*Math.sin(phase*harmonic);
  const texture=world==='robots'||world==='solides'?.12*Math.sin(phase*3.17):0;
  out[i]=.055*e*(body+texture);
 }
 out[0]=out[n-1]=0;return out;
}
// QP11.3: nine original miniature victory themes, with distinct melodic contours,
// tempo and synthetic instrument spectra. No borrowed melodies or recordings.
const victoryThemes=Object.freeze({
 cuisine:{notes:[60,64,67,69,72],step:.24,timbre:[1,.24,.08],tail:.65},
 robots:{notes:[48,55,60,62,67],step:.20,timbre:[1,.35,.17],tail:.48},
 abyssia:{notes:[53,60,65,69],step:.31,timbre:[1,.10,.03],tail:.72},
 enquetes:{notes:[57,60,64,62,69],step:.23,timbre:[1,.18,.12],tail:.56},
 andromede:{notes:[48,60,67,71,76],step:.27,timbre:[1,.16,.05],tail:.75},
 city:{notes:[55,59,62,67,71],step:.24,timbre:[1,.28,.05],tail:.6},
 hasards:{notes:[65,69,72,74,77,81],step:.17,timbre:[1,.32,.13],tail:.48},
 miroirs:{notes:[62,69,74,78],step:.32,timbre:[1,.12,.25],tail:.76},
 solides:{notes:[48,52,55,60,64],step:.26,timbre:[1,.30,.09],tail:.65}
});
export function renderVictory(world,rate=22050){
 const p=Object.hasOwn(victoryThemes,world)?victoryThemes[world]:null;
 if(!p)return null;
 if(!Number.isInteger(rate)||rate<8000||rate>48000)throw Error('Fréquence invalide');
 const last=(p.notes.length-1)*p.step,length=last+p.tail,n=Math.ceil(length*rate),out=new Float32Array(n);
 const hz=m=>440*2**((m-69)/12);
 for(const [j,note] of p.notes.entries()){
  const start=j*p.step,duration=j===p.notes.length-1?p.tail:Math.min(p.tail,p.step*1.65),f=hz(note);
  for(let i=Math.ceil(start*rate);i<Math.min(n,Math.ceil((start+duration)*rate));i++){
   const t=i/rate-start,env=Math.min(1,t/.025)*Math.exp(-t*3)*Math.min(1,(duration-t)/.10);
   let tone=0;for(const [k,a] of p.timbre.entries())tone+=a*Math.sin(TAU*f*(k+1)*t);
   // A soft final lower octave gives the cadence a sense of resolution.
   if(j===p.notes.length-1)tone+=.25*Math.sin(TAU*f*.5*t);
   out[i]+=.043*env*tone;
  }
 }
 out[0]=out[n-1]=0;return out;
}
export function renderCue(kind,rate=22050){
 const tones={place:[392,523.251],success:[392,493.883,587.33,783.991],turn:[293.665,392],hint:[440]};
 const fs=tones[kind];if(!fs)throw Error('Signal inconnu');const length=.19*fs.length+.22,n=Math.ceil(length*rate),out=new Float32Array(n);
 for(let i=0;i<n;i++){const t=i/rate;let sum=0;for(const [j,f] of fs.entries()){const u=t-j*.19;if(u>=0&&u<.37){const env=Math.min(1,u/.018)*Math.exp(-u*12)*Math.min(1,(.37-u)/.04);sum+=.085*env*(Math.sin(TAU*f*u)+.22*Math.sin(TAU*2*f*u));}}out[i]=sum;}out[0]=out[n-1]=0;return out;
}
// QP11.4: independent buses, voice ducking and victory priority.
export function mixLevels(speaking=false,victory=false){
 return {ambience:speaking?.22:victory?.35:1,effects:speaking?.28:victory?.18:1,victory:speaking?.35:1};
}
export function makeSound(world,{Context=globalThis.AudioContext||globalThis.webkitAudioContext,onState=()=>{}}={}){
 let ctx=null,master=null,buses=null,loop=null,enabled=false,volume=.35,epoch=0,closed=false,cache=null,speaking=false;
 const cues=new Set();let victory=null;
 const emit=()=>onState(enabled);
 function applyMix(){
  if(!buses||!ctx)return;
  const levels=mixLevels(speaking,!!victory);
  for(const key of Object.keys(levels)){const gain=buses[key].gain;gain.cancelScheduledValues(ctx.currentTime);gain.setTargetAtTime(levels[key],ctx.currentTime,.065);}
 }
 function removeCue(s){
  cues.delete(s);if(victory===s){victory=null;applyMix();}
  try{s.disconnect();}catch{}
 }
 function cancelCue(s){s.onended=null;try{s.stop();}catch{}removeCue(s);}
 function stop(){
  epoch++;enabled=false;if(loop){try{loop.stop();loop.disconnect();}catch{}loop=null;}
  for(const s of [...cues])cancelCue(s);victory=null;
  if(master&&ctx){master.gain.cancelScheduledValues(ctx.currentTime);master.gain.setValueAtTime(0,ctx.currentTime);}emit();
 }
 function buffer(samples){const b=ctx.createBuffer(1,samples.length,22050);b.copyToChannel(samples,0);return b;}
 async function start(){
  if(!Context||closed)return false;const ticket=++epoch;
  try{
   if(!ctx){ctx=new Context();master=ctx.createGain();master.gain.value=0;master.connect(ctx.destination);
    buses={};const levels=mixLevels(speaking,false);for(const key of Object.keys(levels)){const node=ctx.createGain();node.gain.value=levels[key];node.connect(master);buses[key]=node;}}
   await ctx.resume();if(ticket!==epoch||closed)return false;if(ctx.state!=='running')throw Error('Son indisponible');
   if(!cache)cache=buffer(renderAmbience(world));if(loop){try{loop.stop();loop.disconnect();}catch{}}
   loop=ctx.createBufferSource();loop.buffer=cache;loop.loop=true;loop.connect(buses.ambience);
   master.gain.cancelScheduledValues(ctx.currentTime);master.gain.setValueAtTime(0,ctx.currentTime);master.gain.linearRampToValueAtTime(volume,ctx.currentTime+.18);applyMix();loop.start();enabled=true;emit();return true;
  }catch{if(ticket===epoch)stop();return false;}
 }
 function cue(kind){
  if(!enabled||!ctx||ctx.state!=='running')return false;
  const success=kind==='success';
  if(!success&&(victory||speaking||cues.size>=3))return false;
  let s=null;
  try{
   const samples=(success?renderVictory(world):renderInteraction(kind,world))||renderCue(kind);
   if(success)for(const active of [...cues])cancelCue(active);
   s=ctx.createBufferSource();s.buffer=buffer(samples);s.connect(success?buses.victory:buses.effects);
   cues.add(s);if(success){victory=s;applyMix();}
   s.onended=()=>removeCue(s);s.start();return true;
  }catch{if(s)cancelCue(s);return false;}
 }
 return {start,stop,cue,enabled:()=>enabled,available:!!Context,setSpeaking(v){speaking=!!v;applyMix();},setVolume(v){if(!Number.isFinite(v))return;volume=Math.min(.65,Math.max(0,v));if(enabled&&ctx){master.gain.cancelScheduledValues(ctx.currentTime);master.gain.setTargetAtTime(volume,ctx.currentTime,.04);}},async close(){stop();closed=true;if(ctx){try{await ctx.close();}catch{}}}};
}
