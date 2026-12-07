/* Shared deterministic cues, seconds, no renderer dependency. */
export function pulse(t,start,peak,end){
  if(![t,start,peak,end].every(Number.isFinite)||!(start<peak&&peak<end))throw new RangeError('invalid cue');
  if(t<=start||t>=end)return 0;
  const u=t<=peak?(t-start)/(peak-start):(end-t)/(end-peak);return .5-.5*Math.cos(Math.PI*u);
}
const wave=(t,f,p=0)=>Math.sin(2*Math.PI*(f*t+p));
export function behavior(name,t){
  if(!Number.isFinite(t))throw new RangeError('invalid time');
  const rows={
    eleve_rouge:()=>({gesture:pulse(t,2.1,3,4),nod:pulse(t,2.45,3.25,4),cape:wave(t,.95,.2)}),
    eleve_vert:()=>({gesture:.25*pulse(t,3.3,4,4.8),nod:pulse(t,3.3,3.9,4.8),cape:wave(t,.8,.4)}),
    daphne:()=>({gesture:0,nod:.7*pulse(t,3.8,4.4,5.3),cape:wave(t,.72,.1)}),
    Ancien:()=>({gesture:0,nod:pulse(t,.9,1.8,3.6),cape:wave(t,.4)}),
    Artisan:()=>({gesture:.3*pulse(t,2.2,3.4,5.3),nod:pulse(t,2.2,3.4,4.8),cape:wave(t,.5,.3)}),
    Marchand:()=>({gesture:pulse(t,1.6,2.8,4.7),nod:.7*pulse(t,2,3.1,4.9),cape:wave(t,.6,.7)})
  };
  if(!Object.hasOwn(rows,name))throw new RangeError('unknown actor');return rows[name]();
}
