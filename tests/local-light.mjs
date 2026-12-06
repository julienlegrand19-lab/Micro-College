import assert from 'node:assert/strict';
import {localLights,actorLighting,tintMaterial,softShadow,LightTextures,skylineOffset,drawParallaxSky} from '../shared/local-light.mjs';
import {ambienceFrame} from '../shared/world-ambience.mjs';
let n=0;
for(const world of ['pyramides','alchimiste','tomb'])for(let p of [0,.5,1]){
 let a=localLights(world,{progress:p,lit:5,t:123,hero:{x:400,y:400},reduced:true}),b=localLights(world,{progress:p,lit:5,t:123456,hero:{x:400,y:400},reduced:true});assert.deepEqual(a,b);assert.ok(a.length<=12);
 for(let x=0;x<=960;x+=31)for(let y=0;y<=540;y+=31){let l=actorLighting(a,x,y);assert.ok(l.amount>=0&&l.amount<=.42);assert.match(tintMaterial('#809070',l),/^#[a-f0-9]{6}$/);n+=2;}
}
assert.equal(tintMaterial('#123456',null),'#123456');assert.equal(skylineOffset(100,true),0);assert.ok(Math.abs(skylineOffset(-100))<=6);
function fake(){let depth=0,ops=[];const g={addColorStop(...a){ops.push(a)}};let c={save(){depth++},restore(){depth--;assert.ok(depth>=0)},createRadialGradient(...a){assert.ok(a.every(Number.isFinite));return g},drawImage(...a){ops.push(a.slice(1));}};for(let k of ['translate','rotate','scale','fillRect','rect','beginPath','clip'])c[k]=(...a)=>{assert.ok(a.every(Number.isFinite));ops.push([k,...a]);};return {c,ops,depth:()=>depth};}
let count=0;const textures=new LightTextures(()=>{count++;return {getContext:()=>fake().c}});
const m=fake(),lights=localLights('alchimiste',{progress:1,t:123});textures.draw(m.c,lights);textures.draw(m.c,lights);assert.equal(count,1);assert.equal(m.depth(),0);
softShadow(m.c,120,240,70,ambienceFrame('pyramides',.5,1200));assert.equal(m.depth(),0);
drawParallaxSky(m.c,{},100);assert.equal(m.depth(),0);
console.log(n+' contrôles éclairage local, teintes, caches, ombres et limites de parallaxe');
