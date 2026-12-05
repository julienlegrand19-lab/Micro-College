/* V54.2 — the observatory of time, mosaic floor and destination portal visions. Logical coordinates remain 900 × 500. */
(function(root){
 const TAU=Math.PI*2;
 function poly(c,points,fill,stroke,width=1){c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}}
 function ell(c,x,y,rx,ry,fill,stroke,w=1){c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke()}}
 function line(c,x,y,X,Y,stroke,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=stroke;c.lineWidth=w;c.stroke()}
 function grad(c,x,y,X,Y,colors){const g=c.createLinearGradient(x,y,X,Y);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
 function glow(c,x,y,r,color){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color+'65');g.addColorStop(1,color+'00');return g}
 function rng(seed){return()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)}
 function background(c,portals){
  c.save();try{
   c.fillStyle=grad(c,0,0,900,500,['#0d2038','#2b495d','#172a42']);c.fillRect(0,0,900,500);
   const rnd=rng(5402);
   // Radial stone mosaic; a completely different architectural ground plan.
   for(let j=0;j<13;j++){const outer=42+j*37,inner=Math.max(0,outer-36),sectors=12+j*4;
    for(let i=0;i<sectors;i++){
     const a=i*TAU/sectors+(j%2)*TAU/sectors/2,b=(i+1)*TAU/sectors+(j%2)*TAU/sectors/2;
     const P=(r,t)=>[450+Math.cos(t)*r,265+Math.sin(t)*r*.69];
     const pts=[P(inner,a),P(outer,a),P(outer,(a+b)/2),P(outer,b),P(inner,b),P(inner,(a+b)/2)];
     const tone=['#2f495b','#385265','#41596a','#293f54'][Math.floor(rnd()*4)];
     poly(c,pts,tone,'#14283d',.9);
     const v=P(outer-3,(a+b)/2),u=P(outer-3,a+.02);line(c,u[0],u[1],v[0],v[1],'#a9b5b550',.65);
    }
   }
   for(const [rx,ry] of [[204,141],[267,184],[338,233],[412,284]]){ell(c,450,265,rx,ry,null,'#14273e',6);ell(c,450,265,rx,ry,null,'#c6ad7e88',2);ell(c,450,265,rx-5,ry-3,null,'#d7c29933',1)}
   // Colonnade and deep blue star chambers above the outer edge.
   c.fillStyle=grad(c,0,0,0,76,['#091427','#1b334d','#59616a']);c.fillRect(0,0,900,76);
   for(let x=0;x<900;x+=90){c.fillStyle='#182b43';c.fillRect(x+8,4,70,62);ell(c,x+43,29,30,27,'#0e2038','#b9ac8266',1.2);
    for(let k=0;k<8;k++){let X=x+19+(k*29)%50,Y=10+(k*17)%40;ell(c,X,Y,.8,.8,'#d3e6ee99')}
    c.fillStyle=grad(c,x,0,x+12,0,['#334654','#c6bd9f','#625c5b']);c.fillRect(x,0,12,76);c.fillStyle='#c9b991';c.fillRect(x-2,70,16,5);
   }
   line(c,0,76,900,76,'#d1b988',2);
   for(const p of portals){
    c.lineCap='round';for(const [w,col] of [[60,'#0b172b80'],[51,'#ad9870'],[46,'#596573'],[40,'#283b50']])line(c,450,265,p.x,p.y,col,w);
    const dx=p.x-450,dy=p.y-265,len=Math.hypot(dx,dy),nx=-dy/len,ny=dx/len;
    for(let k=34;k<len-45;k+=23){let x=450+dx*k/len,y=265+dy*k/len;line(c,x+nx*19,y+ny*19,x-nx*19,y-ny*19,'#b5b2a139',.8)}
   }
   // Layered circular inlay: the central dais is decorative and does not change hit tests.
   for(const [rx,ry,fill,stroke,w] of [[128,86,'#13283d','#6d7980',2],[118,78,'#394d61','#d8bc86',2],[108,71,'#233c50','#a88f63',1.5],[98,63,'#354e60','#c8ae7a',2]])ell(c,450,265,rx,ry,fill,stroke,w);
   for(let i=0;i<24;i++){let a=i*TAU/24,cos=Math.cos(a),sin=Math.sin(a);line(c,450+cos*110,265+sin*73,450+cos*118,265+sin*78,'#e4cc94',1.5)}
   // Compass rose and engraved geometrical constellations, away from the destination hit zones.
   for(let i=0;i<12;i++){let a=i*TAU/12;const p=(r,t)=>[450+Math.cos(t)*r,265+Math.sin(t)*r*.65];poly(c,[p(96,a),p(45,a+.15),p(21,a),p(45,a-.15)],i%3===0?'#d7bc84aa':'#70929caa','#d6c18a66',.7)}
   for(let i=0;i<6;i++){let a=(i+.5)*TAU/6,x=450+Math.cos(a)*188,y=265+Math.sin(a)*130;ell(c,x,y,18,12,'#233c52','#c9ad7977');poly(c,[[x,y-8],[x+10,y],[x,y+8],[x-10,y]],null,'#b4d2d277');line(c,x-10,y,x+10,y,'#b4d2d244')}
   // Relief columns along outer edge, no added obstacles.
   for(const x of [38,862])for(const y of [65,245,445]){
    ell(c,x+8,y+7,27,10,'#081426a0');poly(c,[[x-22,y-5],[x+22,y-5],[x+17,y+5],[x-17,y+5]],'#7d7e78','#243449');
    c.fillStyle=grad(c,x-13,y,x+13,y,['#6d7476','#d4c7a6','#a29b83','#3c4c58']);c.fillRect(x-13,y-52,26,47);
    for(let k=-8;k<=8;k+=4)line(c,x+k,y-49,x+k,y-8,'#273b4d44',.8);
    c.fillStyle='#b8ae8e';c.fillRect(x-18,y-58,36,7);c.fillStyle='#d5c39c';c.fillRect(x-20,y-61,40,4);
    ell(c,x,y-64,11,6,'#ffe0a2');ell(c,x,y-64,39,39,glow(c,x,y-64,39,'#ffcb78'));
   }
   const v=c.createRadialGradient(450,265,160,450,265,525);v.addColorStop(0,'#08142600');v.addColorStop(1,'#08142699');c.fillStyle=v;c.fillRect(0,0,900,500);
  }finally{c.restore()}
 }
 function vision(c,index,color){
  // miniature destination illustrations, clipped by the portal aperture.
  c.fillStyle=grad(c,0,-65,0,23,['#253e60',color,'#172d44']);c.fillRect(-34,-67,68,90);
  ell(c,13,-48,8,8,'#fff2c2aa');
  if(index===0||index===5){
   // Crotone's coastal temple / Euclid's marble geometry school.
   c.fillStyle=index===0?'#376e87':'#65719a';c.fillRect(-34,-16,68,34);
   poly(c,[[-28,-16],[0,-39],[28,-16]],'#f1d8a8','#a08f70');
   c.fillStyle='#927a5e';c.fillRect(-25,-15,50,27);
   for(let x=-22;x<26;x+=11){c.fillStyle=grad(c,x,0,x+6,0,['#ae9977','#fff0c8','#b7a481']);c.fillRect(x,-15,6,26)}
   c.fillStyle='#dfc79c';c.fillRect(-28,12,56,4);
   if(index===5)poly(c,[[-9,7],[-9,-9],[11,7]],null,'#b7edee',1.2);
  }else if(index===1){
   c.fillStyle='#d5aa74';c.fillRect(-34,-12,68,35);
   for(let [x,y,w,h] of [[-13,6,37,44],[17,9,27,30]]){poly(c,[[x-w/2,y],[x,y-h],[x+3,y]],'#f4d8a1');poly(c,[[x,y-h],[x+w/2,y],[x+3,y]],'#ae8151')}
   c.fillStyle='#478b99';c.fillRect(-34,13,68,9);
  }else if(index===2){
   c.fillStyle='#1d455e';c.fillRect(-34,-11,68,34);
   for(let [x,w,h] of [[-23,15,28],[3,15,45],[20,12,21]]){c.fillStyle='#e2d2b1';c.fillRect(x,17-h,w,h);for(let y=21-h;y<12;y+=9){c.fillStyle='#4b6273';c.fillRect(x+4,y,5,5)}}
   ell(c,10,-31,5,5,'#fff1c0');
  }else if(index===3){
   c.fillStyle='#bd9678';c.fillRect(-34,-12,68,34);
   for(let x of [-22,0,22]){c.fillStyle='#e7c39a';c.fillRect(x-9,-14,18,31);ell(c,x,-15,11,8,'#50a1a1','#c4bb85');c.fillStyle='#3d5662';c.fillRect(x-3,0,6,16)}
   for(let y=-7;y<18;y+=7)for(let x=-30;x<32;x+=8)poly(c,[[x,y-2],[x+2,y],[x,y+2],[x-2,y]],'#f4d6a177');
  }else{
   c.fillStyle='#7fa18a';c.fillRect(-34,-9,68,31);
   for(let [x,h] of [[-24,24],[-3,39],[17,26]]){c.fillStyle='#e3d1a9';c.fillRect(x,15-h,17,h);for(let y=20-h;y<11;y+=9){c.fillStyle='#617b78';c.fillRect(x+3,y,4,5);c.fillRect(x+10,y,4,5)}poly(c,[[x-2,15-h],[x+8,5-h],[x+19,15-h]],'#b27458')}
  }
  c.fillStyle='#d9edfa12';c.fillRect(-34,-67,68,90);
 }
 function gate(c,p,{open=false,done=false,t=0,reduced=false,index=0}={}){
  c.save();try{
   c.translate(p.x,p.y);
   ell(c,4,15,64,22,'#06122299');ell(c,0,10,57,20,'#797c7c','#2b3c50',1.5);ell(c,0,5,51,17,'#b5a68a','#e0c58f');ell(c,0,4,43,13,'#273e51');
   // Portal pediment and side supports within the established gate silhouette.
   poly(c,[[-47,-51],[-31,-76],[0,-86],[31,-76],[47,-51]],grad(c,-45,-84,45,-48,['#8c9295','#e7d0a0','#64717c']),'#203449',1.4);
   for(let x of [-43,37]){c.fillStyle=grad(c,x,0,x+6,0,['#647680','#dfc99e','#6e777b']);c.fillRect(x,-47,6,62)}
   const ring=grad(c,-48,-65,48,20,['#596675','#e2c99b','#968775','#3a4b60']);
   ell(c,0,-22,43,54,ring,'#172a40',2);ell(c,0,-22,34,45,'#17283d','#efe0b0',1.5);
   for(let j=0;j<12;j++){let a=j*TAU/12,x=Math.cos(a)*39,y=-22+Math.sin(a)*49;poly(c,[[x,y-3],[x+3,y],[x,y+3],[x-3,y]],open?p.color:'#8b9b9f','#26394c',.7)}
   c.save();c.beginPath();c.ellipse(0,-22,31,42,0,0,TAU);c.clip();
   if(open){
    vision(c,index,p.color);let g=c.createRadialGradient(-5,-28,1,0,-22,43);g.addColorStop(0,'#fff5dc00');g.addColorStop(.65,p.color+'10');g.addColorStop(1,'#112742b0');c.fillStyle=g;c.fillRect(-34,-67,68,90);
    const phase=reduced?0:t/2100;
    for(let j=0;j<3;j++){c.beginPath();c.ellipse(0,-22,11+j*7,30-j*5,phase+j*Math.PI/3,0,TAU);c.strokeStyle='#fffae94a';c.lineWidth=.85;c.stroke()}
    for(let j=0;j<7;j++){let a=j*TAU/7+phase*.6;ell(c,Math.cos(a)*22,-22+Math.sin(a)*32,1.3,1.3,'#fff9e1')}
   }else{
    vision(c,index,p.color);c.fillStyle='#101e32b8';c.fillRect(-34,-67,68,90);
    for(let k=-22;k<=22;k+=11)line(c,k,-65,k,21,'#8e9da14a',1);
    poly(c,[[0,-42],[14,-22],[0,-2],[-14,-22]],'#23364d','#8399a2',1.5);
    c.strokeStyle='#a5b4bb';c.lineWidth=2;c.beginPath();c.arc(0,-27,4,Math.PI,0);c.stroke();c.fillStyle='#a5b4bb';c.fillRect(-5,-27,10,9);
   }
   c.restore();
   if(done){ell(c,36,-66,12,12,'#233e37','#b8e3b4',1.5);line(c,30,-66,34,-62,'#d7f4bf',2);line(c,34,-62,42,-71,'#d7f4bf',2)}
   // Nameplate is always outside the opening and independent of animation.
   c.fillStyle='#101e30e8';c.fillRect(-76,24,152,34);c.strokeStyle=done?'#a1cfac88':open?'#d8be8b88':'#8195a288';c.lineWidth=1;c.strokeRect(-76,24,152,34);
   c.textAlign='center';c.font='bold 15px Georgia';c.fillStyle='#fff0d6';c.fillText(p.name,0,38);c.font='11px system-ui';c.fillStyle=done?'#c3efba':open?'#f7d8a1':'#c3d1db';c.fillText(done?'Fragment acquis':open?'Ouvert':'Verrouillé',0,51);
  }finally{c.restore()}
 }
 root.RPMHubArt52=Object.freeze({background,gate});
})(globalThis);
