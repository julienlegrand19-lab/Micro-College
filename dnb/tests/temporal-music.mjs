import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {themes,effects,eventAt,hz,Music} from '../temporal-music.mjs';
assert.equal(Object.keys(themes).length,7);assert.equal(Object.keys(effects).length,8);assert.equal(hz(69),440);
for(const [zone,t] of Object.entries(themes)){assert.equal(t.notes.length,16);assert.equal(eventAt(zone,16).note,t.notes[0]);assert.equal(eventAt(zone,-1).note,t.notes[15]);for(let i=0;i<16;i++){const e=eventAt(zone,i);assert(Number.isFinite(hz(e.note)));assert.equal(e.bass!==null,i%4===0);assert(e.interval>0)}}
let music=new Music();music.setVolume(10);assert.equal(music.volume,1);music.setVolume(-1);assert.equal(music.volume,0);music.stop();assert.equal(music.timer,null);
const browser=await chromium.launch();
try{const page=await browser.newPage({viewport:{width:1100,height:950},reducedMotion:'reduce'}),errors=[];page.on('pageerror',e=>errors.push(String(e)));
const base='http://127.0.0.1:8765/dnb/';await page.goto(base+'crotone-rpm.html');await page.locator('#start').click();await page.locator('#sound').click();await page.waitForTimeout(800);assert.equal(await page.locator('#sound').getAttribute('aria-pressed'),'true');await page.locator('#musicVolume').fill('20');await page.locator('#sound').click();assert.equal(await page.locator('#sound').getAttribute('aria-pressed'),'false');await page.evaluate(()=>localStorage.setItem('astreon-time-v01','true'));await page.goto(base+'thales-rpm.html');await page.locator('#start').click();await page.locator('#sound').click();await page.waitForTimeout(800);await page.locator('#sound').click();assert.deepEqual(errors,[]);console.log('Audio V0.12: command controls, motifs and browser activation verified.');}finally{await browser.close()}
