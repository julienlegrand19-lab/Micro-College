/* V52.5 — resident identity, costume finish and facial detail. */
const profiles={
 nikos:[.87,.91,'#cd9567','#483328','#ad513c','#e4ae72','short','cord'],
 daphne:[.84,.84,'#e3ae83','#51372e','#588f86','#d8c789','braid','brooch'],
 leon:[.83,.90,'#c3986b','#815334','#738a49','#e1bc7d','curly','satchel'],
 pyth:[1.04,1.07,'#c59a75','#d8d0b9','#e1d3ac','#a98b50','elder','scroll'],
 melissa:[.94,.94,'#d1a17f','#654035','#a46767','#f0c897','veil','basket'],
 artisan:[1,1.18,'#b78055','#53372a','#617f9a','#c5a172','beard','apron'],
 thales:[1.02,1.02,'#ba906d','#ada79a','#bdb18a','#3e777b','bald','staff'],
 ptolemy:[1.02,1.12,'#c69b76','#49392e','#576c83','#d6b37a','curlybeard','astrolabe'],
 khwarizmi:[1.06,1.04,'#ba906b','#49382b','#427675','#cdb27c','turban','book'],
 fibonacci:[1.01,.92,'#d0a381','#694832','#944d42','#d5ae73','hood','ledger'],
 euclid:[1.04,.97,'#c9a080','#8d8272','#d9cfb2','#527b88','wavybeard','compass'],
 merit:[.93,.89,'#b78356','#352d2b','#dfd1af','#478987','braid','cord'],
 hori:[1.02,1.16,'#a97b52','#342c28','#d9c6a0','#9c623f','short','staff'],
 nefer:[.92,.88,'#bc8965','#332d29','#ece1bf','#a98443','short','tablet']
};
const visitors=[
 [1,.97,'#ba8b64','#4c352a','#9c694a','#dbb778','beard','basket'],
 [.93,.88,'#d9a77f','#6d4d35','#75978c','#e5ce9e','veil','basket'],
 [1.05,1.1,'#c59063','#46362a','#ae955e','#f1d29a','short','satchel'],
 [.96,.89,'#d7aa83','#43352d','#87708f','#ddba86','braid','brooch'],
 [1.03,1.13,'#a97651','#413327','#537f89','#d8ba85','curly','apron'],
 [.90,.92,'#d9a578','#835839','#b18b50','#ead29b','short','cord']
];
export function profile(o){
 const p=Object.hasOwn(profiles,o.id)?profiles[o.id]:visitors[((Math.floor(o.phase||0)%6)+6)%6]||visitors[0];
 const [height,width,skin,hair,robe,trim,style,detail]=p;return {height,width,skin,hair,robe,trim,style,detail,id:Object.hasOwn(profiles,o.id)?o.id:'visitor'};
}
function poly(c,p,f,s){c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=f;c.fill();if(s){c.strokeStyle=s;c.lineWidth=.8;c.stroke()}}
function ellipse(c,x,y,w,h,f){c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);c.fillStyle=f;c.fill()}
function line(c,x,y,a,b,color,width=1){c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.stroke()}
function grad(c,x,y,X,Y,...colors){let g=c.createLinearGradient(x,y,X,Y);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
export function residentUpper(c,a,t,{gesture=0,nod=0,cape=0,talking=false,reduced=false,look=0,phase=0,faceCue=null,secondary=null}={}){
 const skin=a.skin,hair=a.hair,hem=reduced?0:(secondary?.tip??0)*.55,fold=reduced?0:(secondary?.mid??0)*.55,hairShift=reduced?0:(secondary?.hair??0),pouch=reduced?0:(secondary?.pouch??0);
 const g=reduced?0:(talking?Math.sin(t/210)*.8:gesture*.55);
 const darkSkin=grad(c,-20,-55,19,-31,'#634b3b',skin,'#edc39a',skin);
 const cloth=grad(c,-16,-60,18,-30,'#332e2b',a.robe,a.robe,'#493c32');
 poly(c,[[-13,-62],[12,-62],[18+fold,-29],[13+hem,-24],[-14+hem,-24],[-17+fold,-31]],cloth,'#674f3e');
 for(let i=0;i<5;i++){let x=-11+i*5;c.beginPath();c.moveTo(x,-58);c.bezierCurveTo(x-3,-47,x*1.2+2+fold,-39,x*1.35+hem,-29);c.strokeStyle='#33271e50';c.lineWidth=1.5;c.stroke();c.beginPath();c.moveTo(x+1.6,-57);c.quadraticCurveTo(x+1,-44,x*1.35+2+hem,-30);c.strokeStyle='#f8e3b65a';c.lineWidth=.85;c.stroke()}for(let i=0;i<12;i++){let x=-12+i*2.35;line(c,x+hem,-28,x+.8+hem,-25,a.trim+'99',.7)}
 poly(c,[[-13,-61],[-2,-60],[15,-32],[9,-27],[-9,-53]],a.trim+'bb');
 if(a.id==='khwarizmi'||a.id==='fibonacci'){for(let j=0;j<4;j++)line(c,-11,-53+j*5,12,-53+j*5,a.trim+'64',.85)}else if(a.id==='ptolemy'||a.id==='euclid'||a.id==='pyth'){for(let j=0;j<5;j++)line(c,-11+j*5,-34,-8+j*5,-31,a.trim,1)}line(c,-14,-39,15,-39,'#6e5038',3);ellipse(c,8,-39,3,3,a.trim);line(c,-14,-28,15,-28,a.trim,1.5);
 // Individual tunic hem embroidery, clipped to the garment silhouette by placement.
 for(let j=0;j<8;j++){let x=-10+j*3;line(c,x+hem,-27,x+1+hem,-25,a.trim+'99',.55)}
 if(['pyth','thales','euclid'].includes(a.id)){line(c,-10,-53,7,-34,a.trim+'99',.8);ellipse(c,-9,-55,1.7,1.7,a.trim)}
 if(['nikos','leon','daphne'].includes(a.id)){line(c,-12,-55,-10,-48,a.trim,.9);line(c,-9,-55,-7,-48,a.trim,.6)}
 
 if(a.style==='elder'||a.style==='veil')poly(c,[[-15,-61],[-21,-42],[-21+cape*2+hem,-20],[-7+hem,-23],[-4,-61]],a.trim+'cc','#b59c76');
 line(c,-10,-56,-19,-44,'#604536',8.4);line(c,-19,-44,-14,-32,'#604536',7.4);line(c,-10,-56,-19,-44,darkSkin,7);line(c,-19,-44,-14,-32,darkSkin,6);line(c,-17,-43,-13,-33,'#f6d1a96b',1.2);ellipse(c,-14,-32,3.8,4,skin);
 const ex=20+g*7,ey=-43-g*14;
 line(c,10,-56,16,-44-g*5,'#604536',8.4);line(c,16,-44-g*5,ex,ey,'#604536',7.4);line(c,10,-56,16,-44-g*5,darkSkin,7);line(c,16,-44-g*5,ex,ey,darkSkin,6);ellipse(c,ex,ey,3.8,4,skin);line(c,ex-1.6,ey-1.6,ex+1,ey-1.6,'#edc19a',.9);line(c,ex+.6,ey+1,ex+2,ey+1,'#986d51',.7);
 if(a.detail==='apron'){poly(c,[[-10,-51],[10,-51],[13,-24],[-12,-24]],'#70503dcc','#4b3b32');line(c,-8,-57,-8,-49,a.trim,2);line(c,8,-57,8,-49,a.trim,2)}
 if(a.detail==='satchel'){line(c,-11,-59,13,-34,'#72503a',2.4);c.save();c.translate(13,-34);c.rotate(pouch);c.translate(-13,34);poly(c,[[6,-34],[20,-34],[20,-22],[6,-22]],'#8f633f','#583d29');line(c,6,-29,20,-29,'#d7b17e',1);c.restore()}
 if(a.detail==='basket'){ellipse(c,-15,-29,10,5,'#c29762');poly(c,[[-24,-29],[-20,-18],[-10,-18],[-6,-29]],'#b98b51','#705033');for(let i=0;i<4;i++)line(c,-21+i*4,-28,-19+i*3,-19,'#e5bf83')}
 if(a.detail==='scroll'){c.save();c.translate(ex,ey);c.rotate(-.25);poly(c,[[-3,-13],[4,-13],[4,12],[-3,12]],'#e8d4a9','#94794c');ellipse(c,0,-13,4,2,'#ac8c55');c.restore()}
 if(a.detail==='cord'){c.beginPath();c.ellipse(14,-31,6,9,0,0,Math.PI*2);c.strokeStyle='#d5b27b';c.lineWidth=2;c.stroke()}
 if(a.detail==='brooch')ellipse(c,-7,-55,3.5,3.5,'#edc879');
 if(['staff','astrolabe','book','ledger','compass','tablet'].includes(a.detail)){
 c.save();c.translate(ex,ey);
 if(a.detail==='staff'){line(c,0,-15,0,39,'#725137',3.3);line(c,-.7,-14,-.7,38,'#d5af75',.9);ellipse(c,0,-16,2.1,2.8,'#a88550')}
 else if(a.detail==='astrolabe'){ellipse(c,0,-9,10,10,'#7e5c34');ellipse(c,0,-9,8.5,8.5,'#d7b574');ellipse(c,0,-9,6.6,6.6,'#645f50');for(let i=0;i<8;i++){let b=i*Math.PI/4;line(c,Math.cos(b)*6,-9+Math.sin(b)*6,Math.cos(b)*8,-9+Math.sin(b)*8,'#ecd29a',.65)}line(c,-5,-13,5,-5,'#e7c989',1.5)}
 else if(a.detail==='compass'){line(c,0,-12,-6,9,'#694d37',2.2);line(c,0,-12,6,9,'#694d37',2.2);ellipse(c,0,-12,2.4,2.4,'#c7a364')}
 else{let cover=a.detail==='tablet'?'#9b7955':a.detail==='ledger'?'#9d573c':'#466966';poly(c,[[-8,-13],[9,-11],[8,8],[-9,6]],cover,'#4e3b2e');poly(c,[[-6,-11],[7,-9],[6,5],[-7,3]],'#ebd4a0');for(let i=0;i<4;i++)line(c,-4,-7+i*3,4,-6+i*3,'#93794f',.75)}
 c.restore()}
 c.save();c.translate(0,-71);c.rotate(reduced?0:nod*.065);
 ellipse(c,0,0,12.4,15.4,'#604638');ellipse(c,0,0,11.8,14.8,grad(c,-12,-7,12,9,'#895f48',skin,'#edc19a',skin));ellipse(c,-11,0,2.4,4,skin);ellipse(c,-11,0,1.1,2.2,'#aa785b');ellipse(c,4.7,4.2,3.6,2.3,'#b76d5730');
 ellipse(c,4,3.2,2.1,.9,'#f3d0a338');
 if(['elder','bald','wavybeard'].includes(a.style)){line(c,-2,-6,5,-6,'#75574266',.55);line(c,2,-4,7,-4,'#75574255',.5);line(c,7,3,10,4,'#75574255',.55)}
 
 if(a.style==='braid'){ellipse(c,-7,-8,11,11,hair);for(let i=0;i<5;i++)ellipse(c,-10-i*.65+hairShift*i*.5,7+i*4,4,4,hair)}
 else if(a.style==='veil'){poly(c,[[-13,-10],[-5,-18],[8,-15],[13,-4],[11,7],[7,-6],[-8,-5],[-10,13],[-15,9]],a.trim);ellipse(c,1,-9,10,7,hair)}
 else if(a.style==='turban'){ellipse(c,-1,-11,14,9,a.trim);poly(c,[[-14,-8],[-12,-15],[-1,-21],[11,-17],[14,-8],[4,-10],[-5,-6]],a.robe);for(let i=0;i<4;i++)line(c,-12+i*2,-12-i*1.1,10-i,-10-i*1.5,a.trim,1.6)}
 else if(a.style==='hood'){poly(c,[[-15,-4],[-14,-17],[-2,-21],[13,-13],[12,-5],[6,-12],[-5,-11],[-8,10],[-15,14]],a.robe);line(c,-12,11,-11,-11,a.trim,1.3)}
 else if(a.style==='bald'){for(let i=0;i<5;i++)ellipse(c,-12+i*.9,-7+i*2.7,3.2,3.5,hair);ellipse(c,-6,-12,5,2.4,hair)}
 else if(a.style==='curly'||a.style==='curlybeard'){for(let i=0;i<7;i++)ellipse(c,-10+i*3.1,-8-Math.sin(i*.65)*4,4,5,hair)}
 else if(a.style==='wavybeard'){for(let i=0;i<6;i++)ellipse(c,-10+i*3.5,-9-Math.sin(i*.9)*3,4.6,5.5,hair)}
 else {ellipse(c,-2,-9,12,8,hair);if(a.style==='short')poly(c,[[-11,-8],[9,-8],[10,-3],[3,-5],[-7,-1],[-12,0]],hair)}
 if(['elder','beard','bald','curlybeard','turban','wavybeard'].includes(a.style)){let length=a.style==='elder'?23:a.style==='wavybeard'?19:a.style==='bald'?13:a.style==='turban'?16:15;poly(c,[[-9,5],[-3,8],[4,7],[11,4],[9,Math.min(17,length)],[2,length],[-7,13]],hair);for(let i=0;i<3;i++)line(c,-5+i*4,9,-3+i*3,15,'#ffffff35')}
 for(let i=0;i<5;i++){let x=-7+i*3;line(c,x,-11,x+2,-7,a.style==='elder'?'#f8e8cd90':'#cfa77945',.75)}const blink=faceCue?faceCue.blink:(!reduced&&((t+phase*350)%4700<110)?1:0),expression=faceCue?.expression??0;line(c,3,-2-expression*.8,9,-2+expression*.45,'#634934',1.1);
 if(blink<.9){ellipse(c,6,1,2.6,Math.max(.15,1.7*(1-blink)),'#f7e9d2');const pupil=6.6+Math.max(-1,Math.min(1,look));ellipse(c,pupil,1,1.25,Math.max(.1,1.5*(1-blink)),'#564638');ellipse(c,pupil,1,.65,Math.max(.1,1.05*(1-blink)),'#302b28');if(blink<.5)ellipse(c,pupil-.35,.55,.36,.36,'#fff2dc')}else line(c,3,1,9,1,'#49362d');
 line(c,8,2,10,6,'#a87555',1.2);line(c,8.5,3,9.5,5,'#f4d0a66b',.65);line(c,10,6,7,6,'#986e54',.8);line(c,5,-3,9,-3,'#49372c',.85);
 if(faceCue){
  const gap=3.5*Math.max(0,Math.min(1,faceCue.mouth)),half=3*Math.max(.45,Math.min(1,faceCue.mouthWidth??.8)),corner=8-expression*.65,mid=8+expression*.55;
  c.beginPath();c.moveTo(6-half,corner);c.quadraticCurveTo(6,2*(mid-.22*gap)-corner,6+half,corner);
  if(gap>.001){c.quadraticCurveTo(6,2*(mid+.78*gap)-corner,6-half,corner);c.closePath();c.fillStyle='#70443a';c.fill();
   let teeth=Math.min(.65,gap*.3)*Math.max(0,Math.min(1,faceCue.teeth??0));if(teeth>.025)line(c,6-half*.48,mid-.22*gap+teeth*.5,6+half*.48,mid-.22*gap+teeth*.5,'#dfc4ad',teeth);
  }else{c.strokeStyle='#895a45';c.lineWidth=.9;c.stroke()}
 }else if(talking&&!reduced)ellipse(c,6,8,2.4,1+Math.abs(Math.sin(t/90))*1.6,'#70443a');else line(c,3,8,8,8,'#895a45',.9);
 c.restore();
}
