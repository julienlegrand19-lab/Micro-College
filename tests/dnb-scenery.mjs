import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFile} from 'node:fs/promises';
import {halls,dungeonHall,galleryOrnament,sanctuaryLights} from '../dnb/temporal-sanctuary-art.mjs';
let n=0;const eq=(a,b)=>{assert.deepEqual(a,b);n++};
function fake(){let depth=0,ops=[];const gradient={addColorStop(...a){assert.ok(Number.isFinite(a[0]));ops.push(['stop',...a])}};const c={save(){depth++},restore(){depth--;assert.ok(depth>=0)},createLinearGradient(...a){assert.ok(a.every(Number.isFinite));return gradient},createRadialGradient(...a){assert.ok(a.every(Number.isFinite));return gradient}};for(const k of ['beginPath','closePath','clip','fill','stroke','ellipse','arc','rect','fillRect','strokeRect','moveTo','lineTo','quadraticCurveTo','translate'])c[k]=(...a)=>{assert.ok(a.every(Number.isFinite));ops.push([k,...a])};c.fillText=(s,...a)=>{assert.ok(a.every(Number.isFinite));ops.push(['text',s,...a])};return{c,ops,depth:()=>depth};}
const global={};vm.runInNewContext(await readFile(new URL('../dnb/hub-art-v52.js',import.meta.url),'utf8'),global);const art=global.RPMHubArt52;
const positions=[[450,108],[720,180],[720,370],[450,430],[180,370],[180,180]].map(([x,y],i)=>({x,y,name:'Monde '+i,color:'#e6b96a'}));
let bg=fake();art.background(bg.c,positions);eq(bg.depth(),0);let bg2=fake();art.background(bg2.c,positions);eq(bg.ops,bg2.ops);
for(const p of positions)for(const open of [false,true])for(const done of [false,true]){let m=fake();art.gate(m.c,p,{open,done,t:2000,reduced:true});eq(m.depth(),0);eq(m.ops.some(a=>a[0]==='text'&&a[1]===p.name),true);let b=fake();art.gate(b.c,p,{open,done,t:9000,reduced:true});eq(m.ops,b.ops);}
const designs=new Set();for(const id of Object.keys(halls)){let m=fake();galleryOrnament(m.c,id,70,86,105,104);eq(m.depth(),0);designs.add(JSON.stringify(m.ops));let full=fake();dungeonHall(full.c,id);eq(full.depth(),0);let light=fake();sanctuaryLights(light.c,id,1000,true);eq(light.depth(),0);}eq(designs.size,7);
console.log(n+' contrôles de rendu Canvas déterministe et d’état graphique réussis');
