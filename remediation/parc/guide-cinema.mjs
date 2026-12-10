// Multi-plane compositor for optional opening shots. Astréon's original pulse curve
// drives camera transitions; the interactive mathematical SVG is never touched.
import {pulse} from './astreon-core/behavior_v161.mjs';
import {stationModel} from './guide-scenography.mjs';
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const fmt=x=>x.toFixed(3);
const p=(d,f,a='')=>'<path d="'+d+'" fill="'+f+'" '+a+'/>';
const c=(x,y,r,f,a='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" '+a+'/>';
const r=(x,y,w,h,f,a='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'" '+a+'/>';
const g=(s,a='')=>'<g '+a+'>'+s+'</g>';
const ellipse=(x,y,rx,ry,f,a='')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'" '+a+'/>';
// QP09.3: three intentional beats; hold both faces in frame during the approach,
// favor the guide during the response, then reveal the mission location.
export const shots=Object.freeze([
 {name:'Rencontre · plan d’ensemble',x:530,y:270,zoom:1.04},
 {name:'Réponse du guide · plan rapproché',x:515,y:268,zoom:1.22},
 {name:'Mission · ouverture sur le lieu',x:445,y:272,zoom:1.04}
]);
const planeDepth={far:.25,middle:.58,actors:1,near:1.35};
export function blendCamera(a,b,time){
 const u=clamp(Number.isFinite(time)?time/.85:0,0,1);
 // First half of Astréon's raised-cosine pulse = monotonic easing.
 const e=u===1?1:pulse(u,0,1,2);
 return {x:a.x+(b.x-a.x)*e,y:a.y+(b.y-a.y)*e,zoom:a.zoom+(b.zoom-a.zoom)*e};
}
export function cameraPose(from,to,time){return blendCamera(shots[clamp(Math.trunc(from)||0,0,2)],shots[clamp(Math.trunc(to)||0,0,2)],time);}
export function planeTransform(camera,plane){
 const depth=planeDepth[plane];if(depth===undefined)throw Error('Plan inconnu');
 const z=1+(camera.zoom-1)*depth;
 const x=480-z*(480+(camera.x-480)*depth),y=270-z*(270+(camera.y-270)*depth);
 return 'translate('+fmt(x)+' '+fmt(y)+') scale('+fmt(z)+')';
}
export function middleArt(w){
 const [dark,mid,light,trim]=w.palette;
 // Separate ground plane: its projection is shared with the actor plane for foot contact.
 let s=p('M-100 540L250 353H710L1060 540Z',dark,'opacity=".58"');
 for(let i=0;i<8;i++){const x=-120+i*170;s+=p('M'+x+' 540L'+(330+(x-480)*.18)+' 353','none','stroke="'+trim+'" stroke-opacity=".35" stroke-width="2"');}
 for(const y of [376,401,435,477,530])s+=p('M-100 '+y+'H1060','none','stroke="'+light+'" stroke-opacity=".12" stroke-width="2"');
 return g(s,'data-cinema-ground="true" pointer-events="none"');
}
export function nearArt(w){
 const [dark,mid,light,trim]=w.palette;let s='';
 // Keep foreground occluders at the extreme edges, away from both faces.
 switch(w.kind){
 case 'parts':s+=r(-40,320,180,240,'#5e3d32','rx="12"')+r(-40,318,188,23,'#c59b6d')+ellipse(49,321,42,13,'#c79b6b')+ellipse(49,319,35,9,'#e6c998');s+=r(850,380,150,180,'#6e4a36')+r(845,372,160,20,'#bba181');break;
 case 'program':for(const x of [-35,875]){s+=r(x,330,126,230,'#294650','rx="8" stroke="#71949b" stroke-width="3"');for(let j=0;j<4;j++)s+=r(x+12,350+j*42,98,8,'#819b9f');}break;
 case 'depth':for(const x of [-12,908])for(let i=0;i<4;i++)s+=p('M'+(x+i*16)+' 560q-48 -110 5 -192q-6 69 36 192Z',i%2?'#19494c':'#2c6661');break;
 case 'proof':for(const x of [-34,880]){s+=r(x,330,120,240,'#443440','stroke="#92775e" stroke-width="3"');for(let i=0;i<5;i++)s+=r(x+8+i*20,363-i%2*13,15,68+i%2*13,i%2?'#a5825d':'#725d74','rx="2"');}break;
 case 'power':for(const x of [-40,870]){s+=p('M'+x+' 360l120 -43v243h-120Z','#1d2c4a','stroke="#7f9bbb" stroke-width="3"');for(let i=0;i<5;i++)s+=c(x+25+i*18,380,4,i%2?'#93e4da':'#d6b683');}break;
 case 'city':for(const x of [25,936]){s+=r(x-7,355,14,205,'#675244');s+=ellipse(x,355,63,89,'#285345')+ellipse(x-22,316,39,58,'#47765b')+ellipse(x+20,344,30,48,'#629069');}break;
 case 'chance':for(const x of [-20,900]){s+=r(x,320,98,240,'#6b4058')+p('M'+x+' 320l49 -70 49 70Z','#bc8b73');for(let i=0;i<3;i++)s+=r(x+12+i*25,337,11,220,'#e0be90');}break;
 case 'mirror':for(const x of [-35,895]){s+=r(x,300,100,260,'#263653','stroke="#a8a2c2" stroke-width="4"');for(let i=0;i<4;i++)s+=p('M'+(x+50)+' '+(321+53*i)+'l30 25 -30 25 -30 -25Z',['#7ca9c8','#a77fa4','#c4b486','#6fa9a7'][i],'stroke="#283b53" stroke-width="3"');}break;
 case 'solid':for(const x of [-25,890])for(let j=0;j<5;j++)for(let i=0;i<2;i++)s+=r(x+i*46+(j%2)*10,385+j*35,44,32,j%2?'#ad9272':'#796e62','stroke="#423d3a" stroke-width="2"');break;
 }
 return g(s,'data-cinema-occlusion="edges" pointer-events="none"');
}
export function cinemaArt(w,background,guide,guest,station=null){
 const location=Number.isInteger(station)&&station>=0&&station<5?g(stationModel(w,station),'data-cinema-location="'+station+'" transform="translate(210 459) scale(1.05)" opacity=".88"'):'';
 return g(background,'data-cinema-plane="far"')+g(middleArt(w)+location,'data-cinema-plane="middle"')+g('<g data-dialogue-actor="guide">'+guide+'</g><g data-dialogue-actor="guest" transform="translate(675 332.46) scale(.91)">'+guest+'</g>','data-cinema-plane="actors"')+g(nearArt(w),'data-cinema-plane="near"');
}
export function applyCinemaPose(root,pose){
 if(!root)return;
 for(const el of root.querySelectorAll('[data-cinema-plane]')){const name=el.getAttribute('data-cinema-plane');el.setAttribute('transform',planeTransform(pose,name==='middle'?'actors':name));}
}
export function makeCinemaCamera({draw,request,cancel,now,reduced}){
 let h=null,generation=0,target=0,current=cameraPose(0,0,0);
 function stop(){generation++;if(h!==null)cancel(h);h=null;}
 function render(p){current={...p};draw(current);}
 function reset(){stop();target=0;render(cameraPose(0,0,0));}
 function play(to){const next=clamp(Math.trunc(to)||0,0,2),from={...current},dest=shots[next];stop();target=next;
 if(reduced()||from.x===dest.x&&from.y===dest.y&&from.zoom===dest.zoom){render(cameraPose(next,next,0));return;}
 const token=generation,start=now();const frame=()=>{h=null;if(token!==generation)return;if(reduced()){render(cameraPose(next,next,0));return;}const t=(now()-start)/1000;render(blendCamera(from,dest,t));if(t<.85)h=request(frame);};render(from);h=request(frame);}
 function finish(){stop();render(cameraPose(target,target,0));}
 return {reset,play,finish,stop};
}
