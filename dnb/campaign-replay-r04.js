/* R04 campaign sandbox: only adventure progress is redirected. Original evidence and rewards never reset. */
(function(root){
 const key='astreon-campaign-replay-r04';
 const keys=new Set(['astreon-alexandrie-donjon-v23','astreon-alexandrie-v22','astreon-bagdad-donjon-v25','astreon-bagdad-v24','astreon-crotone-explore-v10','astreon-crotone-rpg-v04','astreon-crotone-v02','astreon-egypt-v20','astreon-euclide-donjon-v29','astreon-euclide-v28','astreon-pise-donjon-v27','astreon-pise-v26','astreon-rpm-evidence-v52','astreon-rpm-proofs-v54','astreon-thales-temple-v21','astreon-thales-v07','astreon-time-v01','astreon-vesper-v30','astreon-vesper-replay-r04']);
 const parse=(v)=>{try{return JSON.parse(v)}catch{return null}};
 function read(base){const r=parse(base.getItem(key));return r&&typeof r==='object'&&Number.isSafeInteger(r.seed)&&r.state&&typeof r.state==='object'?{active:r.active===true,seed:r.seed,state:{...r.state},history:Array.isArray(r.history)?r.history.slice():[],recent:Array.isArray(r.recent)?r.recent.filter(Number.isSafeInteger).slice(-12):[]}:{active:false,seed:0,state:{},history:[],recent:[]};}
 function summary(r){const f=parse(r.state['astreon-vesper-v30']);if(!f?.defeated||f.stage!==6||!f.first)return null;
  const weights={pyth:[1,1,1],thales:[1,1,1],trig:[1,1,1,1],distrib:[1,1,1],fraction:[2,2],identity:[1,1,1]};
  let points=0;for(const [id,w] of Object.entries(weights)){const a=f.first[id];if(!Array.isArray(a)||a.length!==w.length||!a.every(x=>typeof x==='boolean'))return null;points+=w.reduce((s,n,i)=>s+(a[i]?n:0),0);}
  return {seed:r.seed,points,endedAt:new Date().toISOString()};
 }
 function create(base,onError=()=>{}){
  let r=read(base);
  function write(next){const serialized=JSON.stringify(next);if(serialized.length>46000){onError('Sauvegarde de la nouvelle aventure trop volumineuse.');return false;}try{base.setItem(key,serialized);if(base.getItem(key)!==serialized){onError('Sauvegarde de la nouvelle aventure indisponible.');return false;}r=next;return true;}catch{onError('Sauvegarde de la nouvelle aventure indisponible.');return false;}}
  const api={get active(){return r.active},get seed(){return r.active?r.seed:null},get history(){return r.history.slice()},get hasRun(){return r.seed!==0},
   start(rng=Math.random){const history=r.history.slice(),old=summary(r);if(old)history.push(old);const recent=[...r.recent,...(r.seed?[r.seed]:[])].slice(-12),excluded=new Set([...recent,...history.slice(-12).map(h=>h.seed)].map(x=>((x%60)+60)%60));
    const residues=Array.from({length:60},(_,i)=>i).filter(i=>!excluded.has(i)),residue=residues[Math.min(residues.length-1,Math.floor(rng()*residues.length))];
    const seed=60*(1+Math.floor(rng()*35000000))+residue;
    return write({active:true,seed,state:{},history,recent});},
   resume(){return r.seed!==0&&write({...r,active:true});},leave(){return write({...r,active:false});},
   getItem(k){k=String(k);return r.active&&keys.has(k)?r.state[k]??null:base.getItem(k);},
   setItem(k,v){k=String(k);v=String(v);if(r.active&&keys.has(k)){if(r.state[k]!==v)write({...r,state:{...r.state,[k]:v}});}else base.setItem(k,v);},
   removeItem(k){k=String(k);if(r.active&&keys.has(k)){const state={...r.state};delete state[k];write({...r,state});}else base.removeItem(k);},
   get length(){return base.length},key(i){return base.key(i)}
  };return api;
 }
 root.AstreonCampaignReplay={key,keys,create,summary};
})(globalThis);
