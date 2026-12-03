/* V0.9 — resident identity and layered costume art. */
const profiles={
 nikos:[.87,.91,'#cd9567','#483328','#ad513c','#e4ae72','short','cord'],
 daphne:[.84,.84,'#e3ae83','#51372e','#588f86','#d8c789','braid','brooch'],
 leon:[.83,.90,'#c3986b','#815334','#738a49','#e1bc7d','curly','satchel'],
 pyth:[1.04,1.07,'#c59a75','#d8d0b9','#e1d3ac','#a98b50','elder','scroll'],
 melissa:[.94,.94,'#d1a17f','#654035','#a46767','#f0c897','veil','basket'],
 artisan:[1,1.18,'#b78055','#53372a','#617f9a','#c5a172','beard','apron']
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
 const [height,width,skin,hair,robe,trim,style,detail]=p;return {height,width,skin,hair,robe,trim,style,detail};
}
function poly(c,p,f,s){c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=f;c.fill();if(s){c.strokeStyle=s;c.lineWidth=.8;c.stroke()}}
function ellipse(c,x,y,w,h,f){c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);c.fillStyle=f;c.fill()}
function line(c,x,y,a,b,color,width=1){c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.stroke()}
function grad(c,x,y,X,Y,...colors){let g=c.createLinearGradient(x,y,X,Y);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
export function residentUpper(c,a,t,{gesture=0,nod=0,cape=0,talking=false,reduced=false,look=0,phase=0,faceCue=null,secondary=null}={}){
 const skin=a.skin,hair=a.hair,hem=reduced?0:(secondary?.tip??0)*.55,fold=reduced?0:(secondary?.mid??0)*.55,hairShift=reduced?0:(secondary?.hair??0),pouch=reduced?0:(secondary?.pouch??0);
 const g=reduced?0:(talking?Math.sin(t/210)*.8:gesture*.55);
 const cloth=grad(c,-16,-60,18,-30,'#332e2b',a.robe,a.robe,'#493c32');
 poly(c,[[-13,-62],[12,-62],[18+fold,-29],[13+hem,-24],[-14+hem,-24],[-17+fold,-31]],cloth,'#674f3e');
 for(let i=0;i<5;i++){let x=-11+i*5;c.beginPath();c.moveTo(x,-58);c.bezierCurveTo(x-3,-47,x*1.2+2+fold,-39,x*1.35+hem,-29);c.strokeStyle='#33271e50';c.lineWidth=1.5;c.stroke();c.beginPath();c.moveTo(x+1.6,-57);c.quadraticCurveTo(x+1,-44,x*1.35+2+hem,-30);c.strokeStyle='#f8e3b65a';c.lineWidth=.85;c.stroke()}for(let i=0;i<12;i++){let x=-12+i*2.35;line(c,x+hem,-28,x+.8+hem,-25,a.trim+'99',.7)}
 poly(c,[[-13,-61],[-2,-60],[15,-32],[9,-27],[-9,-53]],a.trim+'bb');
 line(c,-14,-39,15,-39,'#6e5038',3);ellipse(c,8,-39,3,3,a.trim);line(c,-14,-28,15,-28,a.trim,1.5);
 if(a.style==='elder'||a.style==='veil')poly(c,[[-15,-61],[-21,-42],[-21+cape*2+hem,-20],[-7+hem,-23],[-4,-61]],a.trim+'cc','#b59c76');
 line(c,-10,-56,-19,-44,'#604536',8.4);line(c,-19,-44,-14,-32,'#604536',7.4);line(c,-10,-56,-19,-44,skin,7);line(c,-19,-44,-14,-32,skin,6);line(c,-17,-43,-13,-33,'#f6d1a96b',1.2);ellipse(c,-14,-32,3.8,4,skin);
 const ex=20+g*7,ey=-43-g*14;
 line(c,10,-56,16,-44-g*5,'#604536',8.4);line(c,16,-44-g*5,ex,ey,'#604536',7.4);line(c,10,-56,16,-44-g*5,skin,7);line(c,16,-44-g*5,ex,ey,skin,6);ellipse(c,ex,ey,3.8,4,skin);line(c,ex-1.6,ey-1.6,ex+1,ey-1.6,'#edc19a',.9);line(c,ex+.6,ey+1,ex+2,ey+1,'#986d51',.7);
 if(a.detail==='apron'){poly(c,[[-10,-51],[10,-51],[13,-24],[-12,-24]],'#70503dcc','#4b3b32');line(c,-8,-57,-8,-49,a.trim,2);line(c,8,-57,8,-49,a.trim,2)}
 if(a.detail==='satchel'){line(c,-11,-59,13,-34,'#72503a',2.4);c.save();c.translate(13,-34);c.rotate(pouch);c.translate(-13,34);poly(c,[[6,-34],[20,-34],[20,-22],[6,-22]],'#8f633f','#583d29');line(c,6,-29,20,-29,'#d7b17e',1);c.restore()}
 if(a.detail==='basket'){ellipse(c,-15,-29,10,5,'#c29762');poly(c,[[-24,-29],[-20,-18],[-10,-18],[-6,-29]],'#b98b51','#705033');for(let i=0;i<4;i++)line(c,-21+i*4,-28,-19+i*3,-19,'#e5bf83')}
 if(a.detail==='scroll'){c.save();c.translate(ex,ey);c.rotate(-.25);poly(c,[[-3,-13],[4,-13],[4,12],[-3,12]],'#e8d4a9','#94794c');ellipse(c,0,-13,4,2,'#ac8c55');c.restore()}
 if(a.detail==='cord'){c.beginPath();c.ellipse(14,-31,6,9,0,0,Math.PI*2);c.strokeStyle='#d5b27b';c.lineWidth=2;c.stroke()}
 if(a.detail==='brooch')ellipse(c,-7,-55,3.5,3.5,'#edc879');
 c.save();c.translate(0,-71);c.rotate(reduced?0:nod*.065);
 ellipse(c,0,0,12.4,15.4,'#604638');ellipse(c,0,0,11.8,14.8,grad(c,-12,-7,12,9,'#895f48',skin,'#edc19a',skin));ellipse(c,-11,0,2.4,4,skin);ellipse(c,-11,0,1.1,2.2,'#aa785b');ellipse(c,4.7,4.2,3.6,2.3,'#b76d5730');
 if(a.style==='braid'){ellipse(c,-7,-8,11,11,hair);for(let i=0;i<5;i++)ellipse(c,-10-i*.65+hairShift*i*.5,7+i*4,4,4,hair)}
 else if(a.style==='veil'){poly(c,[[-13,-10],[-5,-18],[8,-15],[13,-4],[11,7],[7,-6],[-8,-5],[-10,13],[-15,9]],a.trim);ellipse(c,1,-9,10,7,hair)}
 else if(a.style==='curly'){for(let i=0;i<7;i++)ellipse(c,-10+i*3.1,-8-Math.sin(i*.65)*4,4,5,hair)}
 else {ellipse(c,-2,-9,12,8,hair);if(a.style==='short')poly(c,[[-11,-8],[9,-8],[10,-3],[3,-5],[-7,-1],[-12,0]],hair)}
 if(a.style==='elder'||a.style==='beard'){poly(c,[[-9,5],[-3,8],[4,7],[11,4],[9,17],[2,a.style==='elder'?23:15],[-7,13]],hair);for(let i=0;i<3;i++)line(c,-5+i*4,9,-3+i*3,15,'#ffffff35')}
 for(let i=0;i<5;i++){let x=-7+i*3;line(c,x,-11,x+2,-7,a.style==='elder'?'#f8e8cd90':'#cfa77945',.75)}const blink=faceCue?faceCue.blink:(!reduced&&((t+phase*350)%4700<110)?1:0),expression=faceCue?.expression??0;line(c,3,-2-expression*.8,9,-2+expression*.45,'#634934',1.1);
 if(blink<.9){ellipse(c,6,1,2.6,Math.max(.15,1.7*(1-blink)),'#f7e9d2');ellipse(c,6.6+Math.max(-1,Math.min(1,look)),1,1.2,Math.max(.1,1.5*(1-blink)),'#342b26')}else line(c,3,1,9,1,'#49362d');
 line(c,8,2,10,6,'#a87555',1.2);line(c,10,6,7,6,'#986e54',.8);line(c,5,-3,9,-3,'#49372c',.85);
 if(faceCue){if(faceCue.mouth>.12){ellipse(c,6,8,Math.max(.6,2.8*faceCue.mouthWidth),.5+faceCue.mouth*2,'#70443a');if(faceCue.mouth>.55)line(c,4.7,7.3,7.3,7.3,'#f4e3d3',.65)}else{c.beginPath();c.moveTo(3,8-expression*.7);c.quadraticCurveTo(6,8+expression*1.6,9,8-expression*.7);c.strokeStyle='#895a45';c.lineWidth=.9;c.stroke()}}else if(talking&&!reduced)ellipse(c,6,8,2.4,1+Math.abs(Math.sin(t/90))*1.6,'#70443a');else line(c,3,8,8,8,'#895a45',.9);
 c.restore();
}
