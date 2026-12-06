// V86 — original non-blocking cinematics. All drawing is decorative.
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const ease=t=>1-(1-clamp(t,0,1))**3;
export const duration={intro:1250,success:2200};
const titles={bat:['Le pont de la vallée','L’échafaudage du moulin','Le grand viaduc','La tour du guetteur','La passerelle des cèdres','La dernière arche'],leo:['Le sceau du cartographe','Les deux jardins','La rosace oblique','Le compas du maître','La frontière des jardins','La rosace au compas']};
const escapeText=s=>String(s).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[x]));
export function shot(world,kind,progress,index=0){
 if(!Object.hasOwn(titles,world)||!Object.hasOwn(duration,kind)||!Number.isFinite(progress)||!Number.isInteger(index)||index<0||index>=6)throw Error('Plan inconnu');
 const t=clamp(progress,0,1),k=ease(t),fade=Math.min(1,t*5,(1-t)*5);
 if(kind==='intro')return {t,k,fade,title:titles[world][index],subtitle:world==='bat'?'NOUVEAU CHANTIER':'NOUVEAU DESSIN',camera:[1+.035*(1-k),-17*(1-k),-9*(1-k)]};
 return {t,k,fade,title:world==='bat'?'Le passage est ouvert':'Le dessin est achevé',subtitle:'CONSTRUCTION JUSTIFIÉE',camera:[1+.025*Math.sin(Math.PI*t),-12*Math.sin(Math.PI*t),-7*Math.sin(Math.PI*t)]};
}
export function shotArt(world,kind,progress,index=0){
 const s=shot(world,kind,progress,index),{t,k,fade}=s;
 if(t<=0||t>=1)return '';
 const label='<g opacity="'+fade.toFixed(3)+'"><rect x="208" y="185" width="544" height="128" rx="14" fill="#13252c" fill-opacity=".92" stroke="#dac69a" stroke-width="1.5"/><path d="M238 210H722M238 286H722" stroke="#bca475" opacity=".7"/><text x="480" y="237" text-anchor="middle" fill="#e1c897" font-size="16" letter-spacing="3">'+escapeText(s.subtitle)+'</text><text x="480" y="271" text-anchor="middle" fill="#fff3d4" font-family="Georgia,serif" font-size="27">'+escapeText(s.title)+'</text></g>';
 if(kind==='intro')return '<g pointer-events="none"><rect width="960" height="540" fill="#121e28" opacity="'+(.25*fade).toFixed(3)+'"/>'+label+'</g>';
 if(world==='bat'){
  let beams='';for(let i=0;i<6;i++){const x=210+90*i,local=ease(clamp((t-.05*i)/.36,0,1));beams+='<path d="M'+x+' 367L'+(x+45)+' 431L'+(x+90)+' 367" fill="none" stroke="#f8d59b" stroke-width="4" stroke-linejoin="round" opacity="'+(.8*local*fade).toFixed(3)+'"/>';}
  // A small original wagon travels on the already repaired bridge.
  const x=210+540*ease(clamp((t-.18)/.77,0,1));
  const wagon='<g transform="translate('+x.toFixed(2)+' 326)" opacity="'+Math.min(1,t*8,(1-t)*8).toFixed(3)+'"><circle cx="-16" cy="21" r="11" fill="#62442e" stroke="#e1b877" stroke-width="3"/><circle cx="18" cy="21" r="11" fill="#62442e" stroke="#e1b877" stroke-width="3"/><path d="M-31 -6H30L22 14H-23Z" fill="#ac8050" stroke="#4d382a" stroke-width="3"/><rect x="-20" y="-19" width="24" height="14" rx="2" fill="#d2ac70" stroke="#6b4c32" stroke-width="2"/><path d="M32 6L53 0" stroke="#68472f" stroke-width="4" stroke-linecap="round"/></g>';
  return '<g pointer-events="none">'+beams+wagon+label+'</g>';
 }
 // Decorative rosette sits on the atelier's unused left margin, separate from the figure.
 let petals='';for(let i=0;i<12;i++){const angle=i*30,local=ease(clamp((t-i*.024)/.4,0,1));petals+='<ellipse cx="0" cy="-35" rx="17" ry="36" transform="rotate('+angle+')" fill="none" stroke="#dab773" stroke-width="2" opacity="'+(local*fade).toFixed(3)+'"/>';}
 return '<g pointer-events="none"><g transform="translate(130 380)"><circle r="77" fill="#253b3c" opacity="'+(.8*fade).toFixed(3)+'"/>'+petals+'<circle r="70" fill="none" stroke="#e6c68a" stroke-width="2" opacity="'+fade.toFixed(3)+'"/><circle r="6" fill="#f3d9a1" opacity="'+fade.toFixed(3)+'"/></g>'+label+'</g>';
}
export function makeCinema({draw,clear,request=globalThis.requestAnimationFrame,cancel=globalThis.cancelAnimationFrame,reduced=()=>false}){
 let id=null,epoch=0,running=false;
 function stop(){epoch++;running=false;if(id!==null)cancel(id);id=null;clear();}
 function play(world,kind,index=0){
  stop();if(reduced())return false;
  const token=epoch;let start=null;running=true;
  const frame=now=>{if(token!==epoch)return;if(start===null)start=now;const p=clamp((now-start)/duration[kind],0,1);if(p>=1){stop();return;}draw(shotArt(world,kind,p,index),shot(world,kind,p,index));id=request(frame);};
  id=request(frame);return true;
 }
 return {play,stop,running:()=>running};
}
