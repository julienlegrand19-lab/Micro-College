import assert from 'node:assert/strict';import {materialDefs,ridges,riverDetails,banks,buildingFinish,workshopTools,paperFinish,planTrim} from '../remediation/parc/matieres.mjs';import {valley,studio,bridgeArt,studioArt,scopedArt,gridPoint} from '../remediation/parc/art.mjs';import {bridges,bisectors} from '../remediation/parc/mecanique.mjs';
for(const fn of [ridges,riverDetails,banks,buildingFinish,workshopTools,paperFinish,planTrim]){const a=fn();assert.equal(a,fn());assert.ok(a.length>100);assert.ok(!/NaN|Infinity|<script|https?:/.test(a));}
for(const [id,markup] of [['bat',valley()],['leo',studio()]]){
 const scoped=scopedArt(markup,id),ids=Array.from(scoped.matchAll(/\bid="([^"]+)"/g),m=>m[1]);assert.equal(new Set(ids).size,ids.length);
 for(const ref of scoped.matchAll(/url\(#([^)]+)\)/g))assert.ok(ids.includes(ref[1]),ref[1]);
 assert.ok(markup.length<180000);
}
assert.ok(valley().includes('ridge89'));assert.ok(studio().includes('vellum89'));assert.ok(workshopTools().includes('brass89'));
assert.deepEqual(gridPoint([0,0]),[288,459]);assert.deepEqual(gridPoint([12,12]),[672,75]);
for(const m of bridges){const a=bridgeArt(m,m[m.missing],true,false);assert.ok(a.includes('RENFORT INSTALLÉ'));assert.ok(a.includes('plan89'));}
for(const m of bisectors){const a=studioArt(m,m.p,m.q,'p',false,false);assert.ok(a.includes('clipPath'));assert.ok(a.includes('TABLE DE GÉOMÉTRIE'));}
console.log('PARC_MATIERES_OK : 7 couches déterministes, références SVG résolues, géométrie préservée');
