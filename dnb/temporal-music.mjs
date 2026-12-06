/* V0.12 Original motifs composed for Astréon RPM; synthesized locally. */
import {surfaces} from './spatial-audio.mjs';
export const themes={
 market:{bpm:92,notes:[62,65,69,67,65,62,60,62,57,60,62,65,64,62,60,57],bass:[50,48,53,45],wave:'triangle'},
 house:{bpm:72,notes:[60,64,67,64,62,65,69,65,60,64,67,72,69,67,64,62],bass:[48,50,48,45],wave:'sine'},
 forge:{bpm:100,notes:[50,57,62,57,53,60,65,60,55,62,67,62,57,64,69,64],bass:[38,41,43,45],wave:'triangle'},
 dungeon:{bpm:68,notes:[50,53,57,53,49,53,56,53,50,55,57,55,48,51,55,51],bass:[38,37,38,36],wave:'sine'},
 secret:{bpm:64,notes:[65,69,72,76,67,71,74,79,65,69,72,69,64,67,71,67],bass:[53,55,53,52],wave:'sine'},
 desert:{bpm:86,notes:[62,63,66,67,69,70,69,67,66,63,62,66,67,66,63,62],bass:[50,50,55,50],wave:'triangle'},
 boss:{bpm:112,notes:[50,50,53,57,49,49,52,55,50,53,57,60,49,52,55,57],bass:[38,37,38,37],wave:'triangle'}
};
Object.assign(themes,{
 alexandria:{bpm:66,notes:[69,72,76,79,76,72,67,71,74,78,74,71,65,69,72,76],bass:[45,43,47,41],wave:'sine'},
 baghdad:{bpm:94,notes:[60,61,64,67,68,67,64,61,62,65,67,69,67,64,61,60],bass:[48,43,50,48],wave:'triangle'},
 pisa:{bpm:104,notes:[65,69,72,69,67,71,74,71,69,72,76,72,67,65,64,65],bass:[41,43,45,48],wave:'triangle'},
 euclid:{bpm:78,notes:[62,66,69,74,69,66,64,67,71,76,71,67,62,69,66,62],bass:[50,52,55,50],wave:'sine'},
 'thales-temple':{bpm:62,notes:[50,53,56,57,56,53,50,48,50,52,55,57,55,52,49,50],bass:[38,38,43,38],wave:'sine'},
 'alexandria-temple':{bpm:58,notes:[69,76,81,76,67,74,79,74,65,72,77,72,64,71,76,71],bass:[45,43,41,40],wave:'sine'},
 'baghdad-temple':{bpm:70,notes:[60,64,67,64,61,65,68,65,62,65,69,65,60,64,67,60],bass:[48,49,50,48],wave:'triangle'},
 'pisa-temple':{bpm:76,notes:[57,60,64,60,55,59,62,59,53,57,60,57,55,60,64,60],bass:[45,43,41,43],wave:'triangle'},
 'euclid-temple':{bpm:72,notes:[62,65,69,74,65,69,74,77,64,67,71,76,62,65,69,62],bass:[50,53,52,50],wave:'sine'},
 vesper:{bpm:88,notes:[49,52,55,61,50,53,56,62,48,51,55,60,49,52,55,49],bass:[37,38,36,37],wave:'triangle'}
});
export const soundscapes={market:[780,.10,0],desert:[450,.12,0],alexandria:[340,.10,0],baghdad:[650,.07,0],pisa:[520,.09,0],euclid:[600,.06,0],house:[320,.04,.12],forge:[920,.06,.10],secret:[190,.05,.35],dungeon:[230,.07,.27],boss:[180,.06,.24],vesper:[160,.07,.32],'thales-temple':[260,.08,.28],'alexandria-temple':[180,.05,.35],'baghdad-temple':[320,.06,.24],'pisa-temple':[240,.06,.30],'euclid-temple':[200,.05,.34]};
export const effects={success:[67,72,76],treasure:[60,64,67,72,79],error:[48,45],shield:[57,64],strike:[48,55,43],dash:[72,64,57],portal:[48,55,60,67],step:[43],ward:[55,62,69],pulse:[52,64,76,81]};
// Original expedition motifs: distinct contours, tempi and acoustic spaces.
for(const [id,bpm,notes,bass,wave,ambience,success] of [["rpm-signs",108,[50,57,60,65,57,60,67,65,53,60,65,68,55,62,67,62],[38,41,43,38],"triangle",[670,0.045,0.1],[60,67,72]],["rpm-pythagore",88,[60,64,67,72,67,64,62,65,64,67,71,74,72,67,64,60],[48,50,52,48],"triangle",[430,0.055,0.13],[55,60,67,72]],["rpm-thales",76,[62,69,74,76,74,69,65,69,64,71,76,77,76,71,67,62],[50,53,52,55],"sine",[340,0.06,0.24],[62,69,74]],["rpm-space",64,[57,64,69,76,71,76,79,83,74,79,81,86,76,71,69,64],[33,35,38,40],"sine",[175,0.042,0.32],[64,76,83]],["rpm-sea",102,[55,60,64,67,64,60,57,62,59,62,67,71,69,67,62,55],[43,45,47,43],"triangle",[620,0.11,0.08],[55,59,62,67]],["rpm-code",116,[48,60,55,63,50,62,57,65,51,63,58,66,50,62,55,60],[36,38,39,36],"triangle",[230,0.035,0.06],[60,72,67,79]],["rpm-nil",84,[62,65,66,69,67,65,62,60,62,66,69,74,70,69,66,62],[38,43,41,38],"triangle",[550,0.075,0.09],[62,66,69]],["rpm-tomb",57,[45,52,57,60,56,60,64,60,48,55,60,63,59,63,66,57],[33,32,36,35],"sine",[150,0.045,0.38],[57,64,69,76]],["rpm-alchemy",79,[57,60,64,71,69,64,60,64,58,62,65,72,71,67,62,57],[45,43,46,45],"sine",[390,0.045,0.22],[60,64,71,76]],["rpm-cauldron",71,[60,67,72,76,65,72,77,81,64,71,76,79,67,74,79,84],[48,53,52,55],"sine",[240,0.06,0.28],[64,72,79,84]]]){themes[id]={bpm,notes,bass,wave};soundscapes[id]=ambience;effects[id+'-success']=success;}
Object.assign(effects,{dock:[60,67,79],grounded:[48,43],anchor:[55,48],splash:[52,47],gate:[55,62,74],mix:[60,67,76]});
export const hz=n=>440*Math.pow(2,(n-69)/12);
export function score(zone){return themes[zone]||themes.market}
export function eventAt(zone,index){const a=score(zone);let step=((index%a.notes.length)+a.notes.length)%a.notes.length;return {note:a.notes[step],bass:step%4===0?a.bass[Math.floor(step/4)%a.bass.length]:null,interval:60/a.bpm/2,wave:a.wave}}
export class Music{
 constructor(){this.ctx=null;this.master=null;this.musicBus=null;this.fxBus=null;this.wet=null;this.ambience=null;this.active=false;this.zone='market';this.timer=null;this.step=0;this.next=0;this.volume=.22;this.ducked=false;this.voices=new Set();this.steps=new Set();this.stepSeed=843;this.generation=0}
 async start(zone){let token=++this.generation;this.active=true;try{const AC=globalThis.AudioContext||globalThis.webkitAudioContext;if(!AC){this.active=false;return false}if(!this.ctx){this.ctx=new AC();this.master=this.ctx.createGain();this.master.gain.value=0;this.master.connect(this.ctx.destination);this.musicBus=this.ctx.createGain();this.fxBus=this.ctx.createGain();this.musicBus.connect(this.master);this.fxBus.connect(this.master);let c=this.ctx,imp=c.createBuffer(1,Math.floor(c.sampleRate*.65),c.sampleRate),d=imp.getChannelData(0),seed=91;for(let i=0;i<d.length;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;d[i]=(seed/4294967296*2-1)*Math.pow(1-i/d.length,3)*.35}let reverb=c.createConvolver();reverb.buffer=imp;this.wet=c.createGain();this.wet.gain.value=0;this.musicBus.connect(reverb);this.fxBus.connect(reverb);reverb.connect(this.wet).connect(this.master)}await this.ctx.resume();if(!this.active||token!==this.generation)return false;this.setZone(zone,true);this.applyVolume();return true}catch{this.stop();return false}}
 setVolume(v){this.volume=Math.max(0,Math.min(1,Number(v)||0));this.applyVolume()}
 duck(on){this.ducked=!!on;this.applyVolume()}
 applyVolume(){if(this.master){let t=this.ctx.currentTime;this.master.gain.setTargetAtTime(this.active?this.volume:0,t,.04);this.musicBus.gain.setTargetAtTime(this.ducked?.24:1,t,.08);this.fxBus.gain.setTargetAtTime(this.ducked?.65:1,t,.08);if(this.ambience)this.ambience.g.gain.setTargetAtTime(this.ambience.level*(this.ducked?.24:1),t,.08)}}
 note(n,time,duration,amp,wave='triangle',fx=false,pan=0){if(!this.ctx||!this.active)return;let c=this.ctx,o=c.createOscillator(),g=c.createGain();o.type=wave;o.frequency.value=hz(n);g.gain.setValueAtTime(.0001,time);g.gain.linearRampToValueAtTime(amp,time+.025);g.gain.exponentialRampToValueAtTime(.0001,time+duration);let p=null;o.connect(g);if(fx&&typeof c.createStereoPanner==='function'){p=c.createStereoPanner();p.pan.value=Math.max(-.85,Math.min(.85,pan));g.connect(p).connect(this.fxBus)}else g.connect(fx?this.fxBus:this.musicBus);let voice={o,g,p};this.voices.add(voice);o.onended=()=>{this.voices.delete(voice);try{o.disconnect();g.disconnect();p?.disconnect()}catch{}};o.start(time);o.stop(time+duration+.01)}
 clearVoices(){for(let v of this.voices){try{v.o.stop();v.o.disconnect();v.g.disconnect();v.p?.disconnect()}catch{}}this.voices.clear()}
 setZone(zone,force=false){if(!this.active||!this.ctx)return;if(!force&&zone===this.zone)return;this.zone=zone;this.step=0;this.clearVoices();this.clearSteps();this.setAmbience(zone);this.next=this.ctx.currentTime+.06;if(this.timer!==null)clearInterval(this.timer);this.timer=setInterval(()=>this.schedule(),70);this.schedule()}
 schedule(){if(!this.active||!this.ctx)return;if(this.ctx.state!=='running')return;let now=this.ctx.currentTime;if(this.next<now-.2)this.next=now+.04;while(this.next<now+.17){let a=eventAt(this.zone,this.step++);this.note(a.note,this.next,a.interval*.86,.10,a.wave);if(a.bass!==null)this.note(a.bass,this.next,a.interval*3.1,.08,'sine');this.next+=a.interval}}
 fx(name,options={}){if(!this.active||!this.ctx||this.ctx.state!=='running')return;let list=effects[name]||effects.success,now=this.ctx.currentTime+.015,pan=Number.isFinite(options.pan)?options.pan:0,gain=Number.isFinite(options.gain)?Math.max(0,Math.min(1,options.gain)):1;list.forEach((n,i)=>this.note(n,now+i*.09,.16,(name==='step'?.025:.18)*Math.max(.001,gain),name==='step'?'triangle':'sine',true,pan))}
 footstep(surface='stone',pan=0,gain=1){
  const c=this.ctx;if(!this.active||!c||c.state!=='running'||this.ducked||!this.volume||this.steps.size>=4)return;
  const spec=surfaces[surface]||surfaces.stone,duration=spec.duration,now=c.currentTime+.01;
  const b=c.createBuffer(1,Math.ceil(c.sampleRate*duration),c.sampleRate),d=b.getChannelData(0);
  let seed=this.stepSeed,last=0;
  for(let i=0;i<d.length;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;last=last*.33+(seed/4294967296*2-1)*.67;d[i]=last*(1-i/d.length)**1.5;}
  this.stepSeed=seed;const src=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain(),p=typeof c.createStereoPanner==='function'?c.createStereoPanner():null;
  src.buffer=b;f.type=spec.filter;f.frequency.value=spec.frequency;f.Q.value=.7;
  g.gain.value=spec.level*(Number.isFinite(gain)?Math.max(0,Math.min(1,gain)):0);
  src.connect(f).connect(g);
  if(p){p.pan.value=Number.isFinite(pan)?Math.max(-.85,Math.min(.85,pan)):0;g.connect(p).connect(this.fxBus)}else g.connect(this.fxBus);
  const v={src,f,g,p};this.steps.add(v);src.onended=()=>{this.steps.delete(v);try{src.disconnect();f.disconnect();g.disconnect();p?.disconnect()}catch{}};
  src.start(now);src.stop(now+duration+.01);
 }
 clearSteps(){for(const v of this.steps){try{v.src.stop();v.src.disconnect();v.f.disconnect();v.g.disconnect();v.p?.disconnect()}catch{}}this.steps.clear();}
 setAmbience(zone){this.clearAmbience();let c=this.ctx,[frequency,level,wet]=soundscapes[zone]||soundscapes.market;this.wet.gain.setTargetAtTime(wet,c.currentTime,.12);let b=c.createBuffer(1,c.sampleRate*3,c.sampleRate),d=b.getChannelData(0),seed=1831,last=0;for(let i=0;i<d.length;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;last=last*.94+(seed/4294967296*2-1)*.06;d[i]=last*Math.sin(Math.PI*i/(d.length-1))**.3}let src=c.createBufferSource(),filter=c.createBiquadFilter(),g=c.createGain();src.buffer=b;src.loop=true;filter.type='lowpass';filter.frequency.value=frequency;g.gain.value=level*(this.ducked?.24:1);src.connect(filter).connect(g).connect(this.master);src.start();this.ambience={src,filter,g,level}}
 clearAmbience(){if(this.ambience){let {src,filter,g}=this.ambience;try{src.stop();src.disconnect();filter.disconnect();g.disconnect()}catch{}this.ambience=null}}
 stop(){this.active=false;this.generation++;if(this.timer!==null)clearInterval(this.timer);this.timer=null;this.clearVoices();this.clearSteps();this.clearAmbience();this.applyVolume()}
 destroy(){this.stop();if(this.ctx){this.ctx.close().catch(()=>{});this.ctx=null;this.master=this.musicBus=this.fxBus=this.wet=null}}
}
