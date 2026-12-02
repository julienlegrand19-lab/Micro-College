import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {SpriteLayers,stallSlot,fitsSlot} from '../temporal-art-calibration.mjs';
import {obstacles} from '../crotone-rules.mjs';
import {readFile} from 'node:fs/promises';
const slots=obstacles.slice(0,6).map(stallSlot);
for(const [i,s] of slots.entries()){const svg=await readFile(new URL('../art/stall-'+i+'-v18.svg',import.meta.url),'utf8');const m=svg.match(/<svg[^>]*width="(\d+)" height="(\d+)" viewBox="0 0 (\d+) (\d+)"/);assert(m);assert(fitsSlot(+m[1],+m[2],s));assert.equal(+m[3],s.w);assert.equal(+m[4],s.h);assert(svg.includes('<title>'));assert(!svg.includes('<script'))}
const browser=await chromium.launch();
try{const page=await browser.newPage({viewport:{width:1100,height:950},reducedMotion:'reduce'}),errors=[];page.on('pageerror',e=>errors.push(String(e)));await page.goto('http://127.0.0.1:8765/dnb/crotone-rpm.html');await page.waitForFunction(()=>document.documentElement.dataset.nativeStalls==='6');await page.locator('#start').click();await page.waitForTimeout(600);await page.locator('#hint').click();await page.waitForFunction(()=>document.querySelector('#act').textContent.includes('Nikos'),{},{timeout:15000});assert.deepEqual(errors,[]);console.log('6 native SVG stall assets decoded and game navigation verified.')}finally{await browser.close()}
