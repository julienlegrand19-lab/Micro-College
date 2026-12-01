import {solveLeg,footTarget,targetGaze} from './core.mjs';
const canvas=document.querySelector('canvas'),c=canvas.getContext('2d');
const speed=document.querySelector('#speed'),toggle=document.querySelector('#toggle'),reset=document.querySelector('#reset'),status=document.querySelector('#status'),skeleton=document.querySelector('#skeleton');
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
let running=!reduced,cycles=0,last=null,aim=[530,115],request=0;
const W=760,H=380,ground=305,stride=78,duty=.62,lift=14;
function geometry(q){
 const feet=[footTarget(q,0,stride,duty,lift),footTarget(q,.5,stride,duty,lift)];
 const center=q*stride,hips=feet.map((f,i)=>[center+(i?5:-5),ground-69+2*(1-Math.cos(q*4*Math.PI))]);
 const legs=feet.map((f,i)=>{const h=hips[i],p=[h,[h[0]+5,h[1]+38],[h[0],h[1]+76]];return solveLeg(p,[f.x+(i?5:-5),ground-f.lift]);});
 return {center,feet,hips,legs};
}
function line(a,b,col,w){c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(...a);c.lineTo(...b);c.stroke();}
function dot(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();}
function render(){
 const g=geometry(cycles),x=245,offset=g.center-x,y=g.hips[0][1],screen=p=>[p[0]-offset,p[1]];
 const sky=c.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#1c3550');sky.addColorStop(1,'#b3a17e');c.fillStyle=sky;c.fillRect(0,0,W,H);
 dot(610,72,37,'#ffe0a2');c.fillStyle='#56716e';c.beginPath();c.moveTo(0,ground);for(let i=0;i<10;i++)c.lineTo(i*90,160+(i%3)*36);c.lineTo(W,ground);c.fill();
 c.fillStyle='#344a46';c.fillRect(0,ground,W,H-ground);line([0,ground],[W,ground],'#e7d4a0',2);
 for(let i=-1;i<23;i++){const a=i*44-((offset%44+44)%44);line([a,ground+3],[a+20,ground+70],'#77918766',1);}
 c.fillStyle='#13222b66';c.beginPath();c.ellipse(x,ground+3,35,6,0,0,Math.PI*2);c.fill();
 for(let i=0;i<2;i++){const p=g.legs[i],h=screen(p.hip),k=screen(p.knee),a=screen(p.ankle);line(h,k,i?'#d9b677':'#8c735a',16);line(k,a,i?'#b18c60':'#6d6759',12);line([a[0]-5,a[1]-3],[a[0]+11,a[1]-3],'#50372e',6);if(skeleton.checked){line(h,k,'#80e5d5',2);line(k,a,'#80e5d5',2);[h,k,a].forEach(v=>dot(...v,3,'#f6dda0'));}dot(a[0],ground+9,3,g.feet[i].planted?'#b4f4aa':'#ffd18b');}
 // Original vector test puppet, not a film illustration.
 const shoulder=[x,y-61],hip=[x,y];line(shoulder,hip,'#bc965b',32);line([x-9,y-56],[x-8,y-5],'#e7c787',2);
 const swing=Math.sin(cycles*2*Math.PI)*14;line([x-12,y-55],[x-18-swing*.3,y-28],'#9c7749',12);line([x-18-swing*.3,y-28],[x-17-swing,y-12],'#c89a6a',10);line([x+12,y-55],[x+17+swing*.3,y-29],'#d2af72',12);line([x+17+swing*.3,y-29],[x+20+swing,y-13],'#e1ba8c',10);
 const eye=[x+7,y-89],gaze=targetGaze(eye,aim,0,35);dot(x,y-88,17,'#d7ad84');c.fillStyle='#594435';c.beginPath();c.arc(x-3,y-92,17,Math.PI,2*Math.PI);c.fill();dot(...eye,4,'#fff2d6');dot(eye[0]+gaze*.8,eye[1]+gaze*1.1,2,'#303943');line([x+3,y-81],[x+10,y-81],'#845a46',1.3);
 if(skeleton.checked){line(shoulder,hip,'#80e5d5',2);dot(...shoulder,4,'#f6dda0');dot(...hip,4,'#f6dda0');line(eye,aim,'#c7ffe6aa',1);}
 dot(...aim,5,'#fff0c1');
 const maxError=Math.max(...g.legs.map(l=>l.error));status.textContent='Appuis : '+g.feet.map(f=>f.planted?'au sol':'en l’air').join(' / ')+' · erreur cible : '+maxError.toFixed(3)+' px · regard : '+gaze.toFixed(2);
}
function tick(t){if(last===null)last=t;const dt=Math.min(.05,(t-last)/1000);last=t;if(running)cycles+=dt*Number(speed.value);render();if(running)request=requestAnimationFrame(tick);}
function sync(){toggle.textContent=running?'Pause':'Marcher';cancelAnimationFrame(request);last=null;if(running)request=requestAnimationFrame(tick);else render();}
toggle.addEventListener('click',()=>{running=!running;sync();});reset.addEventListener('click',()=>{cycles=0;render();});skeleton.addEventListener('change',render);
canvas.addEventListener('pointerdown',e=>{const r=canvas.getBoundingClientRect();aim=[(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height];render();});document.querySelector('#left').addEventListener('click',()=>{aim=[110,140];render();});document.querySelector('#right').addEventListener('click',()=>{aim=[650,140];render();});
sync();
