export function automatesInterior(id,done=false){
 if(!['robot','loops','logic'].includes(id))return '';
 let s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 220" aria-hidden="true" data-interior="'+id+'" data-restored="'+done+'"><defs><linearGradient id="awall" x2="0" y2="1"><stop stop-color="#788fa1"/><stop offset="1" stop-color="#23384e"/></linearGradient><radialGradient id="alight"><stop stop-color="#b8f5dd" stop-opacity="'+(done?'.85':'.23')+'"/><stop offset="1" stop-color="#b8f5dd" stop-opacity="0"/></radialGradient></defs><rect width="640" height="220" fill="url(#awall)"/><path d="M0 0L90 32H550L640 0V220L550 174H90L0 220Z" fill="#203448" opacity=".45"/><path d="M90 174H550L640 220H0Z" fill="#657f8d"/>';
 for(let i=0;i<9;i++)s+='<path d="M'+(90+i*57)+' 174L'+(-65+i*96)+' 220" stroke="#c3d6d3" opacity=".3"/>';
 for(let i=0;i<7;i++)s+='<path d="M95 '+(35+i*20)+'H545" stroke="#bed2d3" opacity=".15"/>';
 s+='<path d="M95 170V67Q95 20 160 20H480Q545 20 545 67V170" fill="none" stroke="#a5bec7" stroke-width="6"/><ellipse cx="320" cy="100" rx="185" ry="110" fill="url(#alight)" data-room-motion="automate"/>';
 if(id==='robot'){
 for(const [x,y] of [[225,85],[345,64]])s+='<g transform="translate('+x+' '+y+')"><rect x="0" y="0" width="72" height="52" rx="12" fill="#91b3c0" stroke="#d3e2d9" stroke-width="3"/><rect x="10" y="10" width="52" height="21" rx="5" fill="#263e55"/><circle cx="24" cy="20" r="4" fill="#bbf0d9"/><circle cx="48" cy="20" r="4" fill="#bbf0d9"/><path d="M15 52v19M57 52v19" stroke="#c2d6d5" stroke-width="9"/><path d="M0 38h-13M72 38h13" stroke="#a7bbc3" stroke-width="8"/></g>';
 }else if(id==='loops'){
 for(const [x,y,r] of [[270,88,45],[365,112,35]]){s+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#577489" stroke="#dac49b" stroke-width="7"/><circle cx="'+x+'" cy="'+y+'" r="'+(r*.55)+'" fill="#9eb4bb" stroke="#576d81" stroke-width="3"/>';for(let i=0;i<12;i++){const a=i*Math.PI/6;s+='<path d="M'+(x+Math.cos(a)*(r-5))+' '+(y+Math.sin(a)*(r-5))+'L'+(x+Math.cos(a)*(r+5))+' '+(y+Math.sin(a)*(r+5))+'" stroke="#d0bc93" stroke-width="7"/>';}}
 }else{
 s+='<path d="M320 27L389 65V141L320 179 251 141V65Z" fill="#3c596f" stroke="#c0d9d4" stroke-width="4"/><path d="M320 50L369 77V130L320 157 271 130V77Z" fill="#81b7bb" stroke="#bfe7d9" stroke-width="3"/><path d="M320 50V157M271 77L369 130M369 77L271 130" stroke="#d3eddf" stroke-width="2"/><circle cx="320" cy="103" r="64" fill="url(#alight)" data-room-motion="automate"/>';
 }
 for(const x of [108,532])s+='<circle cx="'+x+'" cy="66" r="36" fill="url(#alight)" data-room-motion="automate"/><rect x="'+(x-8)+'" y="58" width="16" height="16" rx="3" fill="#b9e8d9"/>';
 return s+'<path d="M0 0H42L30 220H0ZM598 0H640V220H610Z" fill="#2b4052"/><path d="M105 207l45-17h340l45 17v13H105Z" fill="#455e70" stroke="#a6c1c6" stroke-width="2"/></svg>';
}
