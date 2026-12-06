import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFile} from 'node:fs/promises';
const box={};vm.runInNewContext(await readFile('dnb/hero-art-120.js','utf8'),box);const art=box.AstreonHero120;
assert.equal(art.renderStyle,'sculpted-materials');
let checks=0;
for(const role of ['knight','mage','ranger','scout'])for(const female of ['','-f'])for(const face of [-1,1])for(const pose of ['idle','run','jump','cast','hurt']){
 let depth=0,radials=0,linear=0,curves=0,gradientStops=0;
 let g={addColorStop(n,color){assert.ok(n>=0&&n<=1);assert.match(color,/^#[0-9a-f]{6}(?:[0-9a-f]{2})?$/i);gradientStops++}};
 let c={save(){depth++},restore(){depth--;assert.ok(depth>=0)},createLinearGradient(...args){assert.ok(args.every(Number.isFinite));linear++;return g},createRadialGradient(...args){assert.ok(args.every(Number.isFinite));assert.ok(args[2]>=0&&args[5]>0);radials++;return g}};
 for(let k of ['beginPath','closePath','fill','stroke','ellipse','moveTo','lineTo','translate','scale','rotate','quadraticCurveTo','bezierCurveTo'])c[k]=(...args)=>{assert.ok(args.every(Number.isFinite));if(k==='bezierCurveTo')curves++};
 art.hero(c,{character:role+female,face,pose,time:1234,personalPreview:true});
 assert.equal(depth,0);assert.ok(radials>=9);assert.ok(linear>=18);assert.ok(curves>=16);assert.ok(gradientStops>=100);checks+=5;
}
console.log(checks+' contrôles du volume des membres et de la lumière locale, huit avatars et cinq poses');
