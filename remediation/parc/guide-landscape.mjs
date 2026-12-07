// RC4: scrolling landscape, deterministic scenery and world-space camera.
import {lightDefs,themedBackdrop,groundMaterial,screenLight} from './guide-lighting.mjs';
export const WORLD_WIDTH=2400,VIEW_WIDTH=960,START_X=220,STATION_SPACING=480,END_X=2140;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
export function cameraX(x){return clamp(Number.isFinite(x)?x-480:0,0,WORLD_WIDTH-VIEW_WIDTH);}
const r=(x,y,w,h,f,a='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'" '+a+'/>';
const p=(d,f,a='')=>'<path d="'+d+'" fill="'+f+'" '+a+'/>';
const c=(x,y,r,f,a='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" '+a+'/>';
const g=(s,a='')=>'<g '+a+'>'+s+'</g>';
const ellipse=(x,y,rx,ry,f,a='')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'" '+a+'/>';
const line='stroke="#233743" stroke-width="2" stroke-linejoin="round"';
function object(kind,x,i,w){
 const [dark,mid,light,trim]=w.palette;let s='';
 switch(kind){
 case 'parts':s=r(-85,-120,170,114,'#73503e','rx="6" '+line)+r(-92,-126,184,15,'#c9a77d')+ellipse(-43,-129,26,8,'#e4c995')+p('M-65 -129q4 24 22 24t22 -24Z','#af714c',line)+ellipse(43,-127,29,8,'#d7c09a')+r(23,-154,40,26,'#d4ad72','rx="7"');break;
 case 'program':s=r(-85,-140,170,136,'#304b5a','rx="8" '+line)+r(-70,-123,140,45,'#1a3444','rx="4"');for(let j=0;j<5;j++)s+=c(-54+j*27,-100,6,j%2?'#b9dca9':'#e0ad6d');s+=p('M-70 -55H70','none','stroke="#93aab0" stroke-width="14"');for(let j=0;j<5;j++)s+=c(-55+j*28,-46,8,'#213d4a');break;
 case 'depth':s=ellipse(0,-95,75,60,'#2a5665','stroke="#8db8bd" stroke-width="6"')+ellipse(0,-95,62,47,'#183b4e');for(let j=0;j<4;j++)s+=p('M'+(-48+j*30)+' -80q12 -10 23 0q-11 10 -23 0Z','#84b8b2');s+=r(-65,-25,130,21,'#456c76','rx="4"');break;
 case 'proof':s=r(-80,-161,160,157,'#524253','rx="6" '+line);for(let j=0;j<3;j++){s+=r(-72,-112+j*44,144,6,'#b0926c');for(let k=0;k<6;k++)s+=r(-66+k*22,-143+j*44,16,30+(k%2)*5,['#89728b','#b9a17d','#64818c'][k%3],'rx="2"');}break;
 case 'power':s=r(-85,-130,170,126,'#314361','rx="10" '+line)+c(0,-80,42,'#182c49','stroke="#9ab4d4" stroke-width="3"')+c(0,-80,29,'none','stroke="#6ba6b7" stroke-width="2" stroke-dasharray="4 7"')+p('M0 -80l20 -28','none','stroke="#cbe2c0" stroke-width="3"');break;
 case 'city':s=r(-75,-115,150,111,['#b7a58c','#ad9177','#8da48a'][i%3],line)+p('M-84 -115L0 -170 84 -115Z','#80554c',line)+r(-15,-46,30,42,'#5c5a50','rx="3"');for(const a of [-48,28])s+=r(a,-91,22,32,'#d9d3a6','stroke="#6b7366" stroke-width="2"');break;
 case 'chance':s=p('M-85 -105L0 -160 85 -105Z','#a96c82',line)+p('M-65 -105L0 -160 -12 -105M12 -105L0 -160 65 -105','#e4c598')+r(-75,-105,150,100,'#775168',line);for(let j=0;j<5;j++)s+=r(-66+j*28,-99,14,92,j%2?'#c48f89':'#d7b48a');break;
 case 'mirror':s=p('M-70 0V-101A70 70 0 0 1 70 -101V0Z','#324360','stroke="#aab1cc" stroke-width="5"');for(let j=0;j<8;j++){const a=j*Math.PI/4,b=a+Math.PI/4;s+=p('M0 -82L'+(58*Math.cos(a))+' '+(-82+57*Math.sin(a))+'L'+(58*Math.cos(b))+' '+(-82+57*Math.sin(b))+'Z',['#729bb8','#ae83ad','#c5b582','#76a89b'][j%4],line);}break;
 case 'solid':for(let j=0;j<3;j++)for(let k=0;k<3-j;k++)s+=r(-68+k*44+j*21,-32-j*31,42,30,['#a88e72','#bda78a','#887b6f'][(j+k)%3],line);s+=p('M72 0V-162H-30M72 -162L-30 -80','none','stroke="#95795c" stroke-width="9"')+p('M-30 -162v60','none','stroke="#c4b8a1" stroke-width="3"');break;
 }
 return g(s,'data-zone-object="'+i+'" transform="translate('+x+' 438)"');
}
export function landscapeArt(w,sites){
 const [dark,mid,light,trim]=w.palette;let far=themedBackdrop(w,WORLD_WIDTH);
 let floor=groundMaterial(w,WORLD_WIDTH,sites)+p('M0 438H2400','none','stroke="'+trim+'" stroke-width="4"');
 for(let i=0;i<41;i++)floor+=p('M'+(i*60)+' 540l30 -102','none','stroke="'+light+'" stroke-opacity=".14" stroke-width="2"');
 for(const [i,s] of sites.entries())floor+=object(w.kind,s.x,i,w);
 return {far:lightDefs(w)+g(far,'data-landscape-far="true"'),floor,light:screenLight(w)};
}
export function scrollScene(root,x){const offset=cameraX(x);root?.querySelector('[data-explore-world]')?.setAttribute('transform','translate('+(-offset)+' 0)');root?.querySelector('[data-landscape-far]')?.setAttribute('transform','translate('+(-offset*.35)+' 0)');return offset;}
