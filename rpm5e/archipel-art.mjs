// R5.11: maritime interiors, material and restoration effects are cosmetic only.
export function archipelInterior(id,done=false){
 if(!['port','bridge','lighthouse'].includes(id))return '';
 let s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 220" aria-hidden="true" data-interior="'+id+'" data-restored="'+done+'"><defs><linearGradient id="awall" x2="0" y2="1"><stop stop-color="#728f8c"/><stop offset="1" stop-color="#24444b"/></linearGradient><linearGradient id="awood" x2="1" y2="1"><stop stop-color="#d8bc87"/><stop offset="1" stop-color="#7c6550"/></linearGradient><radialGradient id="alight"><stop stop-color="#ffe2a1" stop-opacity="'+(done?'.85':'.23')+'"/><stop offset="1" stop-color="#ffe2a1" stop-opacity="0"/></radialGradient></defs><rect width="640" height="220" fill="url(#awall)"/><path d="M0 0L90 32H550L640 0V220L550 174H90L0 220Z" fill="#1d363d" opacity=".4"/><path d="M90 174H550L640 220H0Z" fill="#8e866c"/>';
 for(let i=0;i<10;i++)s+='<path d="M'+(90+i*51)+' 174L'+(-65+i*84)+' 220" stroke="#e4cda2" opacity=".25"/>';
 for(let i=0;i<54;i++){const x=100+i*83%440,y=32+i*47%134;s+='<path d="M'+x+' '+y+'l'+(3+i%7)+' 1" stroke="#d0dfc0" opacity=".16"/>';}
 s+='<path d="M95 170V67Q95 20 160 20H480Q545 20 545 67V170" fill="none" stroke="#c4b38a" stroke-width="6"/>';
 if(id==='port'){
  for(const [x,y] of [[152,121],[199,121],[175,83],[412,121],[459,121]])s+='<rect x="'+x+'" y="'+y+'" width="43" height="42" rx="2" fill="url(#awood)" stroke="#5e564b" stroke-width="2"/><path d="M'+(x+3)+' '+(y+3)+'l37 36m-37 0 37-36" stroke="#c1a477" stroke-width="3"/>';
  s+='<path d="M242 169V61Q320 24 398 61V169Z" fill="#265868" stroke="#c9d6b5" stroke-width="4"/><path d="M247 121q37-13 73 0t73 0v48H247Z" fill="#6db3ae"/><path d="M270 151h105l-19 15h-67Z" fill="#986e50"/><path d="M320 151V83l-43 62h43M325 91l38 54h-38Z" fill="#f5e1b3" stroke="#a9a28d" stroke-width="2"/>';
 }else if(id==='bridge'){
  s+='<path d="M151 167V62h338v105" fill="none" stroke="#b2b299" stroke-width="11"/><path d="M150 161q170-119 340 0" fill="none" stroke="#d6c69d" stroke-width="13"/><path d="M150 161q170-119 340 0" fill="none" stroke="#6e7667" stroke-width="2"/>';
  for(let i=0;i<12;i++){const x=154+i*29,y=145-49*Math.sin(i*Math.PI/11);s+='<rect x="'+x+'" y="'+y+'" width="25" height="11" fill="'+(done||i%4!==2?'#c5ad7f':'#32494c')+'" stroke="#8e876c" stroke-width="1.5"/>';}
  s+='<path d="M160 177q80-8 160 0t160 0" fill="none" stroke="#91cec2" stroke-width="3" data-room-motion="wave"/>';
 }else{
  s+='<path d="M239 171V72Q320 15 401 72V171Z" fill="#345765" stroke="#c5c6a9" stroke-width="5"/><path d="M275 83H365V156H275Z" fill="#9db8a9" stroke="#d2c49b" stroke-width="5"/><ellipse cx="320" cy="119" rx="130" ry="76" fill="url(#alight)" data-room-motion="beacon"/><circle cx="320" cy="119" r="27" fill="#ddc588" stroke="#6e8279" stroke-width="5"/><path d="M320 88v62M289 119h62" stroke="#718a80" stroke-width="3"/><path d="M310 154h20l12 18h-44Z" fill="#ad946e"/>';
 }
 for(const x of [115,525])s+='<path d="M'+(x-8)+' 54h16l-3 22h-10Z" fill="#e1c794"/><circle cx="'+x+'" cy="67" r="32" fill="url(#alight)" data-room-motion="beacon"/>';
 return s+'<path d="M0 0H42L30 220H0ZM598 0H640V220H610Z" fill="#253e42"/><path d="M100 210l50-19h340l50 19v10H100Z" fill="#554f43" stroke="#baa77d" stroke-width="2"/></svg>';
}
