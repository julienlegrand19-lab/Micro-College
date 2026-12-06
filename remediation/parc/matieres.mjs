// V89: original deterministic ornamental and material layers.
// No filters on the mathematical overlay and no external images.
function random(seed){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};}
const f=n=>n.toFixed(2);
export const materialDefs=`<defs>
 <linearGradient id="ridge89" x1="0" y1="0" x2="0.9" y2="1"><stop stop-color="#b5bdcc"/><stop offset=".45" stop-color="#8294a8"/><stop offset="1" stop-color="#637988"/></linearGradient>
 <linearGradient id="brass89" x1="0" y1="0" x2="1" y2=".6"><stop stop-color="#6e492d"/><stop offset=".25" stop-color="#c59d62"/><stop offset=".45" stop-color="#f8dfa1"/><stop offset=".65" stop-color="#b68e4c"/><stop offset="1" stop-color="#63482e"/></linearGradient>
 <linearGradient id="steel89" x2="1" y2=".2"><stop stop-color="#404f55"/><stop offset=".48" stop-color="#e0e0cb"/><stop offset=".7" stop-color="#a7b3b0"/><stop offset="1" stop-color="#425156"/></linearGradient>
 <radialGradient id="amber89"><stop stop-color="#ffe2a6" stop-opacity=".8"/><stop offset="1" stop-color="#ffcb82" stop-opacity="0"/></radialGradient>
 <linearGradient id="plan89" x2="0" y2="1"><stop stop-color="#193845" stop-opacity=".93"/><stop offset="1" stop-color="#112731" stop-opacity=".96"/></linearGradient>
 <pattern id="vellum89" width="73" height="51" patternUnits="userSpaceOnUse"><path d="M3 9l2 1m12 18l3 -1m18 -22l2 2m25 21l3 1m-20 15l3 -1M7 46l3 -1" stroke="#7f613d" stroke-width=".7" opacity=".23"/><path d="M24 13l4 1m13 24l2 1m23 -30l3 1" stroke="#fff9dd" opacity=".7" stroke-width=".8"/></pattern>
 </defs>`;
