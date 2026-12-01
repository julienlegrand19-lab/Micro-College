/* node astreon-core/test-dnb-entry.cjs */
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root={};vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../dnb/crotone-entry.js'),'utf8'),root);const E=root.AstreonCrotoneEntry;
function storage(hw,quest){return {getItem(k){return k==='gardiens-dnb-v1'?(hw===undefined?null:JSON.stringify({hw})):quest===undefined?null:JSON.stringify(quest)}};}
let checks=0;
for(const online of [true,false])for(const session of [null,{mode:'train'},{mode:'hw',finished:false},{mode:'hw',finished:true}])for(const hw of [null,{finished:false},{finished:true}])for(const readable of [true,false]){assert.equal(E.allowed({online,session,homework:hw,readable}),readable&&!online&&!(session?.mode==='hw'&&!session.finished)&&!(hw&&!hw.finished));checks++;}
assert.equal(E.read(storage(undefined,undefined)).progress,'Aventure à découvrir');
assert.equal(E.read(storage(null,{schema:1,items:['corde']})).progress,'Aventure en cours');
assert.ok(E.read(storage(null,{schema:1,items:['sceau']})).progress.includes('gardien'));
assert.ok(E.read(storage(null,{schema:1,items:['sceau','amulette'],master:true,guardian:true})).progress.includes('terminée'));
assert.ok(!E.read({getItem(){throw Error('blocked')}}).readable);assert.ok(!E.read({getItem(){return 'invalid'}}).readable);
const a=E.link({createElement(){return {setAttribute(){},addEventListener(k,v){this.click=v}}}},'Explorer',()=>false);let prevented=false;a.click({preventDefault(){prevented=true}});assert.ok(prevented&&a.hidden);assert.equal(a.target,'_blank');assert.ok(a.rel.includes('noopener'));
const d=fs.readFileSync(path.join(__dirname,'../dnb/index.html'),'utf8');const film=fs.readFileSync(path.join(__dirname,'../dnb/pythagore.html'),'utf8');
for(const s of [d,film]){assert.ok(s.includes('crotone-entry.js?v=100'));for(const m of s.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g))if(m[1].trim())new vm.Script(m[1]);}
assert.ok(fs.existsSync(path.join(__dirname,'crotone.html')));
console.log('Navigation matrix:',checks,'cases; read-only progress, local guard, links and syntax OK');
