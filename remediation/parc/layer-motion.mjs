// V106/107: a pedagogical layer animation, not a rigid-body simulator.
export function liftAt(t){if(!Number.isFinite(t))throw Error('Temps invalide');const u=Math.max(0,Math.min(1,t));return .85*(1-u*u);}
export function createLayerMotion({draw,request=globalThis.requestAnimationFrame,cancel=globalThis.cancelAnimationFrame,reduced=()=>false,duration=280}){
 let id=null,epoch=0;
 function stop(){epoch++;if(id!==null)cancel(id);id=null;}
 return {stop,play(){stop();if(reduced()){draw(0);return;}const token=epoch;let start=null;function frame(now){if(token!==epoch)return;if(start===null)start=now;const t=Math.min(1,Math.max(0,(now-start)/duration));draw(liftAt(t));if(t<1)id=request(frame);else id=null;}draw(liftAt(0));id=request(frame);}};
}
