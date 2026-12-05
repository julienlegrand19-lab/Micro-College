/* RPM V52.3 — original, cached decorative artwork. Logical scene: 960 × 540.
   No changes to mission coordinates, routes, collision rectangles or saves. */
const TAU=Math.PI*2;
const rng=seed=>()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
function rect(c,x,y,w,h,fill){c.fillStyle=fill;c.fillRect(x,y,w,h)}
function line(c,x,y,X,Y,color,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=color;c.lineWidth=w;c.stroke()}
function poly(c,p,fill,stroke,w=1){c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke()}}
function ellipse(c,x,y,rx,ry,fill,stroke,w=1){c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke()}}
function gradient(c,x,y,X,Y,...colors){let g=c.createLinearGradient(x,y,X,Y);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
function halo(c,x,y,r,color){let g=c.createRadialGradient(x,y,1,x,y,r);g.addColorStop(0,color+'65');g.addColorStop(1,color+'00');ellipse(c,x,y,r,r,g)}
export const nilSites=Object.freeze([{x:60,y:185,w:105,h:56,kind:'workshop'},{x:293,y:160,w:95,h:56,kind:'dock'},{x:785,y:382,w:112,h:54,kind:'temple'},{x:535,y:405,w:95,h:42,kind:'archive'}].map(Object.freeze));
export const townSites=Object.freeze([{x:70,y:116,w:155,h:100,kind:'shop'},{x:280,y:95,w:173,h:88,kind:'forge'},{x:490,y:210,w:166,h:104,kind:'lab'},{x:737,y:80,w:153,h:105,kind:'grove'}].map(Object.freeze));
export function nilFacade(c,o){const site=nilSites.find(s=>s.x===o.x&&s.y===o.y);if(!site)return;const {x,y,w,h,kind}=site;c.save();try{
 c.beginPath();c.rect(x,y,w,h);c.clip();c.translate(x,y);
 const colors={workshop:['#efd39c','#b48751','#875638'],dock:['#dfc99e','#a78b59','#416d70'],temple:['#f5dda7','#ba9158','#a37439'],archive:['#e9d8b0','#b79a70','#536e80']}[kind];
 rect(c,0,0,w,h,gradient(c,0,0,w,h,colors[0],colors[1]));rect(c,0,h-4,w,4,'#674b3555');
 for(let row=8;row<h-5;row+=9){line(c,0,row,w,row,'#6c4a3538',.8);for(let col=(row%2)*8;col<w;col+=19)line(c,col,row,col,row+9,'#80603d28',.65)}
 rect(c,0,0,w,5,colors[2]);rect(c,0,5,w,2,'#f8e1ae');
 for(let a=5;a<w-6;a+=9)poly(c,[[a,1],[a+3,4],[a+6,1]],'#e7c68c');
 const doorW=Math.min(24,w*.24),doorH=Math.min(31,h-14),doorX=(w-doorW)/2,doorY=h-doorH;
 rect(c,doorX-3,doorY-4,doorW+6,doorH+4,'#84603f');rect(c,doorX,doorY,doorW,doorH,gradient(c,doorX,doorY,doorX+doorW,doorY,'#342c29','#594b3d','#272d32'));
 for(let a=doorX+4;a<doorX+doorW;a+=5)line(c,a,doorY+2,a,h-2,'#c7a46d55',.8);
 for(const a of [9,w-17]){rect(c,a,12,8,h-16,gradient(c,a,0,a+8,0,'#9b7447','#f2d7a1','#b18a57'));rect(c,a-2,9,12,4,'#f3d9a6');rect(c,a-2,h-5,12,4,'#e1ba7d')}
 if(kind==='workshop'){for(let i=0;i<3;i++){let a=23+i*5;rect(c,a,h-15-i*5,12,5,'#c99e65');line(c,a,h-15-i*5,a+12,h-15-i*5,'#f7d8a2')}}
 if(kind==='dock'){for(let a of [25,w-25]){ellipse(c,a,22,6,6,null,'#3e6971',2);line(c,a-6,22,a+6,22,'#3e6971');line(c,a,16,a,28,'#3e6971')}}
 if(kind==='archive'){for(let i=0;i<3;i++){rect(c,24,12+i*5,10,3,'#5e716c');ellipse(c,34,13+i*5,1.4,1.5,'#b09a73')}}
 if(kind==='temple'){ellipse(c,w/2,13,7,5,'#f7df99','#986a37');for(let i=0;i<8;i++){let a=i*TAU/8;line(c,w/2+Math.cos(a)*8,13+Math.sin(a)*6,w/2+Math.cos(a)*11,13+Math.sin(a)*8,'#895c31')}}
 }finally{c.restore()}}
export function nilLandscape(c){c.save();try{
 // Small-scale painted surface details only; keep characters and paths clear.
 const r=rng(5231);
 for(let i=0;i<460;i++){let x=r()*960,y=155+r()*385;if(x>435&&x<525||nilSites.some(s=>x>=s.x-15&&x<=s.x+s.w+15&&y>=s.y-20&&y<=s.y+s.h+14))continue;let w=2+r()*4;line(c,x,y,x+w,y+.5,i%2?'#fff0c52b':'#80592d26',.7)}
 // Reeds along banks, avoiding both bridge openings.
 for(let y=150;y<530;y+=16){if(y>=187&&y<=296||y>=428&&y<=517)continue;for(let x of [439,521]){let n=3+Math.floor(r()*3);for(let i=0;i<n;i++){let dx=(r()-.5)*8,hh=5+r()*10;line(c,x+dx,y,x+dx+2,y-hh,i%2?'#76834f':'#a7a76b',1.1)}}}
 // Stone and timber bridge surface, no vertical railings obscuring the hero.
 for(const [a,b] of [[200,285],[440,505]]){for(let y=a+3;y<b-3;y+=8){rect(c,444,y,72,5,gradient(c,444,y,516,y,'#916b42','#d4ad77','#987349'));line(c,445,y,515,y,'#f1d2a0',.7);for(let x of [449,511])ellipse(c,x,y+2,1.1,1.1,'#755538')}
 for(let y of [a+1,b-2])line(c,435,y,525,y,'#e7c58d',2)}
 // Sand ripples and footprints are flat decorative marks.
 for(const [x,y] of [[110,350],[325,390],[650,190],[810,340],[695,480]])for(let k=0;k<6;k++){let X=x+k*9,Y=y+(k%2)*3;c.beginPath();c.ellipse(X,Y,7,1.5,0,Math.PI,TAU);c.strokeStyle='#a7804d44';c.lineWidth=.8;c.stroke()}
 // Warm sunlight, localized to the upper scenery and sand.
 let g=c.createLinearGradient(0,0,0,540);g.addColorStop(0,'#ffe7b92c');g.addColorStop(.4,'#ffe7b900');g.addColorStop(1,'#66432412');rect(c,0,0,960,540,g);
 }finally{c.restore()}}
export function townArchitecture(c){c.save();try{
 for(const {x,y,w,h,kind} of townSites){
 c.save();try{
 c.beginPath();c.rect(x,y,w,h);c.clip();
 const accent={shop:'#d4aa79',forge:'#e8a05d',lab:'#83d9a8',grove:'#a9c5a1'}[kind];
 // Distinct trade emblems, aligned with existing walls and nameplates.
 const cx=x+w*.46,cy=y+h*.40;ellipse(c,cx,cy,12,12,'#23383d','#ad9b7c',1.3);
 if(kind==='shop'){poly(c,[[cx-7,cy-3],[cx+7,cy-3],[cx+5,cy+6],[cx-5,cy+6]],accent,'#473c35');line(c,cx-3,cy-3,cx,cy-8,accent,1.5);line(c,cx,cy-8,cx+3,cy-3,accent,1.5)}
 if(kind==='forge'){poly(c,[[cx-7,cy-4],[cx+8,cy-4],[cx+2,cy+1],[cx+2,cy+6],[cx-5,cy+6],[cx-5,cy+2]],accent)}
 if(kind==='lab'){poly(c,[[cx-2,cy-8],[cx+2,cy-8],[cx+2,cy-2],[cx+7,cy+6],[cx-7,cy+6],[cx-2,cy-2]],accent,'#c1f0ce');ellipse(c,cx,cy+2,2,2,'#d7f8bd')}
 if(kind==='grove'){poly(c,[[cx,cy-9],[cx+7,cy+1],[cx,cy+7],[cx-7,cy+1]],accent);line(c,cx,cy+7,cx,cy-4,'#3f6651')}
 for(let k=0;k<4;k++){let yy=y+25+k*(h-30)/4;for(let a of [x+7,x+w-7])ellipse(c,a,yy,1.5,1.5,'#ba9e72')}
 // Timber and warm glass highlights, clipped to each existing footprint.
 for(let a of [x+w*.19,x+w*.78]){line(c,a-9,y+24,a-9,y+46,'#fff0bb66',1.4);line(c,a-8,y+24,a+8,y+24,'#fff0bb66',1.2)}
 }finally{c.restore()}
 }
 // Flat moss and stone details between paths: no new objects in navigation.
 const r=rng(5232);for(let i=0;i<240;i++){let x=r()*960,y=190+r()*350;if(townSites.some(s=>x>s.x-12&&x<s.x+s.w+12&&y>s.y-12&&y<s.y+s.h+12))continue;ellipse(c,x,y,.8+r()*2,.4+r()*.7,i%2?'#a7be8c24':'#122e2840')}
 // Light reflected around the existing well and lanterns.
 for(const [x,y,radius] of [[78,411,32],[225,290,24],[342,278,24],[466,370,24],[674,395,24],[858,356,24],[170,452,24]]){c.save();c.translate(x,y);c.scale(1,.32);halo(c,0,0,radius,x===78?'#82dcb0':'#f3bf79');c.restore()}
 }finally{c.restore()}}
