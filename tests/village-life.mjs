import assert from 'node:assert/strict';
import {planVillage,villageFrame,drawCitizen,drawVillageSpeech} from '../shared/village-life.mjs';
import {egyptPassable} from '../dnb/temporal-egypt.mjs';
import {nilPassable} from '../pyramides/living-nil-v55.mjs';
import {townPassable} from '../alchimiste/town.mjs';
import {missions,alchemyMissions} from '../pyramides/rules.mjs';
import {ingredients} from '../alchimiste/alchemy-craft.mjs';
let n=0;
function context(){let depth=0,ops=0;const g={addColorStop(){}};const c={save(){depth++},restore(){depth--;assert.ok(depth>=0)},createLinearGradient(){return g},measureText(s){return {width:s.length*7}},fillText(s,...a){assert.ok(a.every(Number.isFinite));ops++;}};for(let k of ['beginPath','closePath','fill','stroke','ellipse','moveTo','lineTo','translate','scale','roundRect'])c[k]=(...a)=>{assert.ok(a.every(Number.isFinite));ops++};return {c,depth:()=>depth,ops:()=>ops}}
for(const [world,pass,sites] of [['pyramides',egyptPassable,missions],['alchimiste',townPassable,[...alchemyMissions,...ingredients]]]){
 const routes=planVillage(world,pass,sites);assert.ok(routes.length>=1&&routes.length<=2,world);
 let spoke=false,worked=false,walked=false,cheered=false;
 for(let t=0;t<=36000;t+=53){
  const actors=villageFrame(routes,t,{progress:1,celebrating:true});
  assert.equal(actors.length,routes.length*2);n++;
  for(const a of actors){assert.ok(pass(a.x,a.y));assert.ok(sites.every(q=>Math.hypot(a.x-q.x,a.y-q.y)>72));n+=2;
   if(world==='pyramides'){assert.ok(a.x<=430||a.x>=530);n++;if(a.x<=430){assert.ok(nilPassable(a.x,a.y,{done:[]}));n++;}}
   spoke||=!!a.line;walked||=a.moving;cheered||=a.activity==='cheer';
   if(a.line){const m=context();drawCitizen(m.c,a);drawVillageSpeech(m.c,actors,{x:a.x,y:a.y});assert.equal(m.depth(),0);assert.ok(m.ops()>20);n+=2;}
  }
  for(let i=0;i<actors.length;i+=2){assert.ok(actors[i+1].x-actors[i].x>=45.99);n++;}
  worked||=villageFrame(routes,t).some(a=>a.activity==='work');
 }
 assert.ok(spoke&&worked&&walked&&cheered,world);
 const a=villageFrame(routes,100,{reduced:true}),b=villageFrame(routes,90000,{reduced:true});
 assert.deepEqual(a,b);assert.ok(a.every(v=>!v.moving&&!v.gesture&&!v.mouth&&!v.line));n+=2;
}
console.log(n+' contrôles villages : circulation, séparation des habitants, dialogues, travail, réactions, accessibilité');
