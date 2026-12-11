import assert from 'node:assert/strict';import {readFile} from 'node:fs/promises';import {atmosphere,paintSoleane,contactShadow} from '../rpm5e/soleane-atmosphere.mjs';
const art=await readFile(new URL('../rpm5e/soleane.svg',import.meta.url),'utf8');
for(const layer of ['mountain-detail','distant-forest','water-reflections','paving-detail','forge-craft','lock-craft','tower-craft','foreground-plants'])assert.ok(art.includes('data-art-layer="'+layer+'"'));
assert.ok(art.includes('viewBox="0 0 960 540"'));assert.ok(!/<script\b|<image\b/i.test(art));const ids=[...art.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(ids.length,new Set(ids).size);
assert.deepEqual(atmosphere(0,true),atmosphere(86400000,true));assert.notDeepEqual(atmosphere(0),atmosphere(1000));let points=0;
for(let t=0;t<120000;t+=137){const a=atmosphere(t);assert.equal(a.drift.length,18);assert.equal(a.water.length,24);for(const p of [...a.drift,...a.water]){assert.ok(p.x>=0&&p.x<=960&&p.y>=0&&p.y<=540);assert.ok(p.alpha>=0&&p.alpha<=.3);points++;}}
let depth=0,draws=0;const ctx=new Proxy({save(){depth++;},restore(){depth--;},ellipse(){draws++;},stroke(){draws++;}}, {get:(o,k)=>k in o?o[k]:()=>{},set:(o,k,v)=>(o[k]=v,true)});paintSoleane(ctx,100,false);contactShadow(ctx,100,400,1);assert.equal(depth,0);assert.equal(draws,45);
console.log('SOLEA_ART_OK : 8 couches illustrées, '+points+' éléments atmosphériques contrôlés, mode calme et état du canvas préservés.');
