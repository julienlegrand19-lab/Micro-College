import {fillWriting,nikosWriting,thalesWriting,trigSteps} from './written-fixtures.mjs';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {burst,particles} from '../temporal-cinema.mjs';
let fx=[];burst(fx,12,23,100);assert.equal(fx.length,18);assert.equal(particles(fx,99).length,0);assert.equal(particles(fx,100).length,18);assert.equal(particles(fx,1200).length,0);for(let i=0;i<20;i++)burst(fx,0,0,i*10,'gold',40);assert.equal(fx.length,180);
const browser=await chromium.launch({headless:true});
try{
 const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,reducedMotion:'reduce'}),errors=[];
 page.on('pageerror',e=>errors.push(String(e)));
 await page.goto('http://127.0.0.1:8765/dnb/crotone-rpm.html');
 await page.locator('#start').click();await page.locator('#world').waitFor();
 await page.waitForFunction(()=>{const c=document.querySelector('#world');return c.getContext('2d').getImageData(400,200,1,1).data[3]>0});
 await page.locator('#hint').click();
 await page.waitForFunction(()=>document.querySelector('#act').textContent.includes('Nikos'),{},{timeout:15000});
 await page.locator('#act').click();await fillWriting(page,nikosWriting);await page.getByLabel('Longueur choisie',{exact:true}).fill('10');await page.locator('dialog button[type=submit],dialog form button').click();
 await page.waitForFunction(()=>document.querySelector('#reply').textContent.includes('Réussi'));
 await page.locator('#close').click();
 assert((await page.locator('#inventory').textContent()).includes('Corde'));
 await page.reload();await page.locator('#start').click();assert((await page.locator('#inventory').textContent()).includes('Corde'));
 for(const viewport of [{width:320,height:640},{width:844,height:390}]){await page.setViewportSize(viewport);assert(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1))}
 await page.locator('#mapToggle').click();assert(!(await page.locator('#minimap').isVisible()));
 assert.deepEqual(errors,[]);
 console.log('Crotone V0.5 Chromium smoke passed.');
}finally{await browser.close()}
