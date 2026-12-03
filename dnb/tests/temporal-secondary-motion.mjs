import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {SecondaryMotion,capeOffsets} from '../temporal-core/secondary-motion.mjs';
let m=new SecondaryMotion(),base={world:'test',zone:'dungeon',face:1,moving:true},p;
for(let i=0;i<180;i++){p=m.sample({...base,t:i*16,x:i*3,y:450});assert(Object.values(p).every(v=>Number.isFinite(v)&&Math.abs(v)<=1))}
assert(p.hem<-.5);
for(let i=180;i<360;i++)p=m.sample({...base,t:i*16,x:537,y:450,moving:false});
assert(Math.abs(p.hem)<.00001);
assert(Object.values(m.sample({...base,t:6000,x:0,y:0},{reduced:true})).every(v=>v===0));
assert.equal(capeOffsets({hem:1}).tip,9);
const browser=await chromium.launch();
try{let page=await browser.newPage({viewport:{width:844,height:390},reducedMotion:'no-preference'}),errors=[];page.on('pageerror',e=>errors.push(String(e)));await page.goto('http://127.0.0.1:8765/dnb/crotone-rpm.html');await page.locator('#start').click();await page.waitForFunction(()=>globalThis.AstreonHero120?.rpmLastPose?.secondary);await page.locator('#world').focus();await page.keyboard.down('ArrowLeft');try{await page.waitForFunction(()=>Math.abs(globalThis.AstreonHero120.rpmLastPose.secondary.tip)>2,null,{timeout:10000})}finally{await page.keyboard.up('ArrowLeft')}await page.emulateMedia({reducedMotion:'reduce'});await page.waitForFunction(()=>Object.values(globalThis.AstreonHero120.rpmLastPose.secondary).every(x=>x===0));assert.deepEqual(errors,[])}finally{await browser.close()}
