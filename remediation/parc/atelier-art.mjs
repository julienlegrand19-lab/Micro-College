// Original SVG scenes. The decorative scenery and exact interactive model are separate.
import {french} from './atelier-moteur.mjs';
import {solidScene} from './scene3d.mjs';
import {atmosphere} from './atmosphere3d.mjs';
import {scenicLayer} from './atelier-decor.mjs';
import {cityTiles,factoryLine,diveSignal,servingArt,archiveArt,relayArt,fairHistory,glassArt,constructionArt} from './atelier-world.mjs';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const rect=(x,y,w,h,fill,more='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+fill+'" '+more+'/>';
const path=(d,fill,more='')=>'<path d="'+d+'" fill="'+fill+'" '+more+'/>';
const circle=(x,y,r,fill,more='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" '+more+'/>';
const text=(x,y,s,size=23,fill='#fff0ce',more='')=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="700" font-size="'+size+'" fill="'+fill+'" '+more+'>'+esc(s)+'</text>';
const group=(s,more='')=>'<g '+more+'>'+s+'</g>';
function random(seed){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};}
function defs(w){const id=w.id,[dark,mid,light,trim]=w.palette;return '<defs><linearGradient id="'+id+'-sky" x2="0" y2="1"><stop stop-color="'+mid+'"/><stop offset="1" stop-color="'+dark+'"/></linearGradient><radialGradient id="'+id+'-glow"><stop stop-color="'+light+'" stop-opacity=".45"/><stop offset="1" stop-color="'+light+'" stop-opacity="0"/></radialGradient><linearGradient id="'+id+'-metal" x2=".8" y2="1"><stop stop-color="'+light+'"/><stop offset=".48" stop-color="'+trim+'"/><stop offset="1" stop-color="'+dark+'"/></linearGradient><filter id="'+id+'-shadow" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="3" dy="6" stdDeviation="5" flood-opacity=".5"/></filter><pattern id="'+id+'-tile" width="70" height="44" patternUnits="userSpaceOnUse"><path d="M0 0H70V44H0Z M35 0V22H0M0 22H70M15 22V44" fill="none" stroke="'+light+'" stroke-opacity=".14" stroke-width="1"/></pattern></defs>';}
const url=(w,k)=>'url(#'+w.id+'-'+k+')';
function house(x,y,w,h,c){return rect(x,y-h,w,h,c,'stroke="#25333d" stroke-width="2"')+path('M'+(x-5)+' '+(y-h)+'L'+(x+w/2)+' '+(y-h-25)+'L'+(x+w+5)+' '+(y-h)+'Z','#7e5149')+rect(x+w*.38,y-20,w*.25,20,'#332f34')+rect(x+7,y-h+12,12,16,'#f1cc86');}
export function backdrop(w){
 const [dark,mid,light,trim]=w.palette,r=random(173+w.id.length*31);let s=defs(w)+rect(0,0,960,540,url(w,'sky'))+circle(480,95,330,url(w,'glow'));
 if(w.kind==='depth'||w.kind==='power'){
  for(let i=0;i<100;i++){const x=r()*960,y=r()*540;s+=circle(x.toFixed(1),y.toFixed(1),(.4+r()*2).toFixed(1),light,'opacity="'+(.12+r()*.55).toFixed(2)+'"');}
  if(w.kind==='power'){s+=circle(801,120,112,'#8e92c0','opacity=".6"')+group('<ellipse cx="801" cy="120" rx="165" ry="33" fill="none" stroke="#dac6dd" stroke-width="9" opacity=".65"/>','transform="rotate(-22 801 120)"');for(let i=0;i<4;i++)s+=path('M0 '+(410+i*27)+'Q480 '+(315+i*30)+' 960 '+(440+i*30)+'V540H0Z',i%2?dark:mid,'opacity=".65"');}
  else {for(let i=0;i<12;i++){const x=i*87;s+=path('M'+x+' 540Q'+(x-28)+' 441 '+(x+10)+' 399Q'+(x+50)+' 468 '+(x+22)+' 540Z',i%2?'#285d61':'#327c72');}s+=path('M0 475L130 439 210 475 310 450 470 490 620 448 790 465 960 420V540H0Z','#183a4a');}
 }else if(w.kind==='city'){
  s+=path('M0 188Q180 91 350 188T710 180T960 160V540H0Z','#7d9d77')+path('M0 257Q300 220 500 265T960 224V540H0Z','#446f65');
  for(let i=0;i<10;i++)s+=house(i*101,223+Math.sin(i)*17,55,52+r()*50,['#e2c29c','#b29d85','#c89572'][i%3]);
  s+=path('M0 490L960 350V410L0 540Z','#a5a18e')+path('M0 510L960 378','none','stroke="#e8d8ae" stroke-width="3" stroke-dasharray="24 18"');
 }else{
  s+=rect(0,22,960,335,url(w,'tile'))+path('M0 360H960V540H0Z',dark)+path('M0 360H960L870 385H95Z',trim,'opacity=".55"');
  for(const x of [25,750]){s+=rect(x,40,185,215,dark,'rx="7" stroke="'+trim+'" stroke-width="5"')+rect(x+12,52,161,190,mid,'rx="4"')+circle(x+80,95,55,url(w,'glow'))+path('M'+(x+92)+' 52V242M'+(x+12)+' 143H'+(x+173),'none','stroke="'+trim+'" stroke-width="5"');}
  for(let i=0;i<30;i++){const x=r()*960,y=375+r()*160;s+=path('M'+x.toFixed(1)+' '+y.toFixed(1)+'l'+(25+r()*70).toFixed(1)+' -2','none','stroke="'+light+'" opacity=".08"');}
  if(w.kind==='parts'){for(let i=0;i<6;i++)s+=circle(45+i*25,308,12,['#d89452','#e7c576','#ba6651'][i%3])+rect(790+i*24,295,18,42,trim,'rx="5"');}
  if(w.kind==='program'){for(let i=0;i<8;i++){const x=22+i*34;s+=circle(x,320,14,mid,'stroke="'+light+'" stroke-width="2"')+circle(x,320,5,light);}s+=path('M792 315V274L861 235L900 264','none','stroke="'+trim+'" stroke-width="19" stroke-linecap="round"')+circle(861,235,16,dark,'stroke="'+light+'" stroke-width="3"');}
  if(w.kind==='proof'){for(let i=0;i<5;i++)s+=group(rect(45+i*21,272,46,61,'#dbc89b','rx="2"')+path('M'+(50+i*21)+' 284h35m-35 8h26','none','stroke="#7a6551"'),'transform="rotate('+(-12+i*4)+' 100 300)"');}
  if(w.kind==='chance'){for(let i=0;i<18;i++)s+=circle(22+i*54,28+Math.sin(i)*9,6,i%2?light:trim,'class="lantern"');}
  if(w.kind==='mirror'){for(let i=0;i<7;i++)s+=path('M'+(36+i*27)+' 263l12 -22 12 22 -12 22Z',i%2?light:trim,'opacity=".7"');}
  if(w.kind==='solid'){for(let i=0;i<4;i++)s+=path('M'+(775+i*34)+' 300l22 -13 22 13 -22 13Z',trim)+path('M'+(775+i*34)+' 300l22 13v23l-22 -13Z',mid);}
 }
 return s+scenicLayer(w)+rect(12,12,936,516,'none','rx="15" stroke="'+trim+'" stroke-opacity=".65" stroke-width="2"')+path('M25 67V25H67M893 25H935V67M25 473V515H67M893 515H935V473','none','stroke="'+light+'" stroke-width="3" opacity=".65"');
}
function panel(w){return rect(183,33,594,464,w.palette[3],'rx="29" fill-opacity=".35" stroke="'+w.palette[2]+'" stroke-opacity=".35"')+rect(192,42,576,446,'#111f2a','rx="24" fill-opacity=".96" stroke="'+w.palette[2]+'" stroke-opacity=".75" stroke-width="2" filter="'+url(w,'shadow')+'"')+path('M211 83V67Q211 58 223 58H250M710 58H737Q749 58 749 70V83M211 447V463Q211 473 223 473H250M710 473H737Q749 473 749 463V447','none','stroke="'+w.palette[2]+'" stroke-opacity=".5" stroke-width="2"');}
function slice(cx,cy,r,i,n){const a=-Math.PI/2+i*Math.PI*2/n,b=a+Math.PI*2/n;return 'M'+cx+' '+cy+'L'+(cx+r*Math.cos(a))+' '+(cy+r*Math.sin(a))+'A'+r+' '+r+' 0 0 1 '+(cx+r*Math.cos(b))+' '+(cy+r*Math.sin(b))+'Z';}
function cube(x,y,size,c){const dx=size*.72,dy=size*.39;return path('M'+x+' '+y+'l'+dx+' '+(-dy)+' '+dx+' '+dy+' '+(-dx)+' '+dy+'Z',c[2],'stroke="#203e42"')+path('M'+x+' '+y+'l'+dx+' '+dy+'v'+size+'l'+(-dx)+' '+(-dy)+'Z',c[1],'stroke="#203e42"')+path('M'+(x+dx)+' '+(y+dy)+'l'+dx+' '+(-dy)+'v'+size+'l'+(-dx)+' '+dy+'Z',c[3],'stroke="#203e42"');}
export function activityArt(w,m,s,done=false){
 let out=panel(w),c=w.palette;
 if(w.kind==='parts'&&m.mode==='recipe'){
  out+=text(480,83,'RECETTE · '+m.guests+' CONVIVES',22,c[2]);
  for(const [i,[name,base]] of m.ingredients.entries()){const x=306+i*174,y=298,fill=['#e8d9ba','#f7eed7','#e2b960'][i],g=s.grams[i];out+=rect(x-65,145,130,220,'#2c3c42','rx="14" stroke="#c6a579"')+text(x,175,name,20)+rect(x-48,194,96,125,'#172a32','rx="8" stroke="#bfab88"')+rect(x-43,314-g*.22,86,g*.22,fill,'rx="3"')+path('M'+(x-60)+' 320h120l-8 29h-104Z','#af9673')+text(x,348,g+' g',21,'#18262d')+text(x,392,'Base : '+base+' g',16,c[2]);}
  out+=text(480,448,'Conserve les proportions de chaque ingrédient.',19)+servingArt(m,s,done);
 }else if(w.kind==='parts'||w.kind==='chance'){
  const n=s.chosen.filter(Boolean).length,cx=480,cy=251,r=154;
  out+=circle(cx,cy+6,r+17,'#513a2d','stroke="'+c[3]+'" stroke-width="4"')+circle(cx,cy,r+9,c[3]);
  for(let i=0;i<m.n;i++){const a=-Math.PI/2+(i+.5)*Math.PI*2/m.n;out+=path(slice(cx,cy,r,i,m.n),s.reserved?.[i]?'#8dc6c2':s.chosen[i]?c[2]:w.kind==='parts'?'#9c674b':'#53647b','stroke="#293540" stroke-width="3" data-sector="'+i+'" cursor="pointer"')+text(cx+Math.cos(a)*r*.69,cy+Math.sin(a)*r*.69+7,i+1,19,s.chosen[i]?'#303b3b':'#fff0ce','pointer-events="none"');}
  out+=circle(cx,cy,13,c[3])+text(480,457,n+' / '+m.n+' '+(w.kind==='parts'?'parts sélectionnées':'secteurs favorables'),22);
  if(w.kind==='parts')out+=servingArt(m,s,done);
  if(m.mode==='sum'){out+=text(480,78,s.reserved?'PORTION 1 RÉSERVÉE · AJOUTE LA SECONDE':'SÉLECTIONNE LA PREMIÈRE PORTION',15,c[2]);if(s.reserved)out+=text(480,426,'Bleu : première portion · or : deuxième portion',15,c[2]);}
  if(w.kind==='chance'){out+=path('M480 77l-13 -21h26Z','#f4e3b2');const total=s.trials?.length??0,success=s.trials?.filter(Boolean).length??0;out+=rect(265,419,430,10,'#354658','rx="5"')+rect(265,419,total?430*success/total:0,10,c[2],'rx="5"');out+=path('M'+(265+430*n/m.n)+' 415v18','none','stroke="#fff" stroke-width="2"');out+=text(480,405,total?('Fréquence '+french(success/total)+' · '+total+'/'+(m.drawCount??20)+' tirages'):'Le repère blanc indique la probabilité de la roue',14,c[2]);out+=fairHistory(m,s,done);}
 }else if(w.kind==='program'){
  out+=text(480,92,'CHAÎNE DE PROGRAMMATION',20,c[2])+rect(240,185,480,100,'#3c5664','rx="15" stroke="'+c[2]+'"');
  for(let i=0;i<9;i++)out+=circle(263+i*52,263,18,'#243b4b','stroke="#a6b1a9" stroke-width="3"');
  if(m.mode==='loop')out+=text(480,117,'RÉPÉTER '+s.repeat+' FOIS',16,c[2]);
  const vals=s.trace.length?s.trace:[m.start];for(let i=0;i<3;i++){const x=300+i*180;out+=rect(x-43,133,86,83,c[1],'rx="10" stroke="'+c[2]+'" stroke-width="2"')+text(x,181,vals[i]??'?',28);if(i<2)out+=text(x+90,173,m.ops[s.steps[i]]?.[0]??'…',20,c[2]);}
  if(m.mode==='loop'&&s.trace.length){out+=text(480,300,s.trace.filter((_,i)=>i%m.ops.length===0).join(' → '),16,c[2]);}
  out+=factoryLine(m,s,done);
  out+=rect(408,310,144,90,'#637c83','rx="15" stroke="'+c[2]+'" stroke-width="3"')+rect(433,326,94,35,'#193d49','rx="5"')+circle(456,342,9,c[2])+circle(503,342,9,c[2])+path('M432 382H528','none','stroke="'+c[2]+'" stroke-width="4"')+text(480,448,'Cible : '+m.target,24);
 }else if(w.kind==='depth'){
  const y=p=>79+(-p)*15;out+=path('M367 79V454','none','stroke="#acc3cd" stroke-width="2"');
  for(let i=0;i<=25;i++)out+=path('M355 '+y(-i)+'H'+(i%5===0?385:375),'none','stroke="#acc3cd"')+(i%5===0?text(328,y(-i)+6,-i+' m',15):'');
  if(m.mode==='route'){for(const [i,p] of m.route.entries()){const visited=i<s.visited,active=i===s.visited;out+=path('M390 '+y(p)+'H710','none','stroke="'+(visited?'#8fbd99':active?'#e6cc8a':'#678d9a')+'" stroke-dasharray="8 5"')+circle(713,y(p),9,visited?'#8fbd99':active?'#e6cc8a':'#678d9a')+text(690,y(p)-10,'B'+(i+1),14,c[2]);}}else out+=path('M390 '+y(m.target)+'H710','none','stroke="#e6cc8a" stroke-dasharray="8 5"')+text(668,y(m.target)-10,'BALISE',16,c[2]);
  const sy=y(s.position);out+=diveSignal(m,s,done);out+=group(rect(425,sy-19,155,38,'#d7ad62','rx="19" stroke="#543e2d" stroke-width="3"')+rect(465,sy-32,49,16,'#b99455','rx="4"')+circle(466,sy,13,'#416c83','stroke="#f0d7a1" stroke-width="3"')+circle(505,sy,13,'#416c83','stroke="#f0d7a1" stroke-width="3"')+path('M420 '+sy+'l-23 -15v30Z','#c98e54')+text(632,sy+7,s.position+' m',23),'class="submarine"');
 }else if(w.kind==='proof'){
  const dx=(m.b*m.b+m.c*m.c-m.a*m.a)/(2*m.c),alt=Math.sqrt(Math.max(0,m.b*m.b-dx*dx)),scale=Math.min(14,330/m.c,120/alt),baseX=480-m.c*scale/2,baseY=210,x=baseX+dx*scale,height=alt*scale;
  out+=path('M'+baseX+' '+baseY+'L'+(baseX+m.c*scale)+' '+baseY+'L'+x+' '+(baseY-height)+'Z','#bca581','stroke="#f4dcb3" stroke-width="3"')+text(480,234,m.c+' cm',18)+text((baseX+x)/2-20,baseY-height/2,m.b+' cm',17)+text((baseX+m.c*scale+x)/2+22,baseY-height/2,m.a+' cm',17);
  if(m.mode==='dossier')out+=text(x,baseY-height-10,'A',16)+text(baseX-12,baseY+12,'B',16)+text(baseX+m.c*scale+12,baseY+12,'C',16);
  out+=rect(240,274,225,117,'#e1cda4','rx="9"')+rect(495,274,225,117,'#e1cda4','rx="9"')+text(352,306,m.mode==='dossier'?(s.expression.split(' / ')[0]||'Expression ?'):m.a+'² + '+m.b+'²',20,'#463c36')+text(608,306,m.mode==='dossier'?(s.expression.split(' / ')[1]||'Expression ?'):m.c+'²',20,'#463c36')+text(352,362,s.left||'?',33,'#463c36')+text(608,362,s.right||'?',33,'#463c36')+text(480,445,s.conclusion==='reciproque'?'Réciproque':s.conclusion==='contraposee'?'Contraposée':'Conclusion à établir',22)+archiveArt(m,s,done);
 }else if(w.kind==='power'){
  out+=circle(480,244,162,'#243752','stroke="#7593b8" stroke-width="3"')+circle(480,244,143,'none','stroke="#7da6bf" stroke-dasharray="5 8"')+path('M480 85V403M320 244H640','none','stroke="#526d94"')+rect(252,174,456,137,'#14283d','rx="15" stroke="'+c[2]+'" stroke-width="2"')+text(480,235,french(s.coefficient/10)+' × 10'+String(s.exponent).split('').map(v=>'⁰¹²³⁴⁵⁶⁷⁸⁹' [Number(v)]??'⁻').join(''),39,c[2])+text(480,279,'Valeur : '+french(s.coefficient/10*10**s.exponent),23)+text(480,452,'Cible : '+french(m.target),24);const ratio=Math.log10((s.coefficient/10*10**s.exponent)/m.target),marker=480+Math.max(-180,Math.min(180,ratio*34)),locked=Math.abs(ratio)<1e-12;out+=rect(300,348,360,10,'#3b5273','rx="5"')+path('M480 342v22','none','stroke="#fff" stroke-width="2"')+circle(marker,353,7,locked?'#8ff5a9':'#f1cb88')+text(480,385,locked?'SIGNAL SYNCHRONISÉ':'Réglage du signal',16,c[2])+relayArt(s,done);
 }else if(w.kind==='city'){
  const x=304,y=91,size=39;
  for(let i=0;i<8;i++)for(let j=0;j<8;j++){const used=i<s.w&&j<s.h;out+=rect(x+i*size,y+j*size,size-1,size-1,used?'#92bc83':'#354c50','stroke="#b7c8a9" stroke-opacity=".45"');}
  out+=cityTiles(s,done);
  out+=rect(x,y,s.w*size,s.h*size,'none','stroke="#ffdf91" stroke-width="4"')+text(480,443,s.w+' × '+s.h+' · aire '+s.w*s.h+' · périmètre '+2*(s.w+s.h),21);
 }else if(w.kind==='mirror'){
  const gx=x=>304+x*34,gy=y=>429-y*34;
  for(let i=0;i<=10;i++)out+=path('M'+gx(i)+' '+gy(0)+'V'+gy(10)+'M'+gx(0)+' '+gy(i)+'H'+gx(10),'none','stroke="#657e92" stroke-opacity=".7"')+text(gx(i),447,i,11)+text(291,gy(i)+4,i,11);
  if(m.transform==='axial')out+=path('M'+gx(5)+' '+gy(0)+'V'+gy(10),'none','stroke="#f0cd89" stroke-width="3" stroke-dasharray="8 5"');
  if(['central','rotationCW','rotationCCW'].includes(m.transform))out+=circle(gx(5),gy(5),6,'#f0cd89')+text(gx(5)+14,gy(5)-10,'O',14);
  if(m.transform==='rotationCW'||m.transform==='rotationCCW'){const sweep=m.transform==='rotationCW'?1:0;out+=path('M'+gx(5)+' '+gy(7)+'A68 68 0 0 '+sweep+' '+gx(sweep?7:3)+' '+gy(5),'none','stroke="#f0cd89" stroke-width="3" stroke-dasharray="5 4"')+text(480,65,m.transform==='rotationCW'?'90° · sens horaire':'90° · sens antihoraire',15,c[2]);}
  const polygon=pts=>'M'+pts.map(([x,y])=>gx(x)+' '+gy(y)).join('L')+'Z';
  out+=path(polygon(m.source),'#699aba','fill-opacity=".45" stroke="#a9d8f6" stroke-width="3"')+path(polygon(s.points),'#e2b074','fill-opacity=".4" stroke="#ffdc9d" stroke-width="3"');
  out+=glassArt(m,s,done);
  for(const [pts,prime] of [[m.source,false],[s.points,true]])for(const [i,[x,y]] of pts.entries())out+=circle(gx(x),gy(y),prime&&i===s.selected?8:5,prime?'#ffcd79':'#acd9f3')+text(gx(x)+12,gy(y)-9,'ABC'[i]+(prime?'′':''),13);
 }else if(w.kind==='solid'){
  out+=solidScene(s.w??m.w,s.d??m.d,s.layers,s.azimuth??45,s.elevation??30,{material:s.material??'stone',light:s.light??'day',effects:s.effects??true,exploded:s.exploded??false,lift:s.lift??0,moving:s.moving??false});
  out+=atmosphere(s.light??'day',s.effects??true)+constructionArt(m,s,done);
  out+=text(480,79,'BASE '+(s.w??m.w)+' × '+(s.d??m.d),21,c[2])+text(480,458,s.layers+' couche(s) · '+(s.w??m.w)*(s.d??m.d)*s.layers+' cubes unités',22);
 }
 if(done)out+=rect(270,7,420,32,'#264e40','rx="10" stroke="#bce4b5"')+text(480,29,'MISSION ACCOMPLIE',17,'#d9f4d0');
 return out;
}
export function thumbnail(w){const m=w.missions[0];return backdrop(w)+activityArt(w,m,({parts:{chosen:Array(m.n).fill(false)},chance:{chosen:Array(m.n).fill(false)},program:{steps:[],trace:[]},depth:{position:m.start},proof:{left:'',right:'',conclusion:''},power:{coefficient:72,exponent:4},city:{w:4,h:3},mirror:{points:[[7,2],[9,2],[8,4]],selected:0},solid:{layers:3}})[w.kind]);}
