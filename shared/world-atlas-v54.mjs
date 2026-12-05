/* V54.1 — two complete original illustrated environments, 960 × 540 world coordinates.
 * Static layers are rendered once at 2× resolution. All collision data remain authoritative.
 * Architecture is sorted by the existing ground-level depth anchors. */
import {egyptObstacles,river} from '../dnb/temporal-egypt.mjs';
const TAU=Math.PI*2;
const rand=seed=>()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
function rect(c,x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
function line(c,x,y,X,Y,f,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=f;c.lineWidth=w;c.lineCap='round';c.stroke()}
function poly(c,p,f,s=null,w=1){c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=w;c.lineJoin='round';c.stroke()}}
function ellipse(c,x,y,rx,ry,f,s=null,w=1){c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke()}}
function grad(c,x,y,X,Y,...v){const g=c.createLinearGradient(x,y,X,Y);v.forEach((s,i)=>g.addColorStop(i/(v.length-1),s));return g}
function glow(c,x,y,r,color){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color+'90');g.addColorStop(1,color+'00');ellipse(c,x,y,r,r,g)}
function strokePath(c,p,col,width){c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=col;c.lineWidth=width;c.lineCap='round';c.lineJoin='round';c.stroke()}
function distPath(x,y,p){let d=1e6;for(let i=1;i<p.length;i++){let [a,b]=p[i-1],[u,v]=p[i],dx=u-a,dy=v-b,t=Math.max(0,Math.min(1,((x-a)*dx+(y-b)*dy)/(dx*dx+dy*dy)));d=Math.min(d,Math.hypot(x-a-dx*t,y-b-dy*t))}return d}
export const townBuildings=Object.freeze([{x:70,y:116,w:155,h:100},{x:280,y:95,w:173,h:88},{x:490,y:210,w:166,h:104},{x:737,y:80,w:153,h:105}].map(Object.freeze));
export function worldBuildings(kind){return (kind==='pyramides'?egyptObstacles:townBuildings).map((o,i)=>({...o,id:kind+'-v54-'+i,kind,index:i,facade:true,depth:o.y+o.h,top:kind==='pyramides'?28:64}));}
function sandDune(c,x,y,w,h,light,dark){
 c.beginPath();c.moveTo(x-w/2,y);c.bezierCurveTo(x-w*.22,y-h*.45,x-w*.1,y-h,x+w*.12,y-h*.82);c.quadraticCurveTo(x+w*.3,y-h*.28,x+w/2,y);c.closePath();c.fillStyle=grad(c,x,y-h,x,y,light,dark);c.fill();
}
function pyramid(c,x,y,w,h){const apex=x-w*.12,join=x+w*.1;
 poly(c,[[x-w*.5,y],[apex,y-h],[join,y]],grad(c,x-w*.4,y-h,join,y,'#f9dfac','#c6a16a'),'#b58a54',.65);
 poly(c,[[apex,y-h],[x+w*.5,y],[join,y]],grad(c,apex,y-h,x+w*.5,y,'#c7a06c','#8d603b'),'#aa8051',.65);
 for(let i=1;i<=20;i++){let t=i/21,Y=y-h+h*t,L=apex+(x-w*.5-apex)*t,R=apex+(x+w*.5-apex)*t,M=apex+(join-apex)*t;line(c,L,Y,M,Y,'#fff0c358',.7);line(c,M,Y,R,Y,'#63462945',.75);for(let X=L+(i%2)*5;X<M-4;X+=12)line(c,X,Y,X-1,Y+4,'#9b79554d',.5)}
}
function palm(c,x,y,s,r){c.save();try{c.translate(x,y);c.scale(s,s);ellipse(c,8,2,21,5,'#65492944');
 c.beginPath();c.moveTo(-2,0);c.quadraticCurveTo(-3,-34,-10,-61);c.lineTo(-4,-63);c.quadraticCurveTo(8,-35,4,0);c.closePath();c.fillStyle=grad(c,-10,0,5,0,'#5e422c','#bc8a50','#745331');c.fill();
 for(let i=0;i<9;i++){let yy=-5-i*6,xx=-i*.65;line(c,xx-3,yy,xx+4,yy-2,'#e1b57788',.8)}
 for(let i=0;i<10;i++){let a=i*TAU/10,dx=Math.cos(a)*37,dy=Math.sin(a)*13;let ox=-7,oy=-62;
 c.beginPath();c.moveTo(ox,oy);c.quadraticCurveTo(ox+dx*.42,oy-15+dy*.3,ox+dx,oy+dy);c.quadraticCurveTo(ox+dx*.49,oy-3+dy*.55,ox,oy);c.closePath();c.fillStyle=grad(c,ox,oy-12,ox+dx,oy+dy,'#a2ad68','#416f4e','#234f3d');c.fill();
 for(let j=1;j<=4;j++){let t=j/5;line(c,ox+dx*t,oy-7+dy*t,ox+dx*t-2,oy-2+dy*t,'#c6cd8c55',.7)}
 }ellipse(c,-7,-61,4,3,'#9f7641');
 }finally{c.restore()}}
