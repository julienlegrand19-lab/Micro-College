import assert from 'node:assert/strict';
import {NarrativeShots,shotSpecs,drawNarrativeTitle} from '../shared/narrative-shots.mjs';
import {SceneDirector} from '../shared/scene-director.mjs';
let n=0;
for(const kind of Object.keys(shotSpecs))for(const hero of [{x:40,y:40},{x:900,y:500},{x:480,y:270}]){
 const shots=new NarrativeShots(),cam=new SceneDirector();assert.ok(shots.start(kind,1000,'zone',hero,'Test'));
 let peak=0,previous=null;
 for(let t=1000;t<=1000+shotSpecs[kind].duration+1000;t+=10){
  const q=shots.sample(t,{hero,zone:'zone'}),f=cam.sample(t,{hero,zone:'zone',narrative:q});
  assert.ok(f.zoom>=1&&f.zoom<=1.34);assert.ok(f.tx>=960*(1-f.zoom)-1e-8&&f.tx<=1e-8);assert.ok(f.ty>=540*(1-f.zoom)-1e-8&&f.ty<=1e-8);
  let a=cam.project(hero.x,hero.y),b=cam.unproject(a.x,a.y);assert.ok(Math.hypot(b.x-hero.x,b.y-hero.y)<1e-8);n+=4;
  if(q){assert.ok(q.strength>=0&&q.strength<=1);assert.ok(q.bars>=0&&q.bars<=13);peak=Math.max(peak,q.strength);if(previous)assert.ok(Math.abs(q.strength-previous.strength)<.1);previous=q;n+=3;}
 }
 assert.ok(peak>.9);assert.equal(shots.event,null);assert.equal(cam.frame.zoom,1);n+=3;
 for(const interrupt of [{manual:true},{dialog:true},{reduced:true},{zone:'other'},{hero:{x:hero.x+200,y:hero.y}}]){
  shots.start(kind,5000,'zone',hero,'Test');assert.equal(shots.sample(5200,{hero,zone:'zone',...interrupt}),null);assert.equal(shots.event,null);n+=2;
 }
 let depth=0,ops=0,c={save(){depth++},restore(){depth--},fillRect(){ops++},fillText(){ops++}};
 shots.start(kind,6000,'zone',hero,'Test');drawNarrativeTitle(c,shots.sample(6500,{hero,zone:'zone'}));assert.equal(depth,0);assert.ok(ops>=4);n+=2;
}
console.log(n+' contrôles DirectorRig : plans finis, retour au plan large, cadrage borné, commandes prioritaires, projection tactile et mouvement réduit');
