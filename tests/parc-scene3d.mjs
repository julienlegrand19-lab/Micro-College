import assert from 'node:assert/strict';import {camera,project,block,visibleFaces,fit,solidScene} from '../remediation/parc/scene3d.mjs';import {attractions} from '../remediation/parc/attractions.mjs';import {initial,action,check} from '../remediation/parc/atelier-moteur.mjs';
let cases=0,faces=0;
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
for(const [w,d,h] of [[1,1,1],[3,2,3],[4,3,4],[2,4,5],[4,4,8]]){
 const mesh=block(w,d,h);assert.equal(mesh.volume,w*d*h);assert.equal(mesh.faces.length,w*d+2*w*h+2*d*h);
 for(let az=0;az<360;az+=15)for(let el=15;el<=75;el+=15){
  const c=camera(az,el);for(const v of [c.right,c.up,c.front])assert.ok(Math.abs(dot(v,v)-1)<1e-12);assert.ok(Math.abs(dot(c.right,c.up))<1e-12);assert.ok(Math.abs(dot(c.up,c.front))<1e-12);assert.ok(Math.abs(dot(c.right,c.front))<1e-12);
  const a=visibleFaces(mesh,c),expected=w*d+(Math.abs(c.front[0])>1e-9?d*h:0)+(Math.abs(c.front[1])>1e-9?w*h:0);assert.equal(a.length,expected);
  assert.ok(a.every((f,i)=>i===0||f.depth>=a[i-1].depth));const fitted=fit(a);
  for(const f of fitted.faces){assert.ok(f.shade>=.58&&f.shade<=1);for(const [x,y] of f.points){assert.ok(x>=279-1e-8&&x<=681+1e-8);assert.ok(y>=121.5-1e-8&&y<=418.5+1e-8);}faces++;}
  const svg=solidScene(w,d,h,az,el);assert.ok(!/NaN|Infinity|<script/.test(svg));assert.equal((svg.match(/<polygon /g)||[]).length,expected);cases++;
 }
}
const world=attractions.find(w=>w.kind==='solid');for(const m of world.missions){let s=initial(world,m);if(m.mode==='design'){while(s.w<m.w)s=action(world,m,s,{type:'baseSize',key:'w',delta:1});while(s.d<m.d)s=action(world,m,s,{type:'baseSize',key:'d',delta:1});}while(s.layers<m.volume/(m.w*m.d))s=action(world,m,s,{type:'layer',delta:1});assert.ok(check(world,m,s).ok);for(let i=0;i<24;i++){s=action(world,m,s,{type:'orbit',delta:15});assert.ok(check(world,m,s).ok);}assert.equal(s.azimuth,45);for(let i=0;i<8;i++)s=action(world,m,s,{type:'elevate',delta:15});assert.equal(s.elevation,75);assert.ok(check(world,m,s).ok);}
assert.throws(()=>block(0,1,1));assert.throws(()=>camera(0,90));assert.throws(()=>project([1,2,NaN],camera()));
console.log('PARC_SCENE3D_OK : '+cases+' vues, '+faces+' faces contrôlées, invariance du volume');
