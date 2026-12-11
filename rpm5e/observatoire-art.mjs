export function observatoireInterior(id,done=false){
 if(!['archive','charts','chance'].includes(id))return '';
 let s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 220" aria-hidden="true" data-interior="'+id+'" data-restored="'+done+'"><defs><linearGradient id="owall" x2="0" y2="1"><stop stop-color="#779ca4"/><stop offset="1" stop-color="#284557"/></linearGradient><radialGradient id="olight"><stop stop-color="#f4e3b2" stop-opacity="'+(done?'.85':'.23')+'"/><stop offset="1" stop-color="#f4e3b2" stop-opacity="0"/></radialGradient></defs><rect width="640" height="220" fill="url(#owall)"/><path d="M0 0L90 32H550L640 0V220L550 174H90L0 220Z" fill="#203b4b" opacity=".45"/><path d="M90 174H550L640 220H0Z" fill="#82978e"/>';
 for(let i=0;i<9;i++)s+='<path d="M'+(90+i*57)+' 174L'+(-65+i*96)+' 220" stroke="#d0ddc4" opacity=".25"/>';
 for(let i=0;i<52;i++){const x=105+i*83%430,y=32+i*47%134;s+='<path d="M'+x+' '+y+'l'+(3+i%7)+' 1" stroke="#d9e3ce" opacity=".18"/>';}
 s+='<path d="M95 170V67Q95 20 160 20H480Q545 20 545 67V170" fill="none" stroke="#b8cdbb" stroke-width="6"/><ellipse cx="320" cy="100" rx="185" ry="110" fill="url(#olight)" data-room-motion="observatory"/>';
 if(id==='archive'){
 for(const x of [126,440]){s+='<rect x="'+x+'" y="43" width="74" height="128" fill="#5a736f" stroke="#c1c5aa" stroke-width="3"/>';for(let j=0;j<3;j++){s+='<path d="M'+x+' '+(82+j*39)+'h74" stroke="#b9b99a" stroke-width="4"/>';for(let k=0;k<6;k++)s+='<rect x="'+(x+5+k*10)+'" y="'+(54+j*39)+'" width="8" height="'+(22+k%3*3)+'" fill="'+['#d0b886','#88b7b6','#ad9788'][k%3]+'"/>';}}
 s+='<path d="M226 156l30-57h128l30 57v15H226Z" fill="#778c80" stroke="#d4c8a7" stroke-width="3"/><rect x="260" y="104" width="120" height="43" fill="#e5d6b0" stroke="#a9a58b"/><path d="M291 104v43M260 118h120M260 132h120" stroke="#7b998e"/>';
 }else if(id==='charts'){
 s+='<rect x="194" y="31" width="252" height="142" rx="5" fill="#254f60" stroke="#c6d3bc" stroke-width="4"/><path d="M218 47v108h210" stroke="#d6e0c9" stroke-width="2" fill="none"/>';
 for(let i=0;i<5;i++){const h=[37,70,53,92,65][i];s+='<rect x="'+(232+i*37)+'" y="'+(153-h)+'" width="24" height="'+h+'" fill="#8fbdb6" stroke="#d3e2cc"/>';}
 s+='<path d="M221 87h203" stroke="#f0c98e" stroke-dasharray="4 4" opacity=".7"/>';
 }else{
 s+='<circle cx="320" cy="91" r="65" fill="#315464" stroke="#ddcda3" stroke-width="5"/>';
 for(let i=0;i<8;i++){const a=i*Math.PI/4,b=a+Math.PI/4;s+='<path d="M320 91L'+(320+59*Math.cos(a))+' '+(91+59*Math.sin(a))+'A59 59 0 0 1 '+(320+59*Math.cos(b))+' '+(91+59*Math.sin(b))+'Z" fill="'+(i%2?'#72a5b6':'#d9b880')+'" stroke="#4d717b"/>';}
 s+='<circle cx="320" cy="91" r="7" fill="#e8d4a7"/><path d="M311 18h18l-9 17Z" fill="#f3ddac"/><path d="M320 156v18" stroke="#d9c9a1" stroke-width="9"/>';
 for(const [x,y] of [[169,121],[424,115]]){s+='<rect x="'+x+'" y="'+y+'" width="43" height="43" rx="6" fill="#d9dfc9" stroke="#7f9d99" stroke-width="3"/>';for(const [u,v] of [[10,10],[33,10],[21,21],[10,33],[33,33]])s+='<circle cx="'+(x+u)+'" cy="'+(y+v)+'" r="3" fill="#466a76"/>';}
 }
 for(const x of [108,532])s+='<circle cx="'+x+'" cy="66" r="36" fill="url(#olight)" data-room-motion="observatory"/><path d="M'+(x-8)+' 54h16l-3 23h-10Z" fill="#e6d3a8"/>';
 return s+'<path d="M0 0H42L30 220H0ZM598 0H640V220H610Z" fill="#2c4b57"/><path d="M105 207l45-17h340l45 17v13H105Z" fill="#546d74" stroke="#c4c9ac" stroke-width="2"/></svg>';
}
