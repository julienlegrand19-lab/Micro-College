export function marchandInterior(id,done=false){
 if(!['market','discount','scale'].includes(id))return '';
 let s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 220" aria-hidden="true" data-interior="'+id+'" data-restored="'+done+'"><defs><linearGradient id="mwall" x2="0" y2="1"><stop stop-color="#9d9b7c"/><stop offset="1" stop-color="#344b45"/></linearGradient><linearGradient id="mwood" x2="1" y2="1"><stop stop-color="#dec08a"/><stop offset="1" stop-color="#80674e"/></linearGradient><radialGradient id="mlight"><stop stop-color="#ffe2aa" stop-opacity="'+(done?'.85':'.23')+'"/><stop offset="1" stop-color="#ffe2aa" stop-opacity="0"/></radialGradient></defs><rect width="640" height="220" fill="url(#mwall)"/><path d="M0 0L90 32H550L640 0V220L550 174H90L0 220Z" fill="#243d3c" opacity=".45"/><path d="M90 174H550L640 220H0Z" fill="#918b70"/>';
 for(let i=0;i<9;i++)s+='<path d="M'+(90+i*57)+' 174L'+(-65+i*96)+' 220" stroke="#e1cf9f" opacity=".25"/>';
 for(let i=0;i<60;i++){const x=105+i*83%430,y=32+i*47%134;s+='<path d="M'+x+' '+y+'l'+(3+i%7)+' 1" stroke="#dfdbc1" opacity=".17"/>';}
 s+='<path d="M95 170V67Q95 20 160 20H480Q545 20 545 67V170" fill="none" stroke="#cabf99" stroke-width="6"/><ellipse cx="320" cy="100" rx="185" ry="110" fill="url(#mlight)" data-room-motion="merchant"/>';
 if(id==='market'){
 s+='<path d="M185 54h270l20 34H165Z" fill="#e8d1a2" stroke="#a78b6e" stroke-width="2"/>';
 for(let i=0;i<6;i++)s+='<path d="M'+(185+i*45)+' 54h22l2 34h-24Z" fill="#b87961"/>';
 s+='<path d="M175 88v84M465 88v84" stroke="#c1a477" stroke-width="6"/><rect x="187" y="137" width="266" height="35" fill="url(#mwood)" stroke="#baa37d" stroke-width="3"/>';
 for(const [x,y] of [[214,107],[262,105],[350,106],[396,107]])s+='<rect x="'+x+'" y="'+y+'" width="43" height="30" fill="url(#mwood)" stroke="#695a48" stroke-width="2"/><path d="M'+(x+3)+' '+(y+3)+'l37 24m-37 0 37-24" stroke="#d5b17b" stroke-width="2"/>';
 }else if(id==='discount'){
 s+='<rect x="209" y="27" width="222" height="137" rx="6" fill="#355751" stroke="#dbcca6" stroke-width="4"/>';
 for(let j=0;j<10;j++)for(let i=0;i<10;i++)s+='<rect x="'+(254+i*13)+'" y="'+(32+j*13)+'" width="11" height="11" fill="'+(j<3?'#d7b57b':'#6d8d78')+'" stroke="#b3bf9e" stroke-width=".5"/>';
 }else{
 s+='<path d="M212 35h216v134H212Z" fill="#e4d6a7" stroke="#ab9a75" stroke-width="4"/><path d="M222 117l33-56 49 15 34-32 58 45 21 47-49 15-45-21-46 17Z" fill="#8ca38a" stroke="#557e78" stroke-width="2"/><path d="M244 125L278 85 338 44 390 99" stroke="#785c4b" stroke-width="2" stroke-dasharray="5 4" fill="none"/><path d="M236 153h90m-90-4v8m30-8v8m30-8v8m30-8v8" stroke="#526861" stroke-width="2"/><circle cx="396" cy="56" r="16" fill="#a9b79a" stroke="#6b8b7b"/><path d="M396 43l5 13-5 13-5-13Z" fill="#e8cd93"/>';
 }
 for(const x of [108,532])s+='<circle cx="'+x+'" cy="66" r="36" fill="url(#mlight)" data-room-motion="merchant"/><path d="M'+(x-8)+' 54h16l-3 23h-10Z" fill="#e6c98a"/>';
 return s+'<path d="M0 0H42L30 220H0ZM598 0H640V220H610Z" fill="#344b45"/><path d="M105 207l45-17h340l45 17v13H105Z" fill="#6c6451" stroke="#c8b78e" stroke-width="2"/></svg>';
}
