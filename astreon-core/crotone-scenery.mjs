/* Crotone V0.4 — layered procedural concept art, not original film images.
   All drawing is isolated from collisions, dialogue, scores and walking. */
const finite=n=>typeof n==='number'&&Number.isFinite(n);
const rnd=i=>{const n=Math.sin(i*78.233+4.31)*43758.5453;return n-Math.floor(n)};
export function backgroundPlacement(width,height,world,floor,anchor=.77){
 if(![width,height,world,floor,anchor].every(finite)||width<=0||height<=0||world<=0||floor<0||anchor<.1||anchor>.95)throw RangeError('invalid background calibration');
 const scale=world/width;return {x:0,y:floor-height*scale*anchor,width:world,height:height*scale,scale};
}
export function layerOffset(camera,factor){if(!finite(camera)||!finite(factor)||factor<0||factor>1)throw RangeError('invalid parallax');return camera*factor;}
function painter(c){
 const rect=(x,y,w,h,fill)=>{c.fillStyle=fill;c.fillRect(x,y,w,h)};
 const path=(p,fill,stroke=null,w=1)=>{c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke();}};
 const line=(a,b,color,w=1)=>{c.strokeStyle=color;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(...a);c.lineTo(...b);c.stroke()};
 const ellipse=(x,y,rx,ry,fill)=>{c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=fill;c.fill()};
 const grad=(x,y,X,Y,...stops)=>{const g=c.createLinearGradient(x,y,X,Y);stops.forEach((v,i)=>g.addColorStop(i/(stops.length-1),v));return g;};
 return {rect,path,line,ellipse,grad};
}
function hill(c,w,h,seed,color,base,amp){const {path}=painter(c);const pts=[[0,h]];for(let i=0;i<=Math.ceil(w/8);i++){const x=i*8,y=base-amp*(.48+.23*Math.sin(x*.009+seed)+.16*Math.sin(x*.019+seed*3)+.09*Math.sin(x*.042));pts.push([x,y]);}pts.push([w,h]);path(pts,color);}
function tree(c,x,y,scale,seed){
 const {path,ellipse,line}=painter(c);c.save();c.translate(x,y);c.scale(scale,scale);
 path([[-5,0],[-4,-39],[1,-56],[6,-37],[5,0]],'#77634c');
 for(let i=0;i<5;i++){const dx=(rnd(seed+i)-.5)*38;line([0,-24],[dx,-53-rnd(seed+i+10)*11],'#81745c',2.4);}
 for(let i=0;i<22;i++){const xx=(rnd(seed+i*3)-.5)*57,yy=-51+(rnd(seed+i*3+1)-.5)*28;ellipse(xx,yy,7+rnd(seed+i*3+2)*12,5+rnd(seed+i*7)*6,['#687d62','#798867','#536f5d','#9aa578'][i%4]);}
 c.restore();
}
function house(c,x,w,h,seed,style){
 const {rect,path,line,ellipse,grad}=painter(c),y=276-h,wall=['#dcc6a2','#e1d3b5','#d6b694','#bdb8a2'][style%4];
 rect(x+7,y+6,w+9,h,'#4e4b4530');
 rect(x,y,w,h,grad(x,y,x+w,y,'#b09d7c',wall,'#ba9b79'));
 rect(x,y,w,6,'#ebdbba');rect(x,267,w,9,'#a39278');
 for(let r=0;r<h/12;r++){const yy=y+10+r*12;line([x+2,yy],[x+w-2,yy],'#8c76542a',.6);for(let j=0;j<w/28;j++){const xx=x+((r%2)*14)+j*28;line([xx,yy],[xx,Math.min(yy+12,267)],'#8b78562c',.6);}}
 const ridge=y-22-(style%3)*7;
 if(style%3===0){path([[x-8,y],[x+w*.49,ridge],[x+w+8,y]],'#9a624d','#77503c',1);path([[x-8,y],[x+w*.49,ridge],[x+w*.49+4,ridge+8],[x+5,y]],'#c28b6a');}
 else{path([[x-6,y],[x+14,ridge],[x+w-11,ridge],[x+w+7,y]],grad(x,y,x,ridge,'#88543f','#bc8967'),'#794e3b');}
 for(let j=0;j<Math.ceil(w/13);j++){const xx=x+j*13;line([xx,y-1],[style%3===0?x+w*.49+(j-w/26)*2:xx+4,ridge+4],'#74463258',.7);}
 for(let i=0;i<Math.floor(w/35);i++){const xx=x+16+i*35,yy=y+24+(i%2)*5;rect(xx-3,yy-3,20,29,'#c7af8c');rect(xx,yy,14,23,grad(xx,yy,xx+14,yy,'#505d5b','#667571'));rect(xx,yy+11,14,1.4,'#c9b392');rect(xx+6,yy,1.3,23,'#c9b392');rect(xx-3,yy+23,20,3,'#e5d3b3');}
 const door=x+w*.54-16;rect(door-4,212,40,64,'#cbb794');rect(door,217,32,59,grad(door,217,door+32,217,'#544b40','#85684c','#50463e'));
 for(let j=1;j<5;j++)line([door+j*6,219],[door+j*6,275],'#d2ad724d',.8);ellipse(door+25,247,1.6,1.6,'#d7c092');
 for(let j=0;j<26;j++){const xx=x+5+rnd(seed+j*5)*(w-10),yy=y+9+rnd(seed+j*7+1)*(h-15);line([xx,yy],[xx+2+rnd(seed+j)*6,yy],'#f4e3bf38',.65);}
 if(style%2===0){rect(x+5,y+62,w*.37,4,'#7e694e');for(let j=0;j<5;j++)line([x+7+j*w*.075,y+46],[x+7+j*w*.075,y+62],'#796954',1.8);}
}
function temple(c,x){
 const {rect,path,line,grad}=painter(c);rect(x-18,270,262,7,'#b9a98e');rect(x-12,263,250,7,'#d3c4a8');
 rect(x,149,226,114,'#a99f8b');rect(x+5,158,216,103,grad(x,0,x+226,0,'#908a78','#7e8175'));
 for(let j=0;j<5;j++){const xx=x+7+j*51;rect(xx,155,15,108,grad(xx,0,xx+15,0,'#aba28d','#eee0bf','#c5b59a'));for(let k=1;k<5;k++)line([xx+k*2.7,161],[xx+k*2.7,258],'#b4a78c88',.55);rect(xx-4,151,23,5,'#e7d6b3');rect(xx-4,260,23,4,'#d9c9ad');}
 path([[x-12,150],[x+113,102],[x+238,150]],'#d6c39f','#ac997d');path([[x+7,146],[x+113,113],[x+219,146]],'#a59a80');rect(x-15,146,256,7,'#e9d8b8');
}

