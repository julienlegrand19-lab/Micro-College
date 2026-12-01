import assert from 'node:assert/strict';
import {backgroundPlacement,layerOffset,createScenery} from './crotone-scenery.mjs';
let align=0,visual=0,drawings=0,layerCount=0,composites=0;
for(const width of [141,720,1280,1920,3840])for(const height of [420,720,1080,2160])for(const anchor of [.1,.35,.77,.95]){const p=backgroundPlacement(width,height,1760,320,anchor);assert.ok(Math.abs(p.y+p.height*anchor-320)<1e-8);assert.ok(Math.abs(p.width/p.height-width/height)<1e-8);align++;}
function ctx(){
 let depth=0;const grad={addColorStop(n,s){assert.ok(Number.isFinite(n)&&n>=0&&n<=1&&typeof s==='string')}};
 const check=(...a)=>assert.ok(!a.some(n=>typeof n==='number'&&!Number.isFinite(n)));
 return {createLinearGradient(...a){check(...a);return grad},fillRect(...a){check(...a);drawings++},beginPath(){},fill(){drawings++},moveTo:check,lineTo:check,stroke(){drawings++},ellipse:check,save(){depth++},restore(){assert.ok(--depth>=0)},translate:check,scale:check,closePath(){},drawImage(img,...a){assert.ok(img);check(...a);composites++},balanced(){assert.equal(depth,0)}};
}
function canvas(){layerCount++;const c=ctx();return {width:0,height:0,getContext:()=>c};}
const bg=createScenery(canvas),c=ctx();
for(const camera of [0,20,400,800])for(const original of [null,{width:1920,height:1080}])for(const anchor of [.1,.77,.95])for(const reduced of [true,false]){bg.draw(c,camera,{original,anchor});bg.foreground(c,camera,1234,reduced);c.balanced();visual++;}
assert.equal(layerCount,3);assert.equal(layerOffset(800,.22),176);
assert.throws(()=>backgroundPlacement(0,420,1760,320));assert.throws(()=>layerOffset(800,2));
console.log({align,visual,layerCount,drawings,composites});
