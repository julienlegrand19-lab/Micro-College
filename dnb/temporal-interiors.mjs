/* V0.10 interior art. All obstacles share coordinates with temporal-explore. */
import {rooms,doors} from './temporal-explore.mjs';
function rect(c,x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
function ell(c,x,y,w,h,f){c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);c.fillStyle=f;c.fill()}
function poly(c,p,f,s){c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=f;c.fill();if(s){c.strokeStyle=s;c.lineWidth=1;c.stroke()}}
function grad(c,x,y,X,Y,...v){let g=c.createLinearGradient(x,y,X,Y);v.forEach((s,i)=>g.addColorStop(i/(v.length-1),s));return g}
function line(c,x,y,X,Y,f,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=f;c.lineWidth=w;c.stroke()}
function label(c,s,x,y){c.textAlign='center';c.font='bold 14px Georgia';c.fillStyle='#ffedcc';c.fillText(s,x,y)}
function chest(c,x,y,open){rect(c,x-24,y-25,48,28,'#794f32');rect(c,x-24,y-32,48,9,'#b98b51');if(open){poly(c,[[x-24,y-32],[x+24,y-32],[x+24,y-50],[x-24,y-50]],'#976a43');rect(c,x-20,y-29,40,9,'#433121')}rect(c,x-3,y-22,6,9,'#e5c27a')}
export function drawDoors(c){for(const d of doors){let x=d.x,y=d.y;ell(c,x+3,y+5,23,7,'#493b3440');rect(c,x-18,y-39,36,39,'#91734f');rect(c,x-13,y-35,26,34,'#654c3a');for(let i=0;i<5;i++)line(c,x-12+i*5,y-34,x-12+i*5,y-2,'#b78d5b',.7);ell(c,x+7,y-16,2.4,2.4,'#e8c68a');label(c,d.name,x,y+17)}}
export function drawInterior(c,zone,state,t=0){let r=rooms[zone];if(!r)return;const secret=zone==='secret';rect(c,0,0,960,540,grad(c,0,0,0,540,'#15262d','#09181f'));rect(c,230,82,500,438,secret?'#766b56':'#b89b72');for(let row=0;row<17;row++)for(let col=0;col<14;col++){let x=233+col*35,y=90+row*25;rect(c,x,y,33,23,secret?['#81755d','#938368','#8b7b62'][(row+col)%3]:['#c4a982','#d0b48c','#baa17b'][(row+col)%3]);line(c,x+2,y+2,x+31,y+2,'#f3d9ae38')}
 rect(c,220,63,520,45,grad(c,0,63,0,108,'#d0b58a','#9b805d'));rect(c,220,82,25,438,'#876d4f');rect(c,715,82,25,438,'#80674d');rect(c,230,514,220,12,'#8e7452');rect(c,510,514,220,12,'#8e7452');
 for(let o of r.fixtures){ell(c,o.x+o.w/2,o.y+o.h+8,o.w*.56,13,'#392c284d');rect(c,o.x,o.y,o.w,o.h,grad(c,o.x,o.y,o.x+o.w,o.y+o.h,'#a37b50','#684b36'));for(let i=0;i<5;i++)line(c,o.x+5,o.y+8+i*12,o.x+o.w-5,o.y+8+i*12,'#d2a67577')}
 if(zone==='house'){rect(c,286,173,136,35,'#bba0a0');rect(c,292,177,38,28,'#eee0bc');for(let i=0;i<6;i++)line(c,332+i*14,175,332+i*14,206,'#e2c5ad');for(let i=0;i<4;i++){ell(c,550+i*28,198,10,14,'#b66f4c');ell(c,550+i*28,185,5,2,'#e7b87d')}poly(c,[[433,237],[527,237],[527,298],[433,298]],'#d9c4a1','#7f6a51');for(let i=0;i<7;i++)for(let j=0;j<4;j++)rect(c,438+i*12,243+j*12,10,10,(i+j)%2?'#6a8f83':'#b87950');poly(c,[[480,247],[515,284],[445,284]],'#e9dcb6','#715a45');if(state.mosaic){rect(c,456,104,48,26,'#302b28');label(c,'Passage',480,125)}}
 if(zone==='forge'){rect(c,560,170,120,56,'#5e5348');ell(c,620,194,41,20,'#9b5033');for(let i=0;i<5;i++){let h=12+Math.sin(t/160+i)*3;poly(c,[[600+i*9,205],[604+i*9,205-h],[609+i*9,205]],'#f6b756')}poly(c,[[451,249],[509,249],[496,258],[489,266],[489,279],[471,279],[471,266],[460,258]],'#617579','#344b50');rect(c,456,279,48,10,'#8b6541');for(let i=0;i<4;i++)line(c,295+i*26,180,310+i*26,220,'#a9b7ac',3)}
 if(secret){chest(c,480,160,state.treasure);for(let i=0;i<4;i++){let x=267+i*145;ell(c,x,118,15,12,'#d6ab6544');ell(c,x,118,4,9,'#ecc587')}}
 label(c,r.name,480,94);label(c,'↓ Sortie',480,514);
 for(let q of r.sites){if(q.id==='secret-door'&&!state.mosaic)continue;if(q.id.includes('exit'))continue;ell(c,q.x,q.y+10,5,3,'#f2d394');label(c,q.name,q.x,q.y+24)}
}
