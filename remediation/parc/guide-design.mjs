// Original, scalable character plates. The rig's native coordinates remain unchanged.
// A distinct palette, hairstyle, facial silhouette and costume detail for every character.
const guests={
 cuisine:['#547f70','#c28e68','#3d3128','curl','round','scarf'],
 robots:['#6d648c','#a77050','#292b36','short','angular','tech'],
 abyssia:['#b97d47','#d6ae88','#593b2d','waves','oval','scarf'],
 enquetes:['#526d8e','#e1b78b','#6c4938','swept','angular','book'],
 andromede:['#a45879','#93664e','#282b39','curl','oval','tech'],
 city:['#b17f54','#e7bd97','#76513d','waves','round','book'],
 hasards:['#397b86','#b37d5a','#372c39','swept','oval','scarf'],
 miroirs:['#8c627c','#f0c7a1','#8a5539','long','round','book'],
 solides:['#4b758c','#a97658','#342d2a','short','angular','tech']
};
const leads={
 cuisine:['curl','round','chef'],
 robots:['short','angular','robot'],
 abyssia:['waves','oval','diver'],
 enquetes:['swept','angular','detective'],
 andromede:['short','angular','space'],
 city:['long','round','planner'],
 hasards:['swept','oval','host'],
 miroirs:['long','oval','artist'],
 solides:['short','angular','builder']
};
const p=(d,f,a='')=>'<path d="'+d+'" fill="'+f+'" '+a+'/>';
const c=(x,y,r,f,a='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" '+a+'/>';
const r=(x,y,w,h,f,a='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'" '+a+'/>';
export function characterDesign(id,guest=false){
 const row=guest?guests[id]:leads[id];if(!row)return null;
 return guest?{coat:row[0],skin:row[1],hair:row[2],haircut:row[3],face:row[4],style:row[5]}:{haircut:row[0],face:row[1],style:row[2]};
}
export function faceShape(kind){
 return {round:'M-34 -73Q-18 -86 0 -80Q23 -90 34 -70V-44Q31 -19 0 -15Q-31 -19 -34 -44Z',oval:'M-34 -73Q-18 -86 0 -80Q23 -90 34 -70L31 -45Q22 -19 0 -15Q-22 -19 -31 -45Z',angular:'M-34 -73Q-18 -86 0 -80Q23 -90 34 -70L32 -43 23 -24 0 -15 -23 -24 -32 -43Z'}[kind];
}
export function hairArt(kind,color){
 const paths={curl:'M-37 -72Q-45 -85 -33 -94Q-34 -109 -18 -104Q-5 -116 7 -104Q23 -113 31 -99Q48 -99 38 -71L22 -79 13 -72 0 -82 -13 -72 -24 -80Z',waves:'M-38 -73Q-44 -99 -18 -104Q7 -113 30 -94Q43 -81 37 -60Q30 -68 25 -81Q12 -96 3 -84Q-11 -71 -38 -73Z',long:'M-38 -73Q-43 -103 -8 -106Q37 -110 39 -75L42 -19 27 -22 31 -68Q12 -74 10 -89Q-6 -73 -34 -73L-29 -22 -43 -19Z',short:'M-36 -72L-37 -91 -23 -101 -5 -104 17 -100 34 -94 39 -70 21 -74 16 -86 -4 -76Z',swept:'M-39 -73Q-41 -96 -19 -99Q11 -114 43 -91L34 -70Q13 -79 7 -91Q-7 -74 -39 -73Z'};
 return p(paths[kind]??paths.short,color)+p('M-25 -88q14 -9 23 -8m18 4q10 3 14 10','none','stroke="#ffe1ad" stroke-opacity=".22" stroke-width="1.7" stroke-linecap="round"');
}
export function portraitDetails(design,skin,hair){
 let s=p('M-30 -44Q-25 -22 0 -18Q24 -22 30 -44Q16 -30 0 -31Q-15 -30 -30 -44Z','#613e39','opacity=".10"')+p('M-29 -58q-4 18 2 24M27 -58q4 18 -2 24','none','stroke="#fff1d2" stroke-opacity=".24" stroke-width="2"');
 if(design.haircut==='curl')for(const [x,y] of [[-25,-91],[-10,-101],[6,-99],[22,-92]])s+=c(x,y,5,'none','stroke="#e0b882" stroke-opacity=".24" stroke-width="1.3"');
 if(design.face==='angular')s+=p('M-22 -36l9 5m26 0 9 -5','none','stroke="#875f4c" stroke-opacity=".25" stroke-width="1.4"');
 if(design.style==='detective'||design.style==='book')s+=p('M-29 -57h23v12h-23ZM6 -57h23v12H6ZM-6 -52H6','none','stroke="#574752" stroke-width="2" stroke-linejoin="round"');
 return s;
}
export function costumeDetails(style,coat){
 const outline='stroke="#233743" stroke-width="1.5" stroke-linejoin="round"';let s=p('M-42 14Q-39 49 -32 72L-23 74 -24 21Z','#172832','opacity=".22"')+p('M32 13L38 19 29 69 22 70Z','#fff2c9','opacity=".12"');
 if(style==='chef'){s+=p('M-22 19H22L18 76H-18Z','#e7d5b5',outline)+p('M-20 49h40M-9 49v24M9 49v24','none','stroke="#ab9277" stroke-width="1.5"');for(let j=0;j<3;j++)s+=c(12,27+j*7,1.8,'#6d5443');}
 else if(style==='robot'||style==='tech'){s+=r(-19,22,38,38,'#263f4c','rx="6" '+outline)+r(-12,29,24,12,'#8ebbb7','rx="2"');for(let j=0;j<4;j++)s+=c(-11+j*7,49,2.1,j%2?'#e4be7e':'#8cdbb3');}
 else if(style==='diver'||style==='space'){s+=p('M-28 12L-17 8 -11 70H-25ZM28 12L17 8 11 70H25Z','#2e4657',outline)+r(-15,27,30,26,'#d7c6a9','rx="5" '+outline)+r(-10,32,20,7,'#395e69','rx="2"')+c(-5,47,2,'#83cbba')+c(5,47,2,'#dfb275');}
 else if(style==='planner'||style==='builder'){s+=p('M-30 13H-19V70H-29ZM19 13H30V70H19Z','#e1bd6d',outline)+p('M-28 42H28M-28 54H28','none','stroke="#f9edc3" stroke-width="3"')+r(-13,61,26,10,'#4d4a3f','rx="2"');}
 else if(style==='detective'||style==='book'){s+=p('M-32 10L-6 28 -21 71 -35 74ZM32 10L6 28 21 71 35 74Z',coat,outline)+r(10,38,19,24,'#c7ae83','rx="2" transform="rotate(-8 19 50)"')+p('M13 44l12 -1m-12 5 10 -1','none','stroke="#75604a" stroke-width="1.1"');}
 else if(style==='host'){s+=p('M-27 14L0 29 27 14 21 72 0 78 -21 72Z','#bba078',outline)+p('M-11 20L0 26 11 20V32L0 27 -11 32Z','#704153');for(let j=0;j<3;j++)s+=c(0,39+j*11,2.4,'#68533f');}
 else if(style==='artist'){s+=p('M-27 12L-10 8 25 68 6 79Z','#c7b5d5',outline);for(let j=0;j<3;j++)s+=c(-5+j*8,31+j*12,3,['#bf7b8b','#76aab1','#d2ad60'][j]);}
 else{s+=p('M-19 10L0 22 19 10 15 37 0 45 -15 37Z','#d4b68c',outline)+p('M0 22l8 24 -13 8','none','stroke="#8b6c52" stroke-width="2"');}
 return '<g data-costume-detail="'+style+'">'+s+costumeFinish(style)+'</g>';
}

// QP14.4: subtle tailoring and role-specific emblems; never alter rig coordinates.
export function costumeFinish(style){
 const palette={chef:'#f0d7b4',robot:'#9ad7d0',diver:'#b5e5e0',detective:'#d4b992',space:'#b9c9ed',planner:'#e5d49a',host:'#f0cb99',artist:'#dfc2e8',builder:'#e6c487',scarf:'#dfc8a9',tech:'#a6e2d4',book:'#dcc39e'};
 const color=palette[style];if(!color)return '';
 let s=p('M-16 13Q-18 17 -18 22M16 13Q18 17 18 22M-15 73Q0 77 15 73','none','stroke="'+color+'" stroke-opacity=".5" stroke-width="1.25" stroke-linecap="round"');
 // A small engraved badge, kept on the chest and clear of the face and arms.
 const badge='stroke="#263944" stroke-width="1" stroke-linejoin="round"';
 s+=c(13,20,5.6,color,badge);
 if(style==='robot'||style==='tech'||style==='space')s+=p('M10 20h6m-3 -3v6','none',badge);
 else if(style==='diver')s+=p('M10 21q3 -5 6 0','none',badge);
 else if(style==='builder'||style==='planner')s+=p('M10 22l3 -5 3 5Z','none',badge);
 else if(style==='artist')s+=p('M13 16l3 4 -3 4 -3 -4Z','none',badge);
 else s+=p('M10 20l2 2 4 -4','none',badge);
 return '<g data-qp14-costume="'+style+'" pointer-events="none">'+s+'</g>';
}
