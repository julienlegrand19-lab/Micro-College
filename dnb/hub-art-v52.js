/* V52.2 — hand-built canvas scenery for the Chronolithe. Logical coordinates remain 900 × 500. */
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
   c.fillStyle=grad(c,0,0,900,500,['#0d1c30','#3b505b','#1a2636']);c.fillRect(0,0,900,500);
   const rnd=rng(5212);
   for(let y=0;y<500;y+=29)for(let x=-32;x<900;x+=57){
    let xx=x+(Math.floor(y/29)%2)*28;const tone=['#40515c','#475961','#354752','#3b4d59'][Math.floor(rnd()*4)];
    c.fillStyle=tone;c.fillRect(xx+1,y+1,55,27);line(c,xx+2,y+2,xx+54,y+2,'#9bafb34d',.8);line(c,xx+2,y+27,xx+55,y+27,'#111f31a0',1.1);
    for(let i=0;i<6;i++){let a=xx+3+rnd()*49,b=y+3+rnd()*22;line(c,a,b,Math.min(xx+54,a+rnd()*6+1),b+.3,'#e5e3d31a',.6)}
    if(rnd()<.18)poly(c,[[xx+5,y+5],[xx+16,y+11],[xx+14,y+19],[xx+23,y+24]],null,'#182a3b70',.7);
   }
   for(const p of portals){
    c.lineCap='round';for(const [w,col] of [[60,'#0b172b80'],[51,'#ad9870'],[46,'#596573'],[40,'#283b50']])line(c,450,265,p.x,p.y,col,w);
    const dx=p.x-450,dy=p.y-265,len=Math.hypot(dx,dy),nx=-dy/len,ny=dx/len;
    for(let k=34;k<len-45;k+=23){let x=450+dx*k/len,y=265+dy*k/len;line(c,x+nx*19,y+ny*19,x-nx*19,y-ny*19,'#b5b2a139',.8)}
   }
   // Layered circular inlay: the central dais is decorative and does not change hit tests.
   for(const [rx,ry,fill,stroke,w] of [[128,86,'#13283d','#6d7980',2],[118,78,'#394d61','#d8bc86',2],[108,71,'#233c50','#a88f63',1.5],[98,63,'#354e60','#c8ae7a',2]])ell(c,450,265,rx,ry,fill,stroke,w);
   for(let i=0;i<24;i++){let a=i*TAU/24,cos=Math.cos(a),sin=Math.sin(a);line(c,450+cos*110,265+sin*73,450+cos*118,265+sin*78,'#e4cc94',1.5)}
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
 function gate(c,p,{open=false,done=false,t=0,reduced=false,index=0}={}){
  c.save();try{
   c.translate(p.x,p.y);
   ell(c,4,15,64,22,'#06122299');ell(c,0,10,57,20,'#797c7c','#2b3c50',1.5);ell(c,0,5,51,17,'#b5a68a','#e0c58f');ell(c,0,4,43,13,'#273e51');
   const ring=grad(c,-48,-65,48,20,['#596675','#e2c99b','#968775','#3a4b60']);
   ell(c,0,-22,43,54,ring,'#172a40',2);ell(c,0,-22,34,45,'#17283d','#efe0b0',1.5);
   for(let j=0;j<12;j++){let a=j*TAU/12,x=Math.cos(a)*39,y=-22+Math.sin(a)*49;poly(c,[[x,y-3],[x+3,y],[x,y+3],[x-3,y]],open?p.color:'#8b9b9f','#26394c',.7)}
   c.save();c.beginPath();c.ellipse(0,-22,31,42,0,0,TAU);c.clip();
   if(open){
    let g=c.createRadialGradient(-5,-28,1,0,-22,43);g.addColorStop(0,'#fff5dc');g.addColorStop(.22,p.color);g.addColorStop(.64,'#46617e');g.addColorStop(1,'#112742');c.fillStyle=g;c.fillRect(-34,-67,68,90);
    const phase=reduced?0:t/2100;
    for(let j=0;j<3;j++){c.beginPath();c.ellipse(0,-22,11+j*7,30-j*5,phase+j*Math.PI/3,0,TAU);c.strokeStyle='#fffae98c';c.lineWidth=1.2;c.stroke()}
    for(let j=0;j<7;j++){let a=j*TAU/7+phase*.6;ell(c,Math.cos(a)*22,-22+Math.sin(a)*32,1.3,1.3,'#fff9e1')}
   }else{
    c.fillStyle=grad(c,0,-64,0,21,['#26384c','#101e32']);c.fillRect(-34,-67,68,90);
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
