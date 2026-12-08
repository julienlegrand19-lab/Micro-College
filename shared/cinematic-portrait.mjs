/* S09 — offline cinematic portrait compositor. No changes to the saved avatar. */
const palettes=Object.freeze({
 ranger:['#142f35','#477762','#f6d69d'],knight:['#17283d','#526e8c','#e8d7aa'],
 mage:['#28213c','#796184','#f0c5df'],scout:['#15363e','#48888d','#ccebe1']
});
const lights={daylight:'#ffe5ae',torch:'#f5ab70',moonlight:'#a8c8ff',crystal:'#a5e5e3'};
export function portraitComposition(character,{width=240,height=260,mode='bust',light='daylight'}={}){
 const role=String(character||'ranger').replace(/-f$/,'');
 const palette=palettes[role]||palettes.ranger;
 const w=Number.isFinite(width)&&width>0?width:240,h=Number.isFinite(height)&&height>0?height:260;
 const bust=mode==='bust',scale=bust?Math.min(w/71,h/70):Math.min(w/70,h/116);
 return {width:w,height:h,palette,light:lights[light]||lights.daylight,scale,x:w*.5,y:bust?h*.33+76*scale:h*.93,bust};
}
function radial(c,x,y,r,stops){const g=c.createRadialGradient(x,y,0,x,y,r);for(const [at,color] of stops)g.addColorStop(at,color);return g;}
function line(c,x,y,X,Y,color,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=color;c.lineWidth=w;c.stroke();}
export function portraitBackdrop(c,p){
 const {width:w,height:h,palette:[dark,mid,accent],light}=p;
 c.save();
 const bg=c.createLinearGradient(0,0,w,h);bg.addColorStop(0,dark);bg.addColorStop(.55,mid);bg.addColorStop(1,dark);
 c.fillStyle=bg;c.fillRect(0,0,w,h);
 c.fillStyle=radial(c,w*.35,h*.30,Math.max(w,h)*.69,[[0,light+'88'],[.48,light+'22'],[1,light+'00']]);c.fillRect(0,0,w,h);
 // Architectural silhouette and a small set of deterministic, softly lit dust points.
 c.strokeStyle=accent+'40';c.lineWidth=Math.max(1,w*.005);c.beginPath();c.moveTo(w*.12,h);c.lineTo(w*.12,h*.31);c.quadraticCurveTo(w*.5,-h*.10,w*.88,h*.31);c.lineTo(w*.88,h);c.stroke();
 for(let i=0;i<18;i++){const x=w*(.08+((i*37)%89)/100),y=h*(.08+((i*53)%83)/100),r=w*(.003+(i%3)*.002);c.fillStyle=radial(c,x,y,r*3,[[0,accent+'65'],[1,accent+'00']]);c.fillRect(x-r*3,y-r*3,r*6,r*6);}
 c.restore();
}
export function portraitFinish(c,p){
 const {width:w,height:h,palette:[dark,,accent]}=p;
 c.save();const v=radial(c,w*.5,h*.43,Math.max(w,h)*.76,[[0,dark+'00'],[.64,dark+'00'],[1,dark+'91']]);c.fillStyle=v;c.fillRect(0,0,w,h);
 const inset=w*.035,corner=w*.075;
 for(const x of [inset,w-inset])for(const y of [inset,h-inset]){line(c,x,y,x+(x<w/2?corner:-corner),y,accent+'ae');line(c,x,y,x,y+(y<h/2?corner:-corner),accent+'ae');}
 c.restore();
}
export function drawCinematicPortrait(c,art,appearance,{mode='bust',light='daylight',frame={},companion=null}={}){
 if(!c||!art?.hero)return false;
 const p=portraitComposition(appearance?.character,{width:c.canvas.width,height:c.canvas.height,mode,light});
 c.save();portraitBackdrop(c,p);
 art.hero(c,{...appearance,...frame,x:p.x,y:p.y,scale:p.scale,time:frame.time??0,materialDetail:2,
  sceneLighting:{preset:light,amount:.20,ambient:.99,flicker:false,x:-.64,y:-.77},
  actorCue:{front:.82,expression:.38,blink:0,...frame.actorCue},personalPreview:true});
 if(companion)companion(c,p);
 portraitFinish(c,p);c.restore();return true;
}
