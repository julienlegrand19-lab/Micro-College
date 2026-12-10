// SVG adaptation of the key/fill, floor-pool and grade principles of Astréon.
// Reference: astreon-engine 7674d3d767162513aba2d770ec8aa6ed9c535b11,
// recovery_j1/originals/astreon_light_next/lighting.py.
// This is a new browser adapter, not a byte-identical Python port.
const profiles={
 parts:['#292023','#9b6449','#edc28a','#503b38','#ecc196','wood'],
 program:['#132b3b','#426678','#a4d5ce','#273f50','#a9cecc','metal'],
 depth:['#081c35','#286277','#82d3ca','#1c4357','#83c5d5','water'],
 proof:['#242334','#68566a','#d7bb8d','#413748','#c4a57e','wood'],
 power:['#11182f','#35446e','#99bfe8','#283c57','#8fb4e0','metal'],
 city:['#233d4b','#719784','#f4d0a1','#646f65','#e6ce9d','stone'],
 chance:['#38253d','#966e88','#f0c797','#59475e','#edbf8b','wood'],
 mirror:['#17233b','#536b91','#cfb7eb','#333d60','#c7b9e8','glass'],
 solid:['#39303a','#8e7c68','#e6c095','#5b554f','#d3b38a','stone']
};
const r=(x,y,w,h,f,a='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'" '+a+'/>';
const p=(d,f,a='')=>'<path d="'+d+'" fill="'+f+'" '+a+'/>';
const c=(x,y,rr,f,a='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+rr+'" fill="'+f+'" '+a+'/>';
const el=(x,y,rx,ry,f,a='')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'" '+a+'/>';
const g=(s,a='')=>'<g '+a+'>'+s+'</g>';
const url=id=>'url(#'+id+')';
export function lightProfile(kind){return profiles[kind]??profiles.city;}
export function lightDefs(w){
 const [shade,mid,key,floor,fill,material]=lightProfile(w.kind),id='rc7-'+w.id;
 let motif='';
 if(material==='wood'){motif=p('M0 0H120M0 24H120M0 48H120M40 0V24M90 24V48M20 48V72','none','stroke="#0a1822" stroke-opacity=".27" stroke-width="2"')+p('M8 11Q46 5 102 13M14 37Q50 29 111 38','none','stroke="#e9c39b" stroke-opacity=".13"');}
 else if(material==='stone'){motif=p('M0 0H120M0 24H120M0 48H120M30 0V24M90 0V24M60 24V48M30 48V72M90 48V72','none','stroke="#172a31" stroke-opacity=".4" stroke-width="2"')+p('M4 3H25M34 3H85M64 27H116','none','stroke="#e9dbc2" stroke-opacity=".22"');}
 else if(material==='water'){motif=p('M0 10Q30 -1 60 10T120 10M0 35Q30 24 60 35T120 35M0 60Q30 49 60 60T120 60','none','stroke="#9ce1d8" stroke-opacity=".17" stroke-width="2"');}
 else if(material==='glass'){motif=p('M0 0L72 72M48 0l72 72M-48 0L24 72','none','stroke="#e1dafa" stroke-opacity=".15" stroke-width="2"');}
 else {motif=p('M0 0H120V72H0ZM0 36H120M60 0V72','none','stroke="#111c29" stroke-opacity=".36" stroke-width="2"')+c(7,7,2,'#b3c1bf')+c(113,65,2,'#b3c1bf');}
 return '<defs><linearGradient id="'+id+'-sky" x2="0" y2="1"><stop stop-color="'+shade+'"/><stop offset=".68" stop-color="'+mid+'"/><stop offset="1" stop-color="'+shade+'"/></linearGradient><linearGradient id="'+id+'-floor" x2="0" y2="1"><stop stop-color="'+floor+'"/><stop offset="1" stop-color="'+shade+'"/></linearGradient><radialGradient id="'+id+'-pool"><stop stop-color="'+key+'" stop-opacity=".38"/><stop offset="1" stop-color="'+key+'" stop-opacity="0"/></radialGradient><radialGradient id="'+id+'-fill"><stop stop-color="'+fill+'" stop-opacity=".27"/><stop offset="1" stop-color="'+fill+'" stop-opacity="0"/></radialGradient><linearGradient id="'+id+'-key" x2="1" y2=".7"><stop stop-color="'+key+'" stop-opacity=".13"/><stop offset=".6" stop-color="'+key+'" stop-opacity="0"/></linearGradient><pattern id="'+id+'-texture" width="120" height="72" patternUnits="userSpaceOnUse">'+motif+'</pattern><radialGradient id="'+id+'-vignette" cx=".5" cy=".46" r=".72"><stop offset=".55" stop-color="#081521" stop-opacity="0"/><stop offset="1" stop-color="#081521" stop-opacity=".38"/></radialGradient></defs>';
}
export function themedBackdrop(w,width){
 const [shade,mid,key,floor,fill]=lightProfile(w.kind),id='rc7-'+w.id;
 let art=r(0,0,width,540,url(id+'-sky'));
 for(let i=0;i<Math.ceil(width/240);i++){
 const x=i*240+120;let detail='';
 switch(w.kind){
 case 'parts':detail=p('M-108 340V130Q0 15 108 130V340Z',shade,'opacity=".54"')+p('M-95 340V135Q0 36 95 135V340','none','stroke="'+key+'" stroke-opacity=".33" stroke-width="5"')+p('M0 85V340M-95 196H95','none','stroke="'+mid+'" stroke-width="6"')+r(-102,340,204,12,shade);break;
 case 'program':detail=r(-105,88,210,270,shade,'rx="18" opacity=".8"')+r(-94,101,188,140,mid,'rx="10" stroke="'+fill+'" stroke-opacity=".4" stroke-width="3"')+p('M-75 216L-25 159 14 185 72 133','none','stroke="'+key+'" stroke-opacity=".45" stroke-width="3"')+r(-91,275,182,12,mid);for(let j=0;j<7;j++)detail+=c(-80+j*26,308,3,fill,'opacity=".56"');break;
 case 'depth':detail=p('M-120 375Q-98 266 -78 345T-20 305T60 340T120 285V438H-120Z',shade,'opacity=".65"')+p('M-112 422Q-145 302 -91 267Q-110 350 -73 422M67 422Q32 335 91 291Q72 363 107 422',mid,'opacity=".9"');for(let j=0;j<6;j++)detail+=c(-92+j*32,65+(j*47+i*17)%230,2+j%3,fill,'opacity=".2"');break;
 case 'city':detail=p('M-112 380V218L-60 179 -6 218V380ZM10 380V169L62 125 114 169V380Z',shade,'opacity=".54"');for(let j=0;j<3;j++)detail+=r(30,190+j*45,27,22,key,'opacity=".19" rx="2"')+r(-82,230+j*40,24,21,fill,'opacity=".17" rx="2"');break;

 case 'proof':{
  // Tall archive stacks, brass rails, and a reading alcove. No mathematical clues.
  detail=r(-114,68,228,302,shade,'rx="7" opacity=".82"')+r(-104,82,208,274,'#322b37','stroke="'+key+'" stroke-opacity=".35" stroke-width="3"');
  for(let row=0;row<4;row++){
   const y=95+row*65;detail+=r(-99,y+47,198,6,'#a08770','opacity=".72"');
   for(let j=0;j<10;j++){const h=25+(i*11+j*7+row*13)%19;detail+=r(-94+j*19,y+47-h,15,h,[mid,'#8a6c68','#64767c','#9e886d'][(j+row+i)%4],'rx="1" opacity=".86"')+r(-91+j*19,y+51-h,9,2,key,'opacity=".36"');}
  }
  detail+=r(-114,366,228,12,shade)+p('M-110 74H110M-110 79H110','none','stroke="'+key+'" stroke-opacity=".6" stroke-width="2"');
  break;
 }
 case 'power':{
  // A deep-space observation deck instead of another factory control panel.
  detail=p('M-110 348V106Q0 24 110 106V348Z','#0a152b','stroke="'+fill+'" stroke-opacity=".48" stroke-width="5"');
  for(let j=0;j<18;j++)detail+=c(-91+(j*47+i*13)%182,115+(j*37+i*29)%205,j%5===0?1.8:.8,key,'opacity="'+(j%3===0?.85:.35)+'"');
  const x=(i%3-1)*23,y=211+(i%2)*18;
  detail+=el(x,y,48,48,mid,'opacity=".78"')+p('M'+(x-43)+' '+(y+12)+'q35 16 77 -20q-14 40 -48 43Z',shade,'opacity=".6"')+el(x,y,78,13,'none','stroke="'+key+'" stroke-opacity=".55" stroke-width="2" transform="rotate(-20 '+x+' '+y+')"');
  detail+=p('M-106 315H106M-112 350H112','none','stroke="'+fill+'" stroke-opacity=".42" stroke-width="5"');break;
 }
 case 'solid':{
  // Open quarry, stepped masonry and timber gantries distinguish the construction yard.
  detail=p('M-120 371V254H-89V211H-48V175H-10V229H36V187H76V254H120V371Z',shade,'opacity=".77"');
  for(let j=0;j<4;j++){const y=259+j*27;for(let k=0;k<5;k++)detail+=r(-112+k*46+(j%2)*8,y,42,23,mid,'stroke="'+shade+'" stroke-width="2" opacity=".83"');}
  detail+=p('M-101 370V121H82V370M-101 121L82 370M82 121L-101 370','none','stroke="#a68b69" stroke-width="7" stroke-opacity=".66"')+p('M-113 125H95M-113 130H95','none','stroke="'+key+'" stroke-width="3" stroke-opacity=".52"');
  detail+=p('M39 130V220l-8 12h16Z','none','stroke="'+key+'" stroke-opacity=".65" stroke-width="2"');break;
 }
 case 'chance':detail=p('M-112 360V175L0 102 112 175V360Z',shade,'opacity=".56"')+p('M-112 175L0 102 112 175M-100 176Q0 215 100 176','none','stroke="'+key+'" stroke-opacity=".47" stroke-width="4"');for(let j=0;j<7;j++)detail+=c(-90+j*30,181+Math.sin(j*Math.PI/6)*22,4,key,'opacity=".65"');break;
 case 'mirror':detail=p('M-100 365V155Q0 20 100 155V365Z',shade,'stroke="'+fill+'" stroke-opacity=".45" stroke-width="5"');for(let j=0;j<3;j++)detail+=p('M-85 '+(162+j*65)+'H85M'+(-45+j*45)+' 137V355','none','stroke="'+mid+'" stroke-width="4"');detail+=p('M0 140l43 75 -43 75 -43 -75Z',key,'opacity=".2"');break;
 }
 art+=g(detail,'transform="translate('+x+' 0)" data-landscape-bay="'+i+'" data-qp07-architecture="'+w.kind+'" pointer-events="none"');
 }
 return art;
}
export function groundMaterial(w,width,sites){
 const id='rc7-'+w.id;
 let art=r(0,438,width,102,url(id+'-floor'))+r(0,438,width,102,url(id+'-texture'));
 for(const site of sites)art+=el(site.x,442,140,24,'#0c1820','opacity=".32"')+el(site.x,464,185,44,url(id+'-pool'));
 return art;
}
export function screenLight(w){const id='rc7-'+w.id;return g(el(210,205,340,260,url(id+'-pool'))+el(790,225,370,310,url(id+'-fill'))+r(0,0,960,540,url(id+'-key'))+r(0,0,960,540,url(id+'-vignette')),'data-screen-light="true" pointer-events="none"');}
