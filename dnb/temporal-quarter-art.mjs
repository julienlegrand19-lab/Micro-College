/* V0.15 — curated architectural silhouettes, original illustration primitives.
   Decorative background remains above the walkable street. */
export const quarter=[
 {x:-12,w:62,y:26,h:47,type:'home',roof:'#a45d43',wall:'#dfc49a'},
 {x:52,w:97,y:21,h:58,type:'court',roof:'#9c6549',wall:'#e4cda6'},
 {x:153,w:62,y:30,h:44,type:'tower',roof:'#ad764e',wall:'#d9c19a'},
 {x:221,w:92,y:24,h:54,type:'portico',roof:'#a36b4d',wall:'#e2ccaa'},
 {x:320,w:75,y:34,h:41,type:'home',roof:'#ad7856',wall:'#ead1ab'},
 {x:567,w:72,y:30,h:49,type:'court',roof:'#a85d44',wall:'#dec49b'},
 {x:646,w:97,y:25,h:50,type:'portico',roof:'#90634d',wall:'#e6cfa5'},
 {x:750,w:107,y:21,h:61,type:'forge',roof:'#895840',wall:'#c8ae89'},
 {x:865,w:98,y:28,h:47,type:'tower',roof:'#a96a4d',wall:'#dec7a0'}
];
export const merchandise=['fruit','cloth','bread','pottery','herbs','bronze'];
const randFor=seed=>{let n=seed>>>0;return()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296}};
function rect(c,x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
function ell(c,x,y,w,h,f){c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);c.fillStyle=f;c.fill()}
function poly(c,p,f,s){c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=f;c.fill();if(s){c.strokeStyle=s;c.lineWidth=.8;c.stroke()}}
function line(c,x,y,X,Y,f,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=f;c.lineWidth=w;c.stroke()}
function grad(c,x,y,X,Y,...v){let g=c.createLinearGradient(x,y,X,Y);v.forEach((s,i)=>g.addColorStop(i/(v.length-1),s));return g}
export function quarterArt(c){
 rect(c,0,0,960,90,grad(c,0,0,0,90,'#96c0bb','#467c87'));
 let rnd=randFor(415);for(let i=0;i<100;i++){let x=rnd()*960,y=rnd()*64;line(c,x,y,x+8+rnd()*24,y,'#bce3d744')}
 for(let a of [{x:40,y:12},{x:280,y:10},{x:690,y:8},{x:925,y:12}]){poly(c,[[a.x-14,a.y+7],[a.x+16,a.y+7],[a.x+10,a.y+12],[a.x-8,a.y+12]],'#78624c');line(c,a.x,a.y-8,a.x,a.y+7,'#785d43');poly(c,[[a.x,a.y-7],[a.x+11,a.y+5],[a.x,a.y+5]],'#f1dfb8')}
 for(let b of quarter){let {x,y,w,h,type,wall,roof}=b,side=10;
  poly(c,[[x,y+h],[x+w,y+h],[x+w+18,y+h+10],[x+15,y+h+10]],'#594b363a');
  rect(c,x,y,w,h,grad(c,x,y,x+w,y+h,wall,'#ba9b75'));poly(c,[[x+w,y],[x+w+side,y-7],[x+w+side,y+h-7],[x+w,y+h]],'#947858');
  for(let i=0;i<22;i++){let xx=x+3+rnd()*(w-6),yy=y+5+rnd()*(h-9);line(c,xx,yy,xx+3+rnd()*5,yy,'#987d5d30')}
  if(type==='tower'){rect(c,x+3,y-17,w-7,17,wall);rect(c,x-3,y-19,w+6,5,'#b89c75');for(let i=0;i<4;i++)rect(c,x+5+i*(w-13)/3,y-24,8,7,'#d7c09a');rect(c,x+w*.42,y-10,9,10,'#5d655b')}
  else if(type==='court'){poly(c,[[x-3,y],[x+7,y-14],[x+w+7,y-14],[x+w+12,y],[x+w-2,y+2]],roof);rect(c,x+16,y-8,w-31,8,'#695c49');for(let i=0;i<w;i+=7)line(c,x+i,y,x+i+5,y-12,'#e1aa7b70')}
  else {let peak=x+w*.42;poly(c,[[x-5,y],[peak,y-19],[x+w+4,y],[x+w+12,y-7],[peak+10,y-26]],'#8b523b');poly(c,[[x-5,y],[peak,y-19],[x+w+4,y]],roof,'#79543f');for(let i=0;i<9;i++)line(c,x+i*w/8,y-1,peak+(i-4)*1.5,y-16,'#e2a57780');}
  for(let k=0;k<4;k++){let yy=y+9+k*9;if(yy<y+h-7){line(c,x+2,yy,x+w-2,yy,'#7c5c402c',.65);for(let xx=x+8+(k%2)*8;xx<x+w-5;xx+=17)line(c,xx,yy,xx,Math.min(yy+9,y+h-7),'#7c5c4020',.6)}}rect(c,x+3,y+h-7,w-5,6,'#a88e6b');line(c,x+3,y+h-7,x+w-2,y+h-7,'#f1d8ae');
  if(type==='portico'){rect(c,x+9,y+8,w-18,h-17,'#7c715b');for(let j=0;j<4;j++){let xx=x+9+j*(w-24)/3;rect(c,xx,y+4,7,h-8,grad(c,xx,y,xx+7,y,'#a89370','#f0dfb8','#b6a07c'));rect(c,xx-2,y+3,11,4,'#e7d4a9')}}
  else {let door=x+w*.45;rect(c,door-8,y+h-29,16,27,'#695442');for(let j=0;j<4;j++)line(c,door-6+j*4,y+h-27,door-6+j*4,y+h-3,'#b48961',.8);ell(c,door+4,y+h-15,1.6,1.6,'#e5bf80');for(let xx of [x+8,x+w-20]){rect(c,xx-2,y+8,16,17,'#b49670');rect(c,xx,y+10,12,13,'#506b6a');rect(c,xx-3,y+23,18,3,'#e1c49b');line(c,xx+6,y+10,xx+6,y+23,'#d9c19a');line(c,xx,y+17,xx+12,y+17,'#d9c19a')}}
  if(type==='court'||type==='portico'){line(c,x+3,y+3,x+w-3,y+3,'#f1dab280',1.2);for(let xx=x+6;xx<x+w-5;xx+=9)rect(c,xx,y+4,3,3,'#b28b60')}if(type==='forge'){rect(c,x+w-24,y-19,13,22,'#977854');rect(c,x+w-26,y-21,17,4,'#b8a382');}
 }
}
export function goodsArt(c,x,y,kind,seed){let rnd=randFor(seed);if(kind==='cloth'){for(let j=0;j<3;j++){rect(c,x-11+j*7,y-5+j*2,9,9,['#b85c50','#6c9290','#d3ad60'][j]);line(c,x-10+j*7,y-3+j*2,x-4+j*7,y-3+j*2,'#f4dfae',1.2)}}else if(kind==='pottery'){for(let j=0;j<2;j++){let xx=x-5+j*11;ell(c,xx,y-1,5,7,'#b8784e');ell(c,xx,y-7,3,1.5,'#ebc090');line(c,xx-4,y,xx+4,y,'#694633',1)}}else if(kind==='bread'){for(let j=0;j<3;j++){let xx=x-7+j*7;ell(c,xx,y-1,5,3.8,'#d8a05b');line(c,xx-2,y-2,xx+1,y,'#f2ce89')}}else if(kind==='bronze'){for(let j=0;j<3;j++){let xx=x-8+j*8;poly(c,[[xx-3,y+3],[xx+4,y+3],[xx+3,y-3],[xx-2,y-3]],'#b38c54','#705133');line(c,xx-2,y-2,xx+3,y-2,'#f0ca82')}}else{for(let k=0;k<8;k++){let a=rnd()*Math.PI*2,rr=rnd()*7,px=x+Math.cos(a)*rr,py=y+Math.sin(a)*rr*.5;ell(c,px,py,3.3,3,kind==='herbs'?['#638650','#9da661'][k%2]:['#b95d37','#e0ad4a'][k%2]);ell(c,px-1,py-1,1,1,'#eedca188')}}}
