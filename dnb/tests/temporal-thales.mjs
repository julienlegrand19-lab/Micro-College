import {fillWriting,nikosWriting,thalesWriting,trigSteps} from './written-fixtures.mjs';
import {proofs} from '../temporal-guided-proofs.mjs';
async function fillProof(page,world,id){for(let [i,f] of proofs[world+':'+id].entries()){let x=page.locator('[data-proof-step="'+i+'"]');if(f.type==='select')await x.selectOption(f.answer);else await x.fill(String(f.answer))}}
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {cameraView,easeCamera,worldPoint} from '../temporal-camera.mjs';
import {stations,restore,solve,claim} from '../thales-rules.mjs';
for(const p of [{x:0,y:0},{x:480,y:270},{x:960,y:540}]){
 const v=cameraView(960,540,p,1.24);assert(v.x>=0&&v.y>=0&&v.x+v.w<=960.001&&v.y+v.h<=540.001);
 const q=worldPoint(v,250,155,{left:10,top:20,width:480,height:270});assert(Math.abs(q.x-v.x-v.w/2)<.001);assert(Math.abs(q.y-v.y-v.h/2)<.001)
}
const s=restore(null);assert(!claim(s));assert(!solve(s,'bridge',12));for(const q of stations){assert(!solve(s,q.id,'bad'));assert(solve(s,q.id,q.answer));assert(!solve(s,q.id,q.answer))}assert(claim(s));assert(restore(s).rune);
const browser=await chromium.launch({headless:true});
try{const page=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'}),errors=[];page.on('pageerror',e=>errors.push(String(e)));
const base='http://127.0.0.1:8765/dnb/';
await page.goto(base+'thales-rpm.html');assert(await page.locator('#locked').isVisible());
await page.evaluate(()=>localStorage.setItem('astreon-time-v01','true'));await page.reload();await page.locator('#start').click();
for(const q of stations){
 await page.locator('#guide').click();await page.waitForFunction(name=>document.querySelector('#act').textContent.includes(name),q.name,{timeout:15000});await page.locator('#act').click();
 if(q.kind==='length'){await fillWriting(page,thalesWriting[q.id]);await page.getByLabel('Longueur choisie',{exact:true}).fill(String(q.answer))}else await fillProof(page,'thales',q.id);
 await page.locator('dialog form button').click();await page.waitForFunction(()=>document.querySelector('#reply').textContent.includes('Réussi'));await page.locator('#close').click();
}
assert(await page.locator('#temple').isVisible());assert(!(await page.locator('#return').isVisible()));await page.locator('#temple').click();await page.waitForURL('**/thales-temple.html');await page.locator('#room').waitFor({state:'visible'});assert(await page.locator('#room').isVisible());assert((await page.locator('#room').textContent()).includes('1/3'));assert.deepEqual(errors,[]);console.log('Thalès V0.7 campaign completed');
}finally{await browser.close()}
