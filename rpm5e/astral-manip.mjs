// Explicit square or cube: one visible tile per position on a selected layer.
export function constructionModel(side,dimension){if(!Number.isInteger(side)||side<0||side>12||![2,3].includes(dimension))throw Error('Construction invalide');return {side,dimension,tiles:side*side,layers:dimension===3?side:1,total:side**dimension};}
const el=(tag,cls,txt)=>{const e=document.createElement(tag);e.className=cls||'';if(txt!==undefined)e.textContent=txt;return e;};
export function mountAstral(root,q,input){
 const h=q.construction;root.className='astral-instrument';let side=h.side??1,layer=1;
 const title=el('strong','',h.dimension===3?'Cristaux en couches':'Matrice stellaire'),grid=el('div','astral-grid'),info=el('p','astral-info'),controls=el('div','astral-controls');
 info.setAttribute('role','status');
 const btn=(text,label)=>{const b=el('button','outline',text);b.type='button';b.setAttribute('aria-label',label);return b;};
 const minus=btn('−','Réduire le côté'),plus=btn('+','Agrandir le côté'),prev=btn('‹','Couche précédente'),next=btn('›','Couche suivante');
 const value=el('span','astral-side'),layerLabel=el('span','astral-layer');
 if(h.mode==='build')controls.append(minus,value,plus);if(h.dimension===3)controls.append(prev,layerLabel,next);
 root.append(title,grid,info,controls);
 function paint(write=false){
 const m=constructionModel(side,h.dimension);layer=Math.max(1,Math.min(layer,m.layers));grid.replaceChildren();grid.style.gridTemplateColumns='repeat('+Math.max(1,side)+',minmax(0,1fr))';
 for(let i=0;i<m.tiles;i++){const tile=el('span','astral-tile');tile.setAttribute('aria-hidden','true');grid.append(tile);}
 grid.dataset.tiles=String(m.tiles);root.dataset.side=String(side);root.dataset.layer=String(layer);
 value.textContent='Côté : '+side;layerLabel.textContent='Couche '+(m.layers?layer:0)+' / '+m.layers;
 info.textContent=side===0?'Construction vide':side+' rangées de '+side+(h.dimension===3?' · '+m.layers+' couches identiques':'');
 minus.disabled=side<=0;plus.disabled=side>=(h.max??12);prev.disabled=layer<=1;next.disabled=layer>=m.layers;
 if(write&&h.mode==='build')input.value=String(side);
 }
 minus.onclick=()=>{side=Math.max(0,side-1);paint(true)};plus.onclick=()=>{side=Math.min(h.max??12,side+1);paint(true)};
 prev.onclick=()=>{layer--;paint()};next.onclick=()=>{layer++;paint()};
 if(h.mode==='build')input.addEventListener('input',()=>{const v=Number(input.value);if(input.value.trim()!==''&&Number.isInteger(v)&&v>=0&&v<=h.max){side=v;paint();}});
 paint();
}
