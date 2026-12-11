export function batisseursInterior(id,done=false){
 if(!['mirror','triangle','quad'].includes(id))return '';
 let s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 220" aria-hidden="true" data-interior="'+id+'" data-restored="'+done+'"><defs><linearGradient id="bwall" x2="0" y2="1"><stop stop-color="#8f829e"/><stop offset="1" stop-color="#35445c"/></linearGradient><radialGradient id="blight"><stop stop-color="#f5dbb6" stop-opacity="'+(done?'.85':'.23')+'"/><stop offset="1" stop-color="#f5dbb6" stop-opacity="0"/></radialGradient></defs><rect width="640" height="220" fill="url(#bwall)"/><path d="M0 0L90 32H550L640 0V220L550 174H90L0 220Z" fill="#28374d" opacity=".45"/><path d="M90 174H550L640 220H0Z" fill="#928699"/>';
 for(let i=0;i<9;i++)s+='<path d="M'+(90+i*57)+' 174L'+(-65+i*96)+' 220" stroke="#e0c9b8" opacity=".25"/>';
 for(let i=0;i<52;i++){const x=105+i*83%430,y=32+i*47%134;s+='<path d="M'+x+' '+y+'l'+(3+i%7)+' 1" stroke="#e1cddb" opacity=".17"/>';}
 s+='<path d="M95 170V67Q95 20 160 20H480Q545 20 545 67V170" fill="none" stroke="#c6b7cd" stroke-width="6"/><ellipse cx="320" cy="100" rx="185" ry="110" fill="url(#blight)" data-room-motion="builder"/>';
 if(id==='mirror'){
 s+='<rect x="234" y="25" width="172" height="148" rx="6" fill="#4a5971" stroke="#e0c6b2" stroke-width="4"/>';
 for(let i=0;i<5;i++)for(let j=0;j<4;j++){const x=251+i*34,y=44+j*36;s+='<path d="M'+x+' '+(y-14)+'l14 14-14 14-14-14Z" fill="'+(['#c4a4b7','#b8c5c3','#d8bc8c'][(Math.abs(i-2)+Math.min(j,3-j))%3])+'" stroke="#8a7c98" stroke-width="1.4"/>';}
 s+='<circle cx="320" cy="99" r="5" fill="#f3ddb0"/><path d="M266 51L374 147M374 51L266 147" stroke="#f3ddb0" opacity=".48" stroke-dasharray="4 4"/>';
 }else if(id==='triangle'){
 s+='<path d="M181 171V91Q320-38 459 91V171" fill="none" stroke="#d9c6bc" stroke-width="16"/><path d="M218 171V99Q320 5 422 99V171" fill="none" stroke="#958aa5" stroke-width="8"/><path d="M242 161L320 53 398 161Z" fill="#b5a1bb44" stroke="#e9d2b5" stroke-width="3"/><path d="M320 58L289 137M320 58L351 137" stroke="#e1c49c" stroke-width="6" stroke-linecap="round"/><circle cx="320" cy="58" r="7" fill="#d6b985" stroke="#88768e"/>';
 }else{
 s+='<path d="M194 171V62H446V171" fill="#74718d" stroke="#d8c5be" stroke-width="6"/><path d="M224 136L354 136 416 62H286Z" fill="#86a8b3" stroke="#e9d2b5" stroke-width="3"/><path d="M224 136L416 62M354 136L286 62" stroke="#eee0bf" stroke-width="2"/><circle cx="320" cy="99" r="5" fill="#e8ca96"/><path d="M245 151h150" stroke="#c3a98c" stroke-width="5"/>';
 }
 for(const x of [108,532])s+='<circle cx="'+x+'" cy="66" r="36" fill="url(#blight)" data-room-motion="builder"/><path d="M'+(x-8)+' 54h16l-3 23h-10Z" fill="#e7d0ae"/>';
 return s+'<path d="M0 0H42L30 220H0ZM598 0H640V220H610Z" fill="#39465b"/><path d="M105 207l45-17h340l45 17v13H105Z" fill="#6b627c" stroke="#c9b5b7" stroke-width="2"/></svg>';
}
