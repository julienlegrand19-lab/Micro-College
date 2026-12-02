/* V1.8: procedural clothing over the existing IK skeleton; no HD sprites. */
const profiles=Object.freeze({
 huile:{width:16,hem:28,trim:'#e2c491',cape:'#a67c4e',hair:'bun',drape:'apron'},
 pain:{width:19,hem:14,trim:'#c6d9c5',cape:'#496b61',hair:'short',drape:'apron'},
 nikos:{width:15,hem:9,trim:'#e2b477',cape:'#914d3e',hair:'wave',drape:'short'},
 leon:{width:16,hem:12,trim:'#d9e7bc',cape:'#4c7370',hair:'curl',drape:'short'},
 daphne:{width:15,hem:37,trim:'#e2cd8f',cape:'#6a8056',hair:'braid',drape:'long'},
 maitre:{width:19,hem:46,trim:'#e6d5aa',cape:'#435d89',hair:'elder',drape:'long'},
 hero:{width:17,hem:14,trim:'#d2ceaf',cape:'#3b596e',hair:'short',drape:'short'}
});
const bound=(x,a,b)=>Math.max(a,Math.min(b,x));
export function costumeGeometry(id,cycles=0,settle=1,cape=0,reduced=false){
 const p=profiles[id]||profiles.hero;
 const phase=Number.isFinite(cycles)?cycles*Math.PI*2:0;
 const move=1-bound(Number.isFinite(settle)?settle:1,0,1);
 const sway=reduced?0:Math.sin(phase-.65)*move*3;
 const breeze=reduced?0:bound(Number.isFinite(cape)?cape:0,-1,1)*3;
 const hem=p.hem, width=p.width,flare=p.drape==='long'?8:4;
 return {...p,sway,breeze,hemLeft:-width-flare+sway,hemRight:width+flare+sway,hemY:hem,backX:-width-13+sway+breeze,backY:hem-5};
}
export function paintCostume(c,id,cloth,cycles,settle,cape,reduced=false){
 const p=costumeGeometry(id,cycles,settle,cape,reduced);
 const w=p.width,h=p.hemY,L=p.hemLeft,R=p.hemRight;
 const gradient=(x,y,X,Y,...colors)=>{const g=c.createLinearGradient(x,y,X,Y);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g};
 const stroke=(color,width)=>{c.strokeStyle=color;c.lineWidth=width;c.stroke()};
 const fill=color=>{c.fillStyle=color;c.fill()};
 const curve=(a,b,d,e,color,width)=>{c.beginPath();c.moveTo(...a);c.bezierCurveTo(...b,...d,...e);stroke(color,width)};
 c.save();c.lineJoin='round';c.lineCap='round';
 // Mantle falls from the shoulder; delayed hem follows locomotion rather than rotating rigidly.
 c.beginPath();c.moveTo(-w+2,-61);c.bezierCurveTo(-w-12,-42,p.backX-2,-7,p.backX,p.backY);c.quadraticCurveTo(L-5,h-2,L+5,h-6);c.bezierCurveTo(-w,-12,-w+1,-37,-w+4,-58);c.closePath();
 fill(gradient(-w-19,-45,-w+6,h,'#4b4740',p.cape,'#d0b38b'));stroke('#51493e',.7);
 curve([-w-3,-48],[-w-9,-27],[p.backX+5,-1],[p.backX+4,p.backY-2],'#eed8aa52',1.2);
 // Tunic with a continuous silhouette and tapered waist.
 c.beginPath();c.moveTo(-w+3,-62);c.quadraticCurveTo(0,-65,w-4,-62);c.quadraticCurveTo(w+5,-56,w+3,-46);c.bezierCurveTo(w+1,-33,w-4,-24,w-4,-15);c.quadraticCurveTo(w+2,2,R,h);c.quadraticCurveTo(p.sway,h+3,L,h);c.quadraticCurveTo(-w-1,2,-w+2,-15);c.bezierCurveTo(-w-2,-29,-w-7,-45,-w+3,-62);c.closePath();
 fill(gradient(-w-6,-30,w+8,-10,'#4b4540',cloth,cloth,'#d4b68b'));stroke('#54483b',.8);
 for(let i=0;i<6;i++){const f=i/5,xx=-w+4+f*(2*w-8),end=L+3+f*(R-L-6);
 curve([xx,-15],[xx+(f-.5)*5,-3],[end-3,h*.65],[end,h-3],i%2?'#f5dfb54d':'#3e302e40',i%2?1:.9);}
 curve([L+1,h-2],[L+12,h+1],[R-12,h+1],[R-1,h-2],p.trim,1.8);
 // Cross-body drape for long garments, apron for trades.
 if(p.drape==='long'){
 c.beginPath();c.moveTo(-w+1,-60);c.quadraticCurveTo(-w-4,-38,-4,-27);c.quadraticCurveTo(7,-9,R-1,h-3);c.lineTo(R-8,h-1);c.quadraticCurveTo(2,-7,-13,-25);c.quadraticCurveTo(-w-2,-46,-w+1,-60);c.closePath();fill(gradient(-w,-48,12,h,p.cape,cloth,p.cape));stroke(p.trim,.9);
 }else if(p.drape==='apron'){
 c.beginPath();c.moveTo(-w+4,-34);c.lineTo(w-5,-34);c.quadraticCurveTo(w-6,-3,R-5,h-4);c.quadraticCurveTo(0,h,L+6,h-4);c.closePath();fill(gradient(-w,0,w,0,'#846d55','#d8c29b','#ae9779'));stroke('#80684d',.7);
 }
 curve([-w+2,-17],[-7,-14],[7,-14],[w-3,-17],'#79563c',4);
 curve([-w+3,-18],[-7,-16],[7,-16],[w-4,-18],p.trim,.85);
 c.fillStyle='#b88d50';c.fillRect(2,-19,5,5);c.fillStyle='#5e4937';c.fillRect(3,-18,3,3);
 c.restore();
 return p;
}
