import assert from 'node:assert/strict';
import {nilPassable,nilRoute,worldProgress,bridgeOpen,drawNilConsequences} from '../pyramides/living-nil-v55.mjs';
import {missions} from '../pyramides/rules.mjs';
import {miniQuestions,normalizeMini,submitMini} from '../pyramides/mini-five.mjs';
let n=0;const eq=(a,b)=>{assert.deepEqual(a,b);n++};
const s=normalizeMini('pyramides',{}),start={x:100,y:460};eq(worldProgress(s),{atelier:0,rive:0,scribe:0,sanctuaire:0});eq(bridgeOpen(s),false);
const reachable=(m)=>{let p=nilRoute(start,m,33,s);eq(p.length>0,true);eq(Math.hypot(p.at(-1).x-m.x,p.at(-1).y-m.y)<=33,true);let prev=start;for(let a of p){for(let i=0;i<=10;i++)assert.ok(nilPassable(prev.x+(a.x-prev.x)*i/10,prev.y+(a.y-prev.y)*i/10,s));prev=a}};
reachable(missions[0]);reachable(missions[1]);eq(nilRoute(start,missions[2],33,s),[]);eq(nilPassable(480,240,s),false);eq(nilPassable(480,470,s),false);
for(let m of missions){let qs=miniQuestions(m);for(let i=0;i<qs.length;i++){let q=qs[i];const before=worldProgress(s)[m.id];let wrong=submitMini('pyramides',s,m,String(q.answer+1));eq(wrong.good,false);eq(worldProgress(s)[m.id],before);let good=submitMini('pyramides',s,m,String(q.answer));eq(good.good,true);eq(worldProgress(s)[m.id],i+1);if(m.id==='rive'&&i<4)eq(bridgeOpen(s),false)}if(m.id==='rive'){eq(bridgeOpen(s),true);eq(nilPassable(480,240,s),true);eq(nilPassable(480,470,s),true);reachable(missions[2]);reachable(missions[3]);}}
eq(s.done.length,4);eq(s.passed.length,20);
function fake(){let depth=0,ops=[];const gradient={addColorStop(){}};let c={save(){depth++},restore(){depth--;assert.ok(depth>=0)},createRadialGradient(){return gradient},measureText(s){return {width:s.length*6}},fillText(s,...a){ops.push(['text',s,...a])}};for(let k of ['beginPath','closePath','fill','stroke','ellipse','fillRect','moveTo','lineTo'])c[k]=(...a)=>{assert.ok(a.every(Number.isFinite),k);ops.push([k,...a])};return{c,ops,depth:()=>depth};}
let a=fake(),b=fake();drawNilConsequences(a.c,normalizeMini('pyramides',{}),0,true);drawNilConsequences(b.c,s,0,true);eq(a.depth(),0);eq(b.depth(),0);eq(a.ops.some(v=>v[1]==='PONT FERMÉ • 0/5'),true);eq(b.ops.some(v=>v[1]==='PASSAGE OUVERT'),true);eq(b.ops.some(v=>v[1]==='SCEAU OUVERT'),true);assert.notDeepEqual(a.ops,b.ops);n++;
console.log(n+' contrôles : construction progressive, ponts bloqués, déverrouillage physique, vingt défis et rendu');
