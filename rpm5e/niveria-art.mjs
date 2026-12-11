// Nivéria's three illustrated interiors, with independent decorative restoration states.
export function niveriaInterior(id,done=false){
 if(!['refuge','ascenseur','grotte'].includes(id))return '';
 const glow=done?'#d8fbf2':'#6596bc';
 let s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 220" aria-hidden="true" data-interior="'+id+'" data-restored="'+done+'"><defs><linearGradient id="nwall" x2="0" y2="1"><stop stop-color="#63839b"/><stop offset="1" stop-color="#23384e"/></linearGradient><linearGradient id="nice" x2="1" y2="1"><stop stop-color="#d7f0f3"/><stop offset="1" stop-color="#638cae"/></linearGradient><radialGradient id="nglow"><stop stop-color="'+glow+'" stop-opacity=".65"/><stop offset="1" stop-color="'+glow+'" stop-opacity="0"/></radialGradient></defs><rect width="640" height="220" fill="url(#nwall)"/><path d="M0 0L90 32H550L640 0V220L550 174H90L0 220Z" fill="#172a41" opacity=".4"/><path d="M90 174H550L640 220H0Z" fill="#658597"/>';
 for(let i=0;i<9;i++)s+='<path d="M'+(90+i*57)+' 174L'+(-65+i*96)+' 220" stroke="#d1e8e8" opacity=".25"/>';
 for(let i=0;i<40;i++){const x=100+i*83%440,y=32+i*47%134;s+='<path d="M'+x+' '+y+'l'+(3+i%7)+' 1" stroke="#c5e0e6" opacity=".18"/>';}
 if(id==='refuge'){
  s+='<path d="M220 174V60Q320 15 420 60V174Z" fill="#243d55" stroke="#d5e6e5" stroke-width="5"/><path d="M228 153l46-48 38 23 43-51 57 62v35H228Z" fill="url(#nice)"/><path d="M320 45v129M222 105h196" stroke="#8eabbc" stroke-width="5"/><rect x="139" y="45" width="28" height="120" rx="14" fill="#d8e8ec" stroke="#354d63" stroke-width="3"/><path d="M153 73v70" stroke="#b57079" stroke-width="7" stroke-linecap="round"/><circle cx="153" cy="148" r="10" fill="#b57079"/><path d="M480 174V64h36v110" fill="#776e73" stroke="#b8b8b1" stroke-width="3"/>';
 }else if(id==='ascenseur'){
  s+='<path d="M200 178V25H440V178" fill="none" stroke="#b4cbd2" stroke-width="13"/><path d="M207 39L433 164M433 39L207 164" stroke="#446179" stroke-width="9"/><path d="M285 26V99M355 26V99" stroke="#dce9e9" stroke-width="3"/><g data-room-motion="cabin"><rect x="260" y="83" width="120" height="80" rx="7" fill="#4a7188" stroke="#d7e9e9" stroke-width="4"/><rect x="274" y="95" width="92" height="42" fill="#b0dce5" stroke="#304f6b" stroke-width="3"/><path d="M320 95v42" stroke="#304f6b" stroke-width="3"/></g>';
 }else{
  s+='<path d="M151 174l31-95 58-38 31 38 47-61 55 60 41-32 63 48 24 80Z" fill="#263e58" stroke="#8ba8ba" stroke-width="4"/><ellipse cx="320" cy="115" rx="142" ry="95" fill="url(#nglow)" data-room-motion="crystal"/>';
  for(const [x,y,w,h] of [[255,172,40,103],[320,177,70,139],[385,171,38,91]])s+='<path d="M'+(x-w/2)+' '+y+'l-5 -'+(h*.58)+' '+(w/2+5)+' -'+(h*.42)+' '+(w/2+7)+' '+(h*.42)+' -7 '+(h*.58)+'Z" fill="url(#nice)" stroke="#c9eef1" stroke-width="2"/><path d="M'+x+' '+(y-h)+'v'+h+'" stroke="#e2f6f7" opacity=".65"/>';
 }
 for(const x of [100,540])s+='<path d="M'+(x-10)+' 57h20l-4 23h-12Z" fill="#cbe2d9"/><circle cx="'+x+'" cy="69" r="38" fill="url(#nglow)" data-room-motion="crystal"/>';
 s+='<path d="M0 0H42L30 220H0ZM598 0H640V220H610Z" fill="#23374e"/><path d="M105 207l45-17h340l45 17v13H105Z" fill="#314e65" stroke="#a5c5ce" stroke-width="2"/></svg>';return s;
}
