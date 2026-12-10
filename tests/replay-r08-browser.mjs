// R08 integration smoke: real packaged pages through the production routing code,
// Chromium and a local fake ASSETS binding. No access to live accounts or D1.
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile,mkdtemp,rm,mkdir,writeFile} from 'node:fs/promises';
import {resolve,join,extname} from 'node:path';
import {tmpdir} from 'node:os';
import {spawn} from 'node:child_process';
const workerSource=await readFile('dist-officiel/_worker.js','utf8');
const {default:worker,arcadeNew,deltaSkillQuestion}=await import('data:text/javascript;base64,'+Buffer.from(workerSource+'\nexport {arcadeNew,deltaSkillQuestion};').toString('base64'));
const root=resolve('dist-officiel'),types={'.html':'text/html; charset=utf-8','.js':'application/javascript','.mjs':'application/javascript','.css':'text/css','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.mp3':'audio/mpeg','.wav':'audio/wav'};
const assets={async fetch(req){
 const path=decodeURIComponent(new URL(req.url).pathname),file=resolve(root,'.'+path);
 if(file!==root&&!file.startsWith(root+'/'))return new Response('Forbidden',{status:403});
 const candidates=path.endsWith('/')?[join(file,'index.html')]:[file,file+'.html',join(file,'index.html')];
 for(const p of candidates){try{const bytes=await readFile(p);return new Response(req.method==='HEAD'?null:bytes,{headers:{'Content-Type':types[extname(p)]||'application/octet-stream'}});}catch{}}
 return new Response('Not found',{status:404});
}};
const {appearance:makeAppearance}=await import('../pyramides/rules.mjs');
const mockAccounts=new Map();
const profileA={character:'mage-f',skin:'#85563f',hair:'#30283c',base:'#765697',garment:'scholar',trim:'#c3d1db',headwear:'none',hairstyle:'longwaves',cape:'cape-nil',magic:'',head:'',pet:'dragon-emeraude'};
const profileB={...profileA,character:'scout',skin:'#e1b68c',hair:'#9d5137',base:'#397b85',garment:'traveler',hairstyle:'crew',cape:'',pet:''};
let mockIdentity=profileA,mockRevision=7,identityWrites=0;
const server=createServer(async(req,res)=>{try{
 const u=new URL(req.url,'http://127.0.0.1');
 // QP15 account fixtures deliberately bypass only the authenticated HTML route;
 // all packaged JS, styling, API calls and the actual canvas renderer are real.
 if(u.searchParams.get('qp15test')==='1'&&['/pyramides/index.html','/alchimiste/index.html'].includes(u.pathname)){
  const page=await assets.fetch(new Request('http://127.0.0.1:'+server.address().port+u.pathname));
  res.writeHead(page.status,Object.fromEntries(page.headers));res.end(Buffer.from(await page.arrayBuffer()));return;
 }
 if(['/api/college/avatar/state','/api/college/alchimiste/state'].includes(u.pathname)){
  if(req.method!=='GET'){identityWrites++;res.writeHead(405);res.end('{}');return;}
  res.writeHead(200,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify({classe:'4 Test',done:[],owned:['cape-nil','dragon-emeraude'],avatar:mockIdentity,appearance:makeAppearance(mockIdentity),avatarRevision:mockRevision,customized:true,attempts:0,practice:0,first:{}}));return;
 }
 if(u.pathname==='/api/college/avatar/equip'){identityWrites++;res.writeHead(409);res.end('{}');return;}
 if(u.pathname.startsWith('/api/college/expeditions/')){
  const data=req.method==='POST'?JSON.parse(await new Promise(resolve=>{let b='';req.on('data',x=>b+=x);req.on('end',()=>resolve(b));})):{};
  const id=u.searchParams.get('jeu')||data.jeu;let g=mockAccounts.get(id)||{};
  if(u.pathname.endsWith('/start')||u.pathname.endsWith('/restart')){g=arcadeNew(g,id);mockAccounts.set(id,g);}
  res.writeHead(200,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify({scope:'mock-scope',revision:g.revision||0,attempt:g.attempt||null,state:g.state||null,appearance:makeAppearance(mockIdentity)}));return;
 }

 if(u.pathname.startsWith('/api/college/delta/')){
  const data=req.method==='POST'?JSON.parse(await new Promise(resolve=>{let b='';req.on('data',x=>b+=x);req.on('end',()=>resolve(b));})):{};
  let result;
  if(u.pathname.endsWith('/state'))result={identifiant:'E13',scope:'delta-browser-scope',avatar:mockIdentity,appearance:makeAppearance(mockIdentity),avatarRevision:mockRevision,progress:null,revision:0};
  else if(u.pathname.endsWith('/defi')){const q=deltaSkillQuestion(Number(u.searchParams.get('world')),0);result={level:2,question:{id:q.id,skill:q.skill,text:q.text,fields:q.fields.map(({label})=>({label})),confirmation:false,ticket:'mock-delta-ticket'}};}
  else if(u.pathname.endsWith('/defi-answer')){const q=deltaSkillQuestion(data.world,0),expected=q.fields.map(f=>String(Array.isArray(f.answer)?f.answer[0]:f.answer));assert.equal(data.scope,'delta-browser-scope');assert.equal(data.ticket,'mock-delta-ticket');assert.deepEqual(data.answer,expected);result={correct:true,details:expected.map(()=>true),explain:q.explain,competences:[{code:'CA',niveau:3,confirmations:0}]};}
  else if(u.pathname.endsWith('/save'))result={ok:true,revision:data.revision+1};
  else{res.writeHead(404);res.end('{}');return;}
  res.writeHead(200,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify(result));return;
 }
 const request=new Request('http://127.0.0.1:'+server.address().port+req.url,{method:req.method,headers:req.headers});
 const answer=await worker.fetch(request,{ASSETS:assets});
 res.writeHead(answer.status,Object.fromEntries(answer.headers));res.end(Buffer.from(await answer.arrayBuffer()));
 }catch(e){res.writeHead(500);res.end(String(e));}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
let temp,browser,port;let startupLog='';
async function launchBrowser(){
 for(let attempt=0;attempt<3;attempt++){
  temp=await mkdtemp(join(tmpdir(),'replay-r08-'));startupLog='';
  browser=spawn(process.env.BROWSER||'google-chrome',['--headless=new','--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--remote-debugging-port=0','--user-data-dir='+temp,'--window-size=1280,900','about:blank'],{stdio:['ignore','ignore','pipe']});
  browser.stderr.on('data',b=>{startupLog=(startupLog+b.toString()).slice(-4000);});
  browser.on('error',e=>{startupLog+=String(e);});
  try{return await wait(async()=>Number((await readFile(join(temp,'DevToolsActivePort'),'utf8')).split('\n')[0]),'Chromium startup',30000);}
  catch(e){console.error('Chromium startup attempt '+(attempt+1)+': '+e.message+' '+startupLog);browser.kill();await sleep(700);await rm(temp,{recursive:true,force:true}).catch(()=>{});if(attempt===2)throw e;}
 }
}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function wait(fn,label,ms=20000){const end=Date.now()+ms;let last;while(Date.now()<end){try{last=await fn();if(last)return last;}catch(e){last=e.message;}await sleep(100);}throw Error(label+' : '+JSON.stringify(last));}
let ws,seq=0;const pending=new Map(),errors=[];
try{
 port=await launchBrowser();
 const page=await wait(async()=>(await (await fetch('http://127.0.0.1:'+port+'/json/list')).json()).find(p=>p.type==='page'),'Chromium target');
 ws=new WebSocket(page.webSocketDebuggerUrl);
 await new Promise((ok,fail)=>{ws.addEventListener('open',ok,{once:true});ws.addEventListener('error',fail,{once:true});});
 ws.addEventListener('message',e=>{const m=JSON.parse(e.data);if(m.id){const p=pending.get(m.id);if(p){pending.delete(m.id);m.error?p.reject(Error(m.error.message)):p.resolve(m.result);}}else if(m.method==='Runtime.exceptionThrown'){errors.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);}else if(m.method==='Network.responseReceived'&&m.params.response.status>=400&&/\.(?:mjs|js)(?:\?|$)/.test(m.params.response.url))errors.push(m.params.response.status+' '+m.params.response.url);});
 const send=(method,params={})=>new Promise((resolve,reject)=>{const id=++seq;pending.set(id,{resolve,reject});ws.send(JSON.stringify({id,method,params}));});
 const ev=async expression=>{const r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);return r.result.value;};
 await send('Page.enable');await send('Runtime.enable');await send('Network.enable');
 await send('Page.addScriptToEvaluateOnNewDocument',{source:'window.confirm=()=>true;'});
 async function go(path,ready){errors.length=0;await send('Page.navigate',{url:origin+path});try{await wait(()=>ev('location.href==='+JSON.stringify(origin+path)+' && document.readyState==="complete" && ('+ready+')'),path);await sleep(200);}catch(e){console.error('R08_DIAGNOSTIC',path,JSON.stringify(await ev('({href:location.href,title:document.title,status:document.getElementById("status")?.textContent,body:document.body?.innerText.slice(0,600),scripts:[...document.scripts].map(s=>s.src)})')),errors);throw e;}}
 function checkErrors(path){assert.deepEqual(errors,[],path+' runtime errors');}
 let games=0;
 for(const id of ['signes','pythagore','thales','decimaux','fractions','scratch']){
  const path='/arcades/?jeu='+id,key='rpm-libre-v1:expedition:'+id;
  await go(path,'!!document.getElementById("reset")?.onclick && !!localStorage.getItem('+JSON.stringify(key)+')');
  const previous=await ev('JSON.parse(localStorage.getItem('+JSON.stringify(key)+')).generated');
  assert.equal(previous.flat().length,15);
  await ev('(()=>{const k='+JSON.stringify(key)+',s=JSON.parse(localStorage.getItem(k));s.earned=true;s.passed=["0:0"];s.first={"0:0":true};localStorage.setItem(k,JSON.stringify(s));})()');
  await go(path,'!!document.getElementById("reset")?.onclick');
  await ev('document.getElementById("reset").click()');
  const now=await ev('JSON.parse(localStorage.getItem('+JSON.stringify(key)+'))');
  assert.equal(now.earned,true);assert.equal(now.history.at(-1).first['0:0'],true);assert.deepEqual(now.history.at(-1).generated,previous);assert.deepEqual(now.passed,[]);assert.notDeepEqual(now.generated,previous);
  checkErrors(path);games++;
 }
 for(const kind of ['pyramides','alchimiste']){
  const path='/libre/'+kind+'/',key='rpm-libre-v1:'+kind,first=kind==='pyramides'?'atelier':'boutique';
  await go(path,'document.getElementById("status")?.textContent.includes("Mode libre") && !!document.getElementById("replay")?.onclick');
  const previous=await ev('JSON.parse(localStorage.getItem('+JSON.stringify(key)+')).generated');
  assert.equal(Object.values(previous).flat().length,kind==='pyramides'?20:30);
  await ev('(()=>{const k='+JSON.stringify(key)+',s=JSON.parse(localStorage.getItem(k));s.passed=['+JSON.stringify(first+':0')+'];s.firstQuestions={['+JSON.stringify(first+':0')+']:true};localStorage.setItem(k,JSON.stringify(s));const a=JSON.parse(localStorage.getItem("rpm-libre-v1:avatar"));a.customized=true;localStorage.setItem("rpm-libre-v1:avatar",JSON.stringify(a));})()');
  await go(path,'document.getElementById("status")?.textContent.includes("Mode libre")');
  await ev('document.getElementById("replay").click()');
  const now=await wait(()=>ev('(()=>{const s=JSON.parse(localStorage.getItem('+JSON.stringify(key)+'));return s.history?.length?s:null})()'),kind+' replay');
  assert.equal(now.history.at(-1).firstQuestions[first+':0'],true);assert.deepEqual(now.history.at(-1).generated,previous);assert.deepEqual(now.passed,[]);assert.notDeepEqual(now.generated,previous);
  await go(path,'document.getElementById("status")?.textContent.includes("Mode libre")');
  assert.deepEqual(await ev('JSON.parse(localStorage.getItem('+JSON.stringify(key)+')).generated'),now.generated);
  checkErrors(path);games++;
 }
 const path='/libre/dnb/chronolithe.html';
 await go(path,'!!window.__RPM_CAMPAIGN__ && [...document.querySelectorAll("button")].some(b=>b.textContent.includes("Rejouer toute l’aventure"))');
 await ev('localStorage.setItem("astreon-time-v01","true");[...document.querySelectorAll("button")].find(b=>b.textContent.includes("Rejouer toute l’aventure")).click()');
 await wait(()=>ev('window.__RPM_CAMPAIGN__?.active && [...document.querySelectorAll("button")].some(b=>b.textContent.includes("Retour à ma première aventure"))'),'DNB nouvelle campagne');
 assert.notEqual(await ev('localStorage.getItem("astreon-time-v01")'),'true');
 await ev('[...document.querySelectorAll("button")].find(b=>b.textContent.includes("Retour à ma première aventure")).click()');
 await wait(()=>ev('window.__RPM_CAMPAIGN__ && !window.__RPM_CAMPAIGN__.active && [...document.querySelectorAll("button")].some(b=>b.textContent.includes("Reprendre ma nouvelle campagne"))'),'DNB retour');
 assert.equal(await ev('localStorage.getItem("astreon-time-v01")'),'true');checkErrors(path);games++;
 await go('/remediation/royaume/campagne.html?libre=1','!!document.getElementById("deltaRestart") && !!document.getElementById("again")');
 checkErrors('Delta');games++;
 assert.equal(games,10);
 for(const id of ['signes','pythagore','thales','decimaux','fractions','scratch']){
  const path='/arcades/?jeu='+id+'&compte=1',key='rpm-libre-v1:expedition:'+id;
  await go(path,'document.querySelector(".fine")?.textContent.includes("Mode collège") && !!document.getElementById("reset")?.onclick');
  const local=await ev('localStorage.getItem('+JSON.stringify(key)+')'),old=mockAccounts.get(id).attempt;
  await ev('document.getElementById("reset").click()');
  await wait(()=>mockAccounts.get(id).attempt!==old,'compte '+id+' restart');
  await wait(()=>ev('document.getElementById("count")?.textContent==="0/3" && document.getElementById("progress")?.value===0'),'compte '+id+' saved');await sleep(250);
  assert.equal(await ev('localStorage.getItem('+JSON.stringify(key)+')'),local);checkErrors(path);
 }
 console.log('R12_CHROMIUM_OK : six modes collège ouverts et redémarrés sans écrire dans le stockage libre (API simulée)');
 const deltaPath='/remediation/royaume/campagne.html?compte=1';
 await go(deltaPath,'!!document.getElementById("deltaSkillStart")?.onclick && !document.getElementById("deltaSkillPanel")?.hidden');
 await ev('if(!document.getElementById("story").hidden)document.getElementById("storySkip").click()');
 await wait(()=>ev('!document.getElementById("intro").hidden'),'Delta intro');
 await ev('document.getElementById("deltaSkillWorld").value="3";document.getElementById("deltaSkillStart").click()');
 await wait(()=>ev('!document.getElementById("deltaSkillForm").hidden'),'Delta défi ouvert');
 const q13=deltaSkillQuestion(3,0),answers13=q13.fields.map(f=>String(Array.isArray(f.answer)?f.answer[0]:f.answer));
 await ev('(()=>{const a='+JSON.stringify(answers13)+';[...document.querySelectorAll("#deltaSkillFields input")].forEach((el,i)=>el.value=a[i]);document.getElementById("deltaSkillForm").requestSubmit();})()');
 await wait(()=>ev('document.getElementById("deltaSkillStatus").textContent.startsWith("Réussi !")'),'Delta défi corrigé');
 assert.ok(await ev('document.getElementById("deltaSkillTitle").textContent.includes("3/4")'));checkErrors(deltaPath);
 console.log('R13_CHROMIUM_OK : Delta collège, formulaire de division, réponses envoyées et niveau affiché (API simulée)');



 // QP13: real packaged workshop pages, actual controls, two viewport sizes.
 const parkIds=['cuisine','robots','abyssia','enquetes','andromede','city','hasards','miroirs','solides'];
 const clickAction=async a=>ev('(()=>{const a='+JSON.stringify(a)+';const b=[...document.querySelectorAll("#controls button[data-action]")].find(b=>{const x=JSON.parse(b.dataset.action);return Object.keys(a).every(k=>x[k]===a[k]);});if(!b||b.disabled)throw Error("Control unavailable: "+JSON.stringify(a));b.click();return true;})()');
 const clickId=async id=>ev('document.getElementById('+JSON.stringify(id)+').click()');
 let parkVisits=0,parkSolved=0,visualCaptures=0;
 await mkdir('artifacts/audit/qp14',{recursive:true});
 async function capturePark(id,kind,selector){
  const box=await ev('(()=>{const e=document.querySelector('+JSON.stringify(selector)+');const b=e.getBoundingClientRect();return {x:b.x+scrollX,y:b.y+scrollY,width:b.width,height:b.height};})()');
  assert.ok(box.width>100&&box.height>100&&box.x>=0&&box.y>=0,id+' '+kind+' screenshot bounds');
  const png=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:true,clip:{...box,scale:1}});
  const bytes=Buffer.from(png.data,'base64');assert.ok(bytes.length>10000,id+' '+kind+' screenshot content');
  await writeFile('artifacts/audit/qp14/'+id+'-'+kind+'.png',bytes);visualCaptures++;
 }
 for(const [width,height] of [[390,844],[1024,768]]){
  await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:false});
  await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
  for(const id of parkIds){
   const path='/remediation/parc/atelier.html?jeu='+id+'&mission=1';
   await go(path,'!!document.getElementById("verify")?.onclick && !!document.getElementById("controls").children.length');
   assert.ok(await ev('document.documentElement.scrollWidth<=innerWidth+2'),id+' page overflow '+width);
   assert.equal(await ev('document.getElementById("soundToggle").getAttribute("aria-pressed")'),'false');
   if(width===1024){assert.equal(await ev('document.querySelectorAll("#stage [data-qp14-material]").length'),1);await capturePark(id,'stage','#stage');}
   await clickId('exploreOpen');
   assert.equal(await ev('document.getElementById("exploreDialog").open'),true);
   assert.equal(await ev('document.querySelectorAll("[data-observation-marker]").length'),5);
   await clickId('exploreObserve');
   assert.equal(await ev('document.getElementById("exploreObservation").hidden'),false);
   assert.ok(await ev('document.getElementById("exploreObservation").textContent.endsWith("?")'));
   assert.ok(await ev('document.getElementById("adventureChapter").textContent.includes("0/5 lieux restaurés")'));
   await clickId('exploreDialogue');
   assert.ok(await ev('document.getElementById("introDialog").open'));
   if(width===1024){assert.equal(await ev('document.querySelectorAll("#introArt [data-qp14-costume]").length'),2);await capturePark(id,'intro','#introArt');}
   await clickId('introClose');await clickId('exploreClose');
   await wait(()=>ev('!document.getElementById("exploreDialog").open && !document.getElementById("introDialog").open && !document.getElementById("exploreArt").children.length && !document.getElementById("introArt").children.length'),id+' return');
   if(width===390){
    if(id==='cuisine')for(let i=0;i<6;i++)await clickAction({type:'toggle',i});
    if(id==='robots'){await clickAction({type:'append',i:0});await clickAction({type:'append',i:1});await clickAction({type:'run'});}
    if(id==='abyssia'){await clickAction({type:'move',delta:-5});for(let i=0;i<4;i++)await clickAction({type:'move',delta:-1});}
    if(id==='enquetes'){
     await ev('(()=>{for(const id of ["left","right"]){const el=document.getElementById(id);el.value="100";el.dispatchEvent(new Event("input",{bubbles:true}));}})()');
     await clickAction({type:'conclusion',value:'reciproque'});
    }
    if(id==='andromede')await ev('(()=>{const inputs=document.querySelectorAll("#controls input[type=range]");for(const [i,v] of [72,4].entries()){inputs[i].value=String(v);inputs[i].dispatchEvent(new Event("input",{bubbles:true}));}})()');
    if(id==='city'){for(let i=0;i<3;i++)await clickAction({type:'size',key:'w',delta:1});for(let i=0;i<2;i++)await clickAction({type:'size',key:'h',delta:1});}
    if(id==='hasards'){for(let i=0;i<2;i++)await clickAction({type:'toggle',i});for(let i=0;i<20;i++)await clickAction({type:'draw'});}
    if(id==='miroirs'){for(const [i,[x,y]] of [[9,2],[7,2],[8,4]].entries()){await clickAction({type:'select',i});for(let k=0;k<x;k++)await clickAction({type:'move',dx:1,dy:0});for(let k=0;k<y;k++)await clickAction({type:'move',dx:0,dy:1});}}
    if(id==='solides')for(let i=0;i<2;i++)await clickAction({type:'layer',delta:1});
    await clickId('verify');
    assert.equal(await ev('document.getElementById("feedback").className'),'good',id+' actual answer');
    assert.ok(await ev('document.getElementById("adventureChapter").textContent.includes("1/5 lieux restaurés")'));
    await clickId('exploreOpen');await clickId('exploreMission');
    await wait(()=>ev('!document.getElementById("exploreDialog").open && !document.getElementById("exploreArt").children.length && !document.getElementById("verify").hidden'),id+' replay');
    assert.ok(await ev('document.getElementById("adventureChapter").textContent.includes("1/5 lieux restaurés")'));
    await clickId('variantStart');
    const before=await ev('["story","accessibleFacts"].map(id=>document.getElementById(id).textContent).join("|")');
    await clickId('variantStart');
    const after=await ev('["story","accessibleFacts"].map(id=>document.getElementById(id).textContent).join("|")');
    assert.notEqual(after,before,id+' renewed challenge');
    await clickId('variantBack');
    assert.ok(await ev('document.getElementById("step").textContent.startsWith("MISSION")'));
    parkSolved++;
   }
   checkErrors(path);parkVisits++;
  }
 }
 // QP15: actual account avatars and equipped pets on the two narrative games.
 await mkdir('artifacts/audit/qp15',{recursive:true});
 await send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:false});
 let identityChecks=0;
 const canvasIdentity=async (profile,game)=>ev('(async()=>{const {appearance}=await import("/pyramides/rules.mjs");const {drawAdventureIdentity}=await import("/shared/cinematic-portrait.mjs");const canvas=document.getElementById("playerPortrait"),expected=document.createElement("canvas"),p='+JSON.stringify(profile)+';drawAdventureIdentity(expected,AstreonHero120,appearance(p),{species:p.pet==="dragon-emeraude"?"dragon":null,light:'+JSON.stringify(game==='pyramides'?'daylight':'crystal')+',frame:{actorCue:{expression:.32}}});return canvas.width===384&&canvas.height===416&&canvas.toDataURL()===expected.toDataURL();})()');
 for(const game of ['pyramides','alchimiste']){
  mockIdentity=profileA;mockRevision=7;
  const path='/'+game+'/index.html?compte=1&qp15test=1';
  await go(path,'document.getElementById("status")?.textContent.includes("inventaire synchronisé")');
  assert.equal(await ev('document.getElementById("playerPortrait").dataset.character'),'mage-f');
  assert.equal(await ev('document.getElementById("playerPortrait").dataset.companion'),'dragon');
  assert.ok(await canvasIdentity(profileA,game),game+' profile A exact pixels');await wait(()=>ev('document.getElementById("world").dataset.qp15Companion==="dragon"'),game+' rendered map pet');
  const before=await ev('document.getElementById("playerPortrait").toDataURL()');
  // A real GET refresh through the visibility/focus callback; no equip write.
  mockIdentity=profileB;mockRevision=8;await ev('window.dispatchEvent(new Event("focus"))');
  await wait(()=>ev('document.getElementById("playerPortrait").dataset.character==="scout"'),game+' account refresh');
  assert.equal(await ev('document.getElementById("playerPortrait").dataset.companion'),'');await wait(()=>ev('!document.getElementById("world").dataset.qp15Companion'),game+' pet unequipped');
  assert.ok(await canvasIdentity(profileB,game),game+' profile B exact pixels');
  assert.notEqual(await ev('document.getElementById("playerPortrait").toDataURL()'),before);
  mockIdentity=profileA;mockRevision=9;await ev('window.dispatchEvent(new Event("focus"))');
  await wait(()=>ev('document.getElementById("playerPortrait").dataset.companion==="dragon"'),game+' restored profile');
  await ev('document.querySelector("#questList .questCard[data-state=active]").click()');
  await wait(()=>ev('document.getElementById("talk").open'),game+' first mission');
  assert.ok(await ev('document.getElementById("npcPortrait").width===384 && document.getElementById("npcPortrait").height===416'));
  assert.ok(await ev('document.getElementById("npcPortrait").toDataURL()!==document.getElementById("playerPortrait").toDataURL()'));
  assert.ok(await ev('document.getElementById("npcCaption").textContent.length>0&&document.getElementById("playerCompanion").textContent.includes("Émeraude")'));
  assert.ok(await ev('document.getElementById("talk").scrollWidth<=document.getElementById("talk").clientWidth+2'));
  assert.ok(await canvasIdentity(profileA,game));
  const png=await send('Page.captureScreenshot',{format:'png'});
  await writeFile('artifacts/audit/qp15/'+game+'-mobile-dialogue.png',Buffer.from(png.data,'base64'));
  await clickId('close');checkErrors(path);identityChecks+=3;
 }
 assert.equal(identityWrites,0);
 // Same saved free appearance across the hub and each of the twelve DNB maps.
 await ev('localStorage.setItem("rpm-libre-v1:avatar",'+JSON.stringify(JSON.stringify({avatar:{...profileA,cape:''},appearance:makeAppearance({...profileA,cape:''}),customized:true}))+')');
 const dnbMaps=['chronolithe','crotone-rpm','thales-rpm','alexandria-rpm','baghdad-rpm','pisa-rpm','euclid-rpm','vesper-rpm','thales-temple','alexandria-temple','baghdad-temple','pisa-temple','euclid-temple'];
 let petMaps=0;
 for(const id of dnbMaps){
  const path='/libre/dnb/'+id+'.html';
  await go(path,'!!window.__RPM_AVATAR__ && !!document.querySelector("canvas")');
  await ev('if(document.getElementById("start") && !document.getElementById("intro")?.hidden)document.getElementById("start").click()');
  await wait(()=>ev('!!document.querySelector("canvas[data-qp15-companion=dragon]")'),id+' companion draw');
  assert.equal(await ev('window.__RPM_AVATAR__.character'),'mage-f');
  checkErrors(path);petMaps++;
 }
 // Six different mechanical adventures, including vehicle and robot maps.
 for(const id of ['signes','pythagore','thales','decimaux','fractions','scratch']){
  const path='/arcades/?jeu='+id+'&compte=1';mockIdentity=profileA;mockRevision=10;
  await go(path,'!!document.querySelector("canvas[data-qp15-companion=dragon]")');
  checkErrors(path);petMaps++;
 }
 // Delta keeps the account avatar and its own gameplay-only spells.
 mockIdentity=profileA;mockRevision=10;
 await go('/remediation/royaume/campagne.html?compte=1','!!document.querySelector("[data-level]")?.onclick && !document.getElementById("authConnected").hidden');
 await ev('if(!document.getElementById("story").hidden)document.getElementById("storySkip").click()');
 await wait(()=>ev('!document.getElementById("intro").hidden'),'Delta account intro');
 await ev('document.querySelector("[data-level]").click()');
 await wait(()=>ev('!!document.querySelector("canvas[data-qp15-companion=dragon]")'),'Delta companion draw');
 checkErrors('Delta companion');petMaps++;
 assert.equal(petMaps,20);
 console.log('QP15_MAPS_OK : '+petMaps+' cartes équipées (13 DNB, 6 expéditions, Delta collège simulé).');
 console.log('QP15_IDENTITY_OK : '+identityChecks+' contrôles de profil et de rendu exact, deux dialogues HD, aucun changement de profil envoyé.');
 await send('Emulation.clearDeviceMetricsOverride');await send('Emulation.setEmulatedMedia',{features:[]});
 assert.equal(visualCaptures,18);
 console.log('QP14_VISUAL_OK : '+visualCaptures+' captures des neuf ateliers et rencontres, contrôle des couches et cadrage.');
 console.log('QP13_BROWSER_OK : '+parkVisits+' ouvertures sur deux formats, '+parkSolved+' missions résolues, dialogues, observations et rejeu.');
 console.log('REPLAY_R08_CHROMIUM_OK : '+games+' jeux ouverts, 9 redémarrages et reprise, Delta chargé, aucun module JS manquant ni exception non gérée');
}finally{ws?.close();browser?.kill();server.close();await sleep(500);if(temp)await rm(temp,{recursive:true,force:true}).catch(()=>{});}
