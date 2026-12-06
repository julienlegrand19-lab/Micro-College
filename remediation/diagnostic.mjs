import {topicMap} from './catalogue.mjs';
// Session-local, adaptive and formative; no student identity, no grade.
export function makeDiagnostic(goal,guided=true,graph=topicMap){
 if(!Object.hasOwn(graph,goal))throw Error('Notion inconnue');
 const pending=[{id:goal,type:guided?'diagnostic':'lesson'}],verified=new Set(),probed=new Set(),revised=new Set();
 let current=null;
 return {
  next(){
   if(current)throw Error('Termine la notion en cours');
   while(pending.length){
    const task=pending.shift();
    if(verified.has(task.id)||(task.type==='diagnostic'&&probed.has(task.id)))continue;
    current=task;return {...task};
   }
   return null;
  },
  submit(good){
   if(!current)throw Error('Aucun diagnostic actif');
   const {id,type}=current;
   if(type==='diagnostic'){
    probed.add(id);current=null;
    if(good){verified.add(id);return 'verified';}
    const pre=graph[id].prereqs.filter(p=>!verified.has(p)&&!probed.has(p));
    pending.unshift(...pre.map(id=>({id,type:'diagnostic'})),{id,type:'lesson'});
    return 'branch';
   }
   if(good){verified.add(id);revised.add(id);current=null;return 'verified';}
   return 'retry';
  },
  progress(){return {goal,verified:[...verified],revised:[...revised],remaining:pending.length,current:current?{...current}:null};}
 };
}
