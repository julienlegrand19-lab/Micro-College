import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFile} from 'node:fs/promises';
import {quests,rooms,obstacles,passable} from '../dnb/crotone-rules.mjs';
let n=0;const eq=(a,b)=>{assert.deepEqual(a,b);n++};
const src=await readFile('dist-preview/dnb/art/crotone-backdrop-v54.svg','utf8');
eq(src.includes('width="1920" height="1080" viewBox="0 0 960 540"'),true);eq(src.includes('</svg>'),true);eq(/<script|<foreignObject|onload=/i.test(src),false);
const js=await readFile('dnb/crotone-rpm.mjs','utf8');eq(js.includes("crotone-backdrop-v54.svg"),true);eq(js.includes("crotone-backdrop-v16.svg"),true);
for(const q of quests)eq(passable(q.x,q.y,'market'),true);eq(quests.length,3);eq(rooms.length,3);eq(obstacles.length,7);
const global={};vm.runInNewContext(await readFile('dnb/hub-art-v52.js','utf8'),global);
function fake(){let depth=0,ops=[];const gradient={addColorStop(...a){ops.push(['stop',...a])}};let c={save(){depth++},restore(){depth--;assert.ok(depth>=0)},createLinearGradient(...a){assert.ok(a.every(Number.isFinite));return gradient},createRadialGradient(...a){assert.ok(a.every(Number.isFinite));return gradient}};for(let k of ['beginPath','closePath','clip','fill','stroke','ellipse','arc','rect','fillRect','strokeRect','moveTo','lineTo','translate'])c[k]=(...a)=>{assert.ok(a.every(Number.isFinite));ops.push([k,...a])};c.fillText=(...a)=>ops.push(['text',...a]);return {c,ops,depth:()=>depth};}
for(const open of [false,true]){const signatures=new Set();for(let index=0;index<6;index++){let a=fake();global.RPMHubArt52.gate(a.c,{x:450,y:200,color:'#e6b96a',name:'test'},{open,index,reduced:true});eq(a.depth(),0);signatures.add(JSON.stringify(a.ops))}eq(signatures.size,6);}
console.log(n+' contrôles de ressources, diversité des six portails et géométrie Crotone');