function pottery(c,x,y,s,col='#a65f3f'){c.save();try{c.translate(x,y);c.scale(s,s);ellipse(c,4,1,13,4,'#67432a55');c.beginPath();c.moveTo(-4,-21);c.lineTo(-4,-17);c.bezierCurveTo(-17,-13,-10,1,0,0);c.bezierCurveTo(13,1,15,-13,4,-17);c.lineTo(4,-21);c.closePath();c.fillStyle=grad(c,-12,-12,12,-8,'#f2c188',col,'#694433');c.fill();ellipse(c,0,-21,6,2,'#d7a674');ellipse(c,0,-21,4,1,'#51362a');line(c,-9,-9,9,-9,'#f0c48a80',1.2)}finally{c.restore()}}
const nilPaths=[[[35,465],[166,440],[270,440],[385,270],[445,243]],[[515,243],[665,260],[825,255],[925,310]],[[515,475],[650,476],[860,465],[925,465]]];
export function paintNil(c){c.save();try{
 const r=rand(5401);rect(c,0,0,960,540,grad(c,0,0,0,540,'#779ca5','#f6d79c','#bd9162'));
 glow(c,775,42,106,'#fff0bb');ellipse(c,775,42,24,24,'#fff1c8');
 // Layered desert skyline and monumental silhouettes above the walkable area.
 for(let i=0;i<5;i++)sandDune(c,80+i*215,120,350,55+i%2*17,'#e6c399','#bb9572');
 pyramid(c,186,123,338,117);pyramid(c,395,118,144,63);pyramid(c,619,118,186,80);
 for(let x of [870,903]){poly(c,[[x-7,116],[x-3,55],[x,42],[x+3,55],[x+7,116]],grad(c,x-7,50,x+7,110,'#dfc59a','#a87946'),'#a17a4d');rect(c,x-12,115,24,5,'#c3a171')}
 // Sand plane, layered dune relief and continuous route markings.
 rect(c,0,120,960,420,grad(c,0,120,800,540,'#edc88f','#d9af75','#c0915e'));
 for(const [x,y,w,hh] of [[85,345,200,45],[310,360,240,40],[672,200,260,28],[880,510,260,49],[120,530,350,50]]){sandDune(c,x,y,w,hh,'#e7be84','#ca9b65')}
 for(const p of nilPaths){strokePath(c,p,'#9b6b3844',40);strokePath(c,p,'#efca9555',32);strokePath(c,p,'#f5d6a033',18)}
 for(let i=0;i<1800;i++){let x=r()*960,y=120+r()*420;if(x>428&&x<532||egyptObstacles.some(o=>x>=o.x-5&&x<=o.x+o.w+5&&y>=o.y-25&&y<=o.y+o.h+6))continue;let w=.4+r()*2.2;line(c,x,y,x+w,y+.25,i%2?'#fff1c64a':'#8c60352b',.65)}
 // The navigation river and its two crossings retain the exact collision bounds.
 rect(c,river.left-15,120,river.right-river.left+30,420,'#a6a877');
 rect(c,river.left,120,river.right-river.left,420,grad(c,river.left,120,river.right,540,'#387b84','#91c9bd','#376b80'));
 for(let i=0;i<190;i++){let x=447+r()*61,y=120+r()*420;line(c,x,y,Math.min(513,x+3+r()*15),y+.5,i%2?'#d8f6df65':'#27646a55',.8)}
 for(let y=130;y<530;y+=12){if(river.crossings.some(([a,b])=>y>=a-10&&y<=b+10))continue;for(let x of [438,522])for(let i=0;i<4;i++){let dx=(r()-.5)*8,h=6+r()*10;line(c,x+dx,y,x+dx+2,y-h,i%2?'#4c724b':'#9c9b60',1.2)}}
 for(const [a,b] of river.crossings){rect(c,427,a,106,b-a,'#775638');for(let y=a+2;y<b;y+=8){rect(c,429,y,102,6,grad(c,429,y,531,y,'#936d44','#dab37a','#977449'));line(c,430,y,530,y,'#f5d9a8',.8);ellipse(c,434,y+3,1,1,'#66472d');ellipse(c,526,y+3,1,1,'#66472d')}line(c,428,a,532,a,'#e0c290',2);line(c,428,b,532,b,'#6d4e34',3)}
 // Boat between crossings, away from navigable river crossing cells.
 c.save();c.translate(478,361);ellipse(c,4,5,26,6,'#17455055');poly(c,[[-28,-2],[27,-5],[16,8],[-17,8]],grad(c,0,-5,0,9,'#c09659','#66452e'),'#75543a');line(c,-2,2,-2,-46,'#87633f',2.5);poly(c,[[-1,-45],[-1,-3],[24,-9]],grad(c,-1,-45,24,-3,'#fff1cb','#ccaa72'),'#a58a61');c.restore();
 for(const [x,y,s] of [[22,292,.9],[26,490,1.1],[420,155,.85],[541,145,.9],[936,294,1],[935,502,1.05]])palm(c,x,y,s,r);
 // Surface accents: pottery and building supplies within existing building margins.
 for(const [x,y,s] of [[62,242,.85],[156,241,.65],[299,218,.75],[382,215,.6],[791,436,.85],[890,436,.8],[537,447,.65],[624,447,.7]])pottery(c,x,y,s);
 // Low horizontal stonework and worksite marks at the border, no impassable new objects.
 for(let i=0;i<6;i++){let x=40+i*22,y=510+(i%2)*4;poly(c,[[x,y],[x+16,y],[x+19,y-5],[x+3,y-5]],'#d5ac71','#947043',.65);line(c,x,y,x+16,y,'#876137')}
 }finally{c.restore()}}
