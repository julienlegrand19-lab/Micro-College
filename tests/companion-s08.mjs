import assert from 'node:assert/strict';
import {CompanionMotion,companionSpecies,companionProfile,drawCompanion} from '../shared/companion-motion.mjs';
let poses=0,draws=0;
const finite=(...args)=>{for(const x of args)if(typeof x==='number')assert.ok(Number.isFinite(x));};
const c=new Proxy({createLinearGradient:()=>({addColorStop:()=>{}}),ellipse:(x,y,a,b,...rest)=>{finite(x,y,a,b,...rest);assert.ok(a>0&&b>0);}}, {get:(o,k)=>k in o?o[k]:(...a)=>finite(...a)});
assert.equal(new Set(companionSpecies.map(s=>companionProfile(s).trait)).size,6);
for(const species of companionSpecies){
 const a=new CompanionMotion();let previous=null;
 for(let t=0;t<10000;t+=16){
  const x=t<2000?100:100+Math.min(200,(t-2000)/20);
  if(t===2000||t===4000||t===6000)a.react('success',t);
  if(t===8000)a.react('retry',t);
  const p=a.sample({x,y:200,t,face:1,zone:'a',species,dialog:t>7000});
  for(const k of ['x','y','phase','blink','tilt','bob','wing','joy','breath','tail'])assert.ok(Number.isFinite(p[k]),k);
  assert.ok(p.blink>=0&&p.blink<=1);
  if(previous)assert.ok(Math.abs(p.phase-previous.phase)<.2);
  if(p.mood==='retry'){assert.equal(p.celebrate,false);assert.equal(p.joy,0);}
  drawCompanion(c,p);draws++;poses++;previous=p;
 }
 const r=a.sample({x:300,y:200,t:10000,species,reduced:true,celebrate:true,zone:'a'});
 for(const k of ['blink','tilt','bob','wing','joy','breath','tail','phase'])assert.equal(r[k],0,k);
 drawCompanion(c,r);
 const b=a.sample({x:500,y:300,t:10016,species,zone:'b'});assert.equal(b.x,468);assert.equal(b.mood,'idle');
}
assert.equal(new CompanionMotion().sample({x:NaN,y:1,t:0}),null);
console.log('S08_COMPAGNONS_OK : '+poses+' poses, '+draws+' appels de rendu, six personnalités, réactions, transitions, mode calme');
