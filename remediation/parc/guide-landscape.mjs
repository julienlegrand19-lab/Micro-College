// RC4: scrolling landscape, deterministic scenery and world-space camera.
import {lightDefs,themedBackdrop,groundMaterial,screenLight} from './guide-lighting.mjs';
import {stationModel,midScenery} from './guide-scenography.mjs';
import {setAttr} from './guide-render-budget.mjs';
export const WORLD_WIDTH=2400,VIEW_WIDTH=960,START_X=220,STATION_SPACING=480,END_X=2140;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
export function cameraX(x){return clamp(Number.isFinite(x)?x-480:0,0,WORLD_WIDTH-VIEW_WIDTH);}
const r=(x,y,w,h,f,a='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'" '+a+'/>';
const p=(d,f,a='')=>'<path d="'+d+'" fill="'+f+'" '+a+'/>';
const c=(x,y,r,f,a='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" '+a+'/>';
const g=(s,a='')=>'<g '+a+'>'+s+'</g>';
const ellipse=(x,y,rx,ry,f,a='')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'" '+a+'/>';
const line='stroke="#233743" stroke-width="2" stroke-linejoin="round"';
function object(kind,x,i,w){return g(stationModel(w,i),'data-zone-object="'+i+'" transform="translate('+x+' 438)"');}
export function landscapeArt(w,sites){
 const [dark,mid,light,trim]=w.palette;let far=themedBackdrop(w,WORLD_WIDTH);
 let floor=groundMaterial(w,WORLD_WIDTH,sites)+p('M0 438H2400','none','stroke="'+trim+'" stroke-width="4"');
 for(let i=0;i<41;i++)floor+=p('M'+(i*60)+' 540l30 -102','none','stroke="'+light+'" stroke-opacity=".14" stroke-width="2"');
 floor+=midScenery(w,sites);for(const [i,s] of sites.entries())floor+=object(w.kind,s.x,i,w);
 return {far:lightDefs(w)+g(far,'data-landscape-far="true"'),floor,light:screenLight(w)};
}
export function scrollScene(root,x){const offset=cameraX(x);setAttr(root?.querySelector('[data-explore-world]'),'transform','translate('+(-offset).toFixed(3)+' 0)');setAttr(root?.querySelector('[data-landscape-far]'),'transform','translate('+(-offset*.35).toFixed(3)+' 0)');return offset;}
