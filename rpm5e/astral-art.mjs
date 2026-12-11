export function astralInterior(id,done=false){
 if(!['square','cube','orbit'].includes(id))return '';
 let s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 220" aria-hidden="true" data-interior="'+id+'" data-restored="'+done+'"><defs><linearGradient id="astwall" x2="0" y2="1"><stop stop-color="#686d99"/><stop offset="1" stop-color="#26334e"/></linearGradient><radialGradient id="astglow"><stop stop-color="#d8eaff" stop-opacity="'+(done?'.85':'.25')+'"/><stop offset="1" stop-color="#b6a7ec" stop-opacity="0"/></radialGradient></defs><rect width="640" height="220" fill="url(#astwall)"/><path d="M0 0L90 32H550L640 0V220L550 174H90L0 220Z" fill="#18263d" opacity=".45"/><path d="M90 174H550L640 220H0Z" fill="#77788e"/>';
 for(let i=0;i<9;i++)s+='<path d="M'+(90+i*57)+' 174L'+(-65+i*96)+' 220" stroke="#d1c6e4" opacity=".25"/>';
 s+='<path d="M95 170V67Q95 20 160 20H480Q545 20 545 67V170" fill="none" stroke="#b8afcf" stroke-width="6"/><ellipse cx="320" cy="102" rx="170" ry="108" fill="url(#astglow)" data-room-motion="astral"/>';
 for(let i=0;i<46;i++){const x=114+i*83%412,y=35+i*47%130;s+='<circle cx="'+x+'" cy="'+y+'" r="'+(.6+i%3*.45)+'" fill="#d6e0f7" opacity=".32"/>';}
 if(id==='square'){
  s+='<rect x="248" y="30" width="144" height="144" rx="6" fill="#293955" stroke="#ddd0ed" stroke-width="4"/>';
  for(let i=0;i<25;i++)s+='<rect x="'+(254+i%5*27)+'" y="'+(36+Math.floor(i/5)*27)+'" width="24" height="24" rx="3" fill="'+(done?'#dce8f8':'#7a8dbb')+'" stroke="#b9c9e6"/>';
 }else if(id==='cube'){
  for(let z=2;z>=0;z--)for(let y=0;y<3;y++)for(let x=0;x<3;x++){
   const a=320+(x-y)*23,b=158+(x+y)*11-z*28-44;
   s+='<g transform="translate('+a+' '+b+')"><path d="M-22 0L0-11 22 0 0 11Z" fill="'+(done?'#e1eff8':'#a7c3e1')+'" stroke="#7485a8"/><path d="M-22 0v24L0 35V11Z" fill="#839bc6" stroke="#6479a2"/><path d="M0 11L22 0v24L0 35Z" fill="#526b9a" stroke="#6479a2"/></g>';
  }
 }else{
  s+='<circle cx="320" cy="86" r="62" fill="#273755" stroke="#c7bed7" stroke-width="5"/><ellipse cx="320" cy="86" rx="54" ry="19" fill="none" stroke="#8fa9d9" stroke-width="2" transform="rotate(-25 320 86)"/><path d="M281 130L350 43 374 60 304 147Z" fill="#c6ad90" stroke="#5d6480" stroke-width="4"/><ellipse cx="362" cy="51" rx="14" ry="9" fill="#b7e0ef" stroke="#f3dfb2" stroke-width="3" transform="rotate(37 362 51)"/><path d="M310 140v32M310 145l-29 29M310 145l29 29" stroke="#c5b2a1" stroke-width="5"/>';
 }
 for(const x of [115,525])s+='<circle cx="'+x+'" cy="67" r="32" fill="url(#astglow)" data-room-motion="astral"/><circle cx="'+x+'" cy="67" r="6" fill="#e1def3"/>';
 return s+'<path d="M0 0H42L30 220H0ZM598 0H640V220H610Z" fill="#26344d"/><path d="M105 207l45-17h340l45 17v13H105Z" fill="#3c4561" stroke="#b7b2d1" stroke-width="2"/></svg>';
}
