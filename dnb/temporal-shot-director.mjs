/* RPM V0.45 — bounded cinematic camera; never changes world or input coordinates. */
import {cameraView,easeCamera,worldPoint} from './temporal-camera.mjs';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const point=p=>p&&Number.isFinite(p.x)&&Number.isFinite(p.y);
export function shot(w,h,hero,{enabled=true,reduced=false,zoom=1.2,dialog=false,target=null,moving=false,face=1,combat=false}={}){
 if(!enabled||reduced)return {...cameraView(w,h,hero,1),mode:'overview'};
 let z=clamp(zoom,1,1.45),focus={...hero},mode='exploration';
 if(dialog&&point(target)&&Math.hypot(hero.x-target.x,hero.y-target.y)<150){z=Math.max(z,1.48);focus={x:(hero.x+target.x)/2,y:(hero.y+target.y)/2};mode='dialogue'}
 else if(combat){z=Math.min(z,1.18);mode='combat'}
 else if(moving){focus.x+=clamp(face,-1,1)*18;mode='travel'}
 else if(point(target)&&Math.hypot(hero.x-target.x,hero.y-target.y)<100){focus.x=hero.x*.75+target.x*.25;focus.y=hero.y*.75+target.y*.25;mode='approach'}
 return {...cameraView(w,h,focus,z),mode};
}
export class ShotDirector{
 constructor(){this.reset()}
 reset(){this.view=null;this.mode='overview';this.zone=null}
 sample(w,h,hero,dt,opts={}){
 let next=shot(w,h,hero,opts);
 if(this.zone!==opts.zone){this.view=null;this.zone=opts.zone}
 this.view=opts.reduced||!opts.enabled&&opts.enabled!==undefined?next:easeCamera(this.view,next,clamp(dt,0,50));
 this.mode=next.mode;return {...this.view,mode:this.mode}
 }
}
export function contentRect(rect,w=960,h=540){if(![rect.left,rect.top,rect.width,rect.height,w,h].every(Number.isFinite)||rect.width<=0||rect.height<=0||w<=0||h<=0)throw new RangeError('viewport');let scale=Math.min(rect.width/w,rect.height/h),width=w*scale,height=h*scale;return {left:rect.left+(rect.width-width)/2,top:rect.top+(rect.height-height)/2,width,height}}
export function pointerWorld(view,x,y,rect,w=960,h=540){let box=contentRect(rect,w,h);if(x<box.left||x>box.left+box.width||y<box.top||y>box.top+box.height)return null;return worldPoint(view,x,y,box)}
