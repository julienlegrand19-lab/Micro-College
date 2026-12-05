// V51: visual depth and readable mission landmarks; no changes to world coordinates.
export function depthActors(actors){
 return [...actors].sort((a,b)=>a.y-b.y || (a.kind==='hero'?1:0)-(b.kind==='hero'?1:0) || (a.index??0)-(b.index??0));
}
export function missionMarker(c,x,y,{accent,done=false,selected=false,t=0,reduced=false}){
 const tint=done?'#a1edb9':accent;
 const pulse=reduced?0:(1+Math.sin(t/440))/2;
 c.save();
 try{
  c.translate(x,y);
  c.fillStyle='#070d18a8';c.beginPath();c.ellipse(0,3,33,12,0,0,Math.PI*2);c.fill();
  c.scale(1,.38);
  const glow=c.createRadialGradient(0,0,4,0,0,40);
  glow.addColorStop(0,tint+'48');glow.addColorStop(.63,tint+'18');glow.addColorStop(1,tint+'00');
  c.fillStyle=glow;c.fillRect(-40,-40,80,80);
  c.strokeStyle=tint;c.globalAlpha=selected?1:.7;c.lineWidth=selected?2.6:1.6;
  c.beginPath();c.arc(0,0,29,0,Math.PI*2);c.stroke();
  if(selected){c.globalAlpha=.35+.22*pulse;c.beginPath();c.arc(0,0,34+3*pulse,0,Math.PI*2);c.stroke();}
  c.globalAlpha=1;
  for(let i=0;i<4;i++){const a=i*Math.PI/2+Math.PI/4;c.beginPath();c.moveTo(23*Math.cos(a),23*Math.sin(a));c.lineTo(29*Math.cos(a),29*Math.sin(a));c.stroke();}
 }finally{c.restore();}
}
export function contactShadow(c,x,y,scale=1){
 c.save();try{c.translate(x,y+2);c.scale(1,.38);
 const r=24*scale;const g=c.createRadialGradient(0,0,0,0,0,r);
 g.addColorStop(0,'#060b16a8');g.addColorStop(.48,'#060b165f');g.addColorStop(1,'#060b1600');
 c.fillStyle=g;c.fillRect(-r,-r,r*2,r*2);
 }finally{c.restore();}
}
