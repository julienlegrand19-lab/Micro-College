import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile,mkdtemp,rm,mkdir,writeFile} from 'node:fs/promises';
import {resolve,join,extname} from 'node:path';
import {tmpdir} from 'node:os';
import {spawn} from 'node:child_process';
import {defaultAvatar,appearance} from '../pyramides/rules.mjs';
import {current,restore,score} from '../rpm5e/rules.mjs';
const root=resolve('.'),types={'.html':'text/html; charset=utf-8','.js':'application/javascript','.mjs':'application/javascript','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp'};
let profile={...defaultAvatar,character:'mage-f',pet:'dragon-emeraude'},writes=0;
const server=createServer(async(req,res)=>{try{
 const u=new URL(req.url,'http://127.0.0.1');
 if(u.pathname==='/api/college/avatar/state'){
  if(req.method!=='GET'){writes++;res.writeHead(405);res.end('{}');return;}
  res.writeHead(200,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify({avatar:profile,owned:['dragon-emeraude'],appearance:appearance(profile)}));return;
 }
 if(req.method!=='GET'){writes++;res.writeHead(405);res.end();return;}
 const file=resolve(root,'.'+decodeURIComponent(u.pathname));if(!file.startsWith(root+'/')){res.writeHead(403);res.end();return;}
 const path=u.pathname.endsWith('/')?join(file,'index.html'):file;
 const bytes=await readFile(path);res.writeHead(200,{'Content-Type':types[extname(path)]||'application/octet-stream'});res.end(bytes);
}catch{res.writeHead(404);res.end('Not found');}});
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

 const key='rpm5e:soleane:training-v1',out='artifacts/rpm5e';
 await mkdir(out,{recursive:true});
 async function shot(name){const v=await send('Page.captureScreenshot',{format:'png'});const b=Buffer.from(v.data,'base64');assert.ok(b.length>10000);await writeFile(out+'/'+name+'.png',b);}
 const saved=()=>ev('JSON.parse(localStorage.getItem('+JSON.stringify(key)+'))');
 async function click(id){await ev('document.getElementById('+JSON.stringify(id)+').click()');}
 async function station(i){await ev('document.querySelectorAll("#quests button")['+i+'].click()');await wait(()=>ev('document.getElementById("mission").open'),'mission open');}
 async function submit(q,val){const value=JSON.stringify(String(val));await ev('(()=>{const v='+value+',n=document.querySelector("#response input[name=answer]");if(n.type==="radio"){[...document.querySelectorAll("#response input")].find(x=>x.value===v).click();}else n.value=v;document.getElementById("form").requestSubmit();})()');}
 await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
 await send('Emulation.setDeviceMetricsOverride',{width:1024,height:768,deviceScaleFactor:1,mobile:false});
 const freePath='/rpm5e/index.html';
 await go(freePath,'document.getElementById("accountStatus")?.textContent.includes("sauvegarde locale") && !!localStorage.getItem('+JSON.stringify(key)+')');
 assert.ok(await ev('document.documentElement.scrollWidth<=innerWidth+2'));
 await shot('soleane-tablette');
 await station(0);
 await shot('forge-tablette');
 let q=current(await saved());await submit(q,q.answer+1);
 assert.ok(await ev('document.getElementById("feedback").textContent.includes("résiste")'));
 assert.equal((await saved()).first.length,1);
 await go(freePath,'document.getElementById("accountStatus")?.textContent.includes("sauvegarde locale")');
 assert.equal((await saved()).first[0].correct,false);
 let n=0;
 for(let i=0;i<3;i++){
  await station(i);
  const room=['forge','locks','tower'][i];
  assert.equal(await ev('document.querySelector("#workshopScene svg").dataset.interior'),room);
  assert.equal(await ev('document.querySelector("#workshopScene svg").dataset.restored'),'false');
  assert.ok(await ev('document.getElementById("workshopScene").getBoundingClientRect().height>70'));
  assert.equal(await ev('document.querySelectorAll("#workshopProgress [data-complete=true]").length'),0);
  assert.ok(await ev('document.getElementById("missionHero").toDataURL()!==document.getElementById("npc").toDataURL()'));
  assert.ok(await ev('[...document.querySelectorAll("#workshopScene [data-room-motion]")].every(e=>getComputedStyle(e).animationName==="none")'));
  await shot('interieur-'+room+'-tablette');
  for(let j=0;j<5;j++){
   q=current(await saved());
   if(q.visual==='crates'){
    assert.ok(await ev('!document.getElementById("visual").hasAttribute("aria-hidden")'));
    for(let k=0;k<q.b;k++)await ev('[...document.querySelectorAll("#visual button")].find(b=>b.textContent.includes("Ajouter")).click()');
    assert.ok(await ev('[...document.querySelectorAll("#visual button")].find(b=>b.textContent.includes("Ajouter")).disabled'));
    await ev('[...document.querySelectorAll("#visual button")].find(b=>b.textContent.includes("Retirer")).click()');
    assert.equal(await ev('[...document.querySelectorAll("#visual button")].find(b=>b.textContent.includes("Ajouter")).disabled'),false);
    await shot('forge-paniers-tablette');
   }
   if(q.hydraulic){
    const h=q.hydraulic,v=h.kind==='divide'?q.answer:Math.round(q.answer*10);
    await ev('(()=>{const s=document.querySelector(".valve-range");s.value='+JSON.stringify(String(v))+';s.dispatchEvent(new Event("input",{bubbles:true}));})()');
    assert.equal(Number(await ev('document.getElementById("visual").dataset.overflow')),0);
    assert.equal(Number((await ev('document.querySelector("#response input").value')).replace(',','.')),q.answer);
    if(j===1)await shot('ecluses-tablette');
    await ev('document.getElementById("form").requestSubmit()');
   }else{
    if(q.visual==='gear'&&q.type==='choice'){
     assert.equal(await ev('document.querySelectorAll("#response .gear-option svg").length'),q.options.length);
     if(j===1)await shot('engrenages-tablette');
    }
    await submit(q,q.answer);
   }
   assert.ok(await ev('document.getElementById("feedback").dataset.good==="true"'));
   assert.ok(await ev('[...document.querySelectorAll("#visual button,#visual input")].every(e=>e.disabled)'));
   assert.equal(await ev('document.querySelectorAll("#workshopProgress [data-complete=true]").length'),j+1);
   if(j===4){
    assert.equal(await ev('document.querySelector("#workshopScene svg").dataset.restored'),'true');
    assert.ok(await ev('[...document.querySelectorAll("#workshopScene [data-room-motion]")].every(e=>getComputedStyle(e).animationName==="none")'));
    await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'no-preference'}]});
    await wait(()=>ev('[...document.querySelectorAll("#workshopScene [data-room-motion]")].every(e=>getComputedStyle(e).animationName!=="none")'),room+' restored motion');
    await shot('interieur-'+room+'-restaure');
    await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
   }
   await click('next');n++;
  }
  assert.equal(await ev('document.getElementById("mission").open'),false);
 }
 const done=restore(await saved());assert.ok(done?.done);assert.equal(score(done),18.7);
 assert.equal(await ev('document.getElementById("counter").textContent'),'3 / 3');
 assert.equal(await ev('document.getElementById("final").hidden'),false);await shot('soleane-restauree');
 await click('replay');const fresh=await saved();assert.equal(fresh.first.length,0);assert.notEqual(fresh.seed,done.seed);checkErrors(freePath);
 await send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:false});
 await go(freePath,'document.getElementById("accountStatus")?.textContent.includes("sauvegarde locale")');assert.ok(await ev('document.documentElement.scrollWidth<=innerWidth+2'));await shot('soleane-mobile');await station(0);assert.ok(await ev('document.getElementById("mission").scrollWidth<=document.getElementById("mission").clientWidth+2'));await shot('forge-mobile');
 let mobileSolved=0;
 for(let i=0;i<3;i++){
  if(i>0)await station(i);
  for(let j=0;j<5;j++){
   q=current(await saved());
   assert.ok(await ev('document.getElementById("mission").scrollWidth<=document.getElementById("mission").clientWidth+2'));
   if(j>0){assert.equal(await ev('document.getElementById("encounterStory").open'),false);assert.equal(await ev('document.querySelector(".skill-details").open'),false);}
   if(j===1){assert.ok(await ev('document.getElementById("validate").getBoundingClientRect().bottom<=innerHeight+2'), 'validation visible without scrolling: '+i);await ev('document.querySelector(".skill-details summary").click()');assert.ok(await ev('document.querySelector(".skill-details").open'));await ev('document.querySelector(".skill-details summary").click()');}
   if(q.hydraulic){
    const h=q.hydraulic,v=h.kind==='divide'?q.answer:Math.round(q.answer*10);
    await ev('(()=>{const s=document.querySelector(".valve-range");s.value='+JSON.stringify(String(v))+';s.dispatchEvent(new Event("input",{bubbles:true}));})()');
    assert.equal(Number((await ev('document.querySelector("#response input").value')).replace(',','.')),q.answer);
    if(j===1)await shot('ecluses-mobile');
    await ev('document.getElementById("form").requestSubmit()');
   }else{
    if(i===2&&j===1)await shot('engrenages-mobile');
    await submit(q,q.answer);
   }
   assert.equal(await ev('document.querySelectorAll("#workshopProgress [data-complete=true]").length'),j+1);
   await click('next');mobileSolved++;
  }
 }
 assert.equal(score(await saved()),20);assert.equal(mobileSolved,15);
 await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'no-preference'}]});
 await station(2);
 assert.equal(await ev('document.querySelector("#workshopScene svg").dataset.restored'),'true');
 await click('close');
 await click('calm');assert.equal(await ev('document.body.classList.contains("calm")'),true);
 await station(2);assert.ok(await ev('[...document.querySelectorAll("#workshopScene [data-room-motion]")].every(e=>getComputedStyle(e).animationName==="none")'));
 await click('close');checkErrors(freePath);
 await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
 const accountPath='/rpm5e/index.html?compte=1';
 await go(accountPath,'document.getElementById("accountStatus")?.textContent.includes("lecture seule") && document.getElementById("world").dataset.companion==="dragon"');
 assert.ok(await ev('document.getElementById("petLabel").textContent.includes("Émeraude")'));
 assert.ok(await ev('(async()=>{const {drawAdventureIdentity}=await import("/shared/cinematic-portrait.mjs");const p=document.createElement("canvas");drawAdventureIdentity(p,AstreonHero120,'+JSON.stringify(appearance(profile))+',{species:"dragon",light:"daylight"});return p.toDataURL()===document.getElementById("portrait").toDataURL();})()'));
 await shot('soleane-profil-connecte-mobile');
 await station(0);
 assert.ok(await ev('(async()=>{const {drawAdventureIdentity}=await import("/shared/cinematic-portrait.mjs");const p=document.createElement("canvas");drawAdventureIdentity(p,AstreonHero120,'+JSON.stringify(appearance(profile))+',{species:"dragon",light:"daylight",frame:{actorCue:{expression:.32}}});return p.toDataURL()===document.getElementById("missionHero").toDataURL();})()'));
 await shot('rencontre-profil-connecte-mobile');await click('close');
 // R5.31: measure actual canvas shadow geometry for every species.
 // Canvas transforms may round to float32; tolerate 0.001 CSS pixel, not visible displacement.
 const shadowAudit=await ev(`(async()=>{const {CompanionMotion,drawCompanion,companionSpecies,companionProfile}=await import('/shared/companion-motion.mjs');const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d'),out=[];for(const species of companionSpecies){for(const reduced of [false,true]){const motion=new CompanionMotion();for(let t=0;t<=1000;t+=50){const f=motion.sample({x:100,y:150,t,species,reduced,roam:true});const ellipses=[];const ellipse=ctx.ellipse;ctx.ellipse=function(x,y,...args){if(!ellipses.length){const m=this.getTransform();ellipses.push(m.b*x+m.d*y+m.f);}return ellipse.call(this,x,y,...args);};try{drawCompanion(ctx,{...f,groundShadow:true},1.1);}finally{ctx.ellipse=ellipse;}const expected=f.y+(companionProfile(species).flying?24:6.6);if(ellipses.length!==1||!Number.isFinite(ellipses[0])||Math.abs(ellipses[0]-expected)>1e-3)throw Error(species+' shadow '+ellipses[0]+' expected '+expected);if(reduced&&(f.bob||f.joy||f.wing))throw Error(species+' calm');}out.push(species+':'+reduced);}}return out;})()`);
 assert.equal(shadowAudit.length,12);
 console.log('R5.31 shadow geometry: 252 canvas frames, six species, normal and calm.');
 profile={...profile,character:'scout',pet:''};await ev('window.dispatchEvent(new Event("focus"))');await wait(()=>ev('!document.getElementById("world").dataset.companion && document.getElementById("petLabel").textContent.includes("Sans familier")'),'companion removal');assert.equal(writes,0);checkErrors(accountPath);
 console.log('RPM5E_BROWSER_OK : '+n+' défis résolus, reprise après erreur, note 18,7/20, rejeu, deux formats, profil simulé et familier, 18 captures, 15 défis supplémentaires sur mobile, portraits du profil, animations restaurées et mode calme, paniers, réglages hydrauliques et engrenages testés.');
}finally{ws?.close();browser?.kill();server.close();await sleep(500);if(temp)await rm(temp,{recursive:true,force:true}).catch(()=>{});}
