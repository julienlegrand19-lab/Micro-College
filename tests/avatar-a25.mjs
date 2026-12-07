import assert from 'node:assert/strict';
import {readFile,access} from 'node:fs/promises';
import {choices,defaultAvatar,items,validateAvatar,appearance} from '../pyramides/rules.mjs';
import {characterCardModel} from '../shared/character-card.mjs';
import {galleryItems,workshopRoom,mirrorOptions,shouldAnimateWorkshop} from '../shared/avatar-workshop.mjs';
import vm from 'node:vm';
const box={};vm.runInNewContext(await readFile('dnb/hero-art-120.js','utf8'),box);const art=box.AstreonHero120;
// Full round-trip through the saved avatar schema and private card. Every legitimate
// hair/garment combination is retained; unearned rewards never become equipped.
let variants=0;
for(const character of choices.character)for(const hairstyle of choices.hairstyle)for(const garment of choices.garment){
 const original={...defaultAvatar,character,hairstyle,garment,headwear:'none',pet:'dragon-emeraude'};
 const saved=validateAvatar(JSON.parse(JSON.stringify(original)),['dragon-emeraude']);
 assert.deepEqual(saved,original);
 assert.equal(validateAvatar(original,[]),null);
 const card=characterCardModel({identifiant:'DEMO',classe:'4 Test'},{avatar:saved,owned:['dragon-emeraude'],customized:true},{competences:[{nom:'Calculer',niveau:3}]});
 assert.equal(card.avatar.character,character);assert.equal(card.equipment[0].id,'dragon-emeraude');assert.equal(card.skills[0].level,3);
 assert.equal(appearance(card.avatar).hairstyle,hairstyle);assert.equal(appearance(card.avatar).garment,garment);
 variants++;
}
assert.equal(variants,800);
assert.equal(galleryItems(items,[],false).some(x=>x.owned),false);
assert.equal(workshopRoom('hairstyle'),'hair');
assert.equal(workshopRoom('garment'),'clothes');
assert.equal(shouldAnimateWorkshop({open:true,visible:false,reduced:false,view:'turn',light:'torch'}),false);
// API guard: shared resources in free mode are GET/HEAD assets only. Real route function
// tested against a recording asset binding; no D1 database or student credentials are used.
const source=await readFile('_worker.js','utf8');
const start=source.indexOf('async function freePage(req,env)'),end=source.indexOf('\nexport default',start);
assert.ok(start>=0&&end>start);
const freePage=new Function('RPM_PAGES',source.slice(start,end)+';return freePage;')(new Set(['chronolithe.html']));
const fetched=[];const env={ASSETS:{fetch:async req=>{fetched.push({path:new URL(req.url).pathname,method:req.method});return new Response('asset');}}};
const req=(path,method='GET')=>new Request('https://audit.example'+path,{method});
for(const p of ['avatar-workshop.mjs','avatar-workshop.css','companion-motion.mjs','character-card.mjs']){
 assert.equal((await freePage(req('/libre/shared/'+p),env)).status,200);
 assert.equal(fetched.at(-1).path,'/shared/'+p);
}
assert.equal((await freePage(req('/libre/shared/avatar-workshop.mjs','HEAD'),env)).status,200);
assert.equal(fetched.at(-1).method,'HEAD');
const before=fetched.length;
for(const p of ['/libre/shared/','/libre/shared/index.html','/libre/shared/.env','/libre/shared/private.json','/libre/shared/%2e%2e%2f_worker.js']){
 assert.equal((await freePage(req(p),env)).status,404);
}
assert.equal((await freePage(req('/libre/shared/avatar-workshop.mjs','POST'),env)).status,405);
assert.equal(fetched.length,before);
for(const game of ['pyramides','alchimiste']){
 const js=await readFile(game+'/mini.mjs','utf8'),html=await readFile(game+'/index.html','utf8');
 assert.ok(js.includes('createWorkshop')&&js.includes('emotionRig')&&js.includes('companionMotion'));
 assert.ok(html.includes('avatar-workshop.css'));
 assert.ok(js.includes('avatarRevision:state.avatarRevision??0'));
}
const portal=await readFile('college.js','utf8');
assert.ok(portal.includes("api('avatar/state')")&&portal.includes('epoch!==skillEpoch')&&portal.includes("cardAccount=null;cardLivret=null;cardDelta=null;$('characterCard').replaceChildren()"));
for(const p of ['shared/avatar-workshop.mjs','shared/avatar-workshop.css','shared/companion-motion.mjs','shared/character-card.mjs','college.js','college.html','_worker.js'])await access('dist-officiel/'+p);
console.log('AVATAR_A25_OK : '+variants+' avatars sérialisés, récompenses verrouillées, accès libre statique, intégration et fichiers du ZIP');

import {deltaCollection,deltaArmors,deltaSpells,deltaWorldArmorRewards,deltaWorldSpellRewards} from '../shared/delta-collection.mjs';
const campaign=await readFile('remediation/royaume/campagne.html','utf8');
for(const [key,expected] of [['ARMORS',deltaArmors],['SPELLS',deltaSpells],['ARMOR_RULES',deltaWorldArmorRewards],['AFFINITIES',deltaWorldSpellRewards]]){
 const raw=JSON.parse(campaign.match(new RegExp('const '+key+'=(\\[.*?\\]);'))[1]);
 assert.deepEqual(raw.map(x=>key==='ARMORS'||key==='SPELLS'?{id:x.id,name:x.name,color:x.color}:x.reward),expected);
}
assert.equal(deltaCollection(null).worlds,0);
const progress={records:{0:{0:{stars:1}},3:{1:{stars:2}}},armors:['prism','fake','basic','prism'],spells:['rune','fake','light'],armor:'prism'};
const beforeDelta=JSON.stringify(progress),collection=deltaCollection(progress);
assert.equal(JSON.stringify(progress),beforeDelta);
assert.deepEqual(collection.armors.map(x=>x.id),['ocean','titan','prism']);
assert.deepEqual(collection.spells.map(x=>x.id),['fire','air','rune']);
assert.equal(collection.worlds,2);assert.equal(collection.equipped.id,'prism');
assert.equal(deltaCollection({...progress,armor:'night'}).equipped,null);
const dModel=characterCardModel({identifiant:'DEMO',classe:'4 Test'},{avatar:defaultAvatar,owned:[]},{competences:[{nom:'Calculer',niveau:2}]},{progress});
assert.equal(dModel.delta.worlds,2);assert.equal(dModel.skills[0].level,2);assert.equal(dModel.equipment.length,0);
assert.equal(characterCardModel({identifiant:'DEMO',classe:'3 Test'},null,null,{progress}).delta,null);
await access('dist-officiel/shared/delta-collection.mjs');
console.log('DELTA_COLLECTION_OK : catalogue exact, acquisition formative séparée, confidentialité et aucun effet sur le livret');
