/* Shared camera: world coordinates unchanged; smooth bounded viewport. */
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export function cameraView(w,h,p,zoom=1.2){if(![w,h,p.x,p.y,zoom].every(Number.isFinite)||w<=0||h<=0||zoom<1)throw new RangeError('camera');const sw=w/zoom,sh=h/zoom;return{x:clamp(p.x-sw/2,0,w-sw),y:clamp(p.y-sh*.61,0,h-sh),w:sw,h:sh}}
export function easeCamera(old,next,dt){if(!old)return {...next};let a=1-Math.exp(-Math.max(0,dt)/120);return {x:old.x+(next.x-old.x)*a,y:old.y+(next.y-old.y)*a,w:old.w+(next.w-old.w)*a,h:old.h+(next.h-old.h)*a}}
export function worldPoint(view,clientX,clientY,rect){if(rect.width<=0||rect.height<=0)throw new RangeError('viewport');return{x:view.x+(clientX-rect.left)/rect.width*view.w,y:view.y+(clientY-rect.top)/rect.height*view.h}}
