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
// QP14.1: original architectural silhouettes, with distinct materials and
// overhead lighting. The mathematical panel is painted later, above this set.
export function architecturalArt(w){
 if(!ids.includes(w.kind))return '';
 const [dark,mid,light,trim]=w.palette;
 const styles={parts:'copper-vault',program:'steel-gantry',depth:'subsea-observatory',proof:'archive-vault',power:'orbital-window',city:'civic-colonnade',chance:'carnival-canopy',mirror:'rose-window',solid:'stone-portico'};
 const stroke=(color,width,opacity=1)=>'stroke="'+color+'" stroke-width="'+width+'" stroke-opacity="'+opacity+'" stroke-linejoin="round"';
 const outline=(d,color,width,opacity=1)=>path(d,'none',stroke(color,width,opacity));
 let s='';
 switch(w.kind){
 case 'parts':
  s+=path('M186 310V164Q186 25 480 25Q774 25 774 164V310H745V170Q745 56 480 56Q215 56 215 170V310Z','#82503b',stroke('#e4b780',3,.8));
  for(let i=0;i<9;i++){const x=240+60*i;s+=outline('M'+x+' 39Q'+(x+10)+' 80 '+x+' 122','#d1a26d',3,.55);}
  s+=outline('M208 300V170Q208 48 480 48Q752 48 752 170V300','#f8cb8c',3,.7);
  for(const x of [295,665])s+=outline('M'+x+' 24V91','#624338',4)+ellipse(x,101,28,12,'#b88352',stroke('#e1b481',2))+ellipse(x,112,18,4,'#ffe0a2');
  break;
 case 'program':
  s+=path('M184 36H776V57H755V316H735V57H225V316H205V57H184Z','#344d5a',stroke('#9db8c0',3));
  for(let i=0;i<10;i++){const x=210+56*i;s+=outline('M'+x+' 39l25 16','#c4d2cc',3,.75);}
  for(const x of [224,736]){s+=outline('M'+x+' 62V292','#243742',10)+outline('M'+x+' 62V292','#81c9c4',2,.65);}
  s+=rect(350,59,260,8,'#6ed3c5','rx="3" opacity=".8"');break;
 case 'depth':
  s+=ellipse(480,182,302,163,'#102d40',stroke('#547d8a',18,.85))+ellipse(480,182,279,140,'#265b69',stroke('#9bc4be',4,.8));
  for(const [x,y] of [[237,96],[305,63],[480,25],[655,63],[723,96],[237,268],[723,268]])s+=circle(x,y,5,'#c7c3a6',stroke('#244352',2));
  for(let i=0;i<5;i++)s+=path('M'+(335+i*48)+' 52L'+(250+i*95)+' 310H'+(290+i*95)+'L'+(355+i*48)+' 52Z','#a3e8df','opacity=".065"');
  break;
 case 'proof':
  s+=path('M190 312V162Q190 28 480 28Q770 28 770 162V312H744V170Q744 59 480 59Q216 59 216 170V312Z','#55434a',stroke('#bf9d73',3));
  for(let i=0;i<11;i++){const x=230+i*50;s+=outline('M'+x+' 40l12 22','#d5ba95',2,.55);}
  s+=outline('M232 290V170Q232 75 480 75Q728 75 728 170V290','#bfa37b',2,.7)+circle(480,55,14,'#926d58',stroke('#ebd2a5',2));
  break;
 case 'power':
  s+=path('M190 70L230 25H730L770 70V300L730 335H230L190 300Z','#1b2c47',stroke('#7c94b8',8));
  s+=path('M211 83L244 45H716L749 83V286L716 315H244L211 286Z','#111c35',stroke('#a5d9ef',2,.7));
  for(let i=0;i<32;i++)s+=circle(244+(i*137)%470,60+(i*73)%238,i%5===0?2:1,'#d7e8ff','opacity=".65"');
  s+=ellipse(480,175,125,39,'none','stroke="#a4b9eb" stroke-width="2" opacity=".35" transform="rotate(-18 480 175)"')+circle(480,175,64,'#3b527b','opacity=".5"');
  break;
 case 'city':
  s+=path('M190 104L480 22 770 104V119H190Z','#ad9980',stroke('#e4cfaa',3));
  s+=outline('M215 98L480 41 745 98','#f4e3ba',3,.8);
  for(const x of [215,350,610,745])s+=rect(x-9,119,18,201,'#b1aa91',stroke('#e0d1b3',2))+rect(x-16,116,32,12,'#d0c4a4')+rect(x-16,311,32,12,'#d0c4a4');
  break;
 case 'chance':
  s+=path('M178 108Q480 -54 782 108L752 142Q480 2 208 142Z','#885064',stroke('#e9c48e',3));
  for(let i=0;i<10;i++){const x=190+i*58;s+=path('M'+x+' 112q29 24 58 0v22q-29 24 -58 0Z',i%2?'#e7bb83':'#a95d76',stroke('#e2bd98',1));}
  for(let i=0;i<13;i++){const x=200+i*46;s+=circle(x,92-43*Math.sin(i*Math.PI/12),4,'#ffe3a3');}
  break;
 case 'mirror':
  s+=circle(480,146,119,'#26334f',stroke('#bdb1c5',7));
  for(let i=0;i<12;i++){const a=i*Math.PI/6,b=a+Math.PI/6;const pts=[[480,146],[480+107*Math.cos(a),146+107*Math.sin(a)],[480+107*Math.cos(b),146+107*Math.sin(b)]];s+=path('M'+pts.map(q=>q.map(v=>v.toFixed(1)).join(' ')).join('L')+'Z',['#7b83b9','#b184a8','#69a4b6','#cdb07b'][i%4],stroke('#2d3d59',3));}
  s+=circle(480,146,30,'#d9c7a2',stroke('#53657e',3))+outline('M230 320V190Q230 67 352 67M730 320V190Q730 67 608 67','#9d9db9',5,.7);break;
 case 'solid':
  s+=path('M184 76L480 20 776 76V102H184Z','#8a7966',stroke('#dbc09b',3));
  for(const x of [208,752]){for(let i=0;i<7;i++)s+=rect(x-20,102+i*31,40,30,i%2?'#a48c72':'#c1aa89',stroke('#61584f',1));s+=rect(x-28,94,56,12,'#d3b897')+rect(x-28,319,56,12,'#d3b897');}
  s+=outline('M220 78H740M260 62H700','#e5cbaa',2,.65);break;
 }
 return group(s,'data-qp14-architecture="'+styles[w.kind]+'" pointer-events="none" aria-hidden="true"');
}
// QP14.2: bounded hand-drawn material marks in the wings; no raster assets or filters.
const materials={parts:'copper',program:'brushed-steel',depth:'water-caustics',proof:'aged-paper',power:'anodized-alloy',city:'foliage',chance:'woven-fabric',mirror:'glass',solid:'sandstone'};
export function materialArt(w){
 const kind=materials[w.kind];if(!kind)return '';
 const [dark,mid,light,trim]=w.palette,random=seed(w.id.charCodeAt(0)*71);let s='';
 for(const side of [0,1])for(let i=0;i<24;i++){
  const x=(side?805:28)+random()*116,y=73+random()*231,l=4+random()*13;
  let d='';
  switch(w.kind){
   case 'parts':d='M'+x+' '+y+'q'+l+' -4 '+(l*1.5)+' 0';break;
   case 'program':case 'power':d='M'+x+' '+y+'h'+l;break;
   case 'depth':d='M'+x+' '+y+'q'+l+' -8 '+(l*1.5)+' 2';break;
   case 'proof':case 'solid':d='M'+x+' '+y+'l'+l+' 2 -3 3';break;
   case 'city':d='M'+x+' '+y+'q-3 -5 '+l+' -9';break;
   case 'chance':d='M'+x+' '+y+'l'+l+' 3m-6 -4l-2 5';break;
   case 'mirror':d='M'+x+' '+y+'l'+l+' -'+l;break;
  }
  s+=path(d,'none','stroke="'+(i%3===0?dark:light)+'" stroke-width="'+(i%4===0?1.5:.8)+'" stroke-opacity="'+(i%3===0?.17:.21)+'" stroke-linecap="round"');
 }
 return group(s,'data-qp14-material="'+kind+'" pointer-events="none" aria-hidden="true"');
}
// QP14.3: distinct layered props at a fixed foreground anchor.
export function propArt(w){
 if(!ids.includes(w.kind))return '';
 const [dark,mid,light,trim]=w.palette;
 const edge='stroke="#192c38" stroke-width="1.8" stroke-linejoin="round"';
 const detail='stroke="'+light+'" stroke-width="1.5" stroke-opacity=".65"';
 let s=ellipse(0,0,49,9,'#12212a','opacity=".6"');
 switch(w.kind){
 case 'parts':
  s+=path('M-42 -24Q-36 0 0 0Q36 0 42 -24Z','#aa6844',edge)+ellipse(0,-24,42,12,'#e1ba7d',edge)+ellipse(0,-25,32,8,'#80543c')+path('M-25 -25q10 -25 23 0q13 -28 26 0Z','#f1cd8d',edge)+path('M12 -29L32 -72','none','stroke="#ad8055" stroke-width="6" stroke-linecap="round"');break;
 case 'program':
  s+=rect(-41,-54,82,52,'#304b57','rx="6" '+edge)+rect(-33,-45,66,21,'#172d37','rx="3" '+detail);
  for(let i=0;i<4;i++)s+=circle(-25+i*16,-12,4,i%2?light:trim);
  s+=path('M-29 -54v-12h58v12','none',detail);break;
 case 'depth':
  s+=rect(-37,-41,74,40,'#326071','rx="8" '+edge)+circle(0,-37,32,'#243b4c',edge)+circle(0,-37,25,'#528f91',detail)+path('M0 -37l14 -17M0 -59v44M-22 -37h44','none',detail)+circle(0,-37,3,light);break;
 case 'proof':
  s+=path('M-43 -8L-35 -49Q-13 -52 0 -42Q13 -52 35 -49L43 -8Q16 -12 0 -1Q-16 -12 -43 -8Z','#bfaa84',edge)+path('M0 -42V-1M-29 -34l20 5m-23 4 22 5M9 -29l20 -5m-19 14 22 -5','none','stroke="#705947" stroke-width="2"')+circle(30,-11,11,'#a55b4b',edge);break;
 case 'power':
  s+=path('M-40 -5L-28 -49H28L40 -5Z','#455c83',edge)+ellipse(0,-49,28,8,'#87a0c4',edge)+circle(0,-60,14,'#8bd3e4',detail)+path('M-18 -9h36m-21 -31v17h14v-17','none',detail);break;
 case 'city':
  s+=path('M-41 -9L-19 -47 41 -36 20 2Z','#baa984',edge)+path('M-32 -11l17 -29 47 8 -17 29Z','#6e9980',edge)+path('M-10 -38l-15 30M10 -35L-5 -5M30 -32L15 -2M-22 -26l49 9','none','stroke="#e9ddbb" stroke-width="2"')+circle(8,-21,6,'#ebc781');break;
 case 'chance':
  for(const [x,y,a] of [[-19,-12,-12],[21,-16,11]])s+=group(rect(-18,-31,36,36,'#e5cda9','rx="6" '+edge)+circle(-8,-22,3,'#765163')+circle(8,-4,3,'#765163')+circle(0,-13,3,'#765163'),'transform="translate('+x+' '+y+') rotate('+a+')"');break;
 case 'mirror':
  s+=path('M-33 -4L-23 -53 3 -65 35 -35 24 -4Z','#729fb9',edge)+path('M-23 -53L4 -28 3 -65M4 -28L35 -35 24 -4M-33 -4L4 -28 24 -4Z','#c9b3d5','opacity=".65" '+detail)+path('M-16 -47l19 15','none','stroke="#e9f4f4" stroke-width="3"');break;
 case 'solid':
  for(const [x,y] of [[-35,-9],[5,-9],[-15,-36]])s+=group(path('M0 0l17 -9 17 9 -17 9Z','#d4bb93',edge)+path('M0 0l17 9v20L0 20Z','#a08b72',edge)+path('M17 9l17 -9v20l-17 9Z','#746a61',edge),'transform="translate('+x+' '+(y-20)+')"');break;
 }
 return group(s,'data-qp14-prop="'+w.kind+'" transform="translate(95 464)" pointer-events="none" aria-hidden="true"');
}
export function scenicLayer(w){
 if(!ids.includes(w.kind))return '';
 const [dark,mid,light,trim]=w.palette,id=w.id,r=seed(id.length*159+id.charCodeAt(0)),glow='url(#'+id+'-decor-glow)',shade='url(#'+id+'-decor-shade)';
 let s='<defs><radialGradient id="'+id+'-decor-glow"><stop stop-color="'+light+'" stop-opacity=".48"/><stop offset="1" stop-color="'+light+'" stop-opacity="0"/></radialGradient><linearGradient id="'+id+'-decor-shade" x2="0" y2="1"><stop stop-color="'+mid+'"/><stop offset="1" stop-color="'+dark+'"/></linearGradient></defs>';
 s+=architecturalArt(w);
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
 s+=materialArt(w)+propArt(w);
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
