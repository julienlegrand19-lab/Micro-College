// V101: a small deterministic orthographic 3D geometry renderer.
// World units are mathematical units. Camera, light and SVG output cannot change them.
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
export function visibleFaces(mesh,c){
 const light=norm([.55,-.4,1]);
 return mesh.faces.filter(f=>dot(f.normal,c.front)>1e-9).map(f=>{
  const vertices=f.vertices.map(p=>project(p,c));
  return {normal:f.normal,vertices,depth:vertices.reduce((s,p)=>s+p.depth,0)/4,shade:.58+.42*Math.max(0,dot(f.normal,light))};
 }).sort((a,b)=>a.depth-b.depth);
}
export function fit(faces,{x=480,y=270,width=430,height=325,padding=14}={}){
 const pts=faces.flatMap(f=>f.vertices);if(!pts.length)throw Error('Aucune face');
 const minX=Math.min(...pts.map(p=>p.x)),maxX=Math.max(...pts.map(p=>p.x)),minY=Math.min(...pts.map(p=>p.y)),maxY=Math.max(...pts.map(p=>p.y));
 const scale=Math.min((width-2*padding)/(maxX-minX),(height-2*padding)/(maxY-minY),55);
 return {scale,faces:faces.map(f=>({...f,points:f.vertices.map(p=>[x+(p.x-(minX+maxX)/2)*scale,y+(p.y-(minY+maxY)/2)*scale])}))};
}
const color=(hex,shade)=>'#'+hex.slice(1).match(/../g).map(s=>Math.round(parseInt(s,16)*shade).toString(16).padStart(2,'0')).join('');
export function solidScene(w,d,h,azimuth=45,elevation=30){
 const mesh=block(w,d,h),c=camera(azimuth,elevation),scene=fit(visibleFaces(mesh,c));
 const fmt=n=>n.toFixed(2);
 let svg='<g pointer-events="none" aria-hidden="true"><ellipse cx="480" cy="425" rx="155" ry="15" fill="#080f18" opacity=".45"/>';
 for(const f of scene.faces){const points=f.points.map(p=>p.map(fmt).join(',')).join(' '),base=f.normal[2]?'#e4c69c':f.normal[0]?'#8fbbb2':'#c6a37a';
  svg+='<polygon points="'+points+'" fill="'+color(base,f.shade)+'" stroke="#30434a" stroke-width="1.25" stroke-linejoin="round"/>';
 }
 return svg+'</g>';
}
