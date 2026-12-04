import {fillWriting,nikosWriting,thalesWriting,trigSteps} from './written-fixtures.mjs';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {effectAge,magicColors} from '../temporal-magic.mjs';
assert.equal(Object.keys(magicColors).length,6);
assert.equal(effectAge(100,100,950),0);assert.equal(effectAge(575,100,950),.5);assert.equal(effectAge(1050,100,950),null);assert.equal(effectAge(99,100,950),null);
const browser=await chromium.launch();
try{let page=await browser.newPage({viewport:{width:1100,height:950},reducedMotion:'reduce'}),errors=[];page.on('pageerror',e=>errors.push(String(e)));await page.goto('http://127.0.0.1:8765/dnb/crotone-rpm.html');await page.locator('#start').click();await page.locator('#hint').click();await page.waitForFunction(()=>document.querySelector('#act').textContent.includes('Nikos'),null,{timeout:15000});await page.locator('#act').click();await fillWriting(page,nikosWriting);await page.getByLabel('Longueur choisie').fill('10');await page.getByRole('button',{name:'Installer',exact:true}).click();await page.locator('#close').click();await page.waitForFunction(()=>document.querySelector('#world').dataset.magic==='reward');await page.waitForFunction(()=>document.querySelector('#world').dataset.magic==='none');assert((await page.locator('#inventory').textContent()).includes('Corde'));assert.deepEqual(errors,[])}finally{await browser.close()}
