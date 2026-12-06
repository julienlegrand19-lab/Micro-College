// Procedural resolution-independent materials, defined on each face in local UV.
// No bitmap assets, remote resources, or random changes when the camera rotates.
export const materials=Object.freeze({
 stone:Object.freeze({base:'#d6ba93',edge:'#5a5248',accent:'#8b785e',highlight:'#fff0cd'}),
 jade:Object.freeze({base:'#8fbaad',edge:'#345951',accent:'#457d72',highlight:'#ddf5d2'}),
 copper:Object.freeze({base:'#bd8964',edge:'#593c32',accent:'#88543c',highlight:'#ffdf9a'}),
 plain:Object.freeze({base:'#e1d7bc',edge:'#34444c',accent:'#b5b4aa',highlight:'#ffffff'})
});
export const materialIds=Object.keys(materials);
const f=n=>n.toFixed(3);
function random(seed){let n=seed>>>0;return ()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296;};}
function hash(v){return v.reduce((n,x)=>Math.imul(n^Math.round(x*2+128),16777619)>>>0,2166136261);}
export function shadeHex(hex,factor){
 if(!/^#[0-9a-f]{6}$/i.test(hex)||!Number.isFinite(factor))throw Error('Couleur invalide');
 return '#'+hex.slice(1).match(/../g).map(s=>Math.round(Math.max(0,Math.min(255,parseInt(s,16)*factor))).toString(16).padStart(2,'0')).join('');
}
function generateFaceMaterial(id,normal,center,shade){
 if(!Object.hasOwn(materials,id)||!Array.isArray(center)||center.length!==3||!center.every(Number.isFinite)||!Number.isFinite(shade))throw Error('Matériau invalide');
 const m=materials[id],rnd=random(hash([...center,...normal])),variation=id==='plain'?1:.94+.12*rnd();
 const fill=shadeHex(m.base,shade*variation);
 if(id==='plain')return {fill,edge:m.edge,details:''};
 let details='';
 // All marks lie within the unit square. Transform them with the same face basis as the geometry.
 const line=(d,stroke,opacity,width)=>'<path d="'+d+'" stroke="'+stroke+'" stroke-opacity="'+opacity+'" stroke-width="'+width+'" fill="none" stroke-linecap="round"/>';
 if(id==='stone'){
  for(let i=0;i<14;i++){const x=.08+.72*rnd(),y=.1+.8*rnd(),dx=.03+.06*rnd();details+=line('M'+f(x)+' '+f(y)+'l'+f(dx)+' '+f((rnd()-.5)*.045),i%3?m.accent:m.highlight,.2,.012);}
 }else if(id==='jade'){
  for(let i=0;i<4;i++){const y=.12+i*.22;details+=line('M.07 '+f(y)+'Q.48 '+f(y+.1*(rnd()-.5))+' .93 '+f(y+.08*(rnd()-.5)),i%2?m.accent:m.highlight,.22,.025);}
 }else{
  for(let i=0;i<10;i++){const y=.08+i*.09;details+=line('M.07 '+f(y)+'H.93',i%3?m.accent:m.highlight,.18,.009);}
 }
 // Inner rim: visual bevel without moving the mathematical boundary.
 details+=line('M.06 .94V.06H.94',m.highlight,.54,.025)+line('M.94 .06V.94H.06',m.edge,.42,.025);
 return {fill,edge:m.edge,details};
}
export function createMaterialCache(limit=512){
 if(!Number.isInteger(limit)||limit<1||limit>4096)throw Error('Cache invalide');
 const entries=new Map();let hits=0,misses=0;
 return {get(id,normal,center,shade){
  const key=JSON.stringify([id,normal,center,shade]);
  if(entries.has(key)){hits++;const item=entries.get(key);entries.delete(key);entries.set(key,item);return item;}
  misses++;const item=Object.freeze(generateFaceMaterial(id,normal,center,shade));entries.set(key,item);
  if(entries.size>limit)entries.delete(entries.keys().next().value);return item;
 },stats:()=>({size:entries.size,hits,misses})};
}
const cache=createMaterialCache();
export const faceMaterial=(id,normal,center,shade)=>cache.get(id,normal,center,shade);
export function faceMatrix(points){
 if(points.length!==4)throw Error('Face invalide');
 const [p,q,,s]=points;return [q[0]-p[0],q[1]-p[1],s[0]-p[0],s[1]-p[1],p[0],p[1]].map(f).join(' ');
}
export const lightPresets=Object.freeze({
 day:Object.freeze({direction:[.55,-.4,1],ambient:.62,diffuse:.38,tint:'#fff1d2'}),
 amber:Object.freeze({direction:[-1,-.4,.7],ambient:.64,diffuse:.36,tint:'#ffd094'}),
 cool:Object.freeze({direction:[.25,1,.65],ambient:.66,diffuse:.34,tint:'#a7dce5'})
});
export const lightIds=Object.keys(lightPresets);
export function illumination(normal,id='day'){
 if(!Object.hasOwn(lightPresets,id))throw Error('Lumière invalide');
 const p=lightPresets[id],len=Math.hypot(...p.direction),dot=normal.reduce((s,n,i)=>s+n*p.direction[i]/len,0);
 return p.ambient+p.diffuse*Math.max(0,dot);
}
