import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile,mkdtemp,rm,mkdir,writeFile} from 'node:fs/promises';
import {resolve,join,extname} from 'node:path';
import {tmpdir} from 'node:os';
import {spawn} from 'node:child_process';
import {defaultAvatar,appearance} from '../pyramides/rules.mjs';
import {current,restore,score} from '../rpm5e/cartographes-rules.mjs';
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


 const key='rpm5e:cartographes:training-v1',out='artifacts/rpm5e';
 await mkdir(out,{recursive:true});
 const saved=()=>ev('JSON.parse(localStorage.getItem('+JSON.stringify(key)+'))');
 const click=id=>ev('document.getElementById('+JSON.stringify(id)+').click()');
 async function shot(name){const v=await send('Page.captureScreenshot',{format:'png'});const b=Buffer.from(v.data,'base64');assert.ok(b.length>10000);await writeFile(out+'/'+name+'.png',b);}
 await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
 await send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:false});
 const path='/rpm5e/index.html?royaume=cartographes';
 await go(path,'document.getElementById("accountStatus")?.textContent.includes("sauvegarde locale") && document.querySelector("body").dataset.kingdom==="cartographes"');
 assert.ok(await ev('document.documentElement.scrollWidth<=innerWidth+2'));
 assert.ok(await ev('document.querySelector("#map img").complete && document.querySelector("#map img").naturalWidth>0'));
 await shot('cartographes-mobile');
 let solved=0;
 for(let i=0;i<3;i++){await ev('document.querySelectorAll("#quests button")['+i+'].click()');await wait(()=>ev('document.getElementById("mission").open'),'Cartographes mission');
 for(let j=0;j<5;j++){const q=current(await saved());assert.ok(await ev('document.getElementById("mission").scrollWidth<=document.getElementById("mission").clientWidth+2'));
 if(q.solid){
 const before=await ev('document.querySelector(".solid-panel svg").innerHTML');await ev('document.querySelectorAll(".solid-controls button")[2].click()');assert.notEqual(await ev('document.querySelector(".solid-panel svg").innerHTML'),before);
 await ev('document.querySelectorAll(".solid-controls button")[1].click()');assert.equal(await ev('document.getElementById("visual").dataset.mode'),'net');
 await shot('cartographes-patron-'+i+'-'+j);await ev('document.querySelectorAll(".solid-controls button")[1].click()');assert.equal(await ev('document.getElementById("visual").dataset.mode'),'solid');
 }
 if(q.type==='point'){
 const [x,y]=q.answer.split(';').map(Number);
 for(let k=0;k<Math.abs(x);k++)await ev('document.querySelectorAll(".plot-controls button")['+(x<0?0:1)+'].click()');
 for(let k=0;k<Math.abs(y);k++)await ev('document.querySelectorAll(".plot-controls button")['+(y<0?3:2)+'].click()');
 assert.equal(await ev('document.getElementById("visual").dataset.point'),q.answer);
 if(x===0&&y===0)await ev('document.querySelector("#response input").value="0;0"');
 }else if(q.type==='choice')await ev('[...document.querySelectorAll("#response input")].find(x=>x.value==='+JSON.stringify(q.answer)+').click()');
 else await ev('document.querySelector("#response input").value='+JSON.stringify(String(q.answer)));
 if(j===0)await shot('cartographes-'+i+'-mobile');
 await ev('document.getElementById("form").requestSubmit()');assert.ok(await ev('document.getElementById("feedback").dataset.good==="true"'));await click('next');solved++;
 }}
 assert.equal(score(await saved()),20);assert.equal(solved,15);
 assert.ok(await ev('localStorage.getItem("rpm5e:soleane:training-v1")===null'));
 await send('Emulation.setDeviceMetricsOverride',{width:1024,height:768,deviceScaleFactor:1,mobile:false});await go(path,'document.getElementById("counter").textContent==="3 / 3"');await shot('cartographes-restaure-tablette');checkErrors(path);
 console.log('CARTOGRAPHES_BROWSER_OK : '+solved+' défis sur mobile, trois scènes, reprise tablette, sauvegardes séparées.');
}finally{ws?.close();browser?.kill();server.close();await sleep(500);if(temp)await rm(temp,{recursive:true,force:true}).catch(()=>{});}
