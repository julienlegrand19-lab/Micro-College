import {solveLeg,targetGaze} from './core.mjs';
import {footGeometry} from './gait_v160.mjs';

export const WORLD=1760, FLOOR=320;
export const stations=Object.freeze([
 {id:'huile',x:310,name:'Mélissa',role:'Marchande d’huile',line:'Bienvenue à Crotone ! Tu cherches Pythagore ? Continue vers la place, au-delà des étals.'},
 {id:'pain',x:650,name:'Démétrios',role:'Boulanger',line:'J’ai disposé mes pains en rangées. Sur la place, Pythagore étudie les triangles et leurs longueurs.'},
 {id:'nikos',x:825,name:'Nikos',role:'Élève',line:'J’ai tendu une corde entre trois piquets. Daphné dit que nous pouvons vérifier si notre triangle est rectangle.'},
 {id:'leon',x:1010,name:'Léon',role:'Élève',line:'Nikos et Daphné nous attendent dans la cour. Je viens de voir une corde de trois, quatre et cinq unités !'},
 {id:'daphne',x:1210,name:'Daphné',role:'Élève',line:'Pour trouver le plus grand côté dans un triangle rectangle, nous additionnons les carrés des deux autres longueurs. Pythagore nous attend.'},
 {id:'maitre',x:1450,name:'Pythagore',role:'Mathématicien',line:'Un triangle est rectangle. Ses côtés de l’angle droit mesurent 3 et 4 unités. Quelle est la longueur de son hypoténuse ?'}
]);
export function calibrate(source){
 if(source?.version!=='16.0-candidate'||source.units!=='native_px')throw Error('Profil V16.0 attendu');
 const scale=.5;
 return {...source,stride:source.stride*scale,swing_height:source.swing_height*scale,pelvis_bob_px:source.pelvis_bob_px*scale};
}
export function pose(profile,cycles,x,y=FLOOR,face=1,settle=0){
 settle=Math.max(0,Math.min(1,settle));
 const bob=(1-settle)*profile.pelvis_bob_px*(1-Math.cos(4*Math.PI*cycles));
 const legs=[0,.5].map((off,i)=>{
  const geo=footGeometry(cycles,off,profile,{hipX:0,groundY:y,footWidth:23,footHeight:12});
  const h=[i===0?-4:4,y-76+bob],k=[h[0]+5,h[1]+35],a=[h[0],h[1]+73];
  const idle=[i===0?-8:8,y-8.84],target=geo.ankle.map((v,j)=>v+(idle[j]-v)*settle),pitch=geo.pitch*(1-settle);
  const leg=solveLeg([h,k,a],target,pitch);
  const world=p=>[x+face*p[0],p[1]];
  return {hip:world(leg.hip),knee:world(leg.knee),ankle:world(leg.ankle),pivot:world(geo.pivot),pitch,planted:settle===1||settle===0&&geo.foot.planted,error:leg.error};
 });
 return {legs,bodyY:y-76+bob,face,cycles,settle};
}
export function closest(x){return stations.filter(p=>Math.abs(p.x-x)<=75).sort((a,b)=>Math.abs(a.x-x)-Math.abs(b.x-x))[0]||null;}
export function answer(value){const s=String(value).trim().replace(',','.');return /^[0-9]+(?:\.[0-9]+)?$/.test(s)&&Number(s)===5;}
export function gaze(x,y,tx,ty,face){return targetGaze([x,y],[tx,ty],face===1?0:180,35);}