// Painted environmental storytelling, cached with the town layer.
function amphora(c,x,y,s,tone){
 const {path,ellipse,line,grad}=painter(c);c.save();c.translate(x,y);c.scale(s,s);
 ellipse(0,0,13,3,'#55433245');
 path([[-5,-31],[-5,-24],[-11,-18],[-12,-11],[-8,-3],[0,0],[8,-3],[12,-11],[11,-18],[5,-24],[5,-31]],grad(-12,0,12,0,'#80513b',tone,'#8e5940'),'#744d3a',.7);
 ellipse(0,-31,6,2,'#674735');line([-9,-15],[9,-15],'#684632',2);line([-8,-11],[8,-11],'#e1ba86',1);
 c.restore();
}
function marketDetail(c,x,y,seed){
 const {rect,path,line,ellipse,grad}=painter(c);
 for(let i=0;i<3;i++)amphora(c,x+i*25,y+(i%2)*4,.65+rnd(seed+i)*.4,['#b97d53','#c89161','#b58a62'][i]);
 rect(x+80,y-16,30,17,grad(x+80,0,x+110,0,'#796044','#bc9864','#8d6a43'));
 for(let i=0;i<4;i++)line([x+82,y-14+i*4],[x+108,y-14+i*4],'#70563b',.7);
}
function courtyard(c,x){
 const {rect,path,line,ellipse,grad}=painter(c);
 // Recessed stone teaching bench and mosaic, behind the walkable plane.
 ellipse(x+48,292,104,11,'#74634b30');
 for(let i=0;i<7;i++)rect(x-34+i*24,283,22,4,'#a99575');
 rect(x-25,253,9,29,'#9b8b73');rect(x+110,253,9,29,'#9b8b73');
 rect(x-33,248,160,8,grad(0,248,0,256,'#eee0bc','#ad9878'));
 for(let i=0;i<12;i++){const xx=x-22+i*12;path([[xx,297],[xx+5,294],[xx+10,297],[xx+5,300]],i%2?'#98694d':'#637e78');}
 for(let i=0;i<2;i++)amphora(c,x+145+i*22,285,.75,'#bf8961');
}
function banners(c,x,y,seed){
 const {path,line}=painter(c);line([x-70,y],[x+70,y+8],'#695e4a',1);
 for(let i=0;i<6;i++){const xx=x-63+i*23,yy=y+i*1.3;path([[xx,yy],[xx+16,yy+1],[xx+12,yy+20],[xx+3,yy+17]],['#a96b4d','#617f83','#c3a16b'][Math.floor(rnd(seed+i)*3)],'#705b4930',.6);}
}

