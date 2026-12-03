import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {ResidentDirector,Patrols} from '../temporal-core/resident-director.mjs';
import {crowd} from '../temporal-story.mjs';
import {passable} from '../crotone-rules.mjs';
let d=new ResidentDirector(),a={id:'nikos',x:200,y:315,actor:'eleve_rouge'};
assert(!d.sample(a,{x:400,y:315},0).near);
assert.equal(d.sample(a,{x:120,y:315},16).face,-1);
assert(d.sample(a,{x:100,y:315},32).near);
assert(!d.sample(a,{x:79,y:315},48).near);
assert(d.sample(a,{x:220,y:315},64,{dialog:true,reduced:true}).talking);
let patrols=new Patrols(),prev=null;
for(let i=0;i<1500;i++){let t=i*16,hero={x:480,y:460};let list=patrols.sample(crowd(t),hero,t,(x,y)=>passable(x,y,'market'));for(let [j,v] of list.entries()){assert(passable(v.x,v.y,'market'));assert(Math.hypot(v.x-hero.x,v.y-hero.y)>=40||!v.moving);if(prev)assert(Math.hypot(v.x-prev[j].x,v.y-prev[j].y)<=.561)}prev=list}
const browser=await chromium.launch();
try{let page=await browser.newPage({viewport:{width:1100,height:950},reducedMotion:'reduce'}),errors=[];page.on('pageerror',e=>errors.push(String(e)));await page.goto('http://127.0.0.1:8765/dnb/crotone-rpm.html');await page.locator('#start').click();await page.locator('#hint').click();await page.waitForFunction(()=>document.querySelector('#act').textContent.includes('Nikos')&&document.querySelector('#world').dataset.npcNear?.split(',').includes('nikos'),null,{timeout:15000});await page.locator('#act').click();await page.locator('#dialog').waitFor({state:'visible'});assert.equal(await page.locator('#chatter').textContent(),'');assert.deepEqual(errors,[])}finally{await browser.close()}
