import {topicMap} from './catalogue.mjs';
import {makeDiagnostic} from './diagnostic.mjs';
import {makeVerification} from './transfert.mjs';
// Record only accepted transitions, replay the deterministic diagnostic graph.
export function makePath(goal,guided=true,checkpoint=null){
 if(!Object.hasOwn(topicMap,goal))throw Error('Notion inconnue');
 if(checkpoint&&(checkpoint.version!==1||typeof checkpoint.guided!=='boolean'||!Array.isArray(checkpoint.events)||checkpoint.events.length>234||!checkpoint.events.every(x=>typeof x==='boolean')||!['start','transfer'].includes(checkpoint.stage)))throw Error('Sauvegarde incompatible');
 guided=checkpoint?checkpoint.guided:guided;
 const machine=makeDiagnostic(goal,guided),events=[];let task=machine.next(),stage='start';
 function move(good){
  if(!task||typeof good!=='boolean'||(task.type==='lesson'&&!good))throw Error('Transition invalide');
  if(task.type==='lesson'&&stage!=='transfer')throw Error('Deuxième série requise');
  machine.submit(good);events.push(good);task=machine.next();stage='start';
 }
 if(checkpoint){
  for(const good of checkpoint.events){if(task?.type==='lesson')stage='transfer';move(good);}
  if(checkpoint.stage==='transfer'){if(task?.type!=='lesson')throw Error('Étape incompatible');stage='transfer';}
 }
 return {
  current:()=>task?{...task}:null,progress:()=>machine.progress(),
  submitDiagnostic(good){if(task?.type!=='diagnostic')throw Error('Diagnostic absent');move(good);},
  verification(){if(task?.type!=='lesson')throw Error('Explication absente');return makeVerification(task.id,stage==='transfer'?'transfer':'check');},
  firstPassed(){if(task?.type!=='lesson'||stage!=='start')throw Error('Étape invalide');stage='transfer';},
  finishLesson(){if(task?.type!=='lesson'||stage!=='transfer')throw Error('Vérification incomplète');move(true);},
  checkpoint:()=>({version:1,guided,events:[...events],stage})
 };
}
// No browser storage. Scope tied to current authenticated cookie, never in URLs.
export function makePathStore(fetcher=globalThis.fetch){
 let scope=null,records=new Map(),generation=0,queue=Promise.resolve();
 async function call(path,body){const res=await fetcher('/api/college/remediation'+path,{method:body===undefined?'GET':'POST',credentials:'same-origin',cache:'no-store',...(body===undefined?{}:{headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})});if(!res.ok){const e=Error('Sauvegarde indisponible');e.code=res.status;throw e;}return res.json();}
 function clear(){generation++;scope=null;records=new Map();queue=Promise.resolve();}
 return {
  clear,active:()=>!!scope,
  async connect(){clear();const epoch=generation;const data=await call('');if(epoch!==generation)return false;if(!data.enabled||typeof data.scope!=='string'||!Array.isArray(data.paths))return false;scope=data.scope;records=new Map(data.paths.map(p=>[p.notion,p]));return true;},
  list:()=>[...records.values()].map(p=>structuredClone(p)),
  save(notion,state){
   if(!scope)return Promise.resolve(false);const epoch=generation,expected=scope,copy=structuredClone(state);
   const op=queue.then(async()=>{if(epoch!==generation)return false;const result=await call('/save',{scope:expected,notion,state:copy,revision:records.get(notion)?.revision??0});if(epoch!==generation)return false;if(!result.enabled)throw Error('Sauvegarde désactivée');records.set(notion,{notion,state:copy,revision:result.revision});return true;});
   queue=op.catch(e=>{if(epoch===generation)clear();return false;});return op;
  }
 };
}
