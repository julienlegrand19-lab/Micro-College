import assert from 'node:assert/strict';
import {CharacterLife} from '../shared/character-life.mjs';
import {HeroMotion} from '../dnb/temporal-core/hero-motion.mjs';
import {presentationArms} from '../dnb/temporal-core/upper-motion.mjs';
import {readFile} from 'node:fs/promises';import vm from 'node:vm';
const life=new CharacterLife(),reference=new CharacterLife(),motion=new HeroMotion();
const frames=600,actors=5;let samples=0;
for(let i=0;i<frames;i++){
 const t=1000+i*16,hero={x:100+i%30,y:100};
 motion.sample({...hero,t,face:1,moving:true,world:'test',zone:'map'});
 let a=life.sample('hero',t,{...hero,rigged:true}),b=reference.sample('hero',t,hero);
 const {arms:unused,...rest}=b;assert.deepEqual({...a,arms:undefined},{...rest,arms:undefined});assert.equal(a.arms,undefined);samples++;
 for(let j=0;j<actors-1;j++){
  const p={x:400+j*90,y:300,hero};
  const u=life.sample('npc-'+j,t,p),v=reference.sample('npc-'+j,t,p);
  assert.deepEqual(u,v);assert.deepEqual(u.arms,presentationArms(0,0));samples++;
 }
}
const budget=life.metrics();assert.equal(budget.skipped,frames);assert.equal(budget.solved,actors-1);assert.equal(budget.reused,(frames-1)*(actors-1));assert.equal(budget.solved+budget.reused+budget.skipped,samples);
let changed=life.sample('npc-0',11000,{dialog:true,reduced:true});assert.deepEqual(changed.arms,presentationArms(0,0));
const root={};vm.runInNewContext(await readFile('dnb/hero-art-120.js','utf8'),root);const art=root.AstreonHero120;
function trace(options){let ops=[],depth=0;let ctx={save(){depth++;ops.push(['save'])},restore(){depth--;ops.push(['restore'])},createLinearGradient(...args){ops.push(['linear',...args]);return {addColorStop(...a){ops.push(['stop',...a])}}},createRadialGradient(...args){ops.push(['radial',...args]);return {addColorStop(...a){ops.push(['stop',...a])}}}};
 for(const k of ['beginPath','closePath','fill','stroke','ellipse','moveTo','lineTo','translate','scale','rotate','quadraticCurveTo','bezierCurveTo'])ctx[k]=(...a)=>ops.push([k,...a]);
 art.hero(new Proxy(ctx,{set(t,k,v){ops.push(['set',k,typeof v==='object'?'gradient':v]);t[k]=v;return true}}),options);assert.equal(depth,0);return ops;
}
for(const character of ['knight','mage','scout','ranger','knight-f','mage-f','scout-f','ranger-f']){
 const options={character,personalPreview:true,time:1000,pose:'idle'};
 const cold=trace(options),before=art.cacheMetrics(),warm=trace(options),after=art.cacheMetrics();
 assert.deepEqual(cold,warm);assert.equal(after.misses,before.misses);assert.ok(after.hits>before.hits);
}
for(let i=0;i<160;i++)trace({character:'knight',outfit:'#'+((i*104729)&0xffffff).toString(16).padStart(6,'0'),personalPreview:true,time:0});
assert.ok(art.cacheMetrics().size<=art.cacheMetrics().limit);
console.log(JSON.stringify({scenario:'600 frames, 5 actors, stationary distant NPCs',samples,previousPresentationSolves:samples,newPresentationSolves:budget.solved,avoided:samples-budget.solved,...budget,shadeCache:art.cacheMetrics()}));
