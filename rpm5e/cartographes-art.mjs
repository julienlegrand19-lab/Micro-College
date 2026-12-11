export function cartographesInterior(id,done=false){
 if(!['maproom','prism','cylinder'].includes(id))return '';
 let s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 220" aria-hidden="true" data-interior="'+id+'" data-restored="'+done+'"><defs><linearGradient id="cwall" x2="0" y2="1"><stop stop-color="#6f9191"/><stop offset="1" stop-color="#304d57"/></linearGradient><linearGradient id="cmetal" x2="1" y2="1"><stop stop-color="#dfd0a8"/><stop offset="1" stop-color="#879c91"/></linearGradient><radialGradient id="clight"><stop stop-color="#f2e7b5" stop-opacity="'+(done?'.85':'.23')+'"/><stop offset="1" stop-color="#f2e7b5" stop-opacity="0"/></radialGradient></defs><rect width="640" height="220" fill="url(#cwall)"/><path d="M0 0L90 32H550L640 0V220L550 174H90L0 220Z" fill="#203c45" opacity=".45"/><path d="M90 174H550L640 220H0Z" fill="#919783"/>';
 for(let i=0;i<9;i++)s+='<path d="M'+(90+i*57)+' 174L'+(-65+i*96)+' 220" stroke="#d3ddc2" opacity=".25"/>';
 for(let i=0;i<55;i++){const x=105+i*83%430,y=32+i*47%134;s+='<path d="M'+x+' '+y+'l'+(3+i%7)+' 1" stroke="#e0e6cd" opacity=".17"/>';}
 s+='<path d="M95 170V67Q95 20 160 20H480Q545 20 545 67V170" fill="none" stroke="#c0c6a9" stroke-width="6"/><ellipse cx="320" cy="100" rx="185" ry="110" fill="url(#clight)" data-room-motion="survey"/>';
 if(id==='maproom'){
 s+='<rect x="215" y="28" width="210" height="145" rx="5" fill="#d9d3ae" stroke="#7a8b81" stroke-width="5"/>';
 for(let i=1;i<10;i++)s+='<path d="M'+(215+i*21)+' 32v137" stroke="#829b91" opacity=".6"/>';
 for(let i=1;i<7;i++)s+='<path d="M219 '+(28+i*20)+'h202" stroke="#829b91" opacity=".6"/>';
 s+='<path d="M235 125l35-39 24 12 35-45 48 36 27 48-47 15-63-18-46 17Z" fill="#789b82" stroke="#507e79" stroke-width="2"/><path d="M258 139L294 98 329 53 377 89" fill="none" stroke="#f8e4ae" stroke-width="2" stroke-dasharray="4 4"/><circle cx="329" cy="53" r="5" fill="#bb765d"/><circle cx="294" cy="98" r="5" fill="#bb765d"/>';
 }else if(id==='prism'){
 s+='<g transform="translate(260 98)"><path d="M-55 45L0-55 55 45Z" fill="#d8c696" stroke="#75928c" stroke-width="2"/><path d="M0-55l91-25 55 100-91 25Z" fill="#8bb4ac" stroke="#75928c" stroke-width="2"/><path d="M-55 45l91-25h110l-91 25Z" fill="#668f91" stroke="#75928c" stroke-width="2"/></g><path d="M173 163h294" stroke="#d8cfab" stroke-width="5"/>';
 }else{
 for(const [x,r,h] of [[267,47,105],[384,34,81]])s+='<g transform="translate('+x+' 165)"><path d="M'+(-r)+' '+(-h)+'V0Q0 20 '+r+' 0V'+(-h)+'Z" fill="url(#cmetal)" stroke="#6c938e" stroke-width="3"/><ellipse cy="'+(-h)+'" rx="'+r+'" ry="16" fill="#9cc5c3" stroke="#e1dec0" stroke-width="3"/><path d="M'+(-r)+' -20Q0 0 '+r+' -20" stroke="#d5c6a2" stroke-width="5" fill="none"/></g>';
 }
 for(const x of [108,532])s+='<circle cx="'+x+'" cy="66" r="36" fill="url(#clight)" data-room-motion="survey"/><path d="M'+(x-8)+' 54h16l-3 23h-10Z" fill="#e6d3a8"/>';
 return s+'<path d="M0 0H42L30 220H0ZM598 0H640V220H610Z" fill="#2c4b50"/><path d="M105 207l45-17h340l45 17v13H105Z" fill="#536f70" stroke="#c4c9ac" stroke-width="2"/></svg>';
}
