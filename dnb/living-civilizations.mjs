/* Living historical scenery. Cosmetic inhabitants do not participate in collision,
 * interaction, scoring, or saving. Routes are planned once against existing walkability. */
const themes={
 crotone:{clothes:['#b68b62','#6c8c79','#ad674c'],sky:'#fff4d7',kind:'harbor'},
 thales:{clothes:['#d8bd8a','#c28a55','#a0b79d'],sky:'#fff0c8',kind:'nil'},
 alexandria:{clothes:['#8eacbb','#ded1ac','#788aab'],sky:'#e8f7f6',kind:'harbor'},
 baghdad:{clothes:['#5c968b','#d9b786','#a46c83'],sky:'#ffedc7',kind:'garden'},
 pisa:{clothes:['#af735d','#8aa699','#cbb58c'],sky:'#e7f2eb',kind:'harbor'},
 euclid:{clothes:['#c9bb9e','#7c9baa','#bc9d76'],sky:'#fff4d7',kind:'academy'}
};
export const livingWorlds=Object.freeze(Object.keys(themes));
const T=Math.PI*2;
function poly(c,p,f,s=null,w=.6){c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=f;c.fill();if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke()}}
function line(c,x,y,X,Y,f,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=f;c.lineWidth=w;c.lineCap='round';c.stroke()}
function ellipse(c,x,y,rx,ry,f){c.beginPath();c.ellipse(x,y,rx,ry,0,0,T);c.fillStyle=f;c.fill()}
function gradient(c,x,y,X,Y,...stops){let g=c.createLinearGradient(x,y,X,Y);stops.forEach((v,i)=>g.addColorStop(i/(stops.length-1),v));return g}
function shade(hex,k){return '#'+[1,3,5].map(i=>Math.round(Math.min(255,parseInt(hex.slice(i,i+2),16)*k)).toString(16).padStart(2,'0')).join('')}
export function planCitizens(world,passable,sites=[]){
 if(!themes[world]||typeof passable!=='function')return [];
 let routes=[],valid=(x,y)=>passable(x,y)&&passable(x-7,y)&&passable(x+7,y)&&sites.every(q=>Math.hypot(x-q.x,y-q.y)>78);
 // Each accepted lane is entirely walkable and stays clear of interactive sites.
 for(let y of [265,390,470,220,320,500]){
  let start=null;
  for(let x=55;x<=905;x+=5){
   const ok=valid(x,y);
   if(ok&&start===null)start=x;
   if((!ok||x===905)&&start!==null){
    let end=ok?x:x-5;
    if(end-start>=85&&routes.every(r=>Math.abs(r.y-y)>=55||end<r.a-20||start>r.b+20)){
     let mid=(start+end)/2,a=Math.max(start,mid-95),b=Math.min(end,mid+95);
     routes.push({a,b,y,seed:routes.length+1,clothes:themes[world].clothes[routes.length%3],world});
     if(routes.length===4)return routes;
    }
    start=null;
   }
  }
 }
 return routes;
}
export function citizenFrame(routes,t,reduced=false){return routes.map(r=>{
 const duration=(r.b-r.a)/.022,phase=reduced?.42:((Math.max(0,t)+r.seed*1730)/(2*duration))%1;
 const moving=!reduced,face=phase<.5?1:-1,u=phase<.5?phase*2:(1-phase)*2;
 return {...r,x:r.a+(r.b-r.a)*u,y:r.y,face,moving,ambientCitizen:true,step:moving?Math.sin((t+r.seed*211)*.009):0};
})}
export function drawCitizen(c,p){const col=p.clothes,s=.68+(p.y/540)*.13,k=p.step||0;
 c.save();try{
 c.translate(p.x,p.y);c.scale(s,s);ellipse(c,4,0,14,4,'#1c292c55');c.scale(p.face,1);
 // Opposed feet, tapered cloth, separate arms and carried trade/learning object.
 for(let side of [-1,1]){let dx=side*5+side*k*3;line(c,side*4,-21,dx,-3,'#765d4d',5.7);ellipse(c,dx+2,-1,5,2.1,'#59493b')}
 c.translate(0,p.moving?-Math.abs(k)*.7:0);
 let skin=['#d3a87c','#bd8866','#e1b78f'][p.seed%3];
 let far=col,near=shade(col,1.1);
 line(c,-7,-43,-11-k*2,-28,shade(far,.62),6);
 poly(c,[[-8,-47],[7,-47],[12,-34],[10,-20],[0,-17],[-11,-20],[-13,-34]],gradient(c,-13,-37,12,-37,shade(col,.58),near,col,shade(col,.65)),'#483d32');
 line(c,-9,-24,9,-24,'#67513e',2.2);line(c,0,-43,3,-27,'#ebd4af88',1);
 const g=Math.max(0,Math.min(1,p.gesture||0)),hx=12+k*2+g*3,hy=-29-g*12;
 line(c,8,-43,10+g*3,-38,shade(col,.82),7);line(c,10+g*3,-38,hx,hy,shade(col,.82),5);ellipse(c,hx,hy,2.7,3.8,skin);
 if(p.prop==='lantern'){let x=hx,y=hy+4;line(c,x,y-9,x,y-2,'#b99b63',1.2);poly(c,[[x-4,y],[x+4,y],[x+5,y+10],[x-5,y+10]],'#c5b36c','#644f36');ellipse(c,x,y+5,2.4,3.2,'#f8e6a4');}
 else if(p.prop==='parcel'){poly(c,[[hx-5,hy-2],[hx+5,hy-2],[hx+6,hy+8],[hx-6,hy+8]],'#ae9069','#5a493a');line(c,hx,hy-2,hx,hy+8,'#e1cc9a',1);}
 else if(p.prop==='basket'||(!p.prop&&(p.world==='pisa'||p.world==='thales'))){let x=hx+1;poly(c,[[x-5,hy-2],[x+5,hy-2],[x+6,hy+8],[x-6,hy+8]],gradient(c,x-6,hy-2,x+6,hy+8,'#c69a66','#805b3d'),'#594937');for(let j=0;j<3;j++)line(c,x-4,hy+1+j*3,x+4,hy+1+j*3,'#d7b17b',.6)}
 else{let x=hx;poly(c,[[x-6,hy-2],[x+5,hy-4],[x+7,hy+4],[x-3,hy+6]],'#e8d1a2','#85694b');line(c,x-3,hy,x+3,hy-1,'#a0825b',.6)}
 ellipse(c,1,-51,7.3,9.3,gradient(c,-6,-58,7,-46,shade(skin,1.12),skin,shade(skin,.7)));
 ellipse(c,6,-51,1.1,.85,'#342c29');if(p.mouth>0)ellipse(c,5.5,-47,1.25,.25+Math.min(1,p.mouth)*.9,'#69473d');else if(p.activity==='cheer')line(c,4,-47,7,-46.5,'#69473d',.65);
 if(p.world==='thales'||p.world==='baghdad'){poly(c,[[-8,-55],[-7,-61],[4,-62],[8,-56],[6,-53],[-8,-53]],gradient(c,-8,-60,8,-54,'#eee0ba','#bba789'),'#76664e');line(c,-7,-56,6,-56,'#9b8666',.8)}
 else{poly(c,[[-8,-50],[-8,-58],[-3,-62],[6,-60],[8,-55],[4,-55],[1,-58],[-3,-53]],'#59473b');}
 }finally{c.restore()}}
