// R5.6b — three original architectural interiors; purely decorative, no answer data.
const rooms={
 forge:{wall:'#58483f',shade:'#231f29',accent:'#e9ae72',floor:'#5e5045',window:'#e5b075',name:'La forge'},
 locks:{wall:'#48656a',shade:'#182f40',accent:'#a6e3d3',floor:'#526b68',window:'#b0e5e0',name:'La salle des vannes'},
 tower:{wall:'#514c69',shade:'#24283f',accent:'#d6c6ed',floor:'#665e6e',window:'#c1d4e8',name:'La chambre de l’horloge'}
};
export function interiorArt(id,restored=false){
 const r=rooms[id];if(!r)return '';
 const {wall,shade,accent,floor,window}=r;
 const path=(d,fill,attrs='')=>'<path d="'+d+'" fill="'+fill+'" '+attrs+'/>';
 const rect=(x,y,w,h,fill,attrs='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+fill+'" '+attrs+'/>';
 const ellipse=(x,y,rx,ry,fill,attrs='')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" '+attrs+'/>';
 const circle=(x,y,rad,fill,attrs='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+rad+'" fill="'+fill+'" '+attrs+'/>';
 let s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true" data-interior="'+id+'" data-restored="'+restored+'"><defs>'+
 '<linearGradient id="room-wall-'+id+'" x2="0" y2="1"><stop stop-color="'+wall+'"/><stop offset="1" stop-color="'+shade+'"/></linearGradient>'+
 '<radialGradient id="room-light-'+id+'"><stop stop-color="'+accent+'" stop-opacity="'+(restored?'.58':'.27')+'"/><stop offset="1" stop-color="'+accent+'" stop-opacity="0"/></radialGradient>'+
 '<linearGradient id="room-metal-'+id+'" x2="1" y2="1"><stop stop-color="#f0d7a7"/><stop offset=".5" stop-color="#b39a79"/><stop offset="1" stop-color="#605653"/></linearGradient></defs>';
 s+=rect(0,0,640,220,'url(#room-wall-'+id+')');
 // R5.9: side-wall bays and inlaid floor, drawn with separate lit/shaded faces.
 for(const side of [-1,1]){
  const cx=320+side*202;
  s+=path('M'+(cx-42)+' 162V89Q'+(cx-42)+' 42 '+cx+' 42Q'+(cx+42)+' 42 '+(cx+42)+' 89V162Z',shade,'stroke="'+accent+'" stroke-opacity=".38" stroke-width="2"');
  s+=path('M'+(cx-34)+' 160V89Q'+(cx-34)+' 51 '+cx+' 51Q'+(cx+34)+' 51 '+(cx+34)+' 89V160Z',wall,'opacity=".72"');
  s+=path('M'+cx+' 54V156M'+(cx-32)+' 98h64','none','stroke="'+accent+'" stroke-opacity=".22" stroke-width="2"');
 }
 s+=path('M0 0L96 26H544L640 0V220L544 174H96L0 220Z',shade,'opacity=".46"');
 s+=path('M96 174H544L640 220H0Z',floor);
 for(let i=0;i<9;i++)s+=path('M'+(96+i*56)+' 174L'+(-65+i*96)+' 220','none','stroke="#d1bea0" stroke-opacity=".20"');
 for(let i=0;i<4;i++)s+=path('M'+(96-i*24)+' '+(174+i*12)+'H'+(544+i*24),'none','stroke="#d1bea0" stroke-opacity=".18"');
 // Stone masonry is individually staggered, not a tiled bitmap.
 for(let y=35;y<170;y+=19){
  s+=path('M98 '+y+'H542','none','stroke="#ead6ad" stroke-opacity=".10"');
  for(let x=112+(y%38===16?18:0);x<540;x+=42)s+=path('M'+x+' '+y+'v19','none','stroke="#111c25" stroke-opacity=".19"');
 }
 for(const x of [85,555]){
  s+=rect(x-9,24,18,151,wall,'stroke="#d2bd97" stroke-opacity=".42" stroke-width="2"');
  s+=rect(x-14,17,28,12,accent,'opacity=".45"')+rect(x-15,166,30,11,shade,'stroke="'+accent+'" stroke-opacity=".42"');
 }
 s+=path('M83 171V72Q83 14 150 14H490Q557 14 557 72V171','none','stroke="'+accent+'" stroke-opacity=".52" stroke-width="6"');
 // R5.6c: carved stone bevels, contact shading and individual material marks.
 s+=ellipse(320,100,244,122,'url(#room-light-'+id+')');
 for(let i=0;i<60;i++){
  const x=108+(i*83)%423,y=34+(i*47)%132,len=3+i%7;
  s+=path('M'+x+' '+y+'l'+len+' '+(i%3-1),'none','stroke="'+(i%2?accent:'#18232b')+'" stroke-opacity=".15" stroke-width=".8" stroke-linecap="round"');
 }
 for(const x of [85,555]){
  s+=path('M'+(x-7)+' 28v134','none','stroke="'+accent+'" stroke-opacity=".5" stroke-width="1.5"');
  s+=path('M'+(x+10)+' 31v135','none','stroke="#121d28" stroke-opacity=".5" stroke-width="4"');
  s+=ellipse(x,175,26,5,'#18232b','opacity=".46"');
 }
 s+=path('M103 32L210 173H260L143 32Z',accent,'opacity=".075"');
 s+=path('M503 32L396 173H446L543 32Z',accent,'opacity=".055"');
 s+=ellipse(320,180,185,12,'#121b27','opacity=".38"');
 if(id==='forge'){
  s+=path('M234 176V89Q234 45 320 45Q406 45 406 89V176Z','#a4876a','stroke="#d9b48b" stroke-width="3"');
  s+=path('M253 171V99Q253 66 320 66Q387 66 387 99V171Z','#231f27','stroke="#5c4d45" stroke-width="6"');
  for(let x=243;x<402;x+=18)s+=path('M'+x+' 176v-17','none','stroke="#655446" stroke-width="2"');
  s+=ellipse(320,150,84,54,'url(#room-light-'+id+')');
  s+='<g data-room-motion="flame">';
  s+=path('M280 162q-9-24 13-38l2 15 13-30 12 23 10-13 13 23 10-12 8 32Z',restored?'#ffd18a':'#c67a54');
  s+=path('M302 162l10-25 8 10 12-18 10 33Z',restored?'#fff1c1':'#e4ad74');
  s+='</g>';
  for(let i=0;i<12;i++)s+=circle(282+(i*19)%76,93+(i*13)%49,1+i%3*.45,'#ffd9a1','opacity=".62" data-room-motion="ember" style="--phase:-'+(i*.17)+'s"');
  s+=path('M142 166h61l-9-12h-17l-3-18h11l12-12h-65l11 12h16l-4 18h-7Z','url(#room-metal-'+id+')','stroke="#514841" stroke-width="2"');
  for(const x of [448,472,496]){s+=path('M'+x+' 49v59','none','stroke="#c2aa8b" stroke-width="3"');s+=path('M'+(x-8)+' 108h16l-4 15h-8Z','url(#room-metal-'+id+')');}
  s+=rect(434,135,90,8,'#926d50')+rect(442,143,6,29,'#5e4d42')+rect(510,143,6,29,'#5e4d42');
 }else if(id==='locks'){
  s+=path('M208 171V79Q208 43 320 43Q432 43 432 79V171Z','#778e8a','stroke="#c7d7bc" stroke-width="3"');
  s+=path('M225 171V86Q225 57 320 57Q415 57 415 86V171Z','#204656','stroke="#1c343f" stroke-width="5"');
  s+=path('M229 134q24-9 47 0t47 0t47 0t41 0v37H229Z',restored?'#77c8bb':'#427d89');
  for(let i=0;i<5;i++)s+=path('M'+(240+i*32)+' 147q12-4 23 0','none','stroke="#e0f0d4" stroke-opacity=".65" data-room-motion="ripple" style="--phase:-'+(i*.4)+'s"');
  for(let i=0;i<7;i++)s+=path('M'+(241+i*24)+' 159l12 0','none','stroke="#a6e3d3" stroke-opacity=".4"');
  for(const x of [159,481]){
   s+=path('M'+x+' 176V98q0-24 '+(x<320?52:-52)+' -24','none','stroke="#263b45" stroke-width="24"');
   s+=path('M'+x+' 176V98q0-24 '+(x<320?52:-52)+' -24','none','stroke="url(#room-metal-'+id+')" stroke-width="17"');
   s+=circle(x,111,25,'#36545a','stroke="#c9b88e" stroke-width="4"')+circle(x,111,7,'#c7ae83');
   for(let j=0;j<4;j++){const a=j*Math.PI/2;s+=path('M'+(x+6*Math.cos(a))+' '+(111+6*Math.sin(a))+'L'+(x+21*Math.cos(a))+' '+(111+21*Math.sin(a)),'none','stroke="#c9b88e" stroke-width="3"');}
  }
 }else{
  s+=circle(320,90,73,'#323749','stroke="#a99ab1" stroke-width="7"')+circle(320,90,59,'#9b95a1','stroke="#e8d2ac" stroke-width="3"');
  for(let j=0;j<12;j++){const a=j*Math.PI/6;s+=path('M'+(320+49*Math.sin(a))+' '+(90-49*Math.cos(a))+'L'+(320+55*Math.sin(a))+' '+(90-55*Math.cos(a)),'none','stroke="#3a3b50" stroke-width="3"');}
  s+='<g data-room-motion="clock" style="transform-origin:320px 90px">'+path('M320 90L320 53M320 90l26 15','none','stroke="#444052" stroke-width="5" stroke-linecap="round"')+circle(320,90,5,'#dfc99e')+'</g>';
  for(const [x,y,rad,n] of [[169,122,36,14],[217,151,22,10],[466,114,42,16],[423,153,23,10]]){
   const pts=[];for(let i=0;i<n;i++)for(let j=0;j<4;j++){const a=(i+j/4)*Math.PI*2/n,rr=j===1||j===2?rad:rad*.81;pts.push((x+rr*Math.cos(a)).toFixed(2)+' '+(y+rr*Math.sin(a)).toFixed(2));}
   s+='<g data-room-motion="gear" style="transform-origin:'+x+'px '+y+'px;--direction:'+(n===10?'reverse':'normal')+'">'+path('M'+pts.join('L')+'Z','url(#room-metal-'+id+')','stroke="#5b5364" stroke-width="1.5"')+circle(x,y,rad*.58,'#494659','stroke="#c7b49f" stroke-width="2"');
   for(let j=0;j<6;j++){const a=j*Math.PI/3;s+=circle(x+rad*.39*Math.cos(a),y+rad*.39*Math.sin(a),rad*.09,'#252b39');}
   s+=circle(x,y,rad*.18,'#d9c6a5')+'</g>';
  }
  s+=path('M306 164h28l-5 25h-18Z','#bba687','stroke="#504b59" stroke-width="2"');
 }
 for(const x of [45,595]){
  s+=path('M'+(x-8)+' 61h16l-3 25h-10Z','#dbc69c','stroke="#423c42" stroke-width="2"');
  s+=ellipse(x,76,32,38,'url(#room-light-'+id+')');
 }
 
 // A close workbench rim and hardware tie each chamber to its playable controls.
 const metal='url(#room-metal-'+id+')';
 s+=path('M108 205L154 187H486L532 205V220H108Z',shade,'stroke="'+accent+'" stroke-opacity=".35" stroke-width="2"');
 s+=path('M108 205L154 187H486L532 205Z',floor,'stroke="'+accent+'" stroke-opacity=".55" stroke-width="1.5"');
 for(let i=0;i<9;i++)s+=path('M'+(161+i*40)+' 190l-16 13','none','stroke="#e0cba1" stroke-opacity=".23"');
 for(const x of [133,507])s+=circle(x,211,4,metal,'stroke="#34353a" stroke-width="1"');
 if(id==='forge'){
  for(let i=0;i<7;i++){const x=176+i*20;s+=path('M'+x+' 182l15 -5 6 8 -15 5Z','#89654b','stroke="#d5aa76" stroke-width="1"');s+=ellipse(x+19,181,4,4,'#c9a477','stroke="#735340" stroke-width="1"');}
 }else if(id==='locks'){
  for(const x of [184,456])s+=circle(x,185,10,'#244652','stroke="#a9c7bc" stroke-width="2"')+path('M'+x+' 185l4 -6','none','stroke="#e6d9aa" stroke-width="2"');
  s+=path('M213 185h214','none','stroke="#a3d8ce" stroke-opacity=".6" stroke-width="2"');
 }else{
  for(const x of [183,457])s+=circle(x,183,12,metal,'stroke="#554d5e" stroke-width="2"')+circle(x,183,4,'#383646');
  s+=path('M204 185H436','none','stroke="#c7b7da" stroke-opacity=".6" stroke-width="2" stroke-dasharray="3 7"');
 }
 // Foreground framing with dark stone and narrow rim highlights.
 s+=path('M0 0H43L30 220H0ZM597 0H640V220H610Z',shade,'opacity=".9"');
 s+=path('M43 0L30 220M597 0L610 220','none','stroke="'+accent+'" stroke-opacity=".35" stroke-width="2"');
 return s+'</svg>';
}
