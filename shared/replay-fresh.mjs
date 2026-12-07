/* R05: prefer new exercises, then the least recently seen.
 * Fingerprints exclude option order; repetition is explicit when the pool is exhausted. */
export function selectFresh(generate,fingerprint,history=[],used=[],limit=64){
 const recent=new Map(history.map((k,i)=>[k,i])),current=new Set(used);
 let best=null,bestCost=Infinity;
 for(let i=0;i<limit;i++){
  const question=generate(),key=fingerprint(question);
  const cost=(current.has(key)?1000000:0)+(recent.has(key)?recent.get(key)+1:0);
  if(cost<bestCost){best={question,key,repeated:cost>0};bestCost=cost;}
  if(cost===0)break;
 }
 return best;
}
export function normalizedText(value){return String(value??'').normalize('NFC').replace(/[−–]/g,'-').replace(/\s+/g,' ').trim();}
