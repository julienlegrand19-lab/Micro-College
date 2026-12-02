import assert from 'node:assert/strict';
import {costumeGeometry} from './crotone-costume-v18.mjs';
let n=0;
for(const id of ['huile','pain','nikos','leon','daphne','maitre','hero'])for(const reduced of [false,true])for(const settle of [0,.5,1])for(let i=0;i<121;i++){
 const a=costumeGeometry(id,i/120,settle,Math.sin(i/120*2*Math.PI),reduced);
 assert.ok([a.width,a.hemY,a.sway,a.breeze,a.hemLeft,a.hemRight,a.backX,a.backY].every(Number.isFinite)&&a.hemLeft<a.hemRight&&a.hemY>0&&a.hemY<65&&Math.abs(a.sway)<=3.00001&&Math.abs(a.breeze)<=3.00001);
 if(reduced)assert.ok(a.sway===0&&a.breeze===0);
 if(settle===1)assert.equal(a.sway,0);
 n++;
}
assert.ok(costumeGeometry('maitre').hemY>costumeGeometry('daphne').hemY&&costumeGeometry('daphne').hemY>costumeGeometry('nikos').hemY);
console.log({costumeConfigurations:n});
