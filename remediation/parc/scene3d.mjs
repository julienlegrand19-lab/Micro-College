// V101: a small deterministic orthographic 3D geometry renderer.
// World units are mathematical units. Camera, light and SVG output cannot change them.
import {faceMaterial,faceMatrix,illumination} from './material3d.mjs';
import {floorShadow} from './atmosphere3d.mjs';
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const norm=a=>{const n=Math.hypot(...a);return a.map(x=>x/n);};
const finite=v=>Array.isArray(v)&&v.length===3&&v.every(Number.isFinite);
export function camera(azimuth=45,elevation=30){
 if(!Number.isFinite(azimuth)||!Number.isFinite(elevation)||elevation<15||elevation>75)throw Error('Caméra invalide');
 const a=azimuth*Math.PI/180,e=elevation*Math.PI/180;
 return {right:[-Math.sin(a),Math.cos(a),0],up:[-Math.sin(e)*Math.cos(a),-Math.sin(e)*Math.sin(a),Math.cos(e)],front:[Math.cos(e)*Math.cos(a),Math.cos(e)*Math.sin(a),Math.sin(e)]};
}
export function project(p,c){if(!finite(p))throw Error('Point invalide');return {x:dot(p,c.right),y:-dot(p,c.up),depth:dot(p,c.front)};}
export function block(w,d,h){
 if(![w,d,h].every(n=>Number.isInteger(n)&&n>=1&&n<=12))throw Error('Dimensions invalides');
 const faces=[];
 const push=(normal,verts)=>faces.push({normal,vertices:verts.map(([x,y,z])=>[x-w/2,y-d/2,z-h/2])});
 for(let x=0;x<w;x++)for(let y=0;y<d;y++)push([0,0,1],[[x,y,h],[x+1,y,h],[x+1,y+1,h],[x,y+1,h]]);
 for(let y=0;y<d;y++)for(let z=0;z<h;z++){
  push([1,0,0],[[w,y,z],[w,y+1,z],[w,y+1,z+1],[w,y,z+1]]);
  push([-1,0,0],[[0,y,z],[0,y,z+1],[0,y+1,z+1],[0,y+1,z]]);
 }
 for(let x=0;x<w;x++)for(let z=0;z<h;z++){
  push([0,1,0],[[x,d,z],[x,d,z+1],[x+1,d,z+1],[x+1,d,z]]);
  push([0,-1,0],[[x,0,z],[x+1,0,z],[x+1,0,z+1],[x,0,z+1]]);
 }
 return {faces,volume:w*d*h};
}
// In exploded mode each unit layer is a separate rigid cuboid.
// Its volume is unchanged; the gaps are illustrative, not empty cubes.
export function stackMesh(w,d,h,{gap=0,lift=0}={}){
 const solid=block(w,d,h);
 if(!Number.isFinite(gap)||gap<0||gap>.65||!Number.isFinite(lift)||lift<0||lift>1)throw Error('Séparation invalide');
 if(gap===0&&lift===0)return solid;
 const faces=[];
 for(let z=0;z<h;z++){
  const dz=z-(h-1)/2+(z-(h-1)/2)*gap+(z===h-1?lift:0);
  // For a falling top slab, the remaining lower slabs are a single intact block.
  if(gap===0&&z<h-1){if(z!==0)continue;for(const f of block(w,d,h-1).faces)faces.push({normal:f.normal,vertices:f.vertices.map(([x,y,z])=>[x,y,z-.5])});}
  else for(const f of block(w,d,1).faces)faces.push({normal:f.normal,vertices:f.vertices.map(([x,y,z])=>[x,y,z+dz])});
 }
 return {faces,volume:solid.volume};
}
export function visibleFaces(mesh,c,light='day'){
 return mesh.faces.filter(f=>dot(f.normal,c.front)>1e-9).map(f=>{
  const vertices=f.vertices.map(p=>project(p,c));
  return {normal:f.normal,vertices,center:f.vertices[0].map((_,i)=>f.vertices.reduce((s,p)=>s+p[i],0)/4),depth:vertices.reduce((s,p)=>s+p.depth,0)/4,shade:illumination(f.normal,light)};
 }).sort((a,b)=>a.depth-b.depth);
}
export function fit(faces,{x=480,y=270,width=430,height=325,padding=14}={}){
 const pts=faces.flatMap(f=>f.vertices);if(!pts.length)throw Error('Aucune face');
 const minX=Math.min(...pts.map(p=>p.x)),maxX=Math.max(...pts.map(p=>p.x)),minY=Math.min(...pts.map(p=>p.y)),maxY=Math.max(...pts.map(p=>p.y));
 const scale=Math.min((width-2*padding)/(maxX-minX),(height-2*padding)/(maxY-minY),55);
 return {scale,faces:faces.map(f=>({...f,points:f.vertices.map(p=>[x+(p.x-(minX+maxX)/2)*scale,y+(p.y-(minY+maxY)/2)*scale])}))};
}
const color=(hex,shade)=>'#'+hex.slice(1).match(/../g).map(s=>Math.round(parseInt(s,16)*shade).toString(16).padStart(2,'0')).join('');
export function solidScene(w,d,h,azimuth=45,elevation=30,options={}){
 const {material='stone',light='day',effects=true,exploded=false,lift=0,moving=false}=options;
 const mesh=stackMesh(w,d,h,{gap:exploded?.48:0,lift:exploded?0:lift}),c=camera(azimuth,elevation),scene=fit(visibleFaces(mesh,c,light));
 const fmt=n=>n.toFixed(2);
 const xs=scene.faces.flatMap(f=>f.points.map(p=>p[0])),width=Math.max(...xs)-Math.min(...xs);
 let svg='<g pointer-events="none" aria-hidden="true">'+(effects?floorShadow({width},light):'');
 for(const f of scene.faces){const points=f.points.map(p=>p.map(fmt).join(',')).join(' '),mat=faceMaterial(material,f.normal,f.center,f.shade);
  svg+='<polygon points="'+points+'" fill="'+mat.fill+'" stroke="'+mat.edge+'" stroke-width="1.25" stroke-linejoin="round"/>';
  if(!moving&&mat.details&&scene.scale>=14)svg+='<g transform="matrix('+faceMatrix(f.points)+')">'+mat.details+'</g>';
 }
 return svg+'</g>';
}
