/* Explicit opt-in, local volume, no network or scoring effects. */
import {Music} from './temporal-music.mjs';
import {Footfalls,spatialCue} from './spatial-audio.mjs';
export const adventureZones=Object.freeze({signes:'rpm-signs',pythagore:'rpm-pythagore',thales:'rpm-thales',decimaux:'rpm-space',fractions:'rpm-sea',scratch:'rpm-code',pyramides:'rpm-nil',alchimiste:'rpm-alchemy'});
export const volumeKey='rpm-libre-v1:audio-volume';
export const clampVolume=v=>Math.max(0,Math.min(45,Number.isFinite(Number(v))?Number(v):22));
export function readVolume(storage){try{let v=storage?.getItem(volumeKey);return v===null||v===undefined?22:clampVolume(v)}catch{return 22}}
export function saveVolume(storage,v){try{storage?.setItem(volumeKey,String(clampVolume(v)))}catch{}}
export class AdventureAudio{
 constructor(zone,engine=new Music(),volume=22){this.zone=zone;this.engine=engine;this.volume=clampVolume(volume);this.enabled=false;this.hidden=false;this.inDialog=false;this.ticket=0;this.footfalls=new Footfalls();this.engine.setVolume(this.volume/100)}
 setVolume(v){this.volume=clampVolume(v);this.engine.setVolume(this.volume/100)}
 async enable(){this.enabled=true;let token=++this.ticket;if(this.hidden)return true;let ok=await this.engine.start(this.zone);if(token!==this.ticket)return false;if(!ok){this.enabled=false;return false}this.engine.setZone(this.zone);this.engine.duck(this.inDialog);return true}
 disable(){this.enabled=false;this.ticket++;this.footfalls.reset();this.engine.stop()}
 setZone(zone){if(zone===this.zone)return;this.zone=zone;this.footfalls.reset();if(this.enabled&&!this.hidden)this.engine.setZone(zone)}
 duck(on){this.inDialog=!!on;if(this.enabled&&!this.hidden)this.engine.duck(this.inDialog)}
 async setHidden(on){let next=!!on;if(this.hidden===next)return true;this.hidden=next;if(next){this.ticket++;this.footfalls.reset();this.engine.stop();return true}return this.enabled?this.enable():true}
 fx(name,position=null){if(!this.enabled||this.hidden||!this.volume)return;const id=name==='success'?this.zone+'-success':name;if(position)this.engine.fx(id,spatialCue(position.x,position.listenerX??480,position.distance??0));else this.engine.fx(id)}
 walk(frame){if(!this.enabled||this.hidden||!this.volume||this.inDialog){this.footfalls.reset();return;}const f=this.footfalls.update(frame);if(f)this.engine.footstep?.(f.surface,f.pan,f.gain);}
 destroy(){this.disable();this.engine.destroy()}
}
export function attachAdventureAudio({zone,button,dialog,host=button?.parentElement,status=()=>{},doc=document,win=window}){
 if(!button||!host)return null;let storage;try{storage=win.localStorage}catch{}
 let audio=new AdventureAudio(zone,new Music(),readVolume(storage));audio.hidden=doc.hidden;
 let controls=doc.createElement('span');controls.className='rpm-audio-volume';
 let label=doc.createElement('label');label.textContent='Volume ';
 let range=doc.createElement('input');range.type='range';range.min='0';range.max='45';range.value=String(audio.volume);range.setAttribute('aria-label','Volume de l’ambiance sonore');
 let output=doc.createElement('output');output.textContent=audio.volume+' %';label.append(range,output);controls.append(label);host.append(controls);controls.hidden=true;
 button.type='button';button.setAttribute('aria-pressed','false');button.textContent='Son : non';
 function refresh(){button.setAttribute('aria-pressed',String(audio.enabled));button.textContent=audio.enabled?'Son : oui':'Son : non';controls.hidden=!audio.enabled||button.hidden}
 range.addEventListener('input',()=>{audio.setVolume(range.value);output.textContent=audio.volume+' %';saveVolume(storage,audio.volume)});
 button.addEventListener('click',async()=>{if(audio.enabled){audio.disable();refresh();return}audio.duck(!!dialog?.open);const pending=audio.enable();refresh();if(!await pending&&!audio.enabled)status('Son indisponible sur cet appareil.');refresh()});
 if(dialog){let observer=new MutationObserver(()=>audio.duck(dialog.open));observer.observe(dialog,{attributes:true,attributeFilter:['open']})}
 doc.addEventListener('visibilitychange',async()=>{let ok=await audio.setHidden(doc.hidden);if(!ok&&!doc.hidden&&!audio.enabled)status('Le son doit être réactivé.');refresh()});
 win.addEventListener('pagehide',e=>{if(e.persisted)audio.setHidden(true);else audio.destroy()});
 win.addEventListener('pageshow',e=>{if(e.persisted)audio.setHidden(doc.hidden).then(refresh)});
 return audio;
}
