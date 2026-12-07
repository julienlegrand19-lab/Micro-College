// RC11 — bounded ambient animation, independent from mathematical state and collision geometry.
const p=(d,f,a='')=>'<path d="'+d+'" fill="'+f+'" '+a+'/>';
const c=(x,y,r,f,a='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" '+a+'/>';
const e=(x,y,rx,ry,f,a='')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'" '+a+'/>';
const r=(x,y,w,h,f,a='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'" '+a+'/>';
const g=(s,a='')=>'<g '+a+'>'+s+'</g>';
const motion=(s,type)=>g(s,'data-live-motion="'+type+'"');
const themes={
 parts:'steam',program:'machine',depth:'bubble',proof:'dust',power:'signal',city:'water',chance:'lantern',mirror:'glint',solid:'hoist'
};
export function liveTheme(w){return themes[w.kind]??'dust';}
function particles(n,x,y,color,kind){let s='';for(let j=0;j<n;j++){const dx=x+(j%3)*15,dy=y-j*8;s+=motion(c(dx,dy,2+(j%3),color,'opacity=".62"'),kind+(j%2?'-b':'-a'));}return s;}
function stationEffect(w,i,restored){
 let a='';const type=liveTheme(w);
 switch(type){
 case 'steam':if(i===1||i===4||restored)a=particles(5,-16,-153,'#f8e4cb','rise');else a=motion(e(0,-95,30,8,'#efd5a2','opacity=".23"'),'glow');break;
 case 'machine':if(i===2){for(let j=0;j<4;j++)a+=motion(c(-66+j*44,-47,7,'none','stroke="#d6e5d2" stroke-width="2" stroke-dasharray="4 5"'),'spin');if(restored)a+=motion(r(-80,-78,22,10,'#b4d8ac','rx="2"'),'slide');}else a=motion(c(66,-93,4,restored?'#b8e4ae':'#e5bf85'),'glow');break;
 case 'bubble':a=particles(6,-45,-130,'#a9e3dd','rise')+motion(e(28,-105,26,8,'#b5e5de','opacity=".2"'),'glow');break;
 case 'dust':a=particles(4,-34,-119,'#e1c69c','float');if(restored)a+=motion(c(16,-49,5,'#edd3ab','opacity=".7"'),'glow');break;
 case 'signal':a=motion(c(0,-105,34,'none','stroke="'+(restored?'#a1e9b7':'#9abfe3')+'" stroke-width="2" opacity=".55"'),'pulse');a+=motion(p('M-34 -105H34','none','stroke="#b8d3e6" stroke-width="2" opacity=".5"'),'scan');break;
 case 'water':if(i===1){for(let j=0;j<5;j++)a+=motion(c(-28+j*14,-48-j%3*12,3,'#c7e9dc'),'droplet');a+=motion(e(0,-17,50,9,'none','stroke="#c3e3d3" stroke-width="1.5"'),'pulse');}else if(i===2)a=motion(p('M-82 -98q-12 9 2 17l10 -12Z','#c7ca98','opacity=".75"'),'float')+motion(p('M63 -101q-12 7 -2 17l11 -10Z','#e5c597','opacity=".75"'),'float-b');else a=motion(c(46,-90,4,'#e9d8b7'),'glow');break;
 case 'lantern':for(let j=0;j<4;j++)a+=motion(c(-45+j*30,-122,4,'#f5d399'),'glow'+(j%2?'-b':''));break;
 case 'glint':a=motion(p('M-40 -110l12 -28 7 28 -7 17Z','#f1e5d7','opacity=".47"'),'glow')+motion(c(32,-80,5,'#e7d3f0'),'glow-b');break;
 case 'hoist':if(i===3)a=motion(p('M-80 -100v18m-6 -2q0 12 6 12t6 -12','none','stroke="#edd5ae" stroke-width="3"'),'hoist');else a=particles(3,-32,-53,'#e1c69c','float');break;
 }
 return a;
}
export function livingArt(w,sites,progress=null){
 return g(sites.map((s,i)=>{const restored=!!progress?.has(s.mission);return g(stationEffect(w,i,restored),'data-live-station="'+i+'" data-live-theme="'+liveTheme(w)+'" data-live-active="false" transform="translate('+s.x+' 438)"');}).join(''),'data-living-world="true" pointer-events="none"');
}
export function visibleLivingStations(sites,x,radius=540){return sites.filter(s=>Math.abs(s.x-x)<=radius).map(s=>s.mission);}
export function updateLivingArt(root,sites,x){const active=new Set(visibleLivingStations(sites,x));for(const node of root?.querySelectorAll('[data-live-station]')??[]){const value=String(active.has(Number(node.getAttribute('data-live-station'))));if(node.getAttribute('data-live-active')!==value)node.setAttribute('data-live-active',value);}}
