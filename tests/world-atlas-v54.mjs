import assert from 'node:assert/strict';
import {paintNil,paintValombre,worldBuildings,cacheBuildings,paintBuilding} from '../shared/world-atlas-v54.mjs';
import {egyptObstacles,egyptRoute,egyptPassable} from '../dnb/temporal-egypt.mjs';
import {townRoute,townPassable} from '../alchimiste/town.mjs';
import {missions,alchemyMissions} from '../pyramides/rules.mjs';
let n=0;const eq=(a,b)=>{assert.deepEqual(a,b);n++};
function fake(){let depth=0,ops=[];const gradient={addColorStop(...a){assert.ok(Number.isFinite(a[0]));ops.push(['stop',...a])}};let c={save(){depth++},restore(){depth--;assert.ok(depth>=0)},createLinearGradient(...a){assert.ok(a.every(Number.isFinite));return gradient},createRadialGradient(...a){assert.ok(a.every(Number.isFinite));return gradient}};for(const k of ['beginPath','closePath','clip','fill','stroke','ellipse','arc','rect','fillRect','moveTo','lineTo','translate','scale','quadraticCurveTo','bezierCurveTo'])c[k]=(...a)=>{assert.ok(a.every(Number.isFinite),k);ops.push([k,...a])};c.fillText=(s,...a)=>{assert.ok(a.every(Number.isFinite));ops.push(['text',s,...a])};return{c,ops,depth:()=>depth};}
let art=[];for(const fn of [paintNil,paintValombre]){let a=fake(),b=fake();fn(a.c);fn(b.c);eq(a.depth(),0);eq(a.ops,b.ops);eq(a.ops.length>1000,true);art.push(a.ops)}assert.notDeepEqual(...art);n++;
eq(worldBuildings('pyramides').map(({x,y,w,h})=>({x,y,w,h})),egyptObstacles);
for(const [kind,source,route,passable,start] of [['pyramides',missions,egyptRoute,egyptPassable,{x:100,y:460}],['alchimiste',alchemyMissions,townRoute,townPassable,{x:100,y:395}]]){
 const buildings=worldBuildings(kind);eq(buildings.length,4);let signatures=new Set();for(const o of buildings){let a=fake();paintBuilding(a.c,o);eq(a.depth(),0);eq(o.depth,o.y+o.h);signatures.add(JSON.stringify(a.ops));}eq(signatures.size,4);
 const baked=cacheBuildings(kind,()=>{let a=fake();return{getContext:()=>a.c}});for(const o of baked){eq(o.sprite.width,o.drawW*2);eq(o.sprite.height,o.drawH*2);eq(o.drawY,o.y-o.top)}
 for(const m of source){const points=route(start,m,33);eq(points.length>0,true);eq(points.every(p=>passable(p.x,p.y)),true);eq(Math.hypot(points.at(-1).x-m.x,points.at(-1).y-m.y)<=33,true)}
}
console.log(n+' contrôles de rendu déterministe, architecture et accessibilité des missions V54.1');
