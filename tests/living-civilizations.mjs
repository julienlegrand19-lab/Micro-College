import assert from 'node:assert/strict';
import {planCitizens,citizenFrame,drawCitizen,livingScenery,livingWorlds} from '../dnb/living-civilizations.mjs';
import {alexPassable,instruments as alex,mentor as alexMentor} from '../dnb/temporal-alexandria.mjs';
import {instruments as bag,mentor as bagMentor} from '../dnb/temporal-baghdad.mjs';
import {pisaPassable,instruments as pisa,mentor as pisaMentor} from '../dnb/temporal-pisa.mjs';
import {euclidPassable,instruments as euclid,mentor as euclidMentor} from '../dnb/temporal-euclid.mjs';
import {egyptPassable,villagers} from '../dnb/temporal-egypt.mjs';
import {stations} from '../dnb/thales-rules.mjs';
let n=0,counts={};
function ctx(){let depth=0,ops=[];const g={addColorStop(){}};let c={save(){depth++},restore(){depth--;assert.ok(depth>=0)},createLinearGradient(...a){assert.ok(a.every(Number.isFinite));return g}};for(let k of ['beginPath','closePath','fill','stroke','ellipse','moveTo','lineTo','translate','scale'])c[k]=(...a)=>{assert.ok(a.every(Number.isFinite));ops.push([k,...a])};return {c,ops,depth:()=>depth};}
for(const [world,pass,sites] of [['alexandria',alexPassable,[...alex,alexMentor]],['baghdad',alexPassable,[...bag,bagMentor]],['pisa',pisaPassable,[...pisa,pisaMentor]],['euclid',euclidPassable,[...euclid,euclidMentor]],['thales',egyptPassable,[...villagers,...stations]]]){
 let routes=planCitizens(world,pass,sites);counts[world]=routes.length;assert.ok(routes.length>=1&&routes.length<=4,world);
 for(let t=0;t<=90000;t+=211){for(let p of citizenFrame(routes,t)){assert.ok(pass(p.x,p.y));assert.ok(sites.every(q=>Math.hypot(p.x-q.x,p.y-q.y)>72));n+=2}}
 assert.deepEqual(citizenFrame(routes,1,true),citizenFrame(routes,100000,true));n++;
 for(let p of citizenFrame(routes,3000)){let m=ctx();drawCitizen(m.c,p);assert.equal(m.depth(),0);assert.ok(m.ops.length>25);n+=2}
}
for(let world of livingWorlds){let a=ctx(),b=ctx(),r=ctx(),s=ctx();livingScenery(a.c,world,1000);livingScenery(b.c,world,8000);livingScenery(r.c,world,1000,true);livingScenery(s.c,world,8000,true);assert.equal(a.depth(),0);assert.notDeepEqual(a.ops,b.ops);assert.deepEqual(r.ops,s.ops);n+=3}
console.log(n+' contrôles de scènes vivantes, chemins libres, animations et mode réduit : '+JSON.stringify(counts));
