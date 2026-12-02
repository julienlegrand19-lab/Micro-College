/* V2.3 optional platform chapter: fixed-step physics and separate progress. */
export const platformWidth=960,platformHeight=420;
const ground=Object.freeze([{id:'start',a:0,b:180,y:345},{id:'step',a:235,b:375,y:295},{id:'arch',a:430,b:580,y:245},{id:'treasure',a:780,b:960,y:245},{id:'secret',a:286,b:358,y:210}]);
const bridge={id:'bridge',a:580,b:780,y:245};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export function newPlatform(){return {x:62,y:345,vy:0,grounded:true,surface:'start',face:1,checkpoint:'start',unlocked:false,secret:false,won:false,falls:0};}
export function surfaces(s){return s.unlocked?[...ground,bridge]:ground;}
export function platformReset(s){const p=s.checkpoint==='arch'?ground[2]:ground[0];s.x=p.a+38;s.y=p.y;s.vy=0;s.grounded=true;s.surface=p.id;s.falls++;}
export function platformStep(s,dir,jump,dt){
 if(s.won)return;
 dt=clamp(Number.isFinite(dt)?dt:0,0,.05);
 dir=dir===-1?-1:dir===1?1:0;
 if(dir)s.face=dir;
 if(jump&&s.grounded){s.vy=-410;s.grounded=false;s.surface=null;}
 const oy=s.y;
 s.x=clamp(s.x+dir*190*dt,12,948);
 if(s.grounded){const support=surfaces(s).find(p=>p.y===s.y&&s.x>=p.a&&s.x<=p.b);if(support){s.surface=support.id;if(support.id==='arch')s.checkpoint='arch';}else{s.grounded=false;s.surface=null;}}
 if(!s.grounded){
 s.vy+=850*dt;s.y+=s.vy*dt;
 if(s.vy>=0){
 const hit=surfaces(s).filter(p=>oy<=p.y+1e-8&&s.y>=p.y&&s.x>=p.a+3&&s.x<=p.b-3).sort((a,b)=>a.y-b.y)[0];
 if(hit){s.y=hit.y;s.vy=0;s.grounded=true;s.surface=hit.id;if(hit.id==='arch')s.checkpoint='arch';}
 }}
 if(s.y>490)platformReset(s);
 if(s.grounded&&s.surface==='secret'&&Math.abs(s.x-322)<22)s.secret=true;
}
export function gateNear(s){return !s.unlocked&&!s.won&&s.grounded&&s.surface==='arch'&&Math.abs(s.x-530)<=42;}
export function openPlatformGate(s,raw){
 if(!gateNear(s))return 'locked';
 const v=String(raw).trim().replace(',','.');
 if(!/^\d+(?:\.\d+)?$/.test(v)||Number(v)!==15)return 'wrong';
 s.unlocked=true;return 'open';
}
export function chestNear(s){return s.unlocked&&!s.won&&s.grounded&&s.surface==='treasure'&&Math.abs(s.x-875)<=40;}
export function claimPlatformChest(s){if(!chestNear(s))return false;s.won=true;return true;}
export function paintPlatform(c,s){
 const rect=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)};
 const line=(x,y,a,b,col,w=1)=>{c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.strokeStyle=col;c.lineWidth=w;c.stroke()};
 const poly=(p,f)=>{c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=f;c.fill()};
 const text=(v,x,y,size=15)=>{c.fillStyle='#ffedcd';c.font='bold '+size+'px system-ui';c.fillText(v,x,y)};
 const sky=c.createLinearGradient(0,0,0,420);sky.addColorStop(0,'#1c344b');sky.addColorStop(.6,'#527879');sky.addColorStop(1,'#b69067');rect(0,0,960,420,sky);
 for(let i=0;i<8;i++){const x=i*150-50;poly([[x,295],[x+65,95+(i%3)*26],[x+180,295]],'#314b58');}
 for(let i=0;i<6;i++){const x=i*180+30;rect(x,72,8,255,'#807863');rect(x-9,66,26,8,'#b2a183');rect(x-5,320,18,8,'#9b8c70');}
 for(const p of surfaces(s)){
 const b=p.id==='bridge',h=b?13:Math.min(420-p.y,70);
 rect(p.a,p.y,p.b-p.a,h,b?'#7eafaa':'#82755e');rect(p.a,p.y,p.b-p.a,5,b?'#badfd0':'#d5c29d');
 if(!b){for(let j=0;j<h/16;j++)for(let x=p.a-20+(j%2)*18;x<p.b;x+=36){const a=Math.max(x,p.a),z=Math.min(x+34,p.b);if(z>a)rect(a,p.y+6+j*16,z-a,10,j%2?'#9b896e':'#ac987a');}}
 else for(let x=p.a+15;x<p.b;x+=20)line(x,p.y,x,p.y+13,'#416e70');
 }
 if(!s.unlocked){line(580,250,780,250,'#d7c6a066',2);line(580,250,780,295,'#b9a78477',1);}
 // stone lock, treasure chest, optional secret niche.
 rect(511,200,38,45,s.unlocked?'#668e81':'#6d6c5a');rect(515,205,30,31,'#334e50');poly([[530,209],[541,230],[519,230]],s.unlocked?'#9ce0b8':'#e5c984');
 text('Sceau',506,192,12);rect(855,218,40,27,s.won?'#608d72':'#98693e');rect(852,214,46,8,'#d5ac63');rect(873,225,7,9,'#f5d894');
 if(!s.secret){poly([[322,168],[332,185],[322,202],[312,185]],'#e9bd7a');}
 text('Niche secrète',260,164,12);
 const x=s.x,y=s.y;
 c.save();c.translate(x,y);c.scale(s.face,1);
 line(-7,-17,-8,0,'#463c36',6);line(7,-17,9,0,'#463c36',6);
 poly([[-10,-49],[10,-49],[14,-15],[-14,-15]],'#527d90');line(-11,-22,11,-22,'#d3b680',2);
 c.beginPath();c.arc(0,-57,10,0,Math.PI*2);c.fillStyle='#e2b991';c.fill();poly([[-11,-57],[-10,-67],[7,-69],[11,-59],[2,-61]],'#574336');c.restore();
 text('LES GALERIES DE CROTONE',20,29,19);text('Chutes : '+s.falls+'   ·   Niche : '+(s.secret?'1/1':'0/1'),20,53,13);
 if(s.won)text('Coffre ouvert !',775,196,16);
}