function egyptBuilding(c,o){const {x,y,w,h,index:i}=o;const roof=16,base=y+h;ellipse(c,x+w*.57,base+4,w*.61,10,'#77532f44');rect(c,x,y,w,h,grad(c,x,y,x+w,base,'#f4d5a0','#bc8c55'));
 for(let yy=y+9;yy<base;yy+=9){line(c,x,yy,x+w,yy,'#94704555',.8);for(let xx=x+((yy/9|0)%2)*8;xx<x+w;xx+=18)line(c,xx,yy,xx,Math.min(base,yy+9),'#a37d4d40',.7)}
 const accents=['#a4593d','#28777e','#b89452','#3b6d84'],accent=accents[i];
 poly(c,[[x,y],[x+12,y-roof],[x+w-8,y-roof],[x+w,y]],grad(c,x,y-roof,x+w,y,'#f4d3a0','#b6925d'),'#a77a48');
 rect(c,x,y,w,6,accent);line(c,x,y+7,x+w,y+7,'#f7dda1',1.5);
 const dw=Math.min(24,w*.25),dh=Math.min(33,h-15),dx=x+(w-dw)/2,dy=base-dh;
 rect(c,dx-3,dy-3,dw+6,dh+3,'#b58651');rect(c,dx,dy,dw,dh,grad(c,dx,dy,dx+dw,dy,'#352f2d','#664b36','#302f2e'));
 for(let xx=dx+4;xx<dx+dw;xx+=5)line(c,xx,dy+2,xx,base-1,'#c9a47366',.8);
 if(i===2){for(let xx of [x+8,x+w-17]){rect(c,xx,y+12,9,h-16,grad(c,xx,0,xx+9,0,'#bc935b','#f4ddaa','#b58b51'));rect(c,xx-2,y+9,13,4,'#f3d6a4');rect(c,xx-2,base-5,13,5,'#c6a26b')}ellipse(c,x+w/2,y+13,5,4,'#fff2bc','#a87b41')}
 else for(let xx of [x+10,x+w-22]){rect(c,xx,y+14,12,11,'#5b635b');line(c,xx+6,y+14,xx+6,y+25,'#e6c393',1)}
 if(i===0){poly(c,[[x+5,y+5],[x+w-5,y+5],[x+w-1,y+17],[x+1,y+17]],accent,'#7f4a36');for(let xx=x+8;xx<x+w-4;xx+=12)line(c,xx,y+6,xx,y+16,'#e3b985',3)}
 if(i===1){for(let xx of [x+20,x+w-20]){ellipse(c,xx,y+33,5,5,null,'#326a6c',1.7);line(c,xx,y+28,xx,y+38,'#326a6c');line(c,xx-5,y+33,xx+5,y+33,'#326a6c')}}
 if(i===3){for(let j=0;j<3;j++){line(c,x+25,y+13+j*5,x+35,y+13+j*5,'#71634c',1.5)}}
}
const townPaths=[[[30,395],[178,318],[398,250],[465,334],[584,385],[795,280],[925,333]],[[100,395],[110,475],[360,450],[584,385],[787,455],[925,475]],[[235,125],[260,230],[398,250]]];
function pine(c,x,y,s,col='#30584e'){c.save();try{c.translate(x,y);c.scale(s,s);ellipse(c,7,3,29,8,'#071c2470');poly(c,[[-5,0],[-3,-78],[5,-78],[6,0]],'#534a39');for(let i=0;i<4;i++){let Y=-20-i*23,W=35-i*7;poly(c,[[-W,Y],[-W*.75,Y-8],[0,Y-44],[W*.85,Y-9],[W,Y],[W*.3,Y+6],[-W*.45,Y+3]],grad(c,-W,Y-20,W,Y,col,'#193d39','#0f302f'),'#183630',.6);line(c,0,Y-39,-W*.75,Y-3,'#b2c39727',.8)} }finally{c.restore()}}
function tower(c,x,base,w,h){let y=base-h;poly(c,[[x-w/2,base],[x-w/2,y+15],[x+w/2,y+15],[x+w/2,base]],grad(c,x-w/2,y,x+w/2,base,'#9c9a7a','#4e6864','#263f49'),'#203b45');poly(c,[[x-w*.65,y+20],[x,y-15],[x+w*.65,y+20]],grad(c,x-w*.65,y,x+w*.65,y,'#627c75','#293e53'),'#1e3345');for(let yy=y+30;yy<base-9;yy+=25){rect(c,x-6,yy,12,15,'#edce89');line(c,x,yy,x,yy+15,'#5b5647',1.4)}ellipse(c,x,y+23,4,4,'#f4d59c');}
function rock(c,x,y,s){c.save();try{c.translate(x,y);c.scale(s,s);poly(c,[[-15,0],[-11,-14],[0,-21],[13,-13],[17,0]],grad(c,-12,-20,17,0,'#81917f','#3d5a52'),'#233e3c');poly(c,[[-9,-13],[0,-21],[9,-14],[1,-10]],'#96a47b');}finally{c.restore()}}
function lantern(c,x,y){c.save();try{line(c,x,y,x,y-36,'#392f2a',3);glow(c,x,y-40,25,'#f4bc73');rect(c,x-4,y-45,8,11,'#ffe0a2');poly(c,[[x-7,y-45],[x,y-52],[x+7,y-45]],'#5e4d3c');line(c,x,y-44,x,y-35,'#9b7041',1);ellipse(c,x,y,9,3,'#192e3066')}finally{c.restore()}}
export function paintValombre(c){c.save();try{
 const r=rand(5402);rect(c,0,0,960,540,grad(c,0,0,0,540,'#14283d','#5f8179','#1e3c36'));
 glow(c,704,35,110,'#e0e7bb');ellipse(c,704,35,24,24,'#e7ead2');
 for(let i=0;i<80;i++){let x=r()*960,y=r()*100;ellipse(c,x,y,.35+r()*.65,.35+r()*.65,'#d9ece288')}
 for(let i=0;i<15;i++)pine(c,12+i*69,116+r()*12,.68+r()*.27,'#587a69');
 tower(c,585,125,48,100);tower(c,633,125,30,72);
 rect(c,0,125,960,415,grad(c,0,125,850,540,'#4c6a4b','#345343','#263d39'));
 for(let i=0;i<650;i++){let x=r()*960,y=125+r()*415;if(townPaths.some(p=>distPath(x,y,p)<32)||townBuildings.some(o=>x>o.x-10&&x<o.x+o.w+10&&y>o.y-64&&y<o.y+o.h))continue;ellipse(c,x,y,1+r()*3,.6+r()*1.4,i%2?'#9aab6b45':'#162f2b66');if(i%13===0)for(let k=0;k<3;k++)line(c,x+k,y,x+k-1,y-4-r()*3,'#7f9b6180',.7)}
 for(let p of townPaths){strokePath(c,p,'#1b363499',73);strokePath(c,p,'#8e8d70',62);strokePath(c,p,'#787f68',54)}
 // Hand-set cobbles, clipped by path distance so grass remains organic.
 for(let y=128;y<535;y+=11)for(let x=-8;x<960;x+=19){let X=x+((y/11|0)%2)*9+r()*2,Y=y+r()*2;if(!townPaths.some(p=>distPath(X,Y,p)<25))continue;let col=['#9c9a81','#777e72','#858b77','#686f62'][Math.floor(r()*4)];poly(c,[[X,Y+2],[X+15,Y],[X+17,Y+7],[X+2,Y+9]],col,'#42544d55',.65);line(c,X+2,Y+2,X+14,Y+1,'#c8c0a444',.65)}
 // The well is a ground landmark, as are the old stones of the dragon clearing.
 const wx=78,wy=411;ellipse(c,wx,wy+26,32,12,'#122c2a99');rect(c,wx-25,wy,50,24,grad(c,wx-25,wy,wx+25,wy+24,'#a1a48b','#506b60'));for(let yy=wy+7;yy<wy+24;yy+=7)line(c,wx-25,yy,wx+25,yy,'#354c4480');ellipse(c,wx,wy,28,12,'#bbc1a5','#394f48',1.5);ellipse(c,wx,wy,21,8,'#234c4b');ellipse(c,wx,wy-1,15,4,'#65aaa070');glow(c,wx,wy,30,'#8be2ac');
 for(let i=0;i<5;i++){let x=730+i*27,y=402-Math.sin(i/4*Math.PI)*21;rock(c,x,y+14,.85);ellipse(c,x,y-1,2.4,2.4,'#a9efb5');glow(c,x,y-1,15,'#90dca0')}
 for(const [x,y] of [[225,290],[342,278],[466,370],[674,395],[858,356],[170,452]])lantern(c,x,y);
 for(let [x,y,s] of [[17,257,.8],[18,488,1.1],[938,286,.85],[939,497,1.05]])pine(c,x,y,s);
 for(let i=0;i<9;i++){let x=10+i*13,y=520+(i%2)*7;rock(c,x,y,.4+r()*.2)}
 for(let i=0;i<12;i++){let x=850+i*8,y=518+(i%3)*3;ellipse(c,x,y,3,1.5,'#aa8bc2');line(c,x,y,x,y-4,'#8fa76b',1.1)}
 }finally{c.restore()}}
