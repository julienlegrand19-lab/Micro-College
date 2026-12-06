import assert from 'node:assert/strict';
import {SceneDirector,drawSceneTitle} from '../shared/scene-director.mjs';
let n=0;
for(const hero of [{x:40,y:130},{x:900,y:500},{x:480,y:270},{x:40,y:500}]){
 const cam=new SceneDirector(),target={id:'golem',name:'Gardien',x:hero.x+15,y:hero.y-10};
 for(let t=0;t<=1000;t+=16){
  const f=cam.sample(t,{hero,target,zone:'a'});
  assert.ok(f.zoom>=1&&f.zoom<=1.34);assert.ok(f.tx<=1e-8&&f.tx>=960*(1-f.zoom)-1e-8);assert.ok(f.ty<=1e-8&&f.ty>=540*(1-f.zoom)-1e-8);n+=3;
  for(const p of [hero,target,{x:480,y:270}]){const s=cam.project(p.x,p.y),q=cam.unproject(s.x,s.y);assert.ok(Math.hypot(q.x-p.x,q.y-p.y)<1e-8);n++;}
 }
 assert.ok(cam.frame.zoom>1.2);n++;
 let depth=0,called=false,ctx={save(){depth++},restore(){depth--},translate(){},scale(){},fillRect(){},fillText(){}};
 cam.render(ctx,()=>{called=true});drawSceneTitle(ctx,cam.frame,target);assert.equal(depth,0);assert.ok(called);n+=2;
 assert.throws(()=>cam.render(ctx,()=>{throw Error('test')}));assert.equal(depth,0);n++;
 for(let t=1010;t<2200;t+=16)cam.sample(t,{hero,manual:true,zone:'a'});
 assert.equal(cam.frame.zoom,1);n++;
 cam.sample(2220,{hero,target,zone:'a',reduced:true});assert.deepEqual(cam.frame,{zoom:1,tx:0,ty:0,kind:'wide',strength:0});n++;
 cam.sample(2250,{hero,target,zone:'a',dialog:true});assert.equal(cam.frame.zoom,1);n++;
}
console.log(n+' contrôles caméra : cadrage borné, projection tactile réversible, réduction du mouvement et restauration Canvas');
