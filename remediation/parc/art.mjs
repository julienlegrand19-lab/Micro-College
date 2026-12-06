// Original vector scenery. Fixed seed; no network assets.
function rng(seed){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};}
const defs=`<defs>
 <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#314a76"/><stop offset=".58" stop-color="#a8bdc9"/><stop offset="1" stop-color="#f8c995"/></linearGradient>
 <linearGradient id="water" x2=".15" y2="1"><stop stop-color="#6b9b9b"/><stop offset="1" stop-color="#173a4b"/></linearGradient>
 <linearGradient id="rock" x2=".5" y2="1"><stop stop-color="#a29479"/><stop offset="1" stop-color="#344b50"/></linearGradient>
 <linearGradient id="wood" x2="0" y2="1"><stop stop-color="#ad7950"/><stop offset=".45" stop-color="#6f432f"/><stop offset="1" stop-color="#352323"/></linearGradient>
 <linearGradient id="paper" x2=".8" y2="1"><stop stop-color="#fff5ce"/><stop offset=".55" stop-color="#efe0b3"/><stop offset="1" stop-color="#cba974"/></linearGradient>
 <linearGradient id="beam" x2="0" y2="1"><stop stop-color="#f8d59b"/><stop offset=".4" stop-color="#c38b4f"/><stop offset="1" stop-color="#765030"/></linearGradient>
 <radialGradient id="glow"><stop stop-color="#ffe9ad" stop-opacity=".85"/><stop offset="1" stop-color="#ffcf82" stop-opacity="0"/></radialGradient>
 <radialGradient id="vignette"><stop offset=".55" stop-color="#091a22" stop-opacity="0"/><stop offset="1" stop-color="#09151c" stop-opacity=".55"/></radialGradient>
 <pattern id="stone" width="48" height="28" patternUnits="userSpaceOnUse"><rect width="48" height="28" fill="#817b68"/><path d="M0 0H48M0 14H48M24 0V14M10 14V28" stroke="#494f4d" stroke-width="2"/><path d="M1 2H22M26 2H47M12 16H46" stroke="#b3a78a" stroke-opacity=".5"/></pattern>
 <pattern id="grain" width="130" height="27" patternUnits="userSpaceOnUse"><rect width="130" height="27" fill="url(#wood)"/><path d="M0 5Q35 1 60 6T130 4M0 13Q45 20 80 13T130 17M0 25H130" fill="none" stroke="#291d18" stroke-opacity=".45"/><path d="M0 8Q55 13 130 9" fill="none" stroke="#f2bc7a" stroke-opacity=".2"/></pattern>
 <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="#6b705f" stroke-opacity=".24"/></pattern>
 <filter id="shadow" x="-35%" y="-35%" width="170%" height="170%"><feDropShadow dx="3" dy="6" stdDeviation="5" flood-color="#131a1c" flood-opacity=".5"/></filter>
 </defs>`;