export function ridges(){
 const rng=random(8901);let strata='';
 const slopes=[[0,239,112,113,181,174],[181,174,288,57,410,196],[410,196,510,107,615,194],[615,194,742,71,960,213]];
 for(const [x,y,peak,py,end,ey] of slopes){
  strata+=`<path d="M${peak} ${py}L${end} ${ey}L${peak+17} ${ey+25}Z" fill="#435a72" opacity=".26"/><path d="M${peak} ${py}L${peak-12} ${py+38}L${x} ${y}L${peak-30} ${py+67}Z" fill="#d2d8d1" opacity=".22"/>`;
  for(let i=0;i<18;i++){const t=.15+rng()*.75,xx=peak+(end-peak)*t,yy=py+(ey-py)*t;strata+=`<path d="M${f(xx)} ${f(yy+3)}l${f(-6-rng()*17)} ${f(10+rng()*32)} ${f(11+rng()*23)} ${f(4+rng()*13)}" fill="none" stroke="#485e73" stroke-width=".8" opacity=".22"/>`;}
 }return '<g pointer-events="none">'+strata+'</g>';
}
export function riverDetails(){
 const rng=random(8912);let s='';
 for(let i=0;i<110;i++){const y=328+rng()*210,x=155+rng()*650,w=(8+rng()*40)*(.4+(y-328)/210);s+=`<path d="M${f(x)} ${f(y)}q${f(w*.42)} ${f(-1-rng()*2)} ${f(w)} 0" fill="none" stroke="${i%3?'#d8d9bc':'#203f4b'}" opacity="${f(.06+rng()*.15)}" stroke-width="${f(.5+(y-328)/150)}"/>`;}
 return '<g pointer-events="none">'+s+'</g>';
}
export function banks(){
 const rng=random(8924);let s='';
 for(let i=0;i<80;i++){
  const right=i%2,x=right?821+rng()*125:12+rng()*126,y=343+rng()*184,w=5+rng()*19,h=2+rng()*7;
  s+=`<path d="M${f(x)} ${f(y)}l${f(w*.35)} ${f(-h)} ${f(w*.8)} ${f(h*.25)} ${f(w*.25)} ${f(h*.85)}Z" fill="${['#718071','#a69b7a','#4a605b'][i%3]}" opacity=".7"/>`;
  if(i%3===0)s+=`<path d="M${f(x)} ${f(y)}q-4 -9 -7 -12m7 12q4 -12 8 -14" stroke="#8c9a67" stroke-width="1.5" fill="none"/>`;
 }
 return '<g pointer-events="none">'+s+'</g>';
}
export function buildingFinish(){
 let s='';for(const [x,y,scale] of [[11,284,.96],[84,280,.66],[825,277,.91],[893,300,.68]]){
  s+=`<g transform="translate(${x} ${y}) scale(${scale})"><g stroke="#4b3930" opacity=".35" stroke-width="1">`;
  for(let row=0;row<5;row++){const yy=-57-row*6,half=38-row*7;for(let xx=41-half;xx<41+half;xx+=9)s+=`<path d="M${xx} ${yy}l3 -5"/>`;}
  s+=`</g><path d="M-4 -55L41 -89L89 -55" fill="none" stroke="#f4c38d" stroke-width="2" opacity=".55"/><rect x="31" y="-3" width="25" height="3" rx="1" fill="#908471"/><path d="M13 -28H31M57 -28H74" stroke="#8d7450" stroke-width="3"/><circle cx="23" cy="-35" r="20" fill="url(#amber89)" opacity=".32"/></g>`;
 }return s;
}
export function workshopTools(){
 // Decorative brass divider and authentic graduated ruler on the unused margins.
 const rulerTicks=Array.from({length:24},(_,i)=>`<path d="M0 ${i*8+9}h${i%5===0?24:i%2===0?16:9}" stroke="#3d3228" stroke-width="${i%5===0?1.5:.85}"/>`).join('');
 const numbers=Array.from({length:5},(_,i)=>`<text x="30" y="${i*40+14}" fill="#392f25" font-size="9" font-family="Georgia,serif">${i}</text>`).join('');
 return `<g pointer-events="none" filter="url(#shadow)">
 <g transform="translate(78 230) rotate(-17)"><rect x="-3" y="-3" width="64" height="207" rx="5" fill="#3c2b21"/><rect width="58" height="201" rx="4" fill="url(#brass89)" stroke="#d7bb80" stroke-width="1.2"/><rect x="4" y="4" width="50" height="193" rx="2" fill="none" stroke="#7e5a36" opacity=".7"/>${rulerTicks}${numbers}<path d="M51 5V196" stroke="#ffe0a6" stroke-width="2" opacity=".55"/></g>
 <g transform="translate(815 220) rotate(12)"><path d="M0 5L-34 155L-23 159L9 30L43 160L55 155L14 5Z" fill="url(#brass89)" stroke="#49382a" stroke-width="2"/><path d="M-28 151L-35 178L-27 167M49 151L60 178L53 166" stroke="url(#steel89)" stroke-width="4" fill="none"/><circle cx="7" cy="12" r="15" fill="url(#brass89)" stroke="#6e4a2d" stroke-width="2"/><circle cx="7" cy="12" r="6" fill="#614630"/><path d="M2 12H12" stroke="#f5d399" stroke-width="1.5"/><path d="M2 -9v-13h10V-9" fill="url(#brass89)" stroke="#745437"/><path d="M-9 85L33 84" stroke="url(#steel89)" stroke-width="4"/><circle cx="13" cy="84" r="5" fill="url(#brass89)" stroke="#725536"/><path d="M-5 33L-29 143M16 33L45 145" fill="none" stroke="#ffedba" stroke-width="1.6" opacity=".7"/></g>
 </g>`;
}
export function paperFinish(){
 return `<g pointer-events="none"><rect x="239" y="40" width="482" height="458" rx="4" fill="url(#vellum89)" opacity=".36"/><rect x="248" y="49" width="464" height="440" rx="2" fill="none" stroke="#b89960" stroke-width=".7"/><path d="M252 69V54H269M691 54H708V69M252 469V484H269M691 484H708V469" stroke="#977447" stroke-width="2" fill="none"/><path d="M243 491H717" stroke="#755536" opacity=".4"/><text x="480" y="64" text-anchor="middle" fill="#765e41" font-family="Georgia,serif" font-size="11" letter-spacing="3">TABLE DE GÉOMÉTRIE</text></g>`;
}
export function planTrim(){
 return `<g pointer-events="none"><rect x="253" y="82" width="459" height="292" rx="13" fill="none" stroke="#a9b5b3" stroke-opacity=".35" stroke-width="1"/><path d="M263 112V92H286M678 92H702V112M263 343V364H286M678 364H702V343" fill="none" stroke="#d8bb7e" stroke-width="2"/>${[260,704].flatMap(x=>[90,366].map(y=>`<circle cx="${x}" cy="${y}" r="3" fill="url(#brass89)" stroke="#594d38" stroke-width=".6"/>`)).join('')}</g>`;
}
