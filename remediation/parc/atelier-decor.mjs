// V136–139 original scalable scenic layers, outside the mathematical model.
const path=(d,fill,attr='')=>'<path d="'+d+'" fill="'+fill+'" '+attr+'/>';
const rect=(x,y,w,h,fill,attr='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+fill+'" '+attr+'/>';
const circle=(x,y,r,fill,attr='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" '+attr+'/>';
const group=(s,attr='')=>'<g '+attr+'>'+s+'</g>';
const ellipse=(x,y,rx,ry,fill,attr='')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" '+attr+'/>';
const ids=['parts','program','depth','proof','power','city','chance','mirror','solid'];
const title={parts:'GRANDE CUISINE',program:'ATELIER MÉCANIQUE',depth:'ABYSSIA',proof:'ARCHIVES DU MUSÉE',power:'STATION ORION',city:'HÔTEL DE VILLE',chance:'GRAND CARROUSEL',mirror:'GALERIE DES VITRAUX',solid:'CHANTIER ROYAL'};
const line='stroke="#172b38" stroke-width="2" stroke-linejoin="round"';
function seed(n){return()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296;};}
function arch(x,y,w,h,col,trim){return path('M'+x+' '+(y+h)+'V'+(y+w/2)+'A'+w/2+' '+w/2+' 0 0 1 '+(x+w)+' '+(y+w/2)+'V'+(y+h)+'Z',col,'stroke="'+trim+'" stroke-width="5"');}
function shelf(x,y,w){return path('M'+x+' '+y+'h'+w+'l-12 9h-'+(w-24)+'Z','#c6a37b')+rect(x+5,y+9,w-10,7,'#493f3b');}
function tree(x,y,s){return group(path('M-3 0L-4 -46 4 -46 5 0Z','#735745')+ellipse(0,-54,22,32,'#315f50')+ellipse(-8,-67,16,23,'#588769')+ellipse(7,-53,13,22,'#76a077'),'transform="translate('+x+' '+y+') scale('+s+')"');}
function gear(x,y,r,fill){let d='';for(let i=0;i<48;i++){const a=i*Math.PI/24,rr=i%4<2?r:r*.83;d+=(i?'L':'M')+(x+Math.cos(a)*rr).toFixed(2)+' '+(y+Math.sin(a)*rr).toFixed(2);}return path(d+'Z',fill,line)+circle(x,y,r*.54,'#233c4d','stroke="#a8b7b9" stroke-width="2"')+circle(x,y,r*.18,fill);}
export function scenicLayer(w){
 if(!ids.includes(w.kind))return '';
 const [dark,mid,light,trim]=w.palette,id=w.id,r=seed(id.length*159+id.charCodeAt(0)),glow='url(#'+id+'-decor-glow)',shade='url(#'+id+'-decor-shade)';
 let s='<defs><radialGradient id="'+id+'-decor-glow"><stop stop-color="'+light+'" stop-opacity=".48"/><stop offset="1" stop-color="'+light+'" stop-opacity="0"/></radialGradient><linearGradient id="'+id+'-decor-shade" x2="0" y2="1"><stop stop-color="'+mid+'"/><stop offset="1" stop-color="'+dark+'"/></linearGradient></defs>';
 // Place independent scenic objects chiefly in side wings. The activity panel is painted afterwards.
 switch(w.kind){
 case 'parts':
  for(const x of [25,785]){s+=arch(x,46,145,246,'#422a2e',trim);for(let j=0;j<3;j++){s+=shelf(x+9,138+j*65,127);for(let k=0;k<4;k++){const a=x+18+k*29,b=132+j*65,h=18+12*r();s+=rect(a,b-h,18,h,['#a95642','#e2c29b','#bc985e','#879887'][k],'rx="5" '+line)+ellipse(a+9,b-h,9,3,'#e4cbaa');}}}
  for(let i=0;i<3;i++){const x=815+i*40;s+=ellipse(x,354,18,8,'#251f22')+path('M'+(x-18)+' 350q0 26 18 26t18 -26Z','#d09456',line)+ellipse(x,350,18,5,'#f3d09a');}
  break;
 case 'program':
  for(const x of [78,875]){s+=rect(x-53,45,106,261,shade,'rx="9" stroke="'+trim+'" stroke-width="4"');for(let j=0;j<3;j++)s+=gear(x,100+j*81,30,j%2?trim:light);}
  s+=path('M0 350H180M780 350H960','none','stroke="#749299" stroke-width="9"')+path('M0 365H180M780 365H960','none','stroke="#304f60" stroke-width="9"');for(let i=0;i<6;i++)s+=circle(790+i*29,363,9,'#94b3bc',line);break;
 case 'depth':
  for(const x of [0,770]){s+=path('M'+x+' 0l38 92 -22 108 60 108 -38 130 62 102h-100Z','#153f52','opacity=".8"');for(let j=0;j<7;j++){const a=x+22+r()*125,b=475+r()*55;s+=path('M'+a+' '+b+'q-32 -54 -6 -104q17 45 12 88q26 -40 40 -27q-4 35 -46 44Z',j%2?'#378d85':'#457e76',line);}}
  for(let j=0;j<6;j++){const x=790+r()*135,y=70+j*61;s+=group(ellipse(0,0,14,6,'#82c4c5')+path('M-12 0l-11 -7v14Z','#82c4c5')+circle(7,-1,1.5,'#183b4a'),'transform="translate('+x+' '+y+')" class="scenicFishV139"');}break;
 case 'proof':
  for(const x of [24,785]){s+=arch(x,30,150,300,'#302f40',trim);for(let j=0;j<3;j++){s+=shelf(x+8,140+j*65,134);for(let k=0;k<6;k++){const h=22+r()*28;s+=rect(x+13+k*21,140+j*65-h,16,h,['#73546a','#b48d62','#68838b'][k%3],'rx="2" '+line)+rect(x+16+k*21,145+j*65-h,10,3,'#e4cc9d');}}}
  s+=rect(806,343,112,65,'#8e6e52','rx="5" '+line)+path('M817 354h91v42h-91Z','#d5ba8e',line)+path('M827 366h65m-65 9h48m-48 9h57','none','stroke="#7c6654" stroke-width="2"');break;
 case 'power':
  s+=circle(855,105,73,glow)+circle(855,105,43,'#a5aacb',line)+ellipse(855,105,66,13,'none','stroke="#e1c8b7" stroke-width="4" transform="rotate(-25 855 105)"');
  for(const x of [19,780])s+=path('M'+x+' 40h160v300l-160 -52Z','#253651','stroke="#657999" stroke-width="3"')+path('M'+(x+10)+' 55h135v205l-135 -30Z','#111c3a','stroke="#90b6d2" stroke-width="2"');
  for(let j=0;j<19;j++){const x=792+r()*122,y=65+r()*150;s+=circle(x,y,1+r()*1.5,'#d7e8ff','opacity=".85"');}
  s+=path('M815 342h105v47h-105Z','#55718a',line)+rect(824,349,86,24,'#1c344f','rx="3"');for(let j=0;j<8;j++)s+=circle(832+j*10,379,2.4,j%3?'#8fd4da':'#f2bd84');break;
 case 'city':
  for(let j=0;j<8;j++){const x=j<4?18+j*43:782+(j-4)*43;s+=tree(x,300+(j%3)*26,.8+r()*.45);}
  for(const x of [20,795]){s+=path('M'+x+' 343h145l-12 44h-122Z','#bca888',line)+path('M'+(x+10)+' 350h122m-126 11h130m-133 11h136','none','stroke="#e7d2a4" stroke-width="3"');}
  s+=ellipse(864,429,52,15,'#526f6e')+ellipse(864,422,44,12,'#91bac0')+path('M864 420q-18 -35 0 -43q18 8 0 43','none','stroke="#c6e3d8" stroke-width="3"');break;
 case 'chance':
  for(const x of [33,792]){s+=path('M'+x+' 106l68 -52 68 52Z','#b87582',line)+path('M'+(x+13)+' 101l55 -47 -12 47m38 0 -26 -47 51 47','#ebc58a',line)+rect(x+13,105,110,174,'#714867','stroke="#e6c594" stroke-width="3"');for(let j=0;j<5;j++)s+=rect(x+20+j*20,111,12,164,j%2?'#bc7a80':'#e0bc8d','opacity=".8"');}
  s+=path('M0 20Q480 80 960 20','none','stroke="#d8b688" stroke-width="2"');for(let j=0;j<24;j++)s+=circle(j*40,20+60*Math.sin(j*Math.PI/24),4,j%2?light:trim,'class="scenicLampV139"');break;
 case 'mirror':
  for(const x of [24,785]){s+=arch(x,30,150,286,'#2d3858',trim);const cx=x+75,cy=150;for(let j=0;j<8;j++){const a=j*Math.PI/4,b=a+Math.PI/4;s+=path('M'+cx+' '+cy+'L'+(cx+60*Math.cos(a)).toFixed(2)+' '+(cy+75*Math.sin(a)).toFixed(2)+'L'+(cx+60*Math.cos(b)).toFixed(2)+' '+(cy+75*Math.sin(b)).toFixed(2)+'Z',['#526ea3','#a07ba9','#6eacba','#d2b88a'][j%4],'stroke="#29354e" stroke-width="3"');}s+=circle(cx,cy,13,light,line);}
  s+=path('M790 341l95 -25 39 71 -126 24Z','#425f79',line)+path('M798 347l85 -24 32 59 -108 22Z','#a7cdd7','opacity=".68"');break;
 case 'solid':
  for(const x of [22,790]){s+=arch(x,35,147,270,'#4e4648',trim);for(let j=0;j<4;j++)for(let k=0;k<3;k++)s+=rect(x+9+(k*43)+(j%2)*4,180+j*25,39,22,['#aa9175','#bba082','#8e7c68'][(j+k)%3],line);}
  s+=path('M802 416V250H916M805 256l108 86M805 290l108 86','none','stroke="#8b6750" stroke-width="8"')+path('M802 250l74 -90 40 90','none','stroke="#b39667" stroke-width="7"')+path('M876 160v113','none','stroke="#cfb38a" stroke-width="3"')+rect(860,268,32,28,'#b99b77',line);break;
 }
 // Unified perimeter light and floor perspective, no overlap with mathematical controls.
 s+=path('M0 540L190 488H770L960 540Z','#101d28','opacity=".38"')+path('M0 530L192 483M960 530L768 483','none','stroke="'+light+'" stroke-opacity=".3" stroke-width="2"');
 s+=rect(778,13,166,28,'#142433','rx="7" stroke="'+trim+'" stroke-width="1"')+'<text x="861" y="32" fill="#f3e5cd" font-size="12" font-family="system-ui,sans-serif" text-anchor="middle" font-weight="700">'+title[w.kind]+'</text>';
 for(let j=0;j<12;j++){const x=j<6?10+r()*155:795+r()*155,y=40+r()*440;s+=circle(x.toFixed(2),y.toFixed(2),(.8+r()*2).toFixed(2),light,'opacity=".45" class="scenicDustV139"');}
 return group(s,'data-scenic="'+id+'" pointer-events="none"');
}
// QP10.4: a finite, non-interactive celebration in the side wings only.
const successMotifs=Object.freeze({parts:'steam',program:'circuit',depth:'bubble',proof:'seal',power:'star',city:'leaf',chance:'confetti',mirror:'prism',solid:'block'});
export function successScene(w){
 const motif=successMotifs[w.kind];if(!motif||!ids.includes(w.kind))return '';
 const light=w.palette[2],trim=w.palette[3],random=seed(w.id.length*77);let s='';
 for(let j=0;j<18;j++){
  const x=j%2?26+random()*132:802+random()*132,y=55+random()*400,d=4+j%3;
  const a='opacity=".8"';
  let shape='';
  switch(motif){
   case 'steam':shape=path('M0 9q-8 -7 0 -14t0 -14','none','stroke="'+light+'" stroke-width="2" '+a);break;
   case 'circuit':shape=path('M-8 5H0V-5H8','none','stroke="'+light+'" stroke-width="2" '+a)+circle(8,-5,2,trim);break;
   case 'bubble':shape=circle(0,0,d+2,'none','stroke="'+light+'" stroke-width="2" '+a)+circle(-2,-3,1.5,trim);break;
   case 'seal':shape=circle(0,0,d+2,'none','stroke="'+trim+'" stroke-width="2" '+a)+path('M-4 0l3 3 6 -7','none','stroke="'+light+'" stroke-width="2"');break;
   case 'star':shape=path('M0 -9l2 7 7 2 -7 2 -2 7 -2 -7 -7 -2 7 -2Z',light,a);break;
   case 'leaf':shape=path('M-8 5Q-10 -7 8 -6Q9 5 -8 5Z',light,a)+path('M-8 5L5 -4','none','stroke="'+trim+'" stroke-width="1"');break;
   case 'confetti':shape=rect(-3,-6,6,12,j%2?light:trim,'rx="1" '+a);break;
   case 'prism':shape=path('M0 -9L8 0 0 9 -8 0Z',light,a)+path('M0 -9V9L8 0Z',trim,'opacity=".65"');break;
   case 'block':shape=path('M-7 -4L0 -8 7 -4 0 0Z',light)+path('M-7 -4L0 0V8L-7 4Z',trim)+path('M0 0L7 -4V4L0 8Z',light,'opacity=".65"');break;
  }
  s+=group(group(shape,'class="qp10RewardParticle" data-reward-phase="'+j%3+'"'),'transform="translate('+x.toFixed(2)+' '+y.toFixed(2)+')"');
 }
 return group(s,'data-success-decor="'+w.id+'" data-success-motif="'+motif+'" pointer-events="none" aria-hidden="true"');
}
