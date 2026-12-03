import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {profile} from '../temporal-residents.mjs';
let ids=['pyth','thales','ptolemy','khwarizmi','fibonacci','euclid','merit','hori','nefer','nikos','daphne','leon','melissa','artisan'];
assert.equal(new Set(ids.slice(0,6).map(id=>profile({id}).style)).size,6);
assert.equal(new Set(ids.slice(0,6).map(id=>profile({id}).detail)).size,6);
const browser=await chromium.launch();
try{let page=await browser.newPage({viewport:{width:1100,height:950}}),errors=[];page.on('pageerror',e=>errors.push(String(e)));await page.goto('http://127.0.0.1:8765/dnb/chronolithe.html');let sig=await page.evaluate(async ids=>{let {profile,residentUpper}=await import('./temporal-residents.mjs');let c=document.createElement('canvas');c.width=180;c.height=200;let ctx=c.getContext('2d');return ids.map(id=>{let p=profile({id});ctx.clearRect(0,0,180,200);ctx.save();ctx.translate(90,200);ctx.scale(2*p.width,2*p.height);residentUpper(ctx,p,1000,{reduced:true});ctx.restore();let data=ctx.getImageData(0,0,180,200).data,h=2166136261,opaque=0;for(let i=0;i<data.length;i++){h=Math.imul(h^data[i],16777619)>>>0;if(i%4===3&&data[i]>0)opaque++}return {id,h,opaque}})},ids);assert(sig.every(x=>x.opaque>1000));assert.equal(new Set(sig.map(x=>x.h)).size,ids.length);assert.deepEqual(errors,[])}finally{await browser.close()}
