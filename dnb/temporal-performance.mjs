/* RPM V0.49 — adaptive frame pacing; no change to world coordinates. */
const modes=['auto','eco','fluid'];
export const performanceKey='astreon-rpm-performance-v49';
export function normalizeMode(v){return modes.includes(v)?v:'auto'}
export class FrameBudget{
 constructor(mode='auto'){this.mode=normalizeMode(mode);this.reset()}
 reset(){this.last=null;this.due=null;this.mean=0;this.samples=0;this.slow=0;this.fast=0;this.adaptive=60;this.frames=0;this.skipped=0}
 setMode(mode){mode=normalizeMode(mode);if(mode!==this.mode){this.mode=mode;this.reset()}}
 get fps(){return this.mode==='eco'?30:this.mode==='fluid'?60:this.adaptive}
 begin(t,hidden=false){if(!Number.isFinite(t))return null;if(hidden){this.last=this.due=null;return null}if(this.last===null||t<this.last||t-this.last>250){this.last=t;this.due=t+1000/this.fps;this.frames++;return 16}if(t+1<this.due){this.skipped++;return null}let dt=Math.min(40,Math.max(0,t-this.last));this.last=t;this.due+=1000/this.fps;if(this.due<t-1)this.due=t+1000/this.fps;this.frames++;return dt}
 end(cost){if(!Number.isFinite(cost)||cost<0)return;this.mean=this.samples?this.mean*.92+cost*.08:cost;this.samples++;if(this.mode!=='auto')return;if(this.mean>13){this.slow++;this.fast=0}else if(this.mean<7){this.fast++;this.slow=0}else{this.slow=0;this.fast=0}let next=this.adaptive;if(this.slow>=24)next=30;if(this.fast>=180)next=60;if(next!==this.adaptive){this.adaptive=next;this.slow=this.fast=0;this.due=this.last===null?null:this.last+1000/next}}
 diagnostics(){return {mode:this.mode,targetFPS:this.fps,meanCostMs:Math.round(this.mean*100)/100,frames:this.frames,skipped:this.skipped}}
}
let stored='auto';try{stored=globalThis.localStorage?.getItem(performanceKey)||'auto'}catch{}
export const frameBudget=new FrameBudget(stored);
export function setPerformanceMode(mode){frameBudget.setMode(mode);try{globalThis.localStorage?.setItem(performanceKey,frameBudget.mode)}catch{}return frameBudget.mode}
export function attachPerformanceControls(root=document){let main=root.querySelector('main');if(!main||root.getElementById('rpmPerformance'))return;let p=root.createElement('label');p.className='small';p.style.cssText='display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:8px 0';p.textContent='Fluidité : ';let select=root.createElement('select');select.id='rpmPerformance';select.setAttribute('aria-label','Mode de fluidité');select.style.cssText='font:inherit;min-height:44px;max-width:100%';for(let [value,label] of [['auto','Automatique'],['eco','Économie (30 i/s)'],['fluid','Fluide (60 i/s)']]){let o=root.createElement('option');o.value=value;o.textContent=label;select.append(o)}select.value=frameBudget.mode;select.onchange=()=>setPerformanceMode(select.value);p.append(select);let controls=root.querySelector('#game .controls');if(controls)controls.after(p);else main.append(p)}