function medievalHouse(c,o){let {x,y,w,h,index:i}=o,base=y+h,roof=y-57;const colors=[['#c4ad82','#78674d','#9e654d'],['#b4a08b','#696d66','#596e75'],['#b3b39a','#526f66','#537b73'],['#9b9e77','#4e6f4f','#52735c']][i];
 ellipse(c,x+w*.55,base+4,w*.58,14,'#0c262755');rect(c,x,y,w,h,grad(c,x,y,x+w,base,colors[0],colors[1]));for(let yy=y+11;yy<base;yy+=13){line(c,x,yy,x+w,yy,'#394d4533',.8);for(let xx=x+((yy/13|0)%2)*13;xx<x+w;xx+=27)line(c,xx,yy,xx,Math.min(base,yy+13),'#394d4533',.65)}
 // Different roof silhouettes: shop gable, forge chimney, alchemist spire, woodland hall.
 let peak=x+w*.47,top=i===2?roof-3:roof+7;
 poly(c,[[x,y+3],[peak,top],[x+w,y+3]],grad(c,x,top,x+w,y,colors[2],'#263a43'),'#253c41',1.5);
 c.save();c.beginPath();c.moveTo(x,y+3);c.lineTo(peak,top);c.lineTo(x+w,y+3);c.closePath();c.clip();for(let yy=top+7;yy<y+3;yy+=8){line(c,x,yy,x+w,yy,'#bac2a74d',.8);for(let xx=x+((yy/8|0)%2)*7;xx<x+w;xx+=15)line(c,xx,yy,xx,yy+7,'#182c3855',.7)}c.restore();
 if(i===1){rect(c,x+w-35,y-55,18,40,grad(c,x+w-35,y-55,x+w-17,y-15,'#a29883','#66574a'));rect(c,x+w-38,y-57,24,5,'#bcb09a');}
 if(i===2){ellipse(c,peak,y-21,11,11,'#243b43','#d4c38e',1.5);ellipse(c,peak,y-21,7,7,'#82c4a0');line(c,peak-7,y-21,peak+7,y-21,'#304b48');line(c,peak,y-28,peak,y-14,'#304b48');}
 for(let xx of [x+4,x+w*.49,x+w-5])line(c,xx,y+7,xx,base,'#514134',5);
 line(c,x,y+9,x+w,y+9,'#4b4035',5);line(c,x,y+h*.55,x+w,y+h*.55,'#62503b',4);
 const dx=x+w*.49,dy=base-45;c.beginPath();c.moveTo(dx-17,base);c.lineTo(dx-17,dy+11);c.quadraticCurveTo(dx,dy-11,dx+17,dy+11);c.lineTo(dx+17,base);c.closePath();c.fillStyle='#253433';c.fill();c.strokeStyle='#c0aa7f';c.lineWidth=2;c.stroke();
 for(let xx of [x+w*.19,x+w*.80]){glow(c,xx,y+34,25,i===2?'#a1e9aa':'#ffc27b');rect(c,xx-11,y+23,22,25,i===2?'#9cdb9b':'#e5b970');line(c,xx,y+23,xx,y+48,'#5b5844',2);line(c,xx-11,y+35,xx+11,y+35,'#5b5844',2);line(c,xx-12,y+49,xx+12,y+49,'#c3ac7f',2)}
 rect(c,x+w*.5-45,y+4,90,16,'#263f3b');c.fillStyle='#f0d7a1';c.font='bold 10px Georgia';c.textAlign='center';c.fillText(['ÉCHOPPE','FORGE','ALCHIMIE','SYLVE'][i],x+w*.5,y+15);
 if(i===0){poly(c,[[x+7,y+57],[x+w*.37,y+57],[x+w*.40,y+68],[x+3,y+68]],'#b36e53','#58463c');for(let xx=x+10;xx<x+w*.37;xx+=10)line(c,xx,y+58,xx,y+67,'#eac99b',3)}
 if(i===1){rect(c,x+17,base-17,24,12,'#69584c');glow(c,x+29,base-20,14,'#f7b76b');ellipse(c,x+29,base-17,8,3,'#f4a66a')}
 if(i===2){for(let j=0;j<3;j++){let xx=x+w-25+j*5;rect(c,xx,base-14-j*3,3,10+j*3,'#a5e5bb');ellipse(c,xx+1.5,base-4,2.8,2,'#57a38a')}}
}
export function paintBuilding(c,o){c.save();try{if(o.kind==='pyramides')egyptBuilding(c,o);else medievalHouse(c,o)}finally{c.restore()}}
export function cacheBuildings(kind,createCanvas){return worldBuildings(kind).map(o=>{const left=8,right=8,bottom=15;const s=createCanvas();s.width=(o.w+left+right)*2;s.height=(o.h+o.top+bottom)*2;const g=s.getContext('2d');g.scale(2,2);g.translate(-o.x+left,-o.y+o.top);paintBuilding(g,o);return {...o,sprite:s,drawX:o.x-left,drawY:o.y-o.top,drawW:o.w+left+right,drawH:o.h+o.top+bottom}})}
