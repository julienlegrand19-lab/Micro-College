import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFile} from 'node:fs/promises';
import {HeroMotion} from '../dnb/temporal-core/hero-motion.mjs';
import {profile,residentUpper} from '../dnb/temporal-residents.mjs';
import {choices,appearance,defaultAvatar} from '../pyramides/rules.mjs';
let n=0;const eq=(a,b)=>{assert.deepEqual(a,b);n++};
function fake(){
 let depth=0,ops=[];
 const g={addColorStop(...a){assert.ok(Number.isFinite(a[0]));ops.push(['stop',...a])}};
 const c={save(){depth++},restore(){depth--;assert.ok(depth>=0)},createLinearGradient(...a){assert.ok(a.every(Number.isFinite));return g},createRadialGradient(...a){assert.ok(a.every(Number.isFinite));return g}};
 for(const k of ['beginPath','closePath','clip','fill','stroke','ellipse','arc','rect','fillRect','moveTo','lineTo','translate','scale','rotate','quadraticCurveTo','bezierCurveTo'])c[k]=(...a)=>{assert.ok(a.every(Number.isFinite),k+': '+a);ops.push([k,...a])};
 return {c,ops,depth:()=>depth}
}
const global={};vm.runInNewContext(await readFile(new URL('../dnb/hero-art-120.js',import.meta.url),'utf8'),global);const art=global.AstreonHero120;eq(art.artVersion,'52.5');
const motion=new HeroMotion();motion.sample({t:1000,x:100,y:100,face:1,moving:true,world:'test',zone:'map'});const rig=motion.sample({t:1040,x:106,y:100,face:1,moving:true,world:'test',zone:'map'});
const designs=new Set();
for(const character of choices.character){for(const pose of ['idle','run','cast','hurt','jump'])for(const face of [-1,1]){let m=fake();art.hero(m.c,{...appearance({...defaultAvatar,character}),personalPreview:true,pose,face,time:1200,rigPose:pose==='run'?rig:undefined});eq(m.depth(),0);eq(m.ops.length>100,true);if(pose==='idle'&&face===1)designs.add(JSON.stringify(m.ops))}
 for(const headItem of ['diademe-or','amulette-valombre','diademe-batisseur','diademe-cyber']){let m=fake();art.hero(m.c,{character,headItem,magic:'#3ae6a1',capeColor:'#476bcf',personalPreview:true,time:1000});eq(m.depth(),0)}
}
eq(designs.size,8);
for(const id of ['nikos','daphne','leon','pyth','melissa','artisan','thales','ptolemy','khwarizmi','fibonacci','euclid','merit','hori','nefer','visitor'])for(const reduced of [false,true]){let m=fake();residentUpper(m.c,profile({id,phase:2}),1200,{gesture:.7,nod:.3,talking:true,reduced,look:.6,faceCue:{blink:.2,mouth:.6,mouthWidth:1,expression:.5}});eq(m.depth(),0);eq(m.ops.length>50,true)}
console.log(n+' contrôles des huit héros, poses, accessoires et quinze profils PNJ réussis');