function birds(c,t,world,reduced){
 const count=world==='thales'?4:3;
 for(let i=0;i<count;i++){let x=90+((i*229+(reduced?30:t*.012))%770),y=23+i*7+Math.sin((reduced?0:t*.001)+i)*5,w=reduced?2:2+Math.sin(t*.012+i)*3;line(c,x-5,y-w,x,y,'#2e4a4b99',1);line(c,x,y,x+5,y-w,'#2e4a4b99',1)}
}
function sails(c,t,world,reduced){
 // Distant animated boats confined to the already painted harbor band.
 for(let i=0;i<2;i++){let x=90+((i*460+(reduced?0:t*.006))%760),y=world==='pisa'?115:105,dy=reduced?0:Math.sin(t*.0016+i)*.7;let f=reduced?0:Math.sin(t*.002+i)*2;
 poly(c,[[x-14,y+dy],[x+16,y-2+dy],[x+10,y+5+dy],[x-9,y+6+dy]],'#735b45');
 line(c,x,y+dy,x,y-23+dy,'#6c634b',1.2);poly(c,[[x+1,y-22+dy],[x+1,y-2+dy],[x+14+f,y-5+dy]],'#f1e0bb','#b5a182',.4);
 for(let j=0;j<3;j++)line(c,x-18-j*5,y+7+j*2,x+10-j*5,y+7+j*2,'#d5ebe090',.8)}
}
function foliage(c,t,world,reduced){
 let palm=world==='thales'||world==='baghdad';
 for(let x of [18,942])for(let [y,i] of [[333,0],[504,1]]){
  let sway=reduced?0:Math.sin(t*.0018+i+x)*2.8;
  ellipse(c,x+3,y+1,13,4,'#172a2650');
  if(palm){poly(c,[[x-2,y],[x+3,y],[x+2+sway*.5,y-37],[x-2+sway*.5,y-37]],gradient(c,x-3,y,x+4,y,'#93734d','#d5ba85','#81674e'));for(let j=0;j<7;j++){let a=j*T/7,dx=Math.cos(a)*21,dy=Math.sin(a)*8;poly(c,[[x+sway*.5,y-36],[x+dx*.6+sway,y-43+dy],[x+dx+sway,y-30+dy],[x+dx*.65+sway,y-35+dy]],j%2?'#58794f':'#91a06a')}}
  else {poly(c,[[x-10,y-10],[x+10,y-10],[x+7,y+1],[x-7,y+1]],gradient(c,x-10,y-10,x+10,y,'#754f3a','#d3a177','#8a604a'));for(let j=0;j<7;j++){let dx=(j-3)*4;line(c,x,y-10,x+dx+sway,y-23-Math.abs(j-3)*2,'#536c4d',1.4);ellipse(c,x+dx+sway,y-24-Math.abs(j-3)*2,4,2.6,j%2?'#a1aa73':'#6d895e')}}
 }
}
export function livingScenery(c,world,t,reduced=false){const theme=themes[world];if(!theme)return;c.save();try{
 birds(c,t,world,reduced);
 if(world==='alexandria'||world==='pisa')sails(c,t,world,reduced);
 // Boundary plants are outside the navigable area; render before depth-sorted actors.
 foliage(c,t,world,reduced);
 if(theme.kind==='garden'||theme.kind==='academy'){for(let i=0;i<8;i++){let x=52+i*120,y=110+Math.sin(i)*3;let pulse=reduced?0:Math.sin(t*.002+i)*.08;c.globalAlpha=.5+pulse;ellipse(c,x,y,4,1.6,'#ffe8ab')}c.globalAlpha=1}
 }finally{c.restore()}}
