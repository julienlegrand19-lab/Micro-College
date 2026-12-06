// Write listening samples to CI artifacts; no audio assets needed by the site.
import {mkdir,writeFile} from 'node:fs/promises';import {renderAmbience,renderCue} from '../remediation/parc/son.mjs';
await mkdir('artifacts/parc/audio',{recursive:true});
function wav(samples){const b=Buffer.alloc(44+samples.length*2);b.write('RIFF',0);b.writeUInt32LE(b.length-8,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);b.writeUInt32LE(22050,24);b.writeUInt32LE(44100,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(samples.length*2,40);for(let i=0;i<samples.length;i++)b.writeInt16LE(Math.round(Math.max(-1,Math.min(1,samples[i]))*32767),44+2*i);return b;}
for(const world of ['bat','leo'])await writeFile('artifacts/parc/audio/'+world+'.wav',wav(renderAmbience(world)));
await writeFile('artifacts/parc/audio/reussite.wav',wav(renderCue('success')));
