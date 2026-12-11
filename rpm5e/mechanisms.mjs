// Exact hydraulic preview, never a second grading authority.
export function hydraulicModel(h,value){
 const v=Number(value);
 if(!Number.isFinite(v)||v<0||!Number.isInteger(v))return null;
 const used=h.kind==='deliver'?v:v*h.unit;
 return {used,remaining:Math.max(0,h.capacity-used),overflow:Math.max(0,used-h.capacity),fill:Math.min(1,used/h.capacity)};
}
const fmt=n=>(n/10).toLocaleString('fr-FR',{maximumFractionDigits:1});
function element(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;}
function button(text,label){const b=element('button','outline valve-button',text);b.type='button';b.setAttribute('aria-label',label);return b;}
export function mountHydraulics(root,h,input){
 root.className='hydraulic';
 const panel=element('div','hydraulic-panel');
 const tank=element('div','tank');tank.setAttribute('aria-hidden','true');
 const liquid=element('div','tank-liquid');tank.append(liquid,element('div','tank-scale'));
 const right=element('div','hydraulic-readout'),title=element('strong','','Tableau des vannes'),read=element('p','hydraulic-value'),status=element('p','hydraulic-status');status.setAttribute('role','status');
 const wheel=element('div','valve-wheel');wheel.setAttribute('aria-hidden','true');wheel.textContent='✣';
 right.append(title,wheel,read,status);panel.append(tank,right);
 const controls=element('div','valve-controls'),minus=button('−','Diminuer le réglage'),plus=button('+','Augmenter le réglage');
 const slider=element('input','valve-range');slider.type='range';slider.min='0';slider.max=String(Math.ceil(h.max/h.step)*h.step);slider.step=String(h.step);slider.value='0';slider.setAttribute('aria-label',h.label);
 controls.append(minus,slider,plus);root.append(panel,controls);
 const count=h.kind==='divide';
 const asUnits=v=>count?String(v):String(v/10).replace('.',',');
 function paint(v,fromControl=false){
  const m=hydraulicModel(h,v);if(!m){status.textContent='Saisis un réglage positif dans l’unité demandée.';return;}
  if(fromControl)input.value=asUnits(v);
  slider.value=String(v);liquid.style.height=(m.fill*100)+'%';wheel.style.transform='rotate('+((v%24)*15)+'deg)';
  read.textContent=h.label+' : '+asUnits(v);
  if(h.kind==='deliver')status.textContent=fmt(m.used)+' L délivrés selon ton réglage.';
  else status.textContent=fmt(m.used)+' L distribués · '+(m.overflow?fmt(m.overflow)+' L en excès':fmt(m.remaining)+' L restant dans le bassin');
  root.dataset.used=String(m.used);root.dataset.remaining=String(m.remaining);root.dataset.overflow=String(m.overflow);
  minus.disabled=v<=0;plus.disabled=v>=Number(slider.max);
 }
 slider.oninput=()=>paint(Number(slider.value),true);
 minus.onclick=()=>paint(Math.max(0,Number(slider.value)-h.step),true);
 plus.onclick=()=>paint(Math.min(Number(slider.max),Number(slider.value)+h.step),true);
 input.addEventListener('input',()=>{const text=input.value.trim().replace(',','.');if(!/^\d+(?:\.\d+)?$/.test(text))return;const v=Number(text)*(count?1:10);if(Math.abs(v-Math.round(v))<1e-8)paint(Math.round(v));});
 paint(0);
}
export function gearOutline(teeth){
 if(!Number.isInteger(teeth)||teeth<2||teeth>200)throw Error('Nombre de dents hors dessin');
 const p=[];for(let i=0;i<teeth;i++)for(let j=0;j<4;j++){const a=(i+j/4)*Math.PI*2/teeth-Math.PI/2,r=j===1||j===2?47:41;p.push((50+r*Math.cos(a)).toFixed(2)+' '+(50+r*Math.sin(a)).toFixed(2));}
 return 'M'+p.join('L')+'Z';
}
export function gearIcon(teeth){
 const n=Math.max(2,Math.min(200,teeth)),ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 100 100');svg.setAttribute('aria-hidden','true');svg.classList.add('gear-icon');
 const shape=(tag,attrs)=>{const e=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);svg.append(e);};
 shape('path',{d:gearOutline(n),class:'gear-rim'});shape('circle',{cx:50,cy:50,r:34,class:'gear-disc'});
 for(let i=0;i<6;i++){const a=i*Math.PI/3;shape('circle',{cx:50+23*Math.cos(a),cy:50+23*Math.sin(a),r:6,class:'gear-hole'});}
 shape('circle',{cx:50,cy:50,r:10,class:'gear-hub'});return svg;
}
