import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {architectureLayers,drawFacade,depthOrder} from '../temporal-architecture-depth.mjs';
let layers=architectureLayers('euclid',[{x:60,y:145,w:125,h:75}]);assert.equal(layers.length,1);let f=layers[0];assert.equal(f.depth,220);for(let y of [100,219,220,221,330]){let hero={y,hero:true};assert.equal(depthOrder([f,hero])[0]===hero,y<=220)}
const browser=await chromium.launch();
try{let page=await browser.newPage({viewport:{width:1100,height:950},reducedMotion:'reduce'}),errors=[];page.on('pageerror',e=>errors.push(String(e)));const base='http://127.0.0.1:8765/dnb/';await page.goto(base+'chronolithe.html');await page.evaluate(()=>{for(let [k,v] of [['astreon-time-v01',true],['astreon-thales-v07',{done:['shadow','bridge','gate','falsegate'],rune:true}],['astreon-alexandrie-v22',{done:['sine','cosine','tangent','angle'],rune:true}],['astreon-bagdad-v24',{done:['courtyard','workshop','archive','seal'],rune:true}],['astreon-pise-v26',{done:['cloth','grain','cargo','oil'],rune:true}]])localStorage.setItem(k,JSON.stringify(v))});
for(let world of ['thales','alexandria','baghdad','pisa','euclid']){await page.goto(base+world+'-rpm.html');await page.locator('#start').click();await page.waitForFunction(()=>document.querySelector('#world').getContext('2d').getImageData(480,270,1,1).data[3]===255);await page.locator('#guide').click();await page.waitForFunction(()=>!document.querySelector('#act').disabled,null,{timeout:15000});assert.deepEqual(errors,[])}
}finally{await browser.close()}
