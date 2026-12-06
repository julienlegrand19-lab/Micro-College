// Camera interpolation is presentation only. The canonical state remains in the math engine.
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
export function interpolateView(a,b,t){
 t=clamp(t,0,1);const u=t*t*(3-2*t),delta=((b.azimuth-a.azimuth+540)%360)-180;
 return {azimuth:(a.azimuth+delta*u+360)%360,elevation:a.elevation+(b.elevation-a.elevation)*u};
}
export function cameraController({draw,request=globalThis.requestAnimationFrame,cancel=globalThis.cancelAnimationFrame,reduced=()=>false,duration=180}){
 let id=null,epoch=0,view=null;
 function stop(){epoch++;if(id!==null)cancel(id);id=null;}
 return {stop,reset(target){stop();view={...target};},move(target){
  stop();const start=view?{...view}:{...target};if(reduced()){view={...target};draw(view,true);return;}
  const token=epoch;let t0=null;
  function step(now){if(token!==epoch)return;if(t0===null)t0=now;const t=clamp((now-t0)/duration,0,1);view=interpolateView(start,target,t);draw(view,t>=1);if(t<1)id=request(step);else{id=null;view={...target};}}
  id=request(step);
 }};
}
export function dragCamera(start,dx,dy){return {azimuth:((start.azimuth+Math.round(dx*.6))%360+360)%360,elevation:clamp(start.elevation-Math.round(dy*.35),15,75)};}
