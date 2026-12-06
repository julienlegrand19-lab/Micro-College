// V111–112: construction transfer and direct geometry manipulation.
import {gridPoint} from './art.mjs';
export const bridgeStart=()=>({installed:[false,false,false],length:1,crossed:false});
export function bridgeAction(m,s,a){
 if(a.type==='length'&&Number.isInteger(a.value)&&a.value>=1&&a.value<=32)return {...s,length:a.value};
 if(a.type==='install'&&Number.isInteger(a.bay)&&a.bay>=0&&a.bay<3&&s.length===m.c&&!s.installed[a.bay])return {...s,installed:s.installed.map((v,i)=>v||i===a.bay)};
 if(a.type==='cross'&&s.installed.every(Boolean))return {...s,crossed:true};
 return s;
}
export function bridgeBuildArt(m,s){
 const f=n=>n.toFixed(2),scale=Math.min(176/m.b,150/m.a),w=m.b*scale,h=m.a*scale,ox=480-1.5*w,y=347,top=y-h;
 let out='<g pointer-events="none"><rect x="190" y="58" width="580" height="420" rx="18" fill="#192b34" fill-opacity=".96" stroke="#d8bb7e" stroke-width="2"/><text x="480" y="91" fill="#f3d9a8" font-size="18" font-weight="700" text-anchor="middle">CHANTIER · TROIS TRAVÉES IDENTIQUES</text>';
 const beam=(x1,y1,x2,y2,active)=>'<path d="M'+[x1,y1,x2,y2].map(f).join(' ').replace(/^([^ ]+ [^ ]+) /,'$1L')+'" stroke="'+(active?'#ba8550':'#7e968c')+'" stroke-width="'+(active?11:3)+'" stroke-linecap="round" fill="none" '+(active?'':'stroke-dasharray="6 6"')+'/>';
 out+=beam(ox-10,y+9,ox+3*w+10,y+9,true);
 for(let i=0;i<3;i++){const x=ox+i*w;out+=beam(x,y,x,top,true)+beam(x,top,x+w,top,true)+beam(x,top,x+w,y,s.installed[i]);out+='<circle cx="'+f(x+w/2)+'" cy="'+f(y+38)+'" r="13" fill="'+(s.installed[i]?'#8fbd99':'#344955')+'" stroke="#e9d5a5"/><text x="'+f(x+w/2)+'" y="'+f(y+43)+'" text-anchor="middle" fill="#fff1d2" font-size="14">'+(i+1)+'</text>';}
 out+=beam(ox+3*w,y,ox+3*w,top,true);
 const x=s.crossed?ox+3*w-25:ox+10;
 out+='<g transform="translate('+f(x)+' '+f(y-12)+')"><rect x="-18" y="-20" width="36" height="20" rx="4" fill="#d2a264" stroke="#58422e"/><circle cx="-11" cy="3" r="6" fill="#2a3a3b" stroke="#ebcc91"/><circle cx="11" cy="3" r="6" fill="#2a3a3b" stroke="#ebcc91"/></g>';
 return out+'<text x="480" y="444" fill="#f3d9a8" text-anchor="middle" font-size="19">Chaque diagonale : '+m.c+' m · '+s.installed.filter(Boolean).length+'/3 posées</text></g>';
}
export function pickIntersection(points,used,point,tolerance=.42){
 if(!points||!Array.isArray(point)||point.length!==2||!point.every(Number.isFinite))return -1;
 let best=-1,min=tolerance;
 for(let i=0;i<points.length;i++){if(used.includes(i))continue;const d=Math.hypot(points[i][0]-point[0],points[i][1]-point[1]);if(d<=min){best=i;min=d;}}
 return best;
}
export function observeBisector(m,p,q,t){
 if(!Number.isFinite(t)||t<0||t>1)throw Error('Position invalide');
 const pt=p.map((v,i)=>v+(q[i]-v)*t),da=Math.hypot(pt[0]-m.a[0],pt[1]-m.a[1]),db=Math.hypot(pt[0]-m.b[0],pt[1]-m.b[1]);
 return {pt,da,db};
}
export function observationArt(m,p,q,t){
 const {pt}=observeBisector(m,p,q,t),[x,y]=gridPoint(pt),a=gridPoint(m.a),b=gridPoint(m.b);
 return '<g pointer-events="none"><path d="M'+a.join(' ')+'L'+x+' '+y+'L'+b.join(' ')+'" stroke="#1f7568" stroke-width="3" stroke-dasharray="6 3" fill="none"/><circle cx="'+x+'" cy="'+y+'" r="9" fill="#f2bc55" stroke="#254b43" stroke-width="2"/><text x="'+(x+10)+'" y="'+(y-12)+'" font-size="18" font-weight="bold" fill="#23473e" stroke="#fff1cb" stroke-width="3" paint-order="stroke">M</text></g>';
}