function pine(x,y,s,c){return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-3 2V-46H3V2Z" fill="#6a4e39"/><path d="M0 -88L-20 -51H-10L-29 -22H-17L-34 0H34L17 -22H29L10 -51H20Z" fill="${c}"/><path d="M0 -88L0 0H34L17 -22H29L10 -51H20Z" fill="#142e35" opacity=".23"/></g>`;}
function house(x,y,s,roof){return `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#shadow)"><path d="M0 0V-56H82V0Z" fill="#e0c3a0"/><path d="M82 -56L108 -72V-17L82 0Z" fill="#8f7d67"/><path d="M-8 -55L41 -91L90 -55Z" fill="${roof}"/><path d="M41 -91L66 -105L116 -72L90 -55Z" fill="#664b46"/><path d="M6 -54L41 -79L76 -54M8 -48H75M10 -36H72" fill="none" stroke="#f5c28e" stroke-opacity=".42" stroke-width="2"/><path d="M12 -51V0M70 -51V0M0 -15L82 -51M0 -51L82 -15" fill="none" stroke="#685345" stroke-width="5"/><rect x="34" y="-30" width="18" height="30" rx="8" fill="#443830"/><rect x="16" y="-43" width="13" height="15" rx="2" fill="#ffd58a"/><rect x="59" y="-43" width="13" height="15" rx="2" fill="#ffd58a"/><path d="M22 -43V-28M16 -35H29M65 -43V-28M59 -35H72" stroke="#5d4a3c" stroke-width="2"/></g>`;}
export function valley(){
 const rand=rng(784),trees=[],ripples=[],rocks=[],windows=[];
 for(let i=0;i<42;i++){let x=i*24-8,y=256+24*Math.sin(i*.32)+rand()*12;trees.push(pine(x,y,.23+rand()*.28,['#426e68','#537c6e','#395f59'][i%3]));}
 for(let i=0;i<48;i++){const y=352+rand()*172,x=rand()*960,w=14+rand()*100;ripples.push(`<path d="M${x.toFixed(1)} ${y.toFixed(1)}q${(w/2).toFixed(1)} -3 ${w.toFixed(1)} 0" fill="none" stroke="#b6e2d5" opacity="${(.08+rand()*.18).toFixed(2)}" stroke-width="${y>470?2:1}"/>`);}
 for(let i=0;i<22;i++){let x=i<11?rand()*145:815+rand()*145,y=373+rand()*150;rocks.push(`<path d="M${x} ${y}l18 -15 26 1 15 13 -10 12 -37 2Z" fill="#52645d" stroke="#354d4f" stroke-width="2"/>`);}
 for(let i=0;i<9;i++)windows.push(`<path d="M${24+i*12} 272v10" stroke="#ffe0a2" stroke-width="3"/>`);
 return defs+`<rect width="960" height="540" fill="url(#sky)"/><circle cx="744" cy="93" r="152" fill="url(#glow)"/><circle cx="744" cy="93" r="34" fill="#ffe5ab"/>
 <path d="M0 239L112 113 181 174 288 57 410 196 510 107 615 194 742 71 960 213V350H0Z" fill="#6f829b"/><path d="M112 113L181 174 147 166 112 139 87 151ZM288 57L410 196 323 129 288 102 241 126ZM742 71L960 213 797 142 740 109 707 131Z" fill="#e2e2d7" opacity=".8"/>
 <path d="M0 255Q154 161 310 258T600 237T960 243V355H0Z" fill="#5b8583"/><path d="M0 281Q133 216 280 271T560 267T960 266V371H0Z" fill="#426d69"/>${trees.join('')}
 <path d="M0 310Q200 287 400 325T960 306V540H0Z" fill="url(#water)"/>${ripples.join('')}
 <path d="M0 288L109 279 172 305 201 365 154 406 123 540H0Z" fill="url(#rock)"/><path d="M960 286L856 274 797 308 760 366 805 407 831 540H960Z" fill="url(#rock)"/>
 <path d="M0 287L111 276 173 306 160 329 86 307 0 318ZM960 285L853 273 797 307 810 331 885 305 960 319Z" fill="#809667"/>${rocks.join('')}
 ${house(9,285,.96,'#a85e42')}${house(83,281,.66,'#aa7851')}${house(825,277,.91,'#955947')}${house(893,300,.68,'#b9794f')}
 <g filter="url(#shadow)"><path d="M80 346H211V468H80Z M749 346H880V468H749Z" fill="url(#stone)" stroke="#4c5753" stroke-width="4"/><path d="M63 333H223V350H63Z M737 333H897V350H737Z" fill="#baa98e" stroke="#555c52" stroke-width="3"/>
 <path d="M198 356H762V376H198Z" fill="url(#grain)" stroke="#4b3929" stroke-width="4"/><path d="M202 357H758" stroke="#dbb57c" stroke-width="3"/>
 <path d="M223 375L270 448H690L737 375" fill="none" stroke="#4a4234" stroke-width="8" opacity=".65"/></g>
 <path d="M0 0H960V540H0Z" fill="url(#vignette)" pointer-events="none"/>`;
}
export function studio(){
 const rand=rng(64);let books='',nails='',dust='';
 for(let i=0;i<15;i++){let h=26+rand()*36;books+=`<rect x="${22+i*12}" y="${113-h}" width="10" height="${h}" rx="1" fill="${['#87533b','#536c64','#9c804e','#79586b'][i%4]}"/><path d="M${24+i*12} ${120-h}h6" stroke="#d7bb83"/>`;}
 for(let i=0;i<14;i++){let y=21+i*37;nails+=`<circle cx="20" cy="${y}" r="2" fill="#d2ac70"/><circle cx="940" cy="${y}" r="2" fill="#d2ac70"/>`;}
 for(let i=0;i<25;i++)dust+=`<circle cx="${rand()*960}" cy="${rand()*540}" r="${.5+rand()*1.5}" fill="#f3c98d" opacity=".22"/>`;
 return defs+`<rect width="960" height="540" fill="#302d32"/><rect x="0" y="0" width="960" height="540" fill="url(#grain)"/>
 <rect x="12" y="12" width="936" height="516" rx="15" fill="none" stroke="#291d19" stroke-width="7"/>${nails}
 <g filter="url(#shadow)"><rect x="17" y="38" width="198" height="84" rx="3" fill="#49382d" stroke="#ab8258" stroke-width="3"/>${books}<rect x="12" y="113" width="208" height="13" rx="3" fill="#a27c54"/>
 <path d="M759 28H928V150H759Z" fill="#2c3b42" stroke="#a27c54" stroke-width="5"/><path d="M843 30V150M761 89H926" stroke="#a27c54" stroke-width="5"/><path d="M766 36H922V84H766Z" fill="#a1b7b0" opacity=".55"/><circle cx="889" cy="55" r="12" fill="#ffe2a1"/>
 <rect x="226" y="30" width="508" height="480" rx="8" fill="#3c3028"/><rect x="238" y="39" width="484" height="460" rx="5" fill="url(#paper)" stroke="#bd9b61" stroke-width="2"/><rect x="288" y="75" width="384" height="384" fill="url(#grid)" stroke="#9b8559" stroke-width="1.5"/>
 <path d="M245 51H715M245 486H715" stroke="#9e7b4e" opacity=".4"/>
 <g transform="translate(88 235) rotate(-17)"><rect width="58" height="236" rx="5" fill="url(#beam)" stroke="#493927" stroke-width="3"/>${Array.from({length:23},(_,i)=>`<path d="M0 ${i*10+7}h${i%5===0?22:12}" stroke="#493927" stroke-width="2"/>`).join('')}</g>
 <g transform="translate(815 220) rotate(12)"><path d="M0 0L-36 154L-24 160L8 30L45 160L56 154L12 0Z" fill="url(#beam)" stroke="#302a25" stroke-width="3"/><circle cx="6" cy="12" r="15" fill="#bf975d" stroke="#5d4935" stroke-width="3"/><circle cx="6" cy="12" r="5" fill="#5d4935"/><path d="M-36 154L-39 177M56 154L60 177" stroke="#e1d6b3" stroke-width="3"/></g>
 <g transform="translate(774 450)"><ellipse cx="0" cy="15" rx="35" ry="12" fill="#211e20"/><rect x="-22" y="-18" width="44" height="29" rx="8" fill="#354c56" stroke="#d2ad71" stroke-width="2"/><ellipse cy="-18" rx="18" ry="7" fill="#151d2b"/><path d="M0 -17Q-5 -50 31 -87" fill="none" stroke="#cfb984" stroke-width="5"/></g></g>
 <ellipse cx="495" cy="252" rx="440" ry="285" fill="url(#glow)" opacity=".21" pointer-events="none"/>${dust}<rect width="960" height="540" fill="url(#vignette)" pointer-events="none"/>`;
}
export function bridgeArt(m,value,done,hint){
 const scale=Math.min(315/m.b,205/m.a),ax=325,ay=347,bx=ax,by=ay-m.a*scale,cx=ax+m.b*scale,cy=ay;
 const x=m.missing==='c'?bx+(cx-bx)*value/m.c:ax+value*scale,y=m.missing==='c'?by+(cy-by)*value/m.c:ay;
 const sx=m.missing==='c'?bx:ax,sy=m.missing==='c'?by:ay;
 const label=(x,y,t)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="#fff5db" stroke="#1b2b32" stroke-width="4" paint-order="stroke" font-size="18" font-weight="700">${t}</text>`;
 return valley()+`<g><rect x="247" y="76" width="471" height="304" rx="17" fill="#102b37" fill-opacity=".72" stroke="#ebcc91" stroke-opacity=".7" stroke-width="2"/>
 <path d="M${ax} ${ay}V${by}L${cx} ${cy}Z" fill="#84b4c6" fill-opacity=".12" stroke="#e1e9d8" stroke-width="3" stroke-dasharray="${done?'0':'7 5'}"/>
 <path d="M${ax} ${by}V${ay}H${cx}" stroke="#f2e7ca" stroke-width="5" fill="none"/><path d="M${ax} ${ay-20}h20v20" stroke="#fff3cc" fill="none" stroke-width="2"/>
 ${m.missing==='b'?`<path d="M${bx} ${by}L${cx} ${cy}" stroke="#d7c9a2" stroke-width="7"/>`:''}
 <g filter="url(#shadow)"><line x1="${sx}" y1="${sy}" x2="${x}" y2="${y}" stroke="#49372b" stroke-width="19" stroke-linecap="round"/><line x1="${sx}" y1="${sy}" x2="${x}" y2="${y}" stroke="${done?'#a9d8a8':'#e4b46e'}" stroke-width="12" stroke-linecap="round"/><line x1="${sx}" y1="${sy}" x2="${x}" y2="${y}" stroke="#fff2b7" opacity=".65" stroke-width="2"/><circle cx="${sx}" cy="${sy}" r="5" fill="#6b5641"/><circle cx="${x}" cy="${y}" r="8" fill="#e9d6ad" stroke="#524838" stroke-width="2"/></g>
 ${label(ax-15,ay+23,'A')}${label(bx-19,by-7,'B')}${label(cx+15,cy+23,'C')}${label(ax-43,(ay+by)/2,m.a+' m')}${label((ax+cx)/2,ay+27,m.missing==='b'&&!done?'?':m.b+' m')}${label((bx+cx)/2+18,(by+cy)/2-18,m.missing==='c'&&!done?'?':m.c+' m')}
 ${hint?`<text x="482" y="102" fill="#f4d599" text-anchor="middle" font-size="18" font-weight="700">${m.hint.split('. ').at(-1)}</text>`:''}
 </g>${done?`<g class="completed"><path d="M198 357H762" stroke="#e5d7a8" stroke-width="7"/><path d="M225 331V357M735 331V357M225 331H735" stroke="#dbb272" stroke-width="4"/><rect x="352" y="402" width="256" height="47" rx="23" fill="#183c37" stroke="#a5d9ae" stroke-width="2"/><text x="480" y="432" text-anchor="middle" fill="#dcf6cb" font-size="20" font-weight="800">RENFORT INSTALLÉ</text></g>`:''}`;
}
export const gridPoint=p=>[288+32*p[0],459-32*p[1]];
export function studioArt(m,p,q,selected,done,hint){
 const [a,b,u,v]=[m.a,m.b,p,q].map(gridPoint),mid=[(a[0]+b[0])/2,(a[1]+b[1])/2];
 const line=(x,y,color,width,dash='')=>`<path d="M${x.join(' ')}L${y.join(' ')}" fill="none" stroke="${color}" stroke-width="${width}" stroke-dasharray="${dash}" stroke-linecap="round"/>`;
 const mark=(pos,name,color,active=false)=>`<g><circle cx="${pos[0]}" cy="${pos[1]}" r="${active?11:7}" fill="${color}" stroke="#fff6d8" stroke-width="2"/><text x="${pos[0]+13}" y="${pos[1]-12}" font-size="16" font-weight="700" fill="#263e41" stroke="#f8edc5" stroke-width="3" paint-order="stroke">${name}</text></g>`;
 let ext='';if(u[0]!==v[0]||u[1]!==v[1]){const dx=v[0]-u[0],dy=v[1]-u[1];ext=line([u[0]-30*dx,u[1]-30*dy],[v[0]+30*dx,v[1]+30*dy],done?'#34785d':'#934e35',done?4:3,'7 4');}
 return studio()+`<defs><clipPath id="board"><rect x="288" y="75" width="384" height="384"/></clipPath></defs><g clip-path="url(#board)">${line(a,b,'#314f65',5)}${hint?`<circle cx="${a[0]}" cy="${a[1]}" r="${Math.hypot(a[0]-b[0],a[1]-b[1])*.71}" fill="none" stroke="#547c83" stroke-width="2" stroke-dasharray="6 5"/><circle cx="${b[0]}" cy="${b[1]}" r="${Math.hypot(a[0]-b[0],a[1]-b[1])*.71}" fill="none" stroke="#547c83" stroke-width="2" stroke-dasharray="6 5"/>`:''}${ext}${line(u,v,done?'#34785d':'#b35b38',5)}</g>${mark(a,'A','#314f65')}${mark(b,'B','#314f65')}${mark(u,'P','#b35b38',selected==='p')}${mark(v,'Q','#b35b38',selected==='q')}${hint||done?mark(mid,'I','#62805c'):''}
 ${Array.from({length:13},(_,i)=>`<text x="${288+32*i}" y="476" text-anchor="middle" font-size="10" fill="#514839">${i}</text><text x="279" y="${463-32*i}" text-anchor="end" font-size="10" fill="#514839">${i}</text>`).join('')}
 ${done?`<g class="completed"><rect x="344" y="13" width="272" height="36" rx="18" fill="#285447" stroke="#d9e3a8"/><text x="480" y="36" text-anchor="middle" fill="#edf6d1" font-size="16" font-weight="800">MÉDIATRICE CONSTRUITE</text></g>`:''}`;
}
