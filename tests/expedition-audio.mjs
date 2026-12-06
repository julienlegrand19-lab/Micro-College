import assert from 'node:assert/strict';
import {AdventureAudio,adventureZones,readVolume,saveVolume,clampVolume} from '../dnb/expedition-audio.mjs';
import {themes,soundscapes,effects,eventAt,hz} from '../dnb/temporal-music.mjs';
let n=0;const eq=(a,b)=>{assert.deepEqual(a,b);n++};let zones=[...Object.values(adventureZones),'rpm-tomb','rpm-cauldron'];
eq(new Set(zones).size,10);eq(new Set(zones.map(z=>themes[z].notes.join(','))).size,10);
for(let z of zones){assert.ok(soundscapes[z]&&effects[z+'-success']);n++;for(let i=-16;i<32;i++){let e=eventAt(z,i);assert.ok(Number.isFinite(hz(e.note))&&e.interval>0);n++}}
let val=null,storage={getItem(){return val},setItem(k,v){val=v}};
eq(readVolume(storage),22);saveVolume(storage,90);eq(readVolume(storage),45);eq(clampVolume(-1),0);eq(readVolume({getItem(){throw Error()}}),22);
class Fake{constructor(){this.log=[]}async start(z){this.log.push(['start',z]);return true}stop(){this.log.push(['stop'])}setZone(z){this.log.push(['zone',z])}setVolume(v){this.log.push(['volume',v])}duck(v){this.log.push(['duck',v])}fx(v){this.log.push(['fx',v])}destroy(){this.log.push(['destroy'])}}
for(let z of Object.values(adventureZones)){let e=new Fake(),a=new AdventureAudio(z,e,18);eq(e.log,[['volume',.18]]);a.fx('success');eq(e.log.length,1);a.duck(true);eq(await a.enable(),true);eq(e.log.at(-1),['duck',true]);a.fx('success');eq(e.log.at(-1),['fx',z+'-success']);a.setVolume(0);let k=e.log.length;a.fx('error');eq(e.log.length,k);a.setVolume(100);eq(e.log.at(-1),['volume',.45]);await a.setHidden(true);eq(e.log.at(-1),['stop']);a.fx('gate');eq(e.log.at(-1),['stop']);a.setZone('rpm-tomb');await a.setHidden(false);eq(e.log.at(-2),['zone','rpm-tomb']);eq(e.log.at(-1),['duck',true]);a.duck(false);eq(e.log.at(-1),['duck',false]);a.disable();eq(a.enabled,false);a.destroy();eq(e.log.at(-1),['destroy'])}
let e=new Fake();let resolve;e.start=()=>new Promise(r=>resolve=r);let a=new AdventureAudio('rpm-space',e);let pending=a.enable();a.disable();resolve(true);eq(await pending,false);eq(a.enabled,false);
let f=new Fake();f.start=async()=>false;let b=new AdventureAudio('rpm-sea',f);eq(await b.enable(),false);eq(b.enabled,false);
console.log(n+' contrôles : 10 ambiances originales, 8 jeux, activation volontaire, volume, dialogues et suspension');
