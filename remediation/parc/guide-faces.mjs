// S11 — facial identity plates, in the original head rig coordinates.
// All geometry is local; no SVG ids, external assets or changes to the skeleton.
const faces={
 cuisine:[[18.0,7.3,4.2,0.3,6.7,2.0,'#80583c',1,1],[17.0,6.9,3.8,0.6,6.0,1.4,'#63533e',0,1]],
 robots:[null,[17.5,6.6,3.7,-0.5,5.8,0.5,'#554737',0,0]],
 abyssia:[[17.8,7.1,4.4,0.2,6.5,1.8,'#426c69',0,1],[18.7,7.0,3.9,-0.2,7.0,0.9,'#836045',1,0]],
 enquetes:[[17.4,6.8,4.0,-0.6,5.9,0.7,'#645a44',0,0],[18.3,7.1,4.0,0.2,6.8,1.2,'#795941',1,0]],
 andromede:[[18.2,6.7,3.6,-0.4,6.6,0.8,'#5e626a',0,0],[17.1,7.2,4.3,0.6,5.8,1.4,'#614a36',0,1]],
 city:[[17.7,7.0,4.0,0.4,7.0,1.4,'#624334',1,0],[18.5,7.2,4.1,0.2,6.4,1.7,'#65785a',0,1]],
 hasards:[[17.5,7.3,4.2,0.5,7.1,2.2,'#6e563c',1,0],[18.0,6.8,3.9,-0.2,6.0,1.1,'#674c42',0,0]],
 miroirs:[[17.3,7.1,4.4,0.7,6.2,1.7,'#526d7d',0,1],[18.4,7.3,4.3,0.3,6.9,1.7,'#7c5c38',1,1]],
 solides:[[18.5,6.8,3.6,-0.6,7.0,0.7,'#5e4d3e',0,0],[17.9,6.7,3.8,0.1,6.3,1.0,'#506c70',0,0]]
};
const path=(d,f,a='')=>'<path d="'+d+'" fill="'+f+'" '+a+'/>';
const ellipse=(x,y,rx,ry,f,a='')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'" '+a+'/>';
const circle=(x,y,r,f,a='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" '+a+'/>';
export function faceProfile(id,guest=false){
 const r=faces[id]?.[guest?1:0];if(!r)return null;
 const [spacing,eyeWidth,eyeHeight,browTilt,noseWidth,smile,iris,freckles,soft]=r;
 return {spacing,eyeWidth,eyeHeight,browTilt,noseWidth,smile,iris,freckles:!!freckles,soft:!!soft};
}
export function faceArt(profile,hair,phase='idle',dialogue=false){
 if(!profile)return '';
 const {spacing:s,eyeWidth:w,eyeHeight:h,browTilt:t,noseWidth:n,smile,iris,freckles,soft}=profile;
 const f=v=>Number(v.toFixed(2)), y=-52, hint=phase==='hint',win=phase==='success',curve=win?3.5:hint?.25:smile;
 let art='<g data-s11-face="true">';
 // Brows and eyelids frame the eyes, rather than floating circular whites.
 for(const side of [-1,1]){
  const x=side*s,brow=y-10+(hint?-.8:0);
  art+=path('M'+f(x-w-1)+' '+f(brow+side*t)+' Q'+f(x)+' '+f(brow-3.1)+' '+f(x+w+1)+' '+f(brow-side*t),'none','stroke="'+hair+'" stroke-width="'+(soft?2.1:2.7)+'" stroke-linecap="round"');
 }
 art+='<g class="guideEyesV123">';
 for(const side of [-1,1]){
  const x=side*s;
  art+=path('M'+f(x-w)+' '+y+' Q'+f(x)+' '+f(y-2*h)+' '+f(x+w)+' '+y+' Q'+f(x)+' '+f(y+1.6*h)+' '+f(x-w)+' '+y+'Z','#fff2dd','stroke="#614a40" stroke-width=".75"');
 }
 art+='<g data-astreon-pupils="true">';
 for(const side of [-1,1]){
  const x=side*s;
  art+=ellipse(x,y,3.1,3.35,iris)+ellipse(x,y,1.55,2.05,'#26333a')+circle(f(x-.9),y-1.25,.78,'#fff8e9')+circle(f(x+.8),y+.9,.35,'#c7ddd5');
 }
 art+='</g>';
 for(const side of [-1,1]){
  const x=side*s;
  art+=path('M'+f(x-w)+' '+y+' Q'+f(x)+' '+f(y-2*h)+' '+f(x+w)+' '+y,'none','stroke="#493d36" stroke-width="1.25" stroke-linecap="round"');
  art+=path('M'+f(x-w+1)+' '+f(y+4.8)+' Q'+f(x)+' '+f(y+7)+' '+f(x+w-1)+' '+f(y+4.8),'none','stroke="#875e4e" stroke-opacity=".22" stroke-width=".85"');
 }
 art+='</g>';
 // Nose bridge, nostrils and reflected light give volume without a heavy angular outline.
 art+=path('M-1.5 -51 Q-3 -45 -'+f(n*.48)+' -41 Q0 -37 '+f(n*.55)+' -41','none','stroke="#875d4b" stroke-opacity=".72" stroke-width="1.35" stroke-linecap="round"')+
 path('M1 -48 Q3 -44 2 -42','none','stroke="#ffe9cf" stroke-opacity=".48" stroke-width="1.15" stroke-linecap="round"');
 for(const side of [-1,1]){
  art+=ellipse(side*23,-40,6.8,3.2,'#bf7262','opacity=".16"');
  if(freckles)for(let i=0;i<3;i++)art+=circle(f(side*(17+i*3.1)),-41+(i%2)*1.8,.65,'#86573f','opacity=".48"');
 }
 // The dialogue rig owns the only mouth shape during a conversation.
 if(dialogue){
  art+=ellipse(0,-29,6,.7,'#75493f','data-dialogue-mouth="true"');
 }else{
  art+=path('M-8 -29 Q0 '+f(-29+curve)+' 8 -29','none','stroke="#75493f" stroke-width="1.7" stroke-linecap="round"');
  if(win)art+=path('M-6.5 -28.9 Q0 -23 6.5 -28.9 Q0 -26 -6.5 -28.9Z','#9a514d','opacity=".7"');
 }
 art+=path('M-4 -24 Q0 -22.7 4 -24','none','stroke="#ffe3c3" stroke-opacity=".38" stroke-width=".9" stroke-linecap="round"');
 return art+'</g>';
}
export function robotFace(){
 return '<g data-s11-robot-face="true">'+path('M-33 -68Q0 -77 33 -68V-43Q0 -33 -33 -43Z','#142f40','stroke="#466975" stroke-width="2"')+
 '<g class="guideEyesV123"><g data-astreon-pupils="true">'+ellipse(-15,-53,7.5,4.4,'#9af0d7')+ellipse(15,-53,7.5,4.4,'#9af0d7')+ellipse(-15,-53,4.5,2.4,'#d7fff1')+ellipse(15,-53,4.5,2.4,'#d7fff1')+'</g></g>'+
 path('M-19 -73h38','none','stroke="#b9e6de" stroke-opacity=".42" stroke-width="2" stroke-linecap="round"')+'</g>';
}
