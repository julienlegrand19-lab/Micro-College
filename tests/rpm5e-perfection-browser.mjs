import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile,mkdtemp,rm,mkdir,writeFile} from 'node:fs/promises';
import {resolve,join,extname} from 'node:path';
import {tmpdir} from 'node:os';
import {spawn} from 'node:child_process';
import {defaultAvatar,appearance} from '../pyramides/rules.mjs';
import {current,restore,score} from '../rpm5e/automates-rules.mjs';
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



 await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
 await send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:false});
 const home='/rpm5e/index.html?royaume=automates';
 await go(home,'document.getElementById("accountStatus")?.textContent.includes("sauvegarde locale") && document.querySelectorAll(".campaign-world").length===10');
 assert.equal(await ev('document.getElementById("campaign").dataset.restored'),'0');
 await ev('document.querySelector("#campaign summary").click()');
 assert.ok(await ev('document.documentElement.scrollWidth<=innerWidth+2'));
 await ev('document.querySelector("#campaign summary").click()');
 await ev('document.querySelector("#quests button").click()');
 await wait(()=>ev('document.getElementById("mission").open'),'mission');
 assert.ok(await ev('document.querySelector(".item-objective").textContent.includes("5E-AUTOMATES-01")'));
 await ev('document.querySelector("[data-block=W]").click();document.getElementById("form").requestSubmit()');
 assert.ok(await ev('!document.getElementById("method").hidden'));
 await ev('document.getElementById("method").click()');
 assert.ok(await ev('!document.getElementById("methodText").hidden && document.getElementById("methodText").textContent.length>0'));
 await ev('document.getElementById("close").click()');
 const path='/rpm5e/renfort.html?royaume=automates&objectif=probability';
 await go(path,'document.getElementById("topic").value==="probability" && !!document.querySelector("#practiceAnswer input")');
 assert.equal(await ev('document.querySelectorAll("#topic option").length'),26);
 await ev('document.querySelector("#practiceAnswer input").value="0";document.getElementById("practiceForm").requestSubmit()');
 assert.ok(await ev('document.getElementById("practiceFeedback").textContent.startsWith("Bravo")'));
 assert.ok(await ev('document.getElementById("back").getAttribute("href")==="index.html?royaume=automates"'));
 checkErrors(path);
 await go('/rpm5e/index.html?royaume=automates&compte=1','document.getElementById("accountStatus").textContent.includes("lecture seule")');
 assert.ok(await ev('document.querySelector("#campaign summary").textContent.includes("session")'));
 assert.ok(await ev('document.getElementById("reinforceLink").href.includes("compte=1")'));
 assert.equal(writes,0);
 console.log('R528_BROWSER_OK : journal 10 royaumes, objectifs, méthode après erreur, renfort et retour compte en lecture seule.');
}finally{ws?.close();browser?.kill();server.close();await sleep(500);if(temp)await rm(temp,{recursive:true,force:true}).catch(()=>{});}
