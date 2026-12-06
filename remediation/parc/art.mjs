// Original vector scenery. Fixed seed; no network assets.
import {materialDefs,ridges,riverDetails,banks,buildingFinish,workshopTools,paperFinish,planTrim} from './matieres.mjs';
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
 <linearGradient id="mist" x2="0" y2="1"><stop stop-color="#f8d7a4" stop-opacity="0"/><stop offset="1" stop-color="#f8d7a4" stop-opacity=".46"/></linearGradient>
 <linearGradient id="sunpath" x2="0" y2="1"><stop stop-color="#f6d69d" stop-opacity=".08"/><stop offset="1" stop-color="#f6d69d" stop-opacity=".46"/></linearGradient>
 <linearGradient id="tileRoof" x2="0" y2="1"><stop stop-color="#d69769"/><stop offset="1" stop-color="#583f3b"/></linearGradient>
 <radialGradient id="lamp"><stop stop-color="#ffdc8c" stop-opacity=".9"/><stop offset="1" stop-color="#ffce7e" stop-opacity="0"/></radialGradient>
 <filter id="shadow" x="-35%" y="-35%" width="170%" height="170%"><feDropShadow dx="3" dy="6" stdDeviation="5" flood-color="#131a1c" flood-opacity=".5"/></filter>
 </defs>`;
function pine(x,y,s,c){return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-3 2V-46H3V2Z" fill="#6a4e39"/><path d="M0 -88L-20 -51H-10L-29 -22H-17L-34 0H34L17 -22H29L10 -51H20Z" fill="${c}"/><path d="M0 -88L0 0H34L17 -22H29L10 -51H20Z" fill="#142e35" opacity=".23"/></g>`;}
function house(x,y,s,roof){return `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#shadow)"><path d="M0 0V-56H82V0Z" fill="#e0c3a0"/><path d="M82 -56L108 -72V-17L82 0Z" fill="#8f7d67"/><path d="M-8 -55L41 -91L90 -55Z" fill="${roof}"/><path d="M41 -91L66 -105L116 -72L90 -55Z" fill="#664b46"/><path d="M6 -54L41 -79L76 -54M8 -48H75M10 -36H72" fill="none" stroke="#f5c28e" stroke-opacity=".42" stroke-width="2"/><path d="M12 -51V0M70 -51V0M0 -15L82 -51M0 -51L82 -15" fill="none" stroke="#685345" stroke-width="5"/><rect x="34" y="-30" width="18" height="30" rx="8" fill="#443830"/><rect x="16" y="-43" width="13" height="15" rx="2" fill="#ffd58a"/><rect x="59" y="-43" width="13" height="15" rx="2" fill="#ffd58a"/><path d="M22 -43V-28M16 -35H29M65 -43V-28M59 -35H72" stroke="#5d4a3c" stroke-width="2"/></g>`;}

