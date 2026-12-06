import assert from 'node:assert/strict';import {materials,materialIds,lightIds,faceMaterial,faceMatrix,illumination,shadeHex} from '../remediation/parc/material3d.mjs';import {solidScene,block,camera,fit,visibleFaces} from '../remediation/parc/scene3d.mjs';import {atmosphere,floorShadow} from '../remediation/parc/atmosphere3d.mjs';import {attractions} from '../remediation/parc/attractions.mjs';import {initial,action,check} from '../remediation/parc/atelier-moteur.mjs';
let cases=0;
for(const id of materialIds)for(const light of lightIds)for(let az=0;az<360;az+=30){
 const mesh=block(3,2,3),faces=fit(visibleFaces(mesh,camera(az,30),light)).faces;
 const a=solidScene(3,2,3,az,30,{material:id,light}),b=solidScene(3,2,3,az,30,{material:id,light,effects:false});
 assert.ok(!/NaN|Infinity|<script/.test(a));assert.equal((a.match(/<polygon /g)||[]).length,faces.length);assert.equal((b.match(/<polygon /g)||[]).length,faces.length);assert.equal(a,solidScene(3,2,3,az,30,{material:id,light}));
 assert.ok(!b.includes('<ellipse'));for(const face of faces){
  const m=faceMaterial(id,face.normal,face.center,face.shade);assert.match(m.fill,/^#[0-9a-f]{6}$/);assert.equal(m, m);assert.deepEqual(m,faceMaterial(id,face.normal,face.center,face.shade));
  const [a,b,c,d,e,f]=faceMatrix(face.points).split(' ').map(Number);assert.ok(Math.abs(a+c+e-face.points[2][0])<.003);assert.ok(Math.abs(b+d+f-face.points[2][1])<.003);
  if(id==='plain')assert.equal(m.details,'');
 }
 cases++;
}
assert.equal(atmosphere('day',false),'');assert.equal((atmosphere().match(/<circle /g)||[]).length,18);assert.ok(!/NaN|Infinity/.test(floorShadow({width:200},'amber')));
const w=attractions.find(w=>w.kind==='solid'),m=w.missions[0];let s=initial(w,m);for(let i=1;i<m.volume/(m.w*m.d);i++)s=action(w,m,s,{type:'layer',delta:1});
for(const value of materialIds){s=action(w,m,s,{type:'material',value});assert.ok(check(w,m,s).ok);}
for(const value of lightIds){s=action(w,m,s,{type:'light',value});assert.ok(check(w,m,s).ok);}s=action(w,m,s,{type:'effects'});assert.equal(s.effects,false);assert.ok(check(w,m,s).ok);
assert.deepEqual(action(w,m,s,{type:'material',value:'unknown'}),s);assert.equal(shadeHex('#ffffff',2),'#ffffff');assert.throws(()=>faceMaterial('bad',[1,0,0],[0,0,0],1));
console.log('PARC_MATERIAL3D_OK : '+cases+' combinaisons caméra/matériau/lumière, invariance mathématique');
