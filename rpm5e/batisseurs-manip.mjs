import {triangleVertex} from './batisseurs-rules.mjs';
const el=(tag,cls,txt)=>{const e=document.createElement(tag);e.className=cls||'';if(txt!==undefined)e.textContent=txt;return e;};
const btn=(text,fn)=>{const b=el('button','outline',text);b.type='button';b.onclick=fn;return b;};
const svg=(art,box='0 0 300 220')=>'<svg viewBox="'+box+'" role="img" aria-label="Figure géométrique">'+art+'</svg>';
const line=(x,y,u,v,extra='')=>'<path d="M'+x+' '+y+'L'+u+' '+v+'" stroke="#bcd7d0" stroke-width="2" fill="none" '+extra+'/>';
const label=(x,y,t)=>'<text x="'+x+'" y="'+y+'" fill="#f3deb0" font-size="12">'+t+'</text>';
export function mountSymmetry(root,q,input){
 root.className='builder-instrument';const {p,o}=q.symmetry;let pos=[0,0];const panel=el('div','builder-panel'),status=el('p','builder-status'),controls=el('div','plot-controls');
 const X=x=>150+23*x,Y=y=>150-23*y;const set=(x,y)=>{pos=[Math.max(-5,Math.min(5,x)),Math.max(-5,Math.min(5,y))];paint(true);};
 for(const [name,dx,dy,aria] of [['←',-1,0,'Gauche'],['→',1,0,'Droite'],['↑',0,1,'Haut'],['↓',0,-1,'Bas']]){const b=btn(name,()=>set(pos[0]+dx,pos[1]+dy));b.setAttribute('aria-label',aria);controls.append(b);}
 status.setAttribute('role','status');root.append(panel,controls,status);
 function paint(write=false){let art='';for(let i=-5;i<=5;i++){art+=line(X(i),35,X(i),265,'opacity=".2"')+line(35,Y(i),265,Y(i),'opacity=".2"');if(i)art+=label(X(i)-4,164,i)+label(133,Y(i)-4,i);}
 art+=line(28,150,275,150)+line(150,28,150,275);
 for(const [point,name,color] of [[p,'A','#e5b97c'],[o,'O','#a5d6d3'],[pos,'A′','#f0d7a1']])art+='<circle cx="'+X(point[0])+'" cy="'+Y(point[1])+'" r="5" fill="'+color+'" stroke="#f8ebd3"/>'+label(X(point[0])+7,Y(point[1])-7,name);
 art+=line(X(p[0]),Y(p[1]),X(pos[0]),Y(pos[1]),'stroke-dasharray="4 4" opacity=".8"');panel.innerHTML=svg(art,'0 0 300 300');root.dataset.point=pos.join(';');status.textContent='Position de A′ : ('+pos.join(' ; ')+')';if(write)input.value=pos.join(';');}
 panel.onclick=e=>{const r=panel.querySelector('svg').getBoundingClientRect();set(Math.round(((e.clientX-r.left)*300/r.width-150)/23),Math.round((150-(e.clientY-r.top)*300/r.height)/23));};
 input.oninput=()=>{const m=input.value.trim().replace(/−/g,'-').match(/^(-?\d+)\s*;\s*(-?\d+)$/);if(m&&Math.abs(+m[1])<=5&&Math.abs(+m[2])<=5){pos=[+m[1],+m[2]];paint();}};paint();
}
export function mountTriangle(root,q){
 root.className='builder-instrument';const {a,b,c}=q.triangle;let shown=false;const panel=el('div','builder-panel'),status=el('p','builder-status'),toggle=btn('Tracer les arcs du compas',()=>{shown=!shown;paint();});root.append(panel,toggle,status);
 function paint(){const scale=110/(Math.max(b,c)+a/2),x=150-a*scale/2,y=135,B=x+a*scale;let art=line(x,y,B,y)+label(x-8,y+18,'A')+label(B+4,y+18,'B')+label(135,y+18,a+' cm');
 if(shown){art+='<circle cx="'+x+'" cy="'+y+'" r="'+c*scale+'" stroke="#e5c28a" stroke-dasharray="4 3" fill="none"/><circle cx="'+B+'" cy="'+y+'" r="'+b*scale+'" stroke="#91cfca" stroke-dasharray="4 3" fill="none"/>';const v=triangleVertex(a,b,c);if(v){const xx=x+v[0]*scale,yy=y-v[1]*scale;art+=line(x,y,xx,yy)+line(B,y,xx,yy)+label(xx+5,yy-5,'C');}root.dataset.constructible=String(!!v);}else delete root.dataset.constructible;
 panel.innerHTML=svg(art,'0 0 300 270');toggle.textContent=shown?'Masquer les arcs':'Tracer les arcs du compas';status.textContent='AB = '+a+' cm · BC = '+b+' cm · AC = '+c+' cm';}
 paint();
}
export function mountFigure(root,q){
 root.className='builder-instrument';let art='';
 if(q.angles){const {u,v}=q.angles,a=v*Math.PI/180,b=u*Math.PI/180,k=210*Math.sin(b)/Math.sin(a+b),x=45+k*Math.cos(a),y=180-k*Math.sin(a),s=Math.min(1,145/Math.max(1,180-y)),xx=45+(x-45)*s,yy=180+(y-180)*s,B=45+210*s;art=line(45,180,B,180)+line(45,180,xx,yy)+line(B,180,xx,yy)+label(30,194,'A')+label(B+4,194,'B')+label(xx,yy-7,'C')+label(65,174,v+'°')+label(B-30,174,u+'°');}
 else if(q.quad){art='<path d="M35 165L210 165L263 55L88 55Z" fill="#709d9a55" stroke="#bcd7d0" stroke-width="2"/>'+label(22,180,'A')+label(214,180,'B')+label(266,50,'C')+label(80,48,'D');if(q.type==='proof')art+=line(35,165,263,55)+line(210,165,88,55)+label(153,108,'O');else art+=line(88,55,88,165,'stroke-dasharray="4 4"')+label(100,111,q.quad.b+' cm')+label(110,184,q.quad.a+' cm')+'<path d="M88 154h11v11" fill="none" stroke="#e4d3a6"/>';}
 else art='<path d="M30 170L270 170L110 42Z" fill="#709d9a55" stroke="#bcd7d0" stroke-width="2"/>'+line(110,42,150,170)+label(25,185,'B')+label(273,185,'C')+label(105,33,'A')+label(145,185,'M')+'<path d="M88 164v12M210 164v12" stroke="#e4d3a6" stroke-width="2"/>';
 const panel=el('div','builder-panel');panel.innerHTML=svg(art);root.append(panel);
}
export function mountProof(root,q){
 root.className='proof-fields';const hidden=el('input');hidden.type='hidden';hidden.name='answer';root.append(hidden);
 const selects=[];
 for(const step of q.steps){const label=el('label','proof-label',step.label),select=el('select','proof-select'),placeholder=el('option','','Choisir…');placeholder.value='';select.required=true;select.append(placeholder);for(const option of step.options){const o=el('option','',option.text);o.value=option.id;select.append(o);}label.append(select);root.append(label);selects.push(select);select.onchange=()=>{hidden.value=selects.every(s=>s.value!=='')?selects.map(s=>s.value).join(';'):'';};}
}
