/* Crotone V1.7: original procedural art, no film sprites or Studio Core import. */
export function marketStall(c,x,index,t=0,reduced=false){
 const blue=index!==0, y=212, sway=reduced?0:Math.sin(t/850+index)*1.5;
 const path=(p,fill,stroke=null,w=1)=>{c.beginPath();p.forEach(([a,b],i)=>i?c.lineTo(a,b):c.moveTo(a,b));c.closePath();c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke();}};
 const rect=(a,b,w,h,col)=>{c.fillStyle=col;c.fillRect(a,b,w,h)};
 const el=(a,b,rx,ry,col)=>{c.beginPath();c.ellipse(a,b,rx,ry,0,0,Math.PI*2);c.fillStyle=col;c.fill()};
 const line=(a,b,d,e,col,w=1)=>{c.beginPath();c.moveTo(a,b);c.lineTo(d,e);c.strokeStyle=col;c.lineWidth=w;c.stroke()};
 const grad=(a,b,d,e,...colors)=>{const g=c.createLinearGradient(a,b,d,e);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g};
 c.save();c.translate(x,0);
 el(10,305,94,12,'#42362e38');path([[-72,213],[72,213],[100,294],[-32,294]],'#54432b18');
 for(const a of [-69,65]){rect(a,192,6,112,grad(a,0,a+6,0,'#604633','#c6a073','#795334'));line(a+2,208,a+2,300,'#ebc98c55',.7);}
 rect(-72,264,144,13,grad(0,264,0,277,'#cda877','#805639','#593e30'));
 rect(-61,277,8,26,'#896345');rect(53,277,8,26,'#735039');
 path([[-64,277],[64,277],[60,291],[-60,291]],'#a5815f','#6c503b');
 for(let i=0;i<5;i++)line(-55,279+i*2,55,279+i*2,'#d7b58b44',.6);
 // Curved cloth awning, individual folds and shaded hanging scallops.
 const a=blue?'#416a72':'#a34f3c',b=blue?'#88afb0':'#dd9470';
 for(let i=0;i<8;i++){const l=-82+i*20.5,r=l+20.5,top=-63+i*15.75,topR=top+15.75;
 c.beginPath();c.moveTo(top,178);c.quadraticCurveTo(top+2,194,l,y+sway);c.lineTo(r,y+sway);c.quadraticCurveTo(topR+2,194,topR,178);c.closePath();c.fillStyle=grad(0,178,0,y,i%2?'#f7e3b1':b,i%2?'#d6b87f':a);c.fill();c.strokeStyle='#70543c45';c.lineWidth=.6;c.stroke();
 c.beginPath();c.moveTo(l,y+sway);c.lineTo(r,y+sway);c.lineTo(r,y+7+sway);c.quadraticCurveTo((l+r)/2,y+16+sway,l,y+7+sway);c.closePath();c.fillStyle=i%2?'#d9b77d':a;c.fill();
 line(l+2,y+sway+1,r-2,y+sway+1,'#f9dfab65',.8);}
 line(-63,178,63,178,'#694e39',2);
 function jar(px,py,k,tone){c.save();c.translate(px,py);c.scale(k,k);el(2,0,11,3,'#55413055');c.beginPath();c.moveTo(-4,-29);c.lineTo(-4,-22);c.bezierCurveTo(-20,-19,-12,1,0,0);c.bezierCurveTo(13,1,17,-20,4,-22);c.lineTo(4,-29);c.closePath();c.fillStyle=grad(-13,0,13,0,'#805039',tone,'#8c5037');c.fill();c.strokeStyle='#6b4634';c.lineWidth=.7;c.stroke();el(0,-29,5.7,2.4,'#613c2b');el(0,-30,3.8,1.3,'#d3a779');line(-9,-12,9,-12,'#77452e',1.8);line(-8,-9,8,-9,'#e7c291',.9);line(-6,-19,-9,-14,'#f2cfa0',1);c.restore();}
 if(!blue){for(let i=0;i<5;i++)jar(-53+i*26,264,.7+(i%3)*.14,['#d6a36a','#b9784a','#c98e60'][i%3]);}
 else{for(let i=0;i<6;i++){const px=-53+i*21;el(px,263,10,5,'#8a6038');el(px,260,10,6,grad(px,254,px,267,'#eac88c','#bb8848'));for(let j=0;j<3;j++)line(px-5+j*4,257,px-2+j*4,260,'#f3d9a1',.8);}}
 rect(-80,294,27,12,'#896748');rect(-78,295,23,3,'#c4a174');for(let i=0;i<3;i++)line(-78,299+i*2,-56,299+i*2,'#604832',.6);
 c.restore();
}
export function actorGround(c,x,y,scale=1){
 c.save();c.translate(x,y);c.scale(scale,scale);
 const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'#342b2580');g.addColorStop(.55,'#46392d43');g.addColorStop(1,'#46392d00');
 c.save();c.scale(34,7);c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore();
 c.transform(1,0,-.8,1,0,0);c.fillStyle='#4b3d2c19';c.beginPath();c.ellipse(17,4,43,4,0,0,Math.PI*2);c.fill();c.restore();
}
export function sceneLight(c,w,h,camera,t,reduced=false){
 c.save();
 const glow=c.createRadialGradient(w*.76,35,15,w*.76,35,w*.75);
 glow.addColorStop(0,'#ffecb326');glow.addColorStop(.6,'#ffe0a20b');glow.addColorStop(1,'#ffe0a200');c.fillStyle=glow;c.fillRect(0,0,w,h);
 const edge=c.createLinearGradient(0,0,w,0);edge.addColorStop(0,'#233c472b');edge.addColorStop(.12,'#233c4700');edge.addColorStop(.88,'#233c4700');edge.addColorStop(1,'#233c472b');c.fillStyle=edge;c.fillRect(0,0,w,h);
 // Soft frame, not an opaque foreground; UI and interaction markers are drawn afterwards.
 const bottom=c.createLinearGradient(0,h-50,0,h);bottom.addColorStop(0,'#302d2b00');bottom.addColorStop(1,'#302d2b36');c.fillStyle=bottom;c.fillRect(0,h-50,w,50);c.restore();
}
