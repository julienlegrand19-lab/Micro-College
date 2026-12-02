import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const browser=await chromium.launch();
try{
 const page=await browser.newPage({viewport:{width:1100,height:950},reducedMotion:'reduce'}),errors=[];
 page.on('pageerror',e=>errors.push(String(e)));
 await page.goto('http://127.0.0.1:8765/dnb/crotone-rpm.html');await page.locator('#start').click();
 async function go(x,y,name){await page.locator('#world').click({position:{x:x*await page.locator('#world').evaluate(c=>c.clientWidth)/960,y:y*await page.locator('#world').evaluate(c=>c.clientHeight)/540}});await page.waitForFunction(n=>document.querySelector('#act').textContent.includes(n),name,{timeout:15000});await page.locator('#act').click()}
 await go(105,112,'Maison de Mélissa');await page.waitForFunction(()=>document.querySelector('#quest').textContent.includes('Maison'));
 await go(480,270,'Mosaïque');await page.locator('#close').click();
 await go(480,128,'Passage');await page.waitForFunction(()=>document.querySelector('#quest').textContent.includes('Salle oubliée'));
 await go(480,160,'Coffre oublié');await page.locator('#close').click();assert((await page.locator('#inventory').textContent()).includes('Médaillon'));
 await page.reload();await page.locator('#start').click();assert((await page.locator('#inventory').textContent()).includes('Médaillon'));assert.deepEqual(errors,[]);
 console.log('Exploration et sauvegarde V0.10 validées.');
}finally{await browser.close()}
