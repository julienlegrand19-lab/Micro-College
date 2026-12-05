import assert from 'node:assert/strict';
import {depthActors,missionMarker,contactShadow} from '../arcades/scene-presentation.mjs';
let n=0;const eq=(a,b)=>{assert.deepEqual(a,b);n++};
const guides=[{kind:'guide',index:0,y:355},{kind:'guide',index:1,y:300},{kind:'guide',index:2,y:350}];
for(const y of [100,300,325,355,430]){const actors=[...guides,{kind:'hero',y}];const order=depthActors(actors);eq(order.map(a=>a.y),actors.map(a=>a.y).sort((a,b)=>a-b));eq(actors[3].kind,'hero');eq(order.filter(a=>a.kind==='hero').length,1);}
eq(depthActors([{kind:'hero',y:300},guides[1]])[0].kind,'guide');
const mock=()=>{let depth=0,ops=[];const gradient={addColorStop(...a){ops.push(['stop',...a])}};const c={save(){depth++},restore(){depth--;assert.ok(depth>=0)},translate(...a){ops.push(['translate',...a])},scale(...a){ops.push(['scale',...a])},createRadialGradient(...a){assert.ok(a.every(Number.isFinite));return gradient}};for(const k of ['beginPath','ellipse','fill','fillRect','stroke','arc','moveTo','lineTo'])c[k]=(...a)=>{assert.ok(a.every(Number.isFinite));ops.push([k,...a])};return {c,ops,depth:()=>depth}};
for(const done of [false,true])for(const selected of [false,true])for(const reduced of [false,true]){let m=mock();missionMarker(m.c,180,364,{accent:'#f6cb79',done,selected,reduced,t:1200});eq(m.depth(),0);eq(m.ops.some(a=>a[0]==='stop'&&a[2]===(done?'#a1edb9':'#f6cb79')+'48'),true);eq(m.ops[0],['translate',180,364]);}
for(const t of [0,100,9999]){let a=mock(),b=mock();missionMarker(a.c,180,364,{accent:'#f6cb79',selected:true,reduced:true,t:0});missionMarker(b.c,180,364,{accent:'#f6cb79',selected:true,reduced:true,t});eq(a.ops,b.ops);}
let m=mock();contactShadow(m.c,12,34,.72);eq(m.depth(),0);eq(m.ops[0],['translate',12,36]);console.log(n+' scene presentation assertions passed');
