import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {HeroMotion} from '../temporal-core/hero-motion.mjs';
import {armPose,gripLines,lookGoal} from '../temporal-core/upper-motion.mjs';
for(let side of [-1,1])for(let i=0;i<=100;i++){let a=armPose(side,{swing:Math.sin(i)*8,cast:i/100,guard:1-i/100});assert(Math.abs(Math.hypot(a.elbow[0]-a.shoulder[0],a.elbow[1]-a.shoulder[1])-Math.hypot(7,9))<1e-6);assert(Math.abs(Math.hypot(a.wrist[0]-a.elbow[0],a.wrist[1]-a.elbow[1])-Math.hypot(3,11))<1e-6)}
assert.equal(gripLines(.5).length,4);assert(lookGoal({x:0,y:0,face:1,target:{x:10,y:-10}})<0);
let motion=new HeroMotion(),p=motion.sample({t:0,x:0,y:0,face:1,world:'test',zone:'dungeon',dialog:true},{reduced:true});assert.equal(p.listen,1);assert.equal(p.arms.length,2);
const browser=await chromium.launch();try{let page=await browser.newPage({viewport:{width:844,height:390}}),errors=[];page.on('pageerror',e=>errors.push(String(e)));await page.goto('http://127.0.0.1:8765/dnb/crotone-rpm.html');await page.locator('#start').click();await page.waitForFunction(()=>globalThis.AstreonHero120?.rpmMotion35===true);await page.locator('#hint').click();await page.waitForFunction(()=>document.querySelector('#act').textContent.includes('Nikos'),null,{timeout:15000});await page.locator('#act').click();await page.locator('#dialog').waitFor({state:'visible'});await page.waitForFunction(async()=>{let {rpmWorldBridge}=await import('./temporal-core/world-bridge.mjs');return rpmWorldBridge.motion?.dialog===true});assert.deepEqual(errors,[])}finally{await browser.close()}
