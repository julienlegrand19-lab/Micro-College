// RC10 — differentiated clothing silhouettes around the unchanged Astréon joint anchors.
const profiles={
 cuisine:[[1.04,.94,44,37,22,18,'#57453d','#8a6c58'],[.92,1.03,39,32,18,16,'#364c50','#6b7b76']],
 robots:[[1.02,1.02,49,39,24,20,'#395764','#8aaeb0'],[.94,.97,41,31,20,16,'#3f4058','#77708c']],
 abyssia:[[.96,1.04,43,33,20,17,'#294c59','#668b91'],[1.04,.98,46,36,22,18,'#63513d','#917653']],
 enquetes:[[.92,1.06,42,30,19,16,'#484451','#74657a'],[1.03,.96,45,35,22,18,'#354759','#6e8196']],
 andromede:[[1.01,1.04,48,37,23,19,'#384b6c','#8395b8'],[.91,.96,39,30,18,16,'#51404e','#93738b']],
 city:[[.95,1.02,42,32,19,17,'#3f5149','#78937b'],[1.05,.95,46,36,23,19,'#655447','#ac8c68']],
 hasards:[[.94,1.07,42,31,20,17,'#58434f','#976f83'],[1.03,.99,45,35,22,18,'#31535d','#6595a0']],
 miroirs:[[.91,1.04,41,30,18,16,'#454761','#8586a6'],[1.05,.96,45,37,22,18,'#5d4357','#99778e']],
 solides:[[1.01,.98,48,40,25,20,'#4e4b46','#99836a'],[.96,1.02,43,34,21,17,'#3b5365','#819cae']]
};
const p=(d,f,a='')=>'<path d="'+d+'" fill="'+f+'" '+a+'/>';
const c=(x,y,r,f,a='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" '+a+'/>';
const edge='stroke="#192c39" stroke-width="1.8" stroke-linejoin="round"';
export function anatomyFor(id,guest=false){const a=profiles[id]?.[guest?1:0];if(!a)return null;const [headX,headY,shoulder,waist,sleeve,leg,trouser,highlight]=a;return {headX,headY,shoulder,waist,sleeve,leg,trouser,highlight};}
export function torsoArt(a,coat,skin){
 const s=a.shoulder,w=a.waist;
 return '<g data-anatomy-torso="true">'+p('M-16 -21V-7Q0 4 16 -7V-21Z',skin,'stroke="#704e43" stroke-opacity=".35" stroke-width="1"')+p('M-19 -9Q-'+(s-5)+' -8 -'+s+' 12Q-'+(s+2)+' 24 -'+(w+4)+' 45L-'+w+' 79Q0 92 '+w+' 79L'+(w+4)+' 45Q'+(s+2)+' 24 '+s+' 12Q'+(s-5)+' -8 19 -9Z',coat,edge)+p('M-18 -6L0 15 18 -6 11 35 -11 35Z','#eee0c5',edge)+p('M-'+(s-3)+' 13Q-'+(w+7)+' 41 -'+w+' 76L-'+(w-9)+' 78Q-'+(w-6)+' 46 -'+(s-15)+' 12Z','#162b35','opacity=".19"')+p('M'+(s-9)+' 10Q'+(w+5)+' 43 '+(w-3)+' 74','none','stroke="#fbe8c7" stroke-opacity=".25" stroke-width="3" stroke-linecap="round"')+p('M-'+w+' 73Q0 82 '+w+' 73L'+w+' 83Q0 93 -'+w+' 83Z',a.trouser,edge)+p('M-18 83Q0 88 18 83','none','stroke="'+a.highlight+'" stroke-opacity=".4" stroke-width="2"')+'</g>';
}
export function staticLegs(a){
 const d=a.leg/2;
 return '<g data-anatomy-legs="true">'+p('M-31 77Q0 85 31 77L'+(16+d)+' 106 '+(19+d*.65)+' 132Q18 138 '+(17-d*.65)+' 132L5 94 -5 94 -'+(17-d*.65)+' 132Q-18 138 -'+(19+d*.65)+' 132L-'+(16+d)+' 106Z',a.trouser,edge)+p('M-25 91L-22 115M24 91L21 115','none','stroke="'+a.highlight+'" stroke-opacity=".55" stroke-width="2" stroke-linecap="round"')+p('M-29 129Q-40 132 -42 139H-8L-5 132ZM8 132L11 139H45Q43 133 30 129Z','#1d303b',edge)+p('M-40 138H-8M11 138H43','none','stroke="#71818a" stroke-width="2"')+'</g>';
}
export function restingArm(a,coat,skin){
 const width=a.sleeve,outline=width+3;
 const d='M-42 12Q-53 28 -52 39L-47 60';
 return '<g data-anatomy-rest-arm="true">'+p(d,'none','stroke="#172b39" stroke-width="'+outline+'" stroke-linecap="round" stroke-linejoin="round"')+p(d,'none','stroke="'+coat+'" stroke-width="'+width+'" stroke-linecap="round" stroke-linejoin="round"')+p('M-47 16Q-56 30 -53 39','none','stroke="#fff1d2" stroke-opacity=".18" stroke-width="3" stroke-linecap="round"')+p('M-52 57q-6 7 -2 14l5 4 8 -5 1 -8 -5 -5Z',skin,'stroke="#735044" stroke-width="1.1"')+p('M-50 64l4 4m-2 -7 4 4','none','stroke="#735044" stroke-opacity=".55" stroke-width="1"')+'</g>';
}
export function headVolume(a,skin){
 return '<g data-anatomy-head-volume="true">'+p('M-30 -54Q-28 -29 -9 -20L-13 -24Q-24 -38 -24 -54Z','#744b42','opacity=".14"')+p('M15 -72Q29 -64 29 -46','none','stroke="#ffeacc" stroke-opacity=".3" stroke-width="2.5" stroke-linecap="round"')+'</g>';
}
