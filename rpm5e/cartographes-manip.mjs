// Orthographic 3D projection of real vertices; face visibility is calculated from depth.
const el=(tag,cls,txt)=>{const e=document.createElement(tag);e.className=cls||'';if(txt!==undefined)e.textContent=txt;return e;};
const btn=(text,fn)=>{const b=el('button','outline',text);b.type='button';b.onclick=fn;return b;};
export function mesh(s){
 const {a,b,h}=s;let base=s.kind==='triangle'?[[0,0],[a,0],[0,b]]:s.kind==='cylinder'?Array.from({length:48},(_,i)=>[a*Math.cos(i*Math.PI/24),a*Math.sin(i*Math.PI/24)]):[[0,0],[a,0],[a,b],[0,b]];
 const n=base.length,vertices=[...base.map(([x,y])=>[x,y,0]),...base.map(([x,y])=>[x,y,h])];
 const faces=[Array.from({length:n},(_,i)=>n-1-i),Array.from({length:n},(_,i)=>n+i)];
 for(let i=0;i<n;i++)faces.push([i,(i+1)%n,(i+1)%n+n,i+n]);
 return {vertices,faces};
}
export function project(s,angle){
 const {vertices,faces}=mesh(s),center=[0,1,2].map(k=>vertices.reduce((v,p)=>v+p[k],0)/vertices.length),scale=62/Math.max(s.a*(s.kind==='cylinder'?2:1),s.b,s.h);
 const c=Math.cos(angle),sn=Math.sin(angle),tilt=.48,ct=Math.cos(tilt),st=Math.sin(tilt);
 const pts=vertices.map(v=>{const [x,y,z]=v.map((a,i)=>a-center[i]),u=x*c-y*sn,w=x*sn+y*c;return [150+u*scale,95+(w*st-z*ct)*scale,w*ct+z*st];});
 return faces.map((face,i)=>({points:face.map(k=>pts[k].slice(0,2).map(x=>x.toFixed(2)).join(',')).join(' '),depth:face.reduce((v,k)=>v+pts[k][2],0)/face.length,i})).sort((a,b)=>a.depth-b.depth);
}
export function net(s){
 if(s.kind==='cylinder')return {width:2*Math.PI*s.a,height:s.h,discs:2,r:s.a};
 const sides=s.kind==='triangle'?[s.a,Math.hypot(s.a,s.b),s.b]:[s.a,s.b,s.a,s.b];return {sides,height:s.h,a:s.a,b:s.b,bases:2};
}
function netSvg(s){
 const n=net(s);
 if(s.kind==='cylinder'){const scale=Math.min(265/n.width,150/(n.height+4*n.r)),w=n.width*scale,h=n.height*scale,r=n.r*scale,x=150-w/2,y=95-h/2;return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="#88b3b0" stroke="#e1dec2"/><circle cx="150" cy="'+(y-r)+'" r="'+r+'" fill="#d5b57e" stroke="#f3e5b3"/><circle cx="150" cy="'+(y+h+r)+'" r="'+r+'" fill="#d5b57e" stroke="#f3e5b3"/>';}
 const width=n.sides.reduce((a,b)=>a+b,0),scale=Math.min(265/width,150/(n.height+2*n.b)),h=n.height*scale,y=95-h/2;let x=150-width*scale/2,sx=x,out='';
 for(const side of n.sides){out+='<rect x="'+x+'" y="'+y+'" width="'+side*scale+'" height="'+h+'" fill="#88b3b0" stroke="#e1dec2"/>';x+=side*scale;}
 const w=n.a*scale,b=n.b*scale;
 if(s.kind==='triangle'){out+='<path d="M'+sx+' '+y+'h'+w+'l-'+w+' -'+b+'Z M'+sx+' '+(y+h)+'h'+w+'l-'+w+' '+b+'Z" fill="#d5b57e" stroke="#f3e5b3"/>';}
 else for(const yy of [y-b,y+h])out+='<rect x="'+sx+'" y="'+yy+'" width="'+w+'" height="'+b+'" fill="#d5b57e" stroke="#f3e5b3"/>';
 return out;
}
export function mountSolid(root,s){
 root.className='solid-instrument';let angle=.65,flat=false;
 const panel=el('div','solid-panel'),controls=el('div','solid-controls'),status=el('p','solid-status');
 status.setAttribute('role','status');
 const left=btn('↶ Tourner',()=>{angle-=Math.PI/8;paint()}),right=btn('Tourner ↷',()=>{angle+=Math.PI/8;paint()}),toggle=btn('Voir le patron',()=>{flat=!flat;paint()});
 controls.append(left,toggle,right);root.append(panel,controls,status);
 function paint(){root.dataset.mode=flat?'net':'solid';root.dataset.angle=String(angle);left.disabled=right.disabled=flat;toggle.textContent=flat?'Replier le solide':'Voir le patron';
 const colors=['#c9b17c','#e1d09e','#7caaa8','#568487','#74969b'];
 panel.innerHTML='<svg viewBox="0 0 300 190" role="img" aria-label="'+(flat?'Patron':'Vue du solide')+'">'+(flat?netSvg(s):project(s,angle).map(p=>'<polygon points="'+p.points+'" fill="'+colors[p.i<2?p.i:2+p.i%3]+'" stroke="#e1e9d8" stroke-width="'+(s.kind==='cylinder'?.25:1.2)+'"/>').join(''))+'</svg>';
 status.textContent=flat?'Bases dorées · surface latérale bleue':'Fais tourner le solide pour observer ses faces.';
 }
 paint();
}
export function mountPlot(root,q,input){
 root.className='plot-instrument';let pos=q.plot.point||[0,0],interactive=!!q.plot.interactive;
 const panel=el('div','plot-panel'),controls=el('div','plot-controls'),status=el('p','plot-status');status.setAttribute('role','status');
 const set=(x,y)=>{pos=[Math.max(-5,Math.min(5,x)),Math.max(-5,Math.min(5,y))];paint(true);};
 if(interactive){controls.append(btn('←',()=>set(pos[0]-1,pos[1])),btn('→',()=>set(pos[0]+1,pos[1])),btn('↑',()=>set(pos[0],pos[1]+1)),btn('↓',()=>set(pos[0],pos[1]-1)));for(const [i,name] of ['Gauche','Droite','Haut','Bas'].entries())controls.children[i].setAttribute('aria-label',name);}
 root.append(panel,controls,status);const X=x=>150+24*x,Y=y=>150-24*y;
 function paint(write=false){
 let art='';for(let i=-5;i<=5;i++){art+='<path d="M'+X(i)+' 30V270M30 '+Y(i)+'H270" stroke="'+(i===0?'#ead6a1':'#a3c4bc55')+'" stroke-width="'+(i===0?2:1)+'"/>';if(i)art+='<text x="'+X(i)+'" y="165" text-anchor="middle" fill="#e1e7d8" font-size="10">'+i+'</text><text x="144" y="'+(Y(i)-4)+'" text-anchor="end" fill="#e1e7d8" font-size="10">'+i+'</text>';}
 panel.innerHTML='<svg viewBox="0 0 300 300" role="img" aria-label="Repère cartésien gradué">'+art+'<text x="278" y="145" fill="#ead6a1">x</text><text x="155" y="25" fill="#ead6a1">y</text><circle cx="'+X(pos[0])+'" cy="'+Y(pos[1])+'" r="5" fill="#f3c27b" stroke="#fff1d2"/><text x="'+(X(pos[0])+7)+'" y="'+(Y(pos[1])-7)+'" fill="#fff1d2">'+(interactive?'B':'A')+'</text></svg>';
 root.dataset.point=pos.join(';');status.textContent=interactive?'Position choisie : ('+pos.join(' ; ')+')':'Lis les graduations du repère.';
 if(write&&interactive)input.value=pos.join(';');
 }
 if(interactive){panel.onclick=e=>{const r=panel.querySelector('svg').getBoundingClientRect();const x=Math.round(((e.clientX-r.left)*300/r.width-150)/24),y=Math.round((150-(e.clientY-r.top)*300/r.height)/24);set(x,y);};input.oninput=()=>{const m=input.value.trim().replace(/−/g,'-').match(/^(-?\d+)\s*;\s*(-?\d+)$/);if(m&&Math.abs(+m[1])<=5&&Math.abs(+m[2])<=5){pos=[+m[1],+m[2]];paint();}};}
 paint();
}
