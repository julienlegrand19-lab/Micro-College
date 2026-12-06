import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {styles,makeCelebration,particleFrame,transitionFrame,Celebration} from '../shared/celebration.mjs';
let n=0;const eq=(a,b)=>{assert.deepEqual(a,b);n++};
function fake(){let depth=0,ops=[];let c={save(){depth++},restore(){depth--;assert.ok(depth>=0)},fillText(s,...a){ops.push([s,...a])}};for(let k of ['beginPath','closePath','fill','stroke','ellipse','fillRect','moveTo','lineTo','translate','rotate'])c[k]=(...a)=>{assert.ok(a.every(Number.isFinite));ops.push([k,...a])};return{c,ops,depth:()=>depth}}
for(let world of Object.keys(styles)){let e=makeCelebration(world,480,250,1000),m=makeCelebration(world,480,250,1000,true);eq(e.particles.length,18);eq(m.particles.length,32);eq(particleFrame(e,999),[]);eq(particleFrame(e,2500),[]);for(let t=1000;t<2500;t+=25){for(let p of particleFrame(m,t)){assert.ok([p.x,p.y,p.r,p.alpha].every(Number.isFinite)&&p.alpha>=0&&p.alpha<=1);n++}}
 let v=new Celebration(world),f=fake();for(let i=0;i<20;i++)v.success(480,250,1000+i,true);eq(v.events.length,3);v.enter('Étape suivante',1000);v.draw(f.c,1300);eq(f.depth(),0);assert.ok(f.ops.length>100);v.draw(f.c,3000);eq(v.events.length,0);eq(v.chapter,null);
 let reduced=new Celebration(world,true),r=fake();reduced.success(100,100,1000,true);reduced.enter('Test',1000);reduced.draw(r.c,1300);eq(r.ops.length,0);eq(reduced.events.length,0);eq(reduced.chapter,null);
}
eq(makeCelebration('dnb',NaN,0,0),null);eq(transitionFrame(1000,1500,true),null);eq(transitionFrame(1000,2100),null);
let svg=await readFile('shared/victory-chest-v52.svg','utf8');for(let s of ['id="lid"','id="treasure-contents"','@keyframes open-lid','prefers-reduced-motion:no-preference'])eq(svg.includes(s),true);
console.log(n+' contrôles : effets bornés, 9 palettes, transitions et accessibilité');
