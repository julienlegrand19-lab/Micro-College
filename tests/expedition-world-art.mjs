import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {games} from '../arcades/data.mjs';
import {themes,paintWorld,worldMotion} from '../arcades/world-art-v52.mjs';
const pos=[[180,340],[480,285],[795,335]];
let checks=0;const eq=(a,b)=>{assert.deepEqual(a,b);checks++};
function fake(){let depth=0,ops=[];const gradient={addColorStop(...a){assert.ok(Number.isFinite(a[0]));ops.push(['stop',...a])}};let c={save(){depth++},restore(){depth--;assert.ok(depth>=0)},createLinearGradient(...a){assert.ok(a.every(Number.isFinite));return gradient},createRadialGradient(...a){assert.ok(a.every(Number.isFinite));return gradient}};for(const k of ['beginPath','closePath','clip','fill','stroke','ellipse','arc','rect','fillRect','moveTo','lineTo','translate','scale','rotate'])c[k]=(...a)=>{assert.ok(a.every(Number.isFinite));ops.push([k,...a])};return {c,ops,depth:()=>depth}}
eq(Object.keys(themes),Object.keys(games));
const designs=new Set();
for(const id of Object.keys(games)){eq(themes[id].symbols.length,3);let a=fake(),b=fake();paintWorld(a.c,id,pos);paintWorld(b.c,id,pos);eq(a.depth(),0);eq(a.ops,b.ops);designs.add(JSON.stringify(a.ops));let motion=fake();worldMotion(motion.c,id,1200,false);eq(motion.depth(),0);eq(motion.ops.length>0,true);let reduced=fake();worldMotion(reduced.c,id,1200,true);eq(reduced.ops.length,0);eq(reduced.depth(),0)}
eq(designs.size,6);
let s=await readFile('arcades/expedition.mjs','utf8');eq(s.includes('ctx.drawImage(backdrop'),true);eq(s.indexOf('bg.onload=')<s.indexOf("bg.src='/arcades/'"),true);eq(s.includes('bg.onerror=()=>bake(false)'),true);
console.log(checks+' contrôles des six univers, cache, mouvement réduit et repli graphique réussis');
