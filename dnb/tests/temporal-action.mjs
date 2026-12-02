import assert from 'node:assert/strict';
import {route,clearSegment,newDuel,shield,resolve,strike} from '../temporal-action.mjs';
import {quests,rooms,clean,complete,collect} from '../crotone-rules.mjs';
const a={x:480,y:470};
for(const q of quests){const path=route(a,q,'market',0,42);assert.ok(path.length);let prev=a;for(const p of path){assert.ok(clearSegment(prev,p,'market',0));prev=p}assert.ok(Math.hypot(prev.x-q.x,prev.y-q.y)<=42)}
assert.deepEqual(route(a,{x:480,y:125},'dungeon',0,42),[]);
const S=clean(null);for(const q of quests)assert.ok(complete(S,q,q.answer));for(const q of rooms)assert.ok(complete(S,q,q.answer));assert.ok(collect(S));
let d=newDuel();assert.ok(shield(d,1000));assert.equal(shield(d,1100),false);assert.equal(resolve(d,1250,{x:370,y:150}),'block');assert.equal(resolve(d,1300,{x:370,y:150}),'');assert.equal(strike(d,1500,{x:480,y:180}),'strike');assert.equal(strike(d,1600,{x:480,y:180}),'closed');assert.ok(shield(d,4300));assert.equal(resolve(d,4450,{x:590,y:150}),'block');assert.equal(strike(d,4700,{x:480,y:170}),'ready');
d=newDuel();assert.equal(strike(d,100,{x:480,y:170},true),'strike');assert.equal(strike(d,101,{x:480,y:170},true),'ready');
d=newDuel();assert.equal(resolve(d,1250,{x:480,y:150}),'dodge');assert.equal(resolve(d,4450,{x:590,y:150}),'hit');assert.equal(resolve(d,7650,{x:370,y:150}),'hit');assert.equal(resolve(d,10850,{x:590,y:150}),'retry');assert.equal(d.hp,3);
console.log('Temporal navigation, quest, and duel tests passed.');
