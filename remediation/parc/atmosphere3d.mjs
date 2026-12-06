// Deterministic decorative depth. Static by default; CSS moves only a few points.
const f=x=>x.toFixed(2);
export function atmosphere(id='day',enabled=true){
 if(!enabled)return '';
 const tint=id==='amber'?'#ffcf89':id==='cool'?'#a6d9e8':'#e8d2a7';
 let s='<g class="workshop-atmosphere" aria-hidden="true" pointer-events="none">';
 // The central working area is deliberately left free of particles.
 for(let i=0;i<18;i++){
  const side=i%2,x=side?800+(i*37)%120:40+(i*37)%120,y=65+(i*73)%380;
  s+='<circle class="dustV104" cx="'+x+'" cy="'+y+'" r="'+f(.7+(i%4)*.35)+'" fill="'+tint+'" opacity="'+f(.18+(i%5)*.09)+'"/>';
 }
 return s+'</g>';
}
export function floorShadow(bounds,light='day'){
 const rx=Math.min(210,Math.max(28,bounds.width*.46)),ry=Math.max(8,rx*.1),shift=light==='amber'?22:light==='cool'?-20:0;
 return '<g aria-hidden="true" pointer-events="none">'+[1.18,1,.78].map((k,i)=>'<ellipse cx="'+(480+shift)+'" cy="427" rx="'+f(rx*k)+'" ry="'+f(ry*k)+'" fill="#071119" opacity="'+[.12,.18,.24][i]+'"/>').join('')+'</g>';
}