export function createScenery(makeCanvas,world=1760,width=960,height=420,floor=320){
 const layer=(w,h)=>{const cv=makeCanvas(w,h);cv.width=w;cv.height=h;return cv;};
 const sky=layer(width,height),far=layer(world+width,height),town=layer(world,height);
 {const c=sky.getContext('2d'),{rect,ellipse,grad}=painter(c);rect(0,0,width,height,grad(0,0,0,height,'#608caa','#b2d0d0','#f0ddae'));for(let i=0;i<7;i++)ellipse(width*.76,77,74-i*7,74-i*7,'#ffdea21a');ellipse(width*.76,77,30,30,'#fff0c1');}
 {const c=far.getContext('2d'),{rect,line,ellipse}=painter(c);hill(c,far.width,height,2,'#9bbab9',201,94);hill(c,far.width,height,8,'#7e9f9e',226,76);rect(0,230,far.width,60,'#8fb2b0');for(let i=0;i<90;i++){const x=rnd(i*5)*far.width,y=231+rnd(i*7+5)*33;line([x,y],[x+9+rnd(i*4)*30,y],'#e1e4c780',.7);}for(let i=0;i<22;i++)tree(c,i*127+10,281,.65+rnd(i)*.45,100+i*70);}
 {const c=town.getContext('2d'),{rect,path,line,ellipse,grad}=painter(c);
 let x=-30;for(let i=0;i<13;i++){const w=120+rnd(i*17)*49,h=97+rnd(i*23+4)*82;house(c,x,w,h,60+i*77,i);x+=w+9;if(x>world)break;}
 temple(c,1340);
 for(let i=0;i<9;i++)tree(c,85+i*205,282,.6+rnd(i*5)*.24,i*37);
 rect(0,276,world,height-276,grad(0,276,0,height,'#b8a88d','#d6c4a3','#998066'));
 // paving blocks, perspective rows and irregular joins
 let y=277,dy=5,row=0;while(y<height){const h=Math.min(dy,height-y),w=12+row*6;for(let j=-1;j<world/w+1;j++){const xx=j*w+(row%2)*w*.45;const fill=['#bba98c','#cfbd9d','#c3af92','#d1bea0','#ac987d'][Math.floor(rnd(row*207+j+5)*5)];path([[xx+1,y+1],[xx+w-1,y+1],[xx+w+1,y+h-1],[xx-1,y+h-1]],fill,'#8d7c6550',.5);}y+=dy;dy*=1.24;row++;}
 for(let i=0;i<1100;i++){const xx=rnd(i*7)*world,yy=278+rnd(i*9+1)*(height-278);line([xx,yy],[xx+1+rnd(i)*3,yy],'#776a5540',.45);}
 marketDetail(c,115,287,8);marketDetail(c,470,288,19);marketDetail(c,735,286,27);
 courtyard(c,1135);courtyard(c,1430);banners(c,360,154,3);banners(c,690,161,9);
 // soft building shadows, cast across the street
 for(let i=0;i<8;i++){const xx=70+i*232;path([[xx,276],[xx+102,276],[xx+170,317],[xx+22,317]],'#6b65552a');}
 }
 return {draw(c,camera,{original=null,anchor=.77}={}){c.save();c.drawImage(sky,0,0);c.drawImage(far,-layerOffset(camera,.22),0);c.drawImage(town,-camera,0);if(original){const g=backgroundPlacement(original.width,original.height,world,floor,anchor);c.drawImage(original,g.x-camera,g.y,g.width,g.height);}c.restore();},
 foreground(c,camera,t=0,reduced=false){
 const {rect,line,ellipse,grad}=painter(c);c.save();
 // Sparse foreground dust and warm edge lighting, never covers controls.
 for(let i=0;i<18;i++){const x=((rnd(i*11)*world-camera+(reduced?0:t*.006))%world+world)%world,y=55+rnd(i*13+2)*223;if(x<width)ellipse(x,y,1+rnd(i)*.85,.65,'#fff3c54d');}
 rect(0,0,width,23,grad(0,0,0,23,'#26394430','#26394400'));rect(0,height-40,width,40,grad(0,height-40,0,height,'#342b2400','#342b2452'));c.restore();
 }};
}
