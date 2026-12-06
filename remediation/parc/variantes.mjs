// V88: finite, checked exercise banks; each series is local and reproducible by seed.
import {bridges,bisectors,compassMissions,compassIntersections,lineCheck} from './mecanique.mjs';
export const bridgeKey=m=>[m.a,m.b,m.c,m.missing].join(':');
export const segmentKey=m=>[m.a.join(','),m.b.join(',')].sort().join(':');
const triangleKey=m=>[Math.min(m.a,m.b),Math.max(m.a,m.b),m.c].join(':');
export function bridgeBank(){
 const old=new Set(bridges.map(triangleKey)),out=[];
 for(let a=1;a<=32;a++)for(let b=1;b<=32;b++){
  const c=Math.sqrt(a*a+b*b);if(!Number.isInteger(c)||c>32||old.has(triangleKey({a,b,c})))continue;
  for(const missing of ['a','b','c'])out.push({a,b,c,missing});
 }return out;
}
export function lineSolutions(m){
 const pts=[];for(let x=0;x<=12;x++)for(let y=0;y<=12;y++)if((x-m.a[0])**2+(y-m.a[1])**2===(x-m.b[0])**2+(y-m.b[1])**2)pts.push([x,y]);return pts;
}
export function geometryBank(){
 const old=new Set(bisectors.map(segmentKey)),seen=new Set(),out=[];
 for(const mx of [4,6,8])for(const my of [4,6,8])for(const [dx,dy] of [[2,0],[3,0],[4,0],[0,2],[0,3],[0,4],[2,2],[2,-2],[3,3],[3,-3],[2,1],[2,-1],[1,2],[1,-2],[3,1],[3,-1],[1,3],[1,-3]]){
  const a=[mx-dx,my-dy],b=[mx+dx,my+dy],m={a,b,p:[0,0],q:[12,0]};
  if([...a,...b].some(v=>v<1||v>11))continue;
  const key=segmentKey(m);if(old.has(key)||seen.has(key))continue;
  const pts=lineSolutions(m);if(pts.length<3||!lineCheck(m,pts[0],pts.at(-1)).ok||lineCheck(m,m.p,m.q).ok)continue;
  let radii=0;for(let k=4;k<=48;k++)if(compassIntersections(m,k/4))radii++;
  if(radii<3)continue;
  seen.add(key);out.push(m);
 }return out;
}
function rng(seed){let n=seed>>>0;return ()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296;};}
function shuffled(list,rand){const a=list.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
export function newSeries(world,seed,previous=[]){
 if(!Number.isInteger(seed)||!['bat','leo'].includes(world))throw Error('Série invalide');
 const rand=rng(seed);
 if(world==='bat'){
  // Keep the narrative and the side being sought, but replace the numerical data.
  const excluded=new Set(previous.map(bridgeKey)),pool=shuffled(bridgeBank(),rand),used=new Set();
  return bridges.map(template=>{
   const available=pool.filter(x=>x.missing===template.missing&&!excluded.has(bridgeKey(x))&&!used.has(bridgeKey(x)));
   const choice=available[0];if(!choice)throw Error('Banque de ponts insuffisante');used.add(bridgeKey(choice));return {...template,...choice};
  });
 }
 const excluded=new Set(previous.map(segmentKey)),pool=shuffled(geometryBank().filter(m=>!excluded.has(segmentKey(m))),rand);
 if(pool.length<6)throw Error('Banque de médiatrices insuffisante');
 return [...bisectors,...compassMissions()].map((template,i)=>({...template,...pool[i],a:pool[i].a.slice(),b:pool[i].b.slice(),p:pool[i].p.slice(),q:pool[i].q.slice()}));
}
export function seedFromQuery(value,random=()=>Math.floor(Math.random()*4294967296)){
 return typeof value==='string'&&/^\d{1,10}$/.test(value)&&Number(value)<=4294967295?Number(value):random()>>>0;
}
