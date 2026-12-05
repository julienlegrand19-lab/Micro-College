import assert from 'node:assert/strict';
import {bakeArchitecture,bakeCivilization,paintCivilization} from '../dnb/civilizations-v54.mjs';
import {egyptObstacles} from '../dnb/temporal-egypt.mjs';
import {obstacles as alex} from '../dnb/temporal-alexandria.mjs';
import {obstacles as baghdad} from '../dnb/temporal-baghdad.mjs';
import {obstacles as pisa} from '../dnb/temporal-pisa.mjs';
import {obstacles as euclid} from '../dnb/temporal-euclid.mjs';
let n=0;const eq=(a,b)=>{assert.deepEqual(a,b);n++};
function fake(){let depth=0,ops=[];const gradient={addColorStop(...a){assert.ok(Number.isFinite(a[0]));ops.push(['stop',...a])}};let c={save(){depth++},restore(){depth--;assert.ok(depth>=0)},createLinearGradient(...a){assert.ok(a.every(Number.isFinite));return gradient},createRadialGradient(...a){assert.ok(a.every(Number.isFinite));return gradient}};for(let k of ['beginPath','closePath','clip','fill','stroke','ellipse','arc','rect','fillRect','moveTo','lineTo','translate','scale','quadraticCurveTo','bezierCurveTo'])c[k]=(...a)=>{assert.ok(a.every(Number.isFinite),k);ops.push([k,...a])};c.fillText=(s,...a)=>{assert.ok(a.every(Number.isFinite));ops.push(['text',s,...a])};return{c,ops,depth:()=>depth};}
function canvas(){let a=fake();return{getContext:()=>a.c,depth:a.depth,ops:a.ops}}
let designs=new Set();for(const [id,obstacles] of Object.entries({thales:egyptObstacles,alexandria:alex,baghdad,pisa,euclid})){
 let a=fake(),b=fake();paintCivilization(a.c,id);paintCivilization(b.c,id);eq(a.depth(),0);eq(a.ops,b.ops);eq(a.ops.length>500,true);designs.add(JSON.stringify(a.ops));
 let cv=bakeCivilization(id,canvas);eq(cv.width,1920);eq(cv.height,1080);eq(cv.depth(),0);
 let buildings=bakeArchitecture(id,obstacles,canvas);eq(buildings.map(({x,y,w,h})=>({x,y,w,h})),obstacles);for(let o of buildings){eq(o.depth,o.y+o.h);eq(o.sprite.depth(),0);eq(o.sprite.width,o.drawW*2);eq(o.sprite.height,o.drawH*2);}
}
eq(designs.size,5);console.log(n+' contrôles des cinq civilisations, caches HD, profondeurs et empreintes de collision');