function clouds(){
 return `<g class="clouds" opacity=".68"><path d="M-70 118Q-15 87 28 103Q59 67 105 93Q148 66 186 102Q215 100 243 121L-70 137Z" fill="#e5d7c6"/><path d="M475 64Q511 35 555 55Q582 20 618 50Q654 38 686 65Z" fill="#f3e1cb" opacity=".55"/><path d="M792 149Q832 118 866 135Q899 108 937 137L1020 152Z" fill="#f2dec8"/></g>`;
}
function mill(x,y){
 return `<g transform="translate(${x} ${y})" filter="url(#shadow)"><path d="M-26 0L-19 -100H19L27 0Z" fill="#cfb897" stroke="#62564a" stroke-width="2"/><path d="M-28 -99L0 -127 28 -99Z" fill="url(#tileRoof)"/><path d="M-10 0V-28Q0 -38 10 -28V0Z" fill="#4a3b33"/><rect x="-7" y="-81" width="14" height="19" fill="#e8bc78"/><g transform="translate(0 -93)"><g class="millRotor">${Array.from({length:4},(_,i)=>`<g transform="rotate(${i*90})"><path d="M0 -3V-51M0 -14H16V-48H0" fill="#e1c49a" stroke="#5d4c38" stroke-width="2"/><path d="M4 -18V-46M8 -18V-46M12 -18V-46M0 -25H16M0 -35H16M0 -43H16" stroke="#957650" stroke-width="1"/></g>`).join('')}<circle r="6" fill="#ad8658" stroke="#514435" stroke-width="2"/></g></g></g>`;
}
function birds(){return `<g class="birds" fill="none" stroke="#344550" stroke-width="2.4" stroke-linecap="round"><path d="M88 98q10 -7 18 2q8 -9 18 -2M130 79q8 -6 15 1q7 -7 15 -1M164 109q7 -5 13 1q6 -6 13 -1"/></g>`;}
function reeds(){const rand=rng(811);let s='';for(let i=0;i<32;i++){const side=i<16?0:960,x=side+(i<16?1:-1)*rand()*120,y=475+rand()*65,h=15+rand()*42;s+=`<path d="M${x.toFixed(1)} ${y.toFixed(1)}q${(i%2?7:-7)} ${-h*.45} ${i%2?4:-4} ${-h}" stroke="${i%3?'#3b584c':'#a19158'}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;}return '<g>'+s+'</g>';}
function finishedBridge(){
 const boards=Array.from({length:23},(_,i)=>`<path d="M${207+24*i} 349l13 -13h23l-13 13Z" fill="${i%2?'#b98b5e':'#d3a776'}" stroke="#76553b" stroke-width="1"/>`).join('');
 const supports=Array.from({length:6},(_,i)=>{const x=210+i*90;return `<path d="M${x} 367L${x+45} 431L${x+90} 367" stroke="#342e29" stroke-width="15" fill="none" stroke-linejoin="round"/><path d="M${x} 367L${x+45} 431L${x+90} 367" stroke="#c89c69" stroke-width="9" fill="none" stroke-linejoin="round"/><circle cx="${x+45}" cy="431" r="4" fill="#f0d7a4"/>`;}).join('');
 return `<g class="bridgeFinished" filter="url(#shadow)">${boards}<path d="M202 357H758V378H202Z" fill="url(#beam)" stroke="#594333" stroke-width="3"/>${supports}<path d="M255 433H705" stroke="#644936" stroke-width="13"/><path d="M255 431H705" stroke="#d3a472" stroke-width="6"/>${Array.from({length:9},(_,i)=>`<path d="M${220+i*65} 341v-24" stroke="#6c4a33" stroke-width="7"/><path d="M${220+i*65} 316v20" stroke="#d9b786" stroke-width="4"/>`).join('')}<path d="M218 316H743" stroke="#6e4d35" stroke-width="8"/><path d="M218 314H743" stroke="#e0b883" stroke-width="3"/></g>`;
}
function studioDetails(){
 return `<g><path d="M760 155L720 442H945V155Z" fill="url(#lamp)" opacity=".16" pointer-events="none"/><g class="dust" fill="#ffe1a0" opacity=".55">${Array.from({length:18},(_,i)=>`<circle cx="${760+(i*37)%175}" cy="${170+(i*43)%250}" r="${i%3+1}"/>`).join('')}</g>
 <g filter="url(#shadow)" transform="translate(44 160) rotate(-5)"><rect width="146" height="68" rx="3" fill="#efe0b3" stroke="#98774b" stroke-width="2"/><path d="M12 52L48 10 92 52Z M48 10V52" fill="none" stroke="#647a7a" stroke-width="1.5"/><path d="M105 14h28M105 22h23M105 30h28M105 38h17" stroke="#8d7a5e"/></g>
 <g transform="translate(154 459) rotate(12)" filter="url(#shadow)"><path d="M0 0H82V-82Z M20 -8H73V-60Z" fill="url(#beam)" fill-rule="evenodd" stroke="#544230" stroke-width="2"/><path d="M14 0v-7M25 0v-7M36 0v-7M47 0v-7M58 0v-7M69 0v-7" stroke="#6d5537" stroke-width="1.4"/></g>
 <g transform="translate(756 184)"><ellipse cx="22" cy="12" rx="34" ry="11" fill="#201a19"/><rect x="17" y="-40" width="10" height="48" rx="4" fill="#decda1"/><path class="flame" d="M22 -61Q37 -43 22 -41Q9 -44 22 -61Z" fill="#ffd788"/><circle cx="22" cy="-49" r="57" fill="url(#lamp)" opacity=".55"/></g></g>`;
}

export function valley(){
 const rand=rng(784),trees=[],ripples=[],rocks=[],windows=[];
 for(let i=0;i<42;i++){let x=i*24-8,y=256+24*Math.sin(i*.32)+rand()*12;trees.push(pine(x,y,.23+rand()*.28,['#426e68','#537c6e','#395f59'][i%3]));}
 for(let i=0;i<48;i++){const y=352+rand()*172,x=rand()*960,w=14+rand()*100;ripples.push(`<path d="M${x.toFixed(1)} ${y.toFixed(1)}q${(w/2).toFixed(1)} -3 ${w.toFixed(1)} 0" fill="none" stroke="#b6e2d5" opacity="${(.08+rand()*.18).toFixed(2)}" stroke-width="${y>470?2:1}"/>`);}
 for(let i=0;i<22;i++){let x=i<11?rand()*145:815+rand()*145,y=373+rand()*150;rocks.push(`<path d="M${x} ${y}l18 -15 26 1 15 13 -10 12 -37 2Z" fill="#52645d" stroke="#354d4f" stroke-width="2"/>`);}
 for(let i=0;i<9;i++)windows.push(`<path d="M${24+i*12} 272v10" stroke="#ffe0a2" stroke-width="3"/>`);
 return defs+materialDefs+`<rect width="960" height="540" fill="url(#sky)"/><circle cx="744" cy="93" r="152" fill="url(#glow)"/><circle cx="744" cy="93" r="34" fill="#ffe5ab"/>${clouds()}${birds()}
 <path d="M0 239L112 113 181 174 288 57 410 196 510 107 615 194 742 71 960 213V350H0Z" fill="url(#ridge89)"/>${ridges()}<path d="M112 113L181 174 147 166 112 139 87 151ZM288 57L410 196 323 129 288 102 241 126ZM742 71L960 213 797 142 740 109 707 131Z" fill="#e2e2d7" opacity=".8"/>
 <path d="M0 255Q154 161 310 258T600 237T960 243V355H0Z" fill="#5b8583"/><path d="M0 281Q133 216 280 271T560 267T960 266V371H0Z" fill="#426d69"/>${trees.join('')}<path d="M0 264Q200 246 410 280T960 249V332H0Z" fill="url(#mist)"/>
 <path d="M0 310Q200 287 400 325T960 306V540H0Z" fill="url(#water)"/>${ripples.join('')}${riverDetails()}<path class="waterLight" d="M726 316L770 316 854 540H604Z" fill="url(#sunpath)"/>
 <path d="M0 288L109 279 172 305 201 365 154 406 123 540H0Z" fill="url(#rock)"/><path d="M960 286L856 274 797 308 760 366 805 407 831 540H960Z" fill="url(#rock)"/>
 <path d="M0 287L111 276 173 306 160 329 86 307 0 318ZM960 285L853 273 797 307 810 331 885 305 960 319Z" fill="#809667"/>${rocks.join('')}${banks()}
 ${house(9,285,.96,'#a85e42')}${house(83,281,.66,'#aa7851')}${house(825,277,.91,'#955947')}${house(893,300,.68,'#b9794f')}${buildingFinish()}${mill(125,279)}<g class="smoke" opacity=".48"><ellipse cx="47" cy="178" rx="8" ry="15" fill="#d3d9d3"/><ellipse cx="54" cy="161" rx="11" ry="15" fill="#d3d9d3"/><ellipse cx="64" cy="145" rx="15" ry="13" fill="#d3d9d3"/></g><g stroke="#6b523d" stroke-width="3"><path d="M10 317L89 321 145 336M15 304v25M40 305v28M65 306v28M90 309v29M117 317v29" fill="none"/></g>
 <g filter="url(#shadow)"><path d="M80 346H211V468H80Z M749 346H880V468H749Z" fill="url(#stone)" stroke="#4c5753" stroke-width="4"/><path d="M63 333H223V350H63Z M737 333H897V350H737Z" fill="#baa98e" stroke="#555c52" stroke-width="3"/>
 <path d="M198 356H762V376H198Z" fill="url(#grain)" stroke="#4b3929" stroke-width="4"/><path d="M202 357H758" stroke="#dbb57c" stroke-width="3"/>
 <path d="M223 375L270 448H690L737 375" fill="none" stroke="#4a4234" stroke-width="8" opacity=".65"/></g>
 ${reeds()}<path d="M0 0H960V540H0Z" fill="url(#vignette)" pointer-events="none" opacity=".55"/>`;
}
export function studio(){
 const rand=rng(64);let books='',nails='',dust='';
 for(let i=0;i<15;i++){let h=26+rand()*36;books+=`<rect x="${22+i*12}" y="${113-h}" width="10" height="${h}" rx="1" fill="${['#87533b','#536c64','#9c804e','#79586b'][i%4]}"/><path d="M${24+i*12} ${120-h}h6" stroke="#d7bb83"/>`;}
 for(let i=0;i<14;i++){let y=21+i*37;nails+=`<circle cx="20" cy="${y}" r="2" fill="#d2ac70"/><circle cx="940" cy="${y}" r="2" fill="#d2ac70"/>`;}
 for(let i=0;i<25;i++)dust+=`<circle cx="${rand()*960}" cy="${rand()*540}" r="${.5+rand()*1.5}" fill="#f3c98d" opacity=".22"/>`;
 return defs+materialDefs+`<rect width="960" height="540" fill="#302d32"/><rect x="0" y="0" width="960" height="540" fill="url(#grain)"/>
 <rect x="12" y="12" width="936" height="516" rx="15" fill="none" stroke="#291d19" stroke-width="7"/>${nails}
 <g filter="url(#shadow)"><rect x="17" y="38" width="198" height="84" rx="3" fill="#49382d" stroke="#ab8258" stroke-width="3"/>${books}<rect x="12" y="113" width="208" height="13" rx="3" fill="#a27c54"/>
 <path d="M759 28H928V150H759Z" fill="#2c3b42" stroke="#a27c54" stroke-width="5"/><path d="M843 30V150M761 89H926" stroke="#a27c54" stroke-width="5"/><path d="M766 36H922V84H766Z" fill="#a1b7b0" opacity=".55"/><circle cx="889" cy="55" r="12" fill="#ffe2a1"/>
 <rect x="226" y="30" width="508" height="480" rx="8" fill="#3c3028"/><rect x="238" y="39" width="484" height="460" rx="5" fill="url(#paper)" stroke="#bd9b61" stroke-width="2"/><rect x="288" y="75" width="384" height="384" fill="url(#grid)" stroke="#9b8559" stroke-width="1.5"/>
 <path d="M245 51H715M245 486H715" stroke="#9e7b4e" opacity=".4"/>
 <g transform="translate(88 235) rotate(-17)"><rect width="58" height="236" rx="5" fill="url(#beam)" stroke="#493927" stroke-width="3"/>${Array.from({length:23},(_,i)=>`<path d="M0 ${i*10+7}h${i%5===0?22:12}" stroke="#493927" stroke-width="2"/>`).join('')}</g>
 <g transform="translate(815 220) rotate(12)"><path d="M0 0L-36 154L-24 160L8 30L45 160L56 154L12 0Z" fill="url(#beam)" stroke="#302a25" stroke-width="3"/><circle cx="6" cy="12" r="15" fill="#bf975d" stroke="#5d4935" stroke-width="3"/><circle cx="6" cy="12" r="5" fill="#5d4935"/><path d="M-36 154L-39 177M56 154L60 177" stroke="#e1d6b3" stroke-width="3"/></g>
 <g transform="translate(774 450)"><ellipse cx="0" cy="15" rx="35" ry="12" fill="#211e20"/><rect x="-22" y="-18" width="44" height="29" rx="8" fill="#354c56" stroke="#d2ad71" stroke-width="2"/><ellipse cy="-18" rx="18" ry="7" fill="#151d2b"/><path d="M0 -17Q-5 -50 31 -87" fill="none" stroke="#cfb984" stroke-width="5"/></g></g>
 <ellipse cx="495" cy="252" rx="440" ry="285" fill="url(#glow)" opacity=".21" pointer-events="none"/>${dust}${studioDetails()}${paperFinish()}${workshopTools()}<rect width="960" height="540" fill="url(#vignette)" pointer-events="none" opacity=".55"/>`;
}
export function bridgeArt(m,value,done,hint){return valley()+bridgeOverlay(m,value,done,hint);}
export function bridgeOverlay(m,value,done,hint,provenShape=false){
 const scale=Math.min(315/m.b,205/m.a),ax=325,ay=347,bx=ax,by=ay-m.a*scale,cx=ax+m.b*scale,cy=ay;
 const x=m.missing==='c'?bx+(cx-bx)*value/m.c:m.missing==='b'?ax+value*scale:ax,y=m.missing==='c'?by+(cy-by)*value/m.c:m.missing==='a'?ay-value*scale:ay;
 const sx=m.missing==='c'?bx:ax,sy=m.missing==='c'?by:ay;
 const label=(x,y,t)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="#fff5db" stroke="#1b2b32" stroke-width="4" paint-order="stroke" font-size="19" font-weight="750">${t}</text>`;
 return `<defs><clipPath id="planBounds"><rect x="251" y="80" width="463" height="296" rx="13"/></clipPath></defs>${done?finishedBridge():''}<g><rect x="247" y="76" width="471" height="304" rx="17" fill="url(#plan89)" stroke="#ebcc91" stroke-opacity=".85" stroke-width="2"/>${planTrim()}
 <path d="M${ax} ${ay}V${by}L${cx} ${cy}Z" fill="#84b4c6" fill-opacity=".12" stroke="#e1e9d8" stroke-width="3" stroke-dasharray="${done?'0':'7 5'}"/>
 ${m.missing!=='a'?`<path d="M${ax} ${by}V${ay}" stroke="#f2e7ca" stroke-width="5"/>`:''}${m.missing!=='b'?`<path d="M${ax} ${ay}H${cx}" stroke="#f2e7ca" stroke-width="5"/>`:''}<path d="M${ax} ${ay-20}h20v20" stroke="#fff3cc" fill="none" stroke-width="2"/>
 ${m.missing!=='c'?`<path d="M${bx} ${by}L${cx} ${cy}" stroke="#d7c9a2" stroke-width="7"/>`:''}
 <g clip-path="url(#planBounds)" filter="url(#shadow)"><line x1="${sx}" y1="${sy}" x2="${x}" y2="${y}" stroke="#49372b" stroke-width="19" stroke-linecap="round"/><line x1="${sx}" y1="${sy}" x2="${x}" y2="${y}" stroke="${done?'#a9d8a8':'#e4b46e'}" stroke-width="12" stroke-linecap="round"/><line x1="${sx}" y1="${sy}" x2="${x}" y2="${y}" stroke="#fff2b7" opacity=".65" stroke-width="2"/><circle cx="${sx}" cy="${sy}" r="5" fill="#6b5641"/><circle cx="${x}" cy="${y}" r="8" fill="#e9d6ad" stroke="#524838" stroke-width="2"/></g>
 ${label(ax-15,ay+23,'A')}${label(bx-19,by-7,'B')}${label(cx+15,cy+23,'C')}${label(ax-43,(ay+by)/2,(m.missing==='a'&&!done?'?':m.a+' m'))}${label((ax+cx)/2,ay+27,m.missing==='b'&&!done?'?':m.b+' m')}${label((bx+cx)/2+18,(by+cy)/2-18,m.missing==='c'&&!done?'?':m.c+' m')}
 ${provenShape&&!done?`<g class="proofSeal"><rect x="360" y="83" width="240" height="32" rx="8" fill="#244f4a" stroke="#bceac2"/><text x="480" y="105" fill="#dcf6cb" text-anchor="middle" font-size="15" font-weight="800">AJUSTEMENT CORRECT</text></g>`:''}${hint&&!provenShape?`<text x="482" y="102" fill="#f4d599" text-anchor="middle" font-size="18" font-weight="700">${m.hint.split('. ').at(-1)}</text>`:''}
 </g>${done?`<g class="completed"><rect x="352" y="402" width="256" height="47" rx="23" fill="#183c37" stroke="#a5d9ae" stroke-width="2"/><text x="480" y="432" text-anchor="middle" fill="#dcf6cb" font-size="20" font-weight="800">RENFORT INSTALLÉ</text></g>`:''}`;
}
export const gridPoint=p=>[288+32*p[0],459-32*p[1]];
export function studioArt(m,p,q,selected,done,hint){return studio()+studioOverlay(m,p,q,selected,done,hint);}
export function studioOverlay(m,p,q,selected,done,hint,compass=null,provenShape=false){
 const [a,b,u,v]=[m.a,m.b,p,q].map(gridPoint),mid=[(a[0]+b[0])/2,(a[1]+b[1])/2];
 const line=(x,y,color,width,dash='')=>`<path d="M${x.join(' ')}L${y.join(' ')}" fill="none" stroke="${color}" stroke-width="${width}" stroke-dasharray="${dash}" stroke-linecap="round"/>`;
 const mark=(pos,name,color,active=false)=>`<g><circle cx="${pos[0]}" cy="${pos[1]}" r="${active?11:7}" fill="${color}" stroke="#fff6d8" stroke-width="2"/><text x="${pos[0]+13}" y="${pos[1]-12}" font-size="16" font-weight="700" fill="#203c40" stroke="#fff4d5" stroke-width="3" paint-order="stroke">${name}</text></g>`;
 let ext='';if(u[0]!==v[0]||u[1]!==v[1]){const dx=v[0]-u[0],dy=v[1]-u[1];ext=line([u[0]-30*dx,u[1]-30*dy],[v[0]+30*dx,v[1]+30*dy],done?'#34785d':'#934e35',done?4:3,'7 4');}
 return `<defs><clipPath id="board"><rect x="288" y="75" width="384" height="384"/></clipPath></defs><g clip-path="url(#board)">${line(a,b,'#314f65',5)}${compass?compassDrawing(m,compass):''}${hint&&!compass?`<circle cx="${a[0]}" cy="${a[1]}" r="${Math.hypot(a[0]-b[0],a[1]-b[1])*.71}" fill="none" stroke="#547c83" stroke-width="2" stroke-dasharray="6 5"/><circle cx="${b[0]}" cy="${b[1]}" r="${Math.hypot(a[0]-b[0],a[1]-b[1])*.71}" fill="none" stroke="#547c83" stroke-width="2" stroke-dasharray="6 5"/>`:''}${(!compass||compass.marked===2)?ext+line(u,v,done?'#34785d':'#b35b38',5):''}</g>${mark(a,'A','#314f65')}${mark(b,'B','#314f65')}${(!compass||compass.marked>=1)?mark(u,'P','#b35b38',selected==='p'):''}${(!compass||compass.marked===2)?mark(v,'Q','#b35b38',selected==='q'):''}${hint||done||provenShape?mark(mid,'I','#62805c'):''}${done||provenShape?geometricCodes(a,b,mid,u,v,!!compass):''}
 ${Array.from({length:13},(_,i)=>`<text x="${288+32*i}" y="476" text-anchor="middle" font-size="10" fill="#514839">${i}</text><text x="279" y="${463-32*i}" text-anchor="end" font-size="10" fill="#514839">${i}</text>`).join('')}
 ${done?`<g class="completed"><rect x="344" y="13" width="272" height="36" rx="18" fill="#285447" stroke="#d9e3a8"/><text x="480" y="36" text-anchor="middle" fill="#edf6d1" font-size="16" font-weight="800">MÉDIATRICE CONSTRUITE</text></g>`:''}`;
}

function compassDrawing(m,c){
 const a=gridPoint(m.a),b=gridPoint(m.b),radius=c.radius*32;
 const circle=(p,visible)=>visible?`<circle cx="${p[0]}" cy="${p[1]}" r="${radius}" fill="none" stroke="#337f8c" stroke-width="2.5" stroke-dasharray="6 3"/>`:'';
 let out=circle(a,c.a)+circle(b,c.b);
 if(c.a&&c.b&&c.intersections)for(const pt of c.intersections){const [x,y]=gridPoint(pt);out+=`<circle cx="${x}" cy="${y}" r="6" fill="#e2bb70" stroke="#356c72" stroke-width="2"/>`;}
 return out;
}
// Namespace SVG definition IDs on gallery thumbnails so separate cards cannot reference each other's gradients.
export function scopedArt(markup,prefix){return markup.replace(/id="([a-zA-Z][\w-]*)"/g,(_,id)=>'id="'+prefix+'-'+id+'"').replace(/url\(#([a-zA-Z][\w-]*)\)/g,(_,id)=>'url(#'+prefix+'-'+id+')');}

// Codings added only when the construction has been checked.
// Exact SVG geometry is based on the segment direction, not screen appearance.
function geometricCodes(a,b,mid,p,q,compass){
 const len=Math.hypot(b[0]-a[0],b[1]-a[1]);const ux=(b[0]-a[0])/len,uy=(b[1]-a[1])/len,vx=-uy,vy=ux;
 const xy=(u,v)=>[mid[0]+u*ux+v*vx,mid[1]+u*uy+v*vy].join(' ');
 const tick=(u)=>`<path d="M${xy(u,-7)}L${xy(u,7)}" fill="none" stroke="#28614e" stroke-width="2.5"/>`;
 const sq=`<path d="M${xy(18,0)}L${xy(18,18)}L${xy(0,18)}" fill="none" stroke="#28614e" stroke-width="2.5"/>`;
 let rays='';if(compass){for(const [pt,color] of [[p,'#487d80'],[q,'#986d49']])for(const center of [a,b])rays+=`<path d="M${pt.join(' ')}L${center.join(' ')}" fill="none" stroke="${color}" stroke-width="1.5" stroke-dasharray="4 5" opacity=".8"/>`;}
 return '<g pointer-events="none">'+rays+tick(-len/4)+tick(len/4)+sq+'</g>';
}
