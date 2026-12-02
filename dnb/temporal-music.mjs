/* V0.12 Original motifs composed for Astréon RPM; synthesized locally. */
export const themes={
 market:{bpm:92,notes:[62,65,69,67,65,62,60,62,57,60,62,65,64,62,60,57],bass:[50,48,53,45],wave:'triangle'},
 house:{bpm:72,notes:[60,64,67,64,62,65,69,65,60,64,67,72,69,67,64,62],bass:[48,50,48,45],wave:'sine'},
 forge:{bpm:100,notes:[50,57,62,57,53,60,65,60,55,62,67,62,57,64,69,64],bass:[38,41,43,45],wave:'triangle'},
 dungeon:{bpm:68,notes:[50,53,57,53,49,53,56,53,50,55,57,55,48,51,55,51],bass:[38,37,38,36],wave:'sine'},
 secret:{bpm:64,notes:[65,69,72,76,67,71,74,79,65,69,72,69,64,67,71,67],bass:[53,55,53,52],wave:'sine'},
 desert:{bpm:86,notes:[62,63,66,67,69,70,69,67,66,63,62,66,67,66,63,62],bass:[50,50,55,50],wave:'triangle'},
 boss:{bpm:112,notes:[50,50,53,57,49,49,52,55,50,53,57,60,49,52,55,57],bass:[38,37,38,37],wave:'triangle'}
};
export const effects={success:[67,72,76],treasure:[60,64,67,72,79],error:[48,45],shield:[57,64],strike:[48,55,43],dash:[72,64,57],portal:[48,55,60,67],step:[43]};
export const hz=n=>440*Math.pow(2,(n-69)/12);
export function score(zone){return themes[zone]||themes.market}
export function eventAt(zone,index){const a=score(zone);let step=((index%a.notes.length)+a.notes.length)%a.notes.length;return {note:a.notes[step],bass:step%4===0?a.bass[Math.floor(step/4)%a.bass.length]:null,interval:60/a.bpm/2,wave:a.wave}}
export class Music{
 constructor(){this.ctx=null;this.master=null;this.active=false;this.zone='market';this.timer=null;this.step=0;this.next=0;this.volume=.22;this.ducked=false;this.voices=new Set();this.generation=0}
 async start(zone){let token=++this.generation;this.active=true;try{const AC=globalThis.AudioContext||globalThis.webkitAudioContext;if(!AC){this.active=false;return false}if(!this.ctx){this.ctx=new AC();this.master=this.ctx.createGain();this.master.gain.value=this.volume;this.master.connect(this.ctx.destination)}await this.ctx.resume();if(!this.active||token!==this.generation)return false;this.setZone(zone,true);return true}catch{this.stop();return false}}
 setVolume(v){this.volume=Math.max(0,Math.min(1,Number(v)||0));this.applyVolume()}
 duck(on){this.ducked=!!on;this.applyVolume()}
 applyVolume(){if(this.master)this.master.gain.setTargetAtTime(this.volume*(this.ducked?.24:1),this.ctx.currentTime,.08)}
 note(n,time,duration,amp,wave='triangle'){if(!this.ctx||!this.active)return;let c=this.ctx,o=c.createOscillator(),g=c.createGain();o.type=wave;o.frequency.value=hz(n);g.gain.setValueAtTime(.0001,time);g.gain.linearRampToValueAtTime(amp,time+.025);g.gain.exponentialRampToValueAtTime(.0001,time+duration);o.connect(g).connect(this.master);let voice={o,g};this.voices.add(voice);o.onended=()=>{this.voices.delete(voice);try{o.disconnect();g.disconnect()}catch{}};o.start(time);o.stop(time+duration+.01)}
 clearVoices(){for(let v of this.voices){try{v.o.stop();v.o.disconnect();v.g.disconnect()}catch{}}this.voices.clear()}
 setZone(zone,force=false){if(!this.active||!this.ctx)return;if(!force&&zone===this.zone)return;this.zone=zone;this.step=0;this.clearVoices();this.next=this.ctx.currentTime+.06;if(this.timer!==null)clearInterval(this.timer);this.timer=setInterval(()=>this.schedule(),70);this.schedule()}
 schedule(){if(!this.active||!this.ctx)return;if(this.ctx.state!=='running')return;let now=this.ctx.currentTime;if(this.next<now-.2)this.next=now+.04;while(this.next<now+.17){let a=eventAt(this.zone,this.step++);this.note(a.note,this.next,a.interval*.86,.10,a.wave);if(a.bass!==null)this.note(a.bass,this.next,a.interval*3.1,.08,'sine');this.next+=a.interval}}
 fx(name){if(!this.active||!this.ctx)return;let list=effects[name]||effects.success,now=this.ctx.currentTime+.015;list.forEach((n,i)=>this.note(n,now+i*.09,.16,name==='step'?.025:.18,name==='step'?'triangle':'sine'))}
 stop(){this.active=false;this.generation++;if(this.timer!==null)clearInterval(this.timer);this.timer=null;this.clearVoices()}
}
