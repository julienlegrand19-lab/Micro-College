import {solveLeg,targetGaze} from './core.mjs';
import {footGeometry} from './gait_v160.mjs';

export const WORLD=1760, FLOOR=320;
export const stations=Object.freeze([
 {id:'huile',x:310,name:'Mélissa',role:'Marchande d’huile',line:'Bienvenue à Crotone ! Tu cherches Pythagore ? Continue vers la place, au-delà des étals.'},
 {id:'pain',x:650,name:'Démétrios',role:'Boulanger',line:'J’ai disposé mes pains en rangées. Sur la place, Pythagore étudie les triangles et leurs longueurs.'},
 {id:'leon',x:1010,name:'Léon',role:'Élève',line:'Nikos et Daphné nous attendent dans la cour. Je viens de voir une corde de trois, quatre et cinq unités !'},
 {id:'maitre',x:1450,name:'Pythagore',role:'Mathématicien',line:'Un triangle est rectangle. Ses côtés de l’angle droit mesurent 3 et 4 unités. Quelle est la longueur de son hypoténuse ?'}
]);
export function calibrate(source){
 if(source?.version!=='16.0-candidate'||source.units!=='native_px')throw Error('Profil V16.0 attendu');
 const scale=.5;
 return {...source,stride:source.stride*scale,swing_height:source.swing_height*scale,pelvis_bob_px:source.pelvis_bob_px*scale};
}
export function pose(profile,cycles,x,y=FLOOR,face=1){
 const bob=profile.pelvis_bob_px*(1-Math.cos(4*Math.PI*cycles));
 const legs=[0,.5].map((off,i)=>{
  const geo=footGeometry(cycles,off,profile,{hipX:0,groundY:y,footWidth:23,footHeight:12});
  const h=[i===0?-4:4,y-76+bob],k=[h[0]+5,h[1]+35],a=[h[0],h[1]+73];
  const leg=solveLeg([h,k,a],geo.ankle,geo.pitch);
  const world=p=>[x+face*p[0],p[1]];
  return {hip:world(leg.hip),knee:world(leg.knee),ankle:world(leg.ankle),pivot:world(geo.pivot),pitch:geo.pitch,planted:geo.foot.planted,error:leg.error};
 });
 return {legs,bodyY:y-76+bob,face,cycles};
}
export function closest(x){return stations.filter(p=>Math.abs(p.x-x)<=75).sort((a,b)=>Math.abs(a.x-x)-Math.abs(b.x-x))[0]||null;}
export function answer(value){const s=String(value).trim().replace(',','.');return /^[0-9]+(?:\.[0-9]+)?$/.test(s)&&Number(s)===5;}
export function gaze(x,y,tx,ty,face){return targetGaze([x,y],[tx,ty],face===1?0:180,35);}
