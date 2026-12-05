import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {nilSites,townSites,nilLandscape,nilFacade,townArchitecture} from '../shared/rpm-world-art-v52.mjs';
import {egyptObstacles,egyptPassable,egyptRoute} from '../dnb/temporal-egypt.mjs';
import {townPassable,townRoute} from '../alchimiste/town.mjs';
import {missions,alchemyMissions} from '../pyramides/rules.mjs';
let n=0;const eq=(a,b)=>{assert.deepEqual(a,b);n++};
function fake(){let depth=0,ops=[];const grad={addColorStop(...a){assert.ok(Number.isFinite(a[0]));ops.push(['stop',...a])}};let c={save(){depth++},restore(){depth--;assert.ok(depth>=0)},createLinearGradient(...a){assert.ok(a.every(Number.isFinite));return grad},createRadialGradient(...a){assert.ok(a.every(Number.isFinite));return grad}};for(const k of ['beginPath','closePath','clip','fill','stroke','ellipse','arc','rect','fillRect','moveTo','lineTo','translate','scale'])c[k]=(...a)=>{assert.ok(a.every(Number.isFinite));ops.push([k,...a])};return {c,ops,depth:()=>depth}}
eq(nilSites.map(({kind,...o})=>o),egyptObstacles);eq(townSites.length,4);
for(const [fn,args] of [[nilLandscape,[]],[townArchitecture,[]],...nilSites.map(o=>[nilFacade,[o]])]){let a=fake(),b=fake();fn(a.c,...args);fn(b.c,...args);eq(a.depth(),0);eq(a.ops,b.ops);eq(a.ops.length>20,true)}
for(const [start,ms,route,passable] of [[{x:100,y:460},missions,egyptRoute,egyptPassable],[{x:100,y:395},alchemyMissions,townRoute,townPassable]])for(const m of ms){const pts=route(start,m,33);eq(pts.length>0,true);eq(pts.every(p=>passable(p.x,p.y)),true);eq(Math.hypot(pts.at(-1).x-m.x,pts.at(-1).y-m.y)<=33,true)}
const src=await readFile('pyramides/mini.mjs','utf8');eq(src.includes("cacheBuildings('pyramides'")&&src.includes('c.drawImage(a.sprite,a.drawX,a.drawY,a.drawW,a.drawH)'),true);
console.log(n+' contrôles décors déterministes, cache et accès aux missions réussis');
