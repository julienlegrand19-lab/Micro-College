import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {attractions} from '../remediation/parc/attractions.mjs';
import {lightDefs,themedBackdrop,groundMaterial,screenLight} from '../remediation/parc/guide-lighting.mjs';
import {themedBackdrop as previous} from './fixtures/qp07-lighting-before.mjs';
const changed=new Set(['proof','power','solid']);
let cases=0;
for(const w of attractions)for(const width of [960,2400]){
 const art=themedBackdrop(w,width),old=previous(w,width);
 assert.equal(art,themedBackdrop(w,width));
 assert.equal((art.match(/data-landscape-bay=/g)||[]).length,Math.ceil(width/240));
 assert.equal((art.match(/data-qp07-architecture=/g)||[]).length,Math.ceil(width/240));
 assert.ok(!/NaN|undefined|Infinity|<script|<foreignObject/.test(art));
 const normalized=art.replaceAll(' data-qp07-architecture="'+w.kind+'" pointer-events="none"','');
 if(changed.has(w.kind))assert.notEqual(normalized,old);else assert.equal(normalized,old);
 assert.ok(art.length<160000,'Bounded decorative complexity');
 const svg=lightDefs(w)+art+groundMaterial(w,width,[])+screenLight(w);
 const ids=[...svg.matchAll(/ id="([^"]+)"/g)].map(m=>m[1]);assert.equal(ids.length,new Set(ids).size);
 for(const m of svg.matchAll(/url\(#([^)]+)\)/g))assert.ok(ids.includes(m[1]),m[1]);
 cases++;
}
assert.equal(cases,18);
assert.equal(await readFile('dist-officiel/remediation/parc/guide-lighting.mjs','utf8'),await readFile('remediation/parc/guide-lighting.mjs','utf8'));
console.log('QP07_DECORS_OK : '+cases+' rendus, 3 architectures nouvelles, 6 fonds préservés, gradients et complexité contrôlés.');
