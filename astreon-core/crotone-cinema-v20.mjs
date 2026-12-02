/* Crotone V2.0: camera and geometric spell presentation, no gameplay state. */
const bound=(v,a,b)=>Math.max(a,Math.min(b,v));
const finite=(v,f=0)=>Number.isFinite(v)?v:f;
export function cameraTarget({player,partner=null,guardian=null,mode='walk',world=1760,width=960,enabled=true}){
 const x=finite(player,160);let focus=x,zoom=1,anchor=.42;
 if(enabled&&mode==='duel'&&Number.isFinite(guardian)){focus=(x+guardian)/2;zoom=1.48;anchor=.5;}
 else if(enabled&&mode==='lesson'&&Number.isFinite(partner)){focus=partner;zoom=1.25;anchor=.38;}
 else if(enabled&&mode==='dialog'&&Number.isFinite(partner)){focus=(x+partner)/2;zoom=1.38;anchor=.5;}
 else if(enabled&&mode==='scene'&&Number.isFinite(partner)){focus=partner;zoom=1.26;anchor=.5;}
 return {zoom,cam:bound(focus-width*anchor/zoom,0,Math.max(0,world-width/zoom)),mode:enabled?mode:'walk'};
}
export function cameraStep(state,target,dt,world=1760,width=960,reduced=false){
 const a=reduced?1:1-Math.exp(-bound(finite(dt),0,.05)*9);
 const z=state.zoom+(target.zoom-state.zoom)*a;
 const zoom=Math.abs(z-target.zoom)<.0001?target.zoom:z;
 const left=state.cam+(target.cam-state.cam)*a;
 return {zoom,cam:bound(left,0,Math.max(0,world-width/zoom)),mode:target.mode};
}
export function project(view,x,y,floor=320){return [(x-view.cam)*view.zoom,floor+(y-floor)*view.zoom];}
export function unprojectX(view,x){return view.cam+x/view.zoom;}
export function canvasPoint(rect,clientX,clientY,width=960,height=420){
 if(!rect||rect.width<=0||rect.height<=0)return null;
 const scale=Math.min(rect.width/width,rect.height/height),left=rect.left+(rect.width-width*scale)/2,top=rect.top+(rect.height-height*scale)/2;
 const x=(clientX-left)/scale,y=(clientY-top)/scale;
 return x>=0&&x<=width&&y>=0&&y<=height?{x,y}:null;
}
export function spellFrame(power,kind,time,heroX,guardianX,reduced=false){
 const u=bound(finite(time),0,1),hit=kind==='hit'||kind==='victory',wrong=kind==='wrong';
 const color=wrong?'#e7a186':power==='bouclier'?'#9adbd1':power==='prisme'?'#ccb6f6':'#f6d088';
 const travel=bound(u/.55,0,1),ease=travel*travel*(3-2*travel),wave=hit?Math.sin(Math.PI*u):wrong?.35*Math.sin(Math.PI*u):0;
 return {power,kind,color,x:reduced?guardianX:wrong?heroX:heroX+(guardianX-heroX)*ease,y:reduced||wrong?227:227-22*Math.sin(Math.PI*travel),radius:12+22*wave,alpha:reduced?(kind==='victory'?.7:0):Math.max(0,wave),impact:reduced||!hit?0:Math.max(0,Math.sin(Math.PI*bound((u-.45)/.55,0,1))),visible:hit||wrong};
}
export function paintSpell(c,s,guardianX){
 if(!s.visible||s.alpha<=0)return;
 c.save();c.globalAlpha=s.alpha;c.strokeStyle=s.color;c.fillStyle=s.color;c.lineWidth=2;
 const ring=(x,y,r)=>{c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.stroke()};
 const shape=(points)=>{c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.stroke()};
 const x=s.x,y=s.y,r=s.radius;
 if(s.power==='bouclier'){shape([[x,y-r],[x+r,y-r*.35],[x+r*.7,y+r*.65],[x,y+r],[x-r*.7,y+r*.65],[x-r,y-r*.35]]);ring(x,y,r*.6);}
 else if(s.power==='prisme'){shape([[x,y-r],[x+r,y+r*.7],[x-r,y+r*.7]]);shape([[x,y+r],[x+r,y-r*.7],[x-r,y-r*.7]]);}
 else{shape([[x-r,y+r],[x+r,y+r],[x-r,y-r]]);shape([[x-r,y+r-8],[x-r+8,y+r-8],[x-r+8,y+r]]);}
 ring(x,y,r+5);
 if(s.impact>0){c.globalAlpha=s.impact*.65;ring(guardianX,227,12+45*s.impact);for(let i=0;i<8;i++){const a=i*Math.PI/4;c.beginPath();c.moveTo(guardianX+Math.cos(a)*12,227+Math.sin(a)*12);c.lineTo(guardianX+Math.cos(a)*(18+30*s.impact),227+Math.sin(a)*(18+30*s.impact));c.stroke();}}
 c.restore();
}
