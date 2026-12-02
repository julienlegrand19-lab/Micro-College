/* Procedural original ambience. No external recordings, no autoplay. */
export class Atmosphere{
 constructor(){this.ctx=null;this.nodes=[];this.zone='';this.enabled=false;this.volume=.13}
 async start(zone){this.enabled=true;try{const AC=globalThis.AudioContext||globalThis.webkitAudioContext;if(!AC)return false;this.ctx??=new AC();await this.ctx.resume();if(!this.enabled)return false;this.setZone(zone);return true}catch{return false}}
 setZone(zone){if(!this.enabled||!this.ctx||this.zone===zone)return;this.stopNodes();this.zone=zone;let c=this.ctx,seconds=4,buffer=c.createBuffer(1,c.sampleRate*seconds,c.sampleRate),d=buffer.getChannelData(0),last=0,seed=1829;for(let i=0;i<d.length;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;last=last*.97+((seed/4294967296)*2-1)*.03;d[i]=last*Math.sin(Math.PI*i/(d.length-1))**.3}
 let src=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();src.buffer=buffer;src.loop=true;f.type='lowpass';f.frequency.value=zone==='dungeon'?220:780;g.gain.value=this.volume;src.connect(f).connect(g).connect(c.destination);src.start();this.nodes.push(src,f,g);
 if(zone==='dungeon'){for(let hz of [55,82.4]){let o=c.createOscillator(),v=c.createGain();o.type='sine';o.frequency.value=hz;v.gain.value=.016;o.connect(v).connect(c.destination);o.start();this.nodes.push(o,v)}}}
 stopNodes(){for(let n of this.nodes){try{n.stop?.()}catch{}try{n.disconnect()}catch{}}this.nodes=[];this.zone=''}
 stop(){this.enabled=false;this.stopNodes()}
}
