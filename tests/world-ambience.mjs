import assert from 'node:assert/strict';
import {ambienceThemes,ambienceFrame,paintAmbience,castAmbientShadow,progressRatio} from '../shared/world-ambience.mjs';
let n=0;
function fake(){let depth=0,ops=[];const gradient={addColorStop(...v){ops.push(v)}};const c={save(){depth++},restore(){depth--;assert.ok(depth>=0)},createRadialGradient(...a){assert.ok(a.every(Number.isFinite));ops.push(['gradient',...a]);return gradient}};for(const k of ['beginPath','fill','fillRect','ellipse'])c[k]=(...a)=>{assert.ok(a.every(Number.isFinite));ops.push([k,...a,c.globalAlpha,typeof c.fillStyle==='string'?c.fillStyle:'gradient'])};return {c,ops,depth:()=>depth};}
assert.equal(progressRatio({done:[0],passed:['a','b','c','d','e','f']},3),.4);
assert.equal(progressRatio({done:[0,0],passed:[]},3),1/3);
assert.equal(progressRatio({done:[0],passed:['a','b','c','d','e','f']},3,{free:false}),1/3);
for(const world of Object.keys(ambienceThemes)){
 const early=ambienceFrame(world,0,1234),late=ambienceFrame(world,1,1234);
 assert.ok(early.veil>late.veil&&early.warmth<late.warmth);
 for(const p of [0,.5,1])for(const reduced of [false,true]){
  const a=fake(),b=fake();const f=ambienceFrame(world,p,1200,reduced);
  paintAmbience(a.c,f);castAmbientShadow(a.c,120,240,70,f);
  paintAmbience(b.c,ambienceFrame(world,p,40000,reduced));castAmbientShadow(b.c,120,240,70,ambienceFrame(world,p,40000,reduced));
  assert.equal(a.depth(),0);assert.equal(b.depth(),0);n+=2;
  if(reduced){assert.deepEqual(a.ops,b.ops);n++;}
  else{assert.notDeepEqual(f.dir,ambienceFrame(world,p,40000).dir);n++;}
  assert.ok(a.ops.length<70);n++;
 }
}
console.log(n+' contrôles ambiance : neuf palettes, progression, ombres, coût borné, mode réduit');
