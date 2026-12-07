// Physical barriers belong only to exploration. They never lock access to mathematics.
const themes={cuisine:['Chariot','#b27d52'],robots:['Barrière de sécurité','#8fa7b4'],abyssia:['Sas','#528e91'],enquetes:['Porte d’archives','#a78b64'],andromede:['Sas de sécurité','#8da4cb'],city:['Barrière de chantier','#c4a456'],hasards:['Portillon','#bd8598'],miroirs:['Porte vitrée','#9db8cd'],solides:['Barrière de chantier','#bca17c']};
export function createGates(w,sites){
 const [label,color]=themes[w.id]??['Passage','#bca17c'];
 const gates=sites.slice(1).map((s,i)=>({id:i,x:(sites[i].x+s.x)/2,half:13,label,color,open:false}));
 return {gates,near(x){return gates.find(g=>!g.open&&Math.abs(g.x-x)<=43)??null;},open(id,x){const g=gates.find(g=>g.id===id&&!g.open&&Math.abs(g.x-x)<=43);if(!g)return false;g.open=true;return true;}};
}
export function collideX(from,to,gates,radius=14){
 let x=to;
 if(to>from){for(const g of gates){if(g.open)continue;const edge=g.x-g.half-radius;if(from<=edge&&x>edge)x=edge;}}
 else if(to<from){for(const g of gates){if(g.open)continue;const edge=g.x+g.half+radius;if(from>=edge&&x<edge)x=edge;}}
 return x;
}
export function gateArt(gates){
 return gates.map(g=>'<g data-explore-gate="'+g.id+'" transform="translate('+g.x+' 438)" pointer-events="none"><ellipse rx="23" ry="7" fill="#13252c" opacity=".6"/><path d="M-19 0V-49M19 0V-49" stroke="#30434a" stroke-width="8" stroke-linecap="round"/><g data-gate-leaf transform="rotate('+(g.open?-80:0)+' -19 -44)"><rect x="-19" y="-49" width="38" height="13" rx="3" fill="'+g.color+'" stroke="#2b3841" stroke-width="2"/><path d="M-14 -47l8 9m5 -9 8 9m5 -9 4 5" stroke="#f4e3b2" stroke-width="2"/></g><circle data-gate-lamp cx="-19" cy="-55" r="5" fill="'+(g.open?'#9ee3af':'#e5ad6c')+'"/></g>').join('');
}
export function updateGateArt(root,gates){for(const g of gates){const node=root?.querySelector('[data-explore-gate="'+g.id+'"]');node?.querySelector('[data-gate-leaf]')?.setAttribute('transform','rotate('+(g.open?-80:0)+' -19 -44)');node?.querySelector('[data-gate-lamp]')?.setAttribute('fill',g.open?'#9ee3af':'#e5ad6c');}}
