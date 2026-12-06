import assert from 'node:assert/strict';import {readFile,access} from 'node:fs/promises';import {createHash} from 'node:crypto';import vm from 'node:vm';
const original={"campagne.html":"e747077a32dbe0f8cf43dd97c71293e41bf7cfbc","royaume.html":"f9726c0f98b2c4d8ab99489c5efd6af4c2bbf8be","exploration.html":"184381e48645d91b724c1982def379ba4a001339","arcade-music.js":"9334a4b05ddf2d741dfe8f787741765b96de20c6","royaume-vault.js":"86a0b64d82fd524b607c961432ef2a333ea9b4d6","micro-heroes.js":"de2f5499571ad25358481cc77edc0f5bb5ec4958","micro-bestiary.js":"d83bdb238551c06d7ed52efd1925d49dfcf77675","micro-play-prefs.js":"d65c50f513ab073d95ee7c4c43398c9e7e9dd75a","micro-grades.js":"01c2394e70ba7bcb248ff2622325570a7bce371c","micro-polish.js":"0b3d7d840f73f23409a9dfd83da31661866fc439","micro-experience.js":"93f99aa4924dd532a6e6e107fa6487dfd0051cb1","micro-boss-stage.js":"4deba2c635ee581052f15a5160c5377c93c77212","micro-fullscreen.js":"c9b6db0d0b014f37f5e2aad09d20df64eb7a55b1","micro-ui.css":"bde80fa34eee091d8273b3e27e1cfbee0c0fa278","micro-fullscreen.css":"2da90ccfaeeef88a043ca13983a5f3b81ab3f859","micro-play-prefs.css":"3655f2bb5ad918070993caae5f195dd1d58cbbb2","micro-stable-view.css":"02424e00d8a06161d848646f18c4b0cf526b5b54","micro-experience.css":"d4310bdbd146e91ed3918cab89e0a7189084fcde"};
const root='remediation/royaume/';
for(const [path,sha] of Object.entries(original)){
 const actual=await readFile(root+path),content=path==='campagne.html'?Buffer.from(actual.toString().replace(/<!-- BEGIN_RPM_SKILLS -->[\s\S]*?<!-- END_RPM_SKILLS -->/g,'')):actual,hash=createHash('sha1').update('blob '+content.length+'\0').update(content).digest('hex');
 assert.equal(hash,sha,path+' copie bit à bit');
 if(path.endsWith('.js'))new vm.Script(content.toString(),{filename:path});
 if(path.endsWith('.html')){
  const s=content.toString();
  for(const match of s.matchAll(/(?:src|href)=["'](\.\/[^"']+)["']/g))await access(root+match[1].slice(2).split('?')[0]);
  for(const match of s.matchAll(/<script>([\s\S]*?)<\/script>/g))new vm.Script(match[1],{filename:path});
 }
}
const py=await readFile(root+'pyramides.html','utf8'),clean=Buffer.from(py.replace(/<!-- BEGIN_RPM_SKILLS -->[\s\S]*?<!-- END_RPM_SKILLS -->/g,''));assert.equal(createHash('sha1').update('blob '+clean.length+'\0').update(clean).digest('hex'),"6347478bb0f779e3a24b231af4514abfb03d452e");
for(const match of py.matchAll(/(?:src|href)=["'](\.\/[^"']+)["']/g))await access(root+match[1].slice(2).split('?')[0]);for(const match of py.matchAll(/<script>([\s\S]*?)<\/script>/g))new vm.Script(match[1],{filename:'pyramides.html'});assert.ok(py.includes('geometryQuestion'));assert.equal((py.match(/data-competence-open/g)||[]).length,2);
const c=await readFile(root+'campagne.html','utf8');assert.ok(c.includes('Delta'));assert.ok(c.includes('La quête des cinq cristaux'));assert.ok(c.includes('platformEngine'));assert.ok(c.includes('RoyaumeVault'));
const sandbox={window:{}};vm.createContext(sandbox);for(const file of ['school-config.js','school-client.js'])vm.runInContext(await readFile(root+file,'utf8'),sandbox);
assert.equal(sandbox.window.MICRO_COLLEGE_API,'');assert.equal(sandbox.window.MicroCollegeSchool.online,false);assert.equal(sandbox.window.MicroCollegeSchool.configured,false);
const home=await readFile('remediation/index.html','utf8');assert.ok(home.includes('/remediation/royaume/campagne.html'));assert.ok(!home.includes('platform.html'));
console.log('ROYAUME_ORIGINAL_OK : '+Object.keys(original).length+' fichiers originaux identiques, liens et syntaxe contrôlés, mode classe neutralisé');

const {makeSkillClient}=await import('../remediation/royaume/competences.mjs');const requests=[];const fake=async(url,options)=>{requests.push({url,options});return {ok:true,json:async()=>({})}};for(const game of ['pyramides','signes']){const client=makeSkillClient(game,fake);await client.overview();await client.question();await client.answer('q1',['5','cm']);const req=requests.at(-1);assert.equal(req.url,'/api/college/competences/reponse');assert.deepEqual(JSON.parse(req.options.body),{jeu:game,id:'q1',answer:['5','cm']});assert.equal(req.options.credentials,'same-origin');}assert.throws(()=>makeSkillClient('invalid',fake));await assert.rejects(makeSkillClient('pyramides',async()=>({ok:false,status:403})).overview(),/indisponible/);console.log('DELTA_SKILL_CLIENT_OK');
