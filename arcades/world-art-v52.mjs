/* RPM V52.4 — decorative world-specific layers, independent of the maths and navigation. */
const TAU=Math.PI*2;
const rand=seed=>()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
export const themes=Object.freeze({
 signes:{seed:5241,accent:'#e5b46d',dark:'#442737',title:'LES CRISTAUX DE LA FAILLE',symbols:['−','+','±']},
 pythagore:{seed:5242,accent:'#f2ce90',dark:'#54453c',title:'LE SANCTUAIRE DES BÂTISSEURS',symbols:['triangle','beam','arch']},
 thales:{seed:5243,accent:'#86d9db',dark:'#264d59',title:'L’OBSERVATOIRE DES PROPORTIONS',symbols:['ruler','scope','parallel']},
 decimaux:{seed:5244,accent:'#9dddfb',dark:'#182d50',title:'SECTEUR DE NAVIGATION ORBITALE',symbols:['signal','asteroid','station']},
 fractions:{seed:5245,accent:'#f5ca74',dark:'#294f4c',title:'L’ARCHIPEL DES MARÉES',symbols:['anchor','crate','compass']},
 scratch:{seed:5246,accent:'#edacff',dark:'#362943',title:'BASE DE MAINTENANCE • CODE ROUGE',symbols:['chip','route','terminal']}
});
function rect(c,x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
function line(c,x,y,X,Y,f,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=f;c.lineWidth=w;c.stroke()}
function path(c,pts,fill,stroke,w=1,closed=true){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));if(closed)c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke()}}
function ellipse(c,x,y,rx,ry,f,s,w=1){c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke()}}
function glow(c,x,y,r,color){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color+'65');g.addColorStop(1,color+'00');ellipse(c,x,y,r,r,g)}
function grade(c,x,y,X,Y,...colors){let g=c.createLinearGradient(x,y,X,Y);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
function gem(c,x,y,s,col){c.save();try{c.translate(x,y);c.scale(s,s);ellipse(c,0,4,10,3,'#10192666');path(c,[[0,-22],[9,-7],[6,0],[-7,0],[-10,-7]],col+'55',col+'a0');path(c,[[0,-22],[0,-3],[-10,-7]],col+'99');path(c,[[0,-22],[9,-7],[0,-3]],col+'33');line(c,0,-3,6,0,col+'a0',.7)}finally{c.restore()}}
function glyph(c,kind,a){let col=a;c.lineCap='round';c.lineJoin='round';
 if(['−','+','±'].includes(kind)){line(c,-8,-1,8,-1,col,2);if(kind!=='−')line(c,0,-8,0,6,col,2);if(kind==='±')line(c,-8,8,8,8,col,2);return;}
 const paths={
 triangle:[[[-10,7],[-10,-8],[11,7],[-10,7]],[[-10,2],[-5,2],[-5,7]]],
 beam:[[[-10,8],[10,-8]],[[-10,3],[-5,8]],[[5,-8],[10,-3]]],
 arch:[[[-9,9],[-9,-2],[-6,-7],[0,-10],[6,-7],[9,-2],[9,9]]],
 ruler:[[[-10,-6],[10,-6],[10,6],[-10,6],[-10,-6]],[[-5,-6],[-5,0]],[[0,-6],[0,2]],[[5,-6],[5,0]]],
 scope:[[[-10,5],[5,-7],[10,-3],[-5,9],[-10,5]],[[0,2],[0,9]],[[0,9],[-5,11]],[[0,9],[5,11]]],
 parallel:[[[-10,-8],[10,1]],[[-10,-1],[10,8]]],
 signal:[[[0,-2],[0,9]],[[-7,9],[7,9]],[[-5,-4],[0,-9],[5,-4]],[[-10,-1],[0,-13],[10,-1]]],
 asteroid:[[[-10,-2],[-3,-10],[6,-7],[10,3],[2,9],[-7,6],[-10,-2]]],
 station:[[[-11,-5],[11,-5],[11,5],[-11,5],[-11,-5]],[[-4,-9],[-4,9]],[[4,-9],[4,9]],[[0,-9],[0,9]]],
 anchor:[[[0,-10],[0,8]],[[-5,-3],[5,-3]],[[-10,1],[-8,6],[0,9],[8,6],[10,1]]],
 crate:[[[-10,-8],[10,-8],[10,8],[-10,8],[-10,-8]],[[-10,-8],[10,8]],[[10,-8],[-10,8]]],
 compass:[[[0,-10],[6,4],[0,1],[-6,-4],[0,-10]],[[0,1],[0,10]]],
 chip:[[[-7,-7],[7,-7],[7,7],[-7,7],[-7,-7]],[[-11,-4],[-7,-4]],[[7,-4],[11,-4]],[[-11,4],[-7,4]],[[7,4],[11,4]],[[0,-11],[0,-7]],[[0,7],[0,11]]],
 route:[[[-10,8],[-10,-5],[1,-5],[1,5],[10,5]],[[6,1],[10,5],[6,9]]],
 terminal:[[[-10,-8],[10,-8],[10,8],[-10,8],[-10,-8]],[[-6,-3],[-1,0],[-6,3]],[[2,4],[7,4]]]
 };for(const p of paths[kind]||[])path(c,p,null,col,1.8,false)
}
export function paintWorld(c,id,positions){
 const p=themes[id];if(!p)throw new RangeError('unknown expedition');const r=rand(p.seed);
 c.save();try{
  // Restrained decorative scenery in the upper and outer margins.
  if(id==='signes'){
   for(let i=0;i<10;i++){let x=i%2?913+(i%3)*9:15+(i%3)*10,y=185+(i*47)%252;gem(c,x,y,.65+r()*.4,i%2?'#abccfb':'#ffb36b')}
   for(let i=0;i<7;i++){let x=40+i*137,y=90+(i%3)*7;path(c,[[x,y],[x+10,y-9],[x+20,y]],null,'#f3bd7e44',1,false)}
  }else if(id==='pythagore'){
   for(let x of [18,942])for(let y of [195,320,442]){
    ellipse(c,x,y+5,16,6,'#332b2b55');rect(c,x-9,y-42,18,42,grade(c,x-9,y,x+9,y,'#8e7960','#eed7a9','#a58b68'));
    for(let k=-5;k<=5;k+=5)line(c,x+k,y-39,x+k,y-3,'#594c423b',.8);rect(c,x-12,y-46,24,5,'#dfc99e');rect(c,x-12,y-3,24,5,'#b99f74')
   }
  }else if(id==='thales'){
   // Brass astronomical dial and graduation marks, purely scenery.
   c.save();c.translate(65,99);ellipse(c,0,0,32,32,'#18394eaa','#c9e6d3aa',1.5);ellipse(c,0,0,25,25,null,'#d7e7c980');
   for(let i=0;i<24;i++){let a=i*TAU/24;line(c,25*Math.cos(a),25*Math.sin(a),30*Math.cos(a),30*Math.sin(a),p.accent+'88',.8)}
   line(c,-24,14,24,-14,'#f2dfb6',1.8);ellipse(c,0,0,3,3,'#e5e3bf');c.restore()
  }else if(id==='decimaux'){
   for(let i=0;i<65;i++){let x=r()*960,y=r()*110;ellipse(c,x,y,.45+r()*.65,.45+r()*.65,'#d9f6ff88')}
   for(let i=0;i<2;i++){c.save();c.translate(80+i*800,70+i*21);c.rotate(-.27);ellipse(c,0,0,32,12,null,'#8bd9f457',1.1);ellipse(c,0,0,43,17,null,'#8bd9f42b',.7);c.restore()}
  }else if(id==='fractions'){
   for(let i=0;i<8;i++){let x=i%2?930:28,y=175+i*38;line(c,x,y-18,x-2,y,'#d5bd79',2);for(let j=0;j<4;j++)path(c,[[x,y-8],[x+(j%2?1:-1)*8,y-17-j*3],[x+(j%2?1:-1)*5,y-7]],'#598879aa')}
   for(let i=0;i<10;i++){let x=15+r()*930,y=55+r()*65;path(c,[[x-5,y],[x,y-3],[x+5,y]],null,'#e6e9d680',.8,false)}
  }else if(id==='scratch'){
   for(let side of [0,1])for(let i=0;i<6;i++){let x=side?933:27,y=150+i*54;path(c,[[x,y],[x+(side?-13:13),y],[x+(side?-13:13),y+18]],null,'#f5b0f650',1.3,false);ellipse(c,x,y,2,2,'#eea9ec');ellipse(c,x+(side?-13:13),y+18,2,2,'#a4d8f6')}
   for(let i=0;i<8;i++)rect(c,24+i*12,32,7,3,i%3?'#a1cae090':'#f8b5ed')
  }
  // Individually themed ground seals, centred on existing mission markers.
  positions.forEach(([x,y],i)=>{
    c.save();try{c.translate(x,y+24);c.scale(1,.38);
     ellipse(c,0,4,47,47,p.dark+'88',p.accent+'44',1.5);ellipse(c,0,0,43,43,null,p.accent+'aa',1.3);
     for(let j=0;j<12;j++){const a=j*TAU/12;line(c,36*Math.cos(a),36*Math.sin(a),42*Math.cos(a),42*Math.sin(a),p.accent+'a0',1)}
    }finally{c.restore()}
    // Low profile insignia near the station, below the label.
    c.save();try{c.translate(x-41,y+43);ellipse(c,0,0,15,12,'#112035d9',p.accent+'aa',1.2);c.scale(.7,.7);glyph(c,p.symbols[i],p.accent)}finally{c.restore()}
  });
  // Cinematic corner frame, deliberately outside interactive landmarks.
  for(let [x,y,sx,sy] of [[12,12,1,1],[948,12,-1,1],[12,468,1,-1],[948,468,-1,-1]]){
   path(c,[[x,y+sy*25],[x,y],[x+sx*29,y]],null,p.accent+'9a',1.3,false);ellipse(c,x+sx*3,y+sy*3,2,2,p.accent)
  }
 }finally{c.restore()}
}
export function worldMotion(c,id,t,reduced=false){
 if(reduced||!themes[id]||!Number.isFinite(t))return;const p=themes[id];
 c.save();try{
  if(id==='signes'){
 for(let i=0;i<12;i++){let u=((t*.00013+i*.143)%1+1)%1,x=(i*47+21)%330,y=293-u*190;c.globalAlpha=Math.sin(u*Math.PI)*.55;ellipse(c,x+Math.sin(u*6+i)*11,y,1.2,1.7,'#ffc586')}
 for(let i=0;i<14;i++){let u=((t*.000065+i*.137)%1+1)%1,x=360+(i*61)%290,y=40+u*268;c.globalAlpha=Math.sin(u*Math.PI)*.42;ellipse(c,x+Math.sin(u*5+i)*12,y,.9,1.1,'#e1faff')}
 c.globalAlpha=.16+.10*Math.sin(t*.002);glow(c,797,144,46,'#d7c1ff');
}
  else if(id==='pythagore'){for(let i=0;i<9;i++){let u=((t*.00006+i*.131)%1+1)%1;c.globalAlpha=Math.sin(u*Math.PI)*.23;ellipse(c,50+i*101+u*35,130+(i*47)%200,1.3,.7,'#f8e4ae')}}
  else if(id==='thales'){for(let i=0;i<4;i++){let a=t*.00022+i*Math.PI/2;c.globalAlpha=.22;line(c,65,99,65+Math.cos(a)*23,99+Math.sin(a)*23,p.accent,.7)}}
  else if(id==='decimaux'){
 for(let i=0;i<14;i++){let u=.5+.5*Math.sin(t*.0016+i*1.7);c.globalAlpha=.15+u*.48;ellipse(c,30+(i*137)%900,14+(i*71)%108,1+u*.7,1+u*.7,'#dbf5ff')}
 for(let [x,y] of [[180,171],[493,91],[704,268],[886,268]]){let u=.5+.5*Math.sin(t*.0021+x);c.globalAlpha=.24+u*.56;glow(c,x,y,10+u*7,'#a4edff');ellipse(c,x,y,1.8,1.8,'#e1fcff')}
 c.globalAlpha=.12+.08*Math.sin(t*.0018);ellipse(c,180,171,18+3*Math.sin(t*.0018),8,null,'#a4edff',1);
}
  else if(id==='fractions'){
 for(let i=0;i<16;i++){let u=((t*.00007+i*.167)%1+1)%1;c.globalAlpha=Math.sin(u*Math.PI)*.42;let x=20+(i*137)%920,y=188+(i*29)%40;ellipse(c,x+u*12,y,5+u*14,1+u*1.6,null,'#d9f5e1',.8)}
 let u=.5+.5*Math.sin(t*.0017);c.globalAlpha=.22+.34*u;glow(c,795,138,20+u*14,'#ffe0a0');ellipse(c,795,138,2,2,'#fff0c1')
}
  else if(id==='scratch'){
 for(let i=0;i<8;i++){let u=((t*.0005+i*.14)%1+1)%1;c.globalAlpha=.16+.55*Math.sin(u*Math.PI);rect(c,24+i*12,32,7,3,i%3?'#a1cae0':'#ff94b9')}
 for(let x of [104,256]){let u=.5+.5*Math.sin(t*.0028);c.globalAlpha=.2+.55*u;glow(c,x,201,15,'#ff94b9');ellipse(c,x,201,2.1,2.1,'#ffd5d5')}
 for(let i=0;i<5;i++){let u=.5+.5*Math.sin(t*.003+i*1.6);c.globalAlpha=.2+u*.48;ellipse(c,411+i*38,160+((i*3)%7)*7,1.8,1.8,'#b4f3e8')}
 let u=.5+.5*Math.sin(t*.0016);c.globalAlpha=.15+.16*u;glow(c,795,180,49+u*8,'#d7b4ff');ellipse(c,795,180,42+u*3,42+u*3,null,'#d8c8f7',1)
}
 }finally{c.restore()}
}
