export function inconnuesInterior(id,done=false){
 if(!['machine','scriptorium','balance'].includes(id))return '';
 let s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 220" aria-hidden="true" data-interior="'+id+'" data-restored="'+done+'"><defs><linearGradient id="iwall" x2="0" y2="1"><stop stop-color="#777e67"/><stop offset="1" stop-color="#33473f"/></linearGradient><linearGradient id="imetal" x2="1" y2="1"><stop stop-color="#e6ce9a"/><stop offset="1" stop-color="#8f7757"/></linearGradient><radialGradient id="ilight"><stop stop-color="#ffdf9e" stop-opacity="'+(done?'.85':'.23')+'"/><stop offset="1" stop-color="#ffdf9e" stop-opacity="0"/></radialGradient></defs><rect width="640" height="220" fill="url(#iwall)"/><path d="M0 0L90 32H550L640 0V220L550 174H90L0 220Z" fill="#243833" opacity=".5"/><path d="M90 174H550L640 220H0Z" fill="#8b826c"/>';
 for(let i=0;i<9;i++)s+='<path d="M'+(90+i*57)+' 174L'+(-65+i*96)+' 220" stroke="#d1c9a6" opacity=".25"/>';
 for(let i=0;i<60;i++){const x=105+i*83%430,y=32+i*47%134;s+='<path d="M'+x+' '+y+'l'+(3+i%7)+' 1" stroke="#dfdbc1" opacity=".17"/>';}
 s+='<path d="M95 170V67Q95 20 160 20H480Q545 20 545 67V170" fill="none" stroke="#b7af8b" stroke-width="6"/><ellipse cx="320" cy="100" rx="185" ry="110" fill="url(#ilight)" data-room-motion="algebra"/>';
 if(id==='machine'){
 s+='<rect x="163" y="62" width="314" height="104" rx="12" fill="#4a6155" stroke="#c9b991" stroke-width="4"/><path d="M163 114h314" stroke="#c9b991" stroke-width="3"/>';
 for(const x of [214,320,426])s+='<circle cx="'+x+'" cy="89" r="26" fill="url(#imetal)" stroke="#615d4e" stroke-width="4"/><circle cx="'+x+'" cy="89" r="12" fill="#3f625a" stroke="#dacba4" stroke-width="3"/><path d="M'+(x-10)+' 144h20" stroke="#e1c79a" stroke-width="7"/>';
 s+='<path d="M240 89h54m52 0h54" stroke="#d8c29a" stroke-width="5"/>';
 }else if(id==='scriptorium'){
 for(const x of [130,437]){s+='<rect x="'+x+'" y="43" width="75" height="128" fill="#6b5c48" stroke="#c1aa82" stroke-width="3"/>';for(let j=0;j<3;j++){s+='<path d="M'+x+' '+(82+j*39)+'h75" stroke="#b5a17f" stroke-width="4"/>';for(let k=0;k<6;k++)s+='<rect x="'+(x+5+k*10)+'" y="'+(54+j*39)+'" width="8" height="'+(22+k%3*3)+'" fill="'+['#a78d65','#5f8072','#92756b'][k%3]+'"/>';}}
 s+='<path d="M238 148l39-39h92l33 39v21H238Z" fill="#9f8765" stroke="#d0bb92" stroke-width="3"/><path d="M275 105q24-9 45 4q21-13 45-4v34q-26-8-45 5q-20-13-45-5Z" fill="#f0ddba" stroke="#a99878" stroke-width="2"/><path d="M320 109v35m-39-29h29m-29 7h29m20-7h29m-29 7h29" stroke="#a5987d"/>';
 }else{
 s+='<path d="M320 47v115M254 173h132l-14-11H268Z" stroke="#c6ad7d" stroke-width="8" fill="#8e795a"/><circle cx="320" cy="69" r="8" fill="#e3c88e"/><path d="M195 74h250M220 74l-40 69m40-69 40 69M420 74l-40 69m40-69 40 69" stroke="#d3bd8b" stroke-width="3" fill="none"/><path d="M170 143h100q-10 23-50 23t-50-23M370 143h100q-10 23-50 23t-50-23" fill="url(#imetal)" stroke="#71634e" stroke-width="2"/><rect x="202" y="117" width="36" height="26" rx="4" fill="#60837a" stroke="#d2c49c" stroke-width="2"/><rect x="402" y="117" width="36" height="26" rx="4" fill="#b79a69" stroke="#d2c49c" stroke-width="2"/>';
 }
 for(const x of [108,532])s+='<circle cx="'+x+'" cy="66" r="36" fill="url(#ilight)" data-room-motion="algebra"/><path d="M'+(x-8)+' 54h16l-3 23h-10Z" fill="#e6c98a"/>';
 return s+'<path d="M0 0H42L30 220H0ZM598 0H640V220H610Z" fill="#2b4038"/><path d="M105 207l45-17h340l45 17v13H105Z" fill="#625b49" stroke="#b9aa82" stroke-width="2"/></svg>';
}
