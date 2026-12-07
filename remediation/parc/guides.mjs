// Original vector cast; decorative, independent of the mathematical state.
const roster=[["cuisine","Mina","Cheffe pâtissière","La fête du château approche. Chaque commande doit être prête pour le banquet.","Les invités vont pouvoir partager le dessert.","#a74e42","#f3dfb9","#754332","chef"],["robots","Nox","Technicien robotique","La chaîne est arrêtée. Aide-moi à calibrer les robots avant la reprise.","La chaîne est prête pour la prochaine opération.","#54788e","#b8dbda","#2e4657","robot"],["abyssia","Naïa","Océanographe","Nous cherchons les balises d'une expédition disparue dans les profondeurs.","Nous avons récupéré les données de cette plongée.","#277e83","#e6bd91","#294d59","diver"],["enquetes","Iris","Enquêtrice","Le musée a besoin de preuves : les apparences ne suffisent jamais.","La preuve est établie. Le dossier peut être archivé.","#795874","#d7a47f","#493344","detective"],["andromede","Orion","Navigateur spatial","Les relais sont désynchronisés. Rétablissons les communications de la flotte.","Signal confirmé. Le relais est opérationnel.","#566da1","#d7ad8a","#34456b","space"],["city","Lina","Urbaniste","Les habitants attendent de nouveaux espaces. Chaque terrain doit respecter le plan.","Le terrain répond au cahier des charges.","#427963","#a96f51","#293e39","planner"],["hasards","Élio","Forain","Les visiteurs veulent comprendre les chances de gagner, pas seulement jouer.","Tu as établi la probabilité sans dépendre de la chance.","#98638f","#e6b18c","#503656","host"],["miroirs","Sélène","Artisane verrière","Les vitraux ont perdu leurs motifs. Retrouve leurs images géométriques.","Le motif transformé est prêt à être restauré.","#6577ad","#e0b298","#4c3b64","artist"],["solides","Dario","Architecte","La cité s'agrandit. Construisons des volumes conformes aux plans.","Les dimensions respectent le plan de construction.","#ad7950","#bf8b66","#4e3d39","builder"]];
export const guides=Object.freeze(Object.fromEntries(roster.map(([id,name,role,intro,success,coat,skin,hair,style])=>[id,Object.freeze({name,role,intro,success,coat,skin,hair,style})])));
const escape=v=>String(v).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const p=(d,fill,attr='')=>'<path d="'+d+'" fill="'+fill+'" '+attr+'/>';
const c=(x,y,r,fill,attr='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" '+attr+'/>';
const label=(x,y,value,size)=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" text-anchor="middle" fill="#fff1d2" font-family="system-ui,sans-serif">'+escape(value)+'</text>';
export function guideArt(id,phase='idle'){
 const g=Object.hasOwn(guides,id)?guides[id]:null;if(!g)return '';
 const {coat,skin,hair,style}=g,win=phase==='success',hint=phase==='hint',pose=win?'success':hint?'hint':'idle';
 let body='<ellipse cx="0" cy="139" rx="66" ry="12" fill="#081521" opacity=".5"/>';
 body+='<g class="guideBodyV123">'+p('M-34 74L-39 130Q-31 139 -10 133L-2 86 8 86 16 133Q36 139 42 129L33 72Z','#263747')+p('M-40 127Q-50 132 -52 140H-10L-7 130M15 130L18 140H58Q56 130 40 127Z','#162530');
 body+=p('M-21 -12Q-44 -9 -52 18L-35 86Q0 99 35 86L52 18Q44 -9 21 -12Z',coat,'stroke="#172b39" stroke-width="2"')+p('M-18 -7L0 19 18 -7 11 46 -11 46Z','#efe2c4')+p('M-34 73Q0 83 34 73V83Q0 94 -34 83Z','#243746')+p('M-30 4L-18 17 -24 45M30 4L18 17 24 45','none','stroke="#fff" stroke-opacity=".23" stroke-width="3"');
 body+=p('M-46 6Q-66 16 -61 44L-49 61 -39 53 -47 33 -34 20Z',coat,'stroke="#172b39" stroke-width="2"')+c(-47,60,8,skin);
 body+='<g class="guideArmV123 '+pose+'">'+p('M45 6Q59 7 63 24L70 36 94 18 103 29 76 56Q64 64 54 48L35 25Z',coat,'stroke="#172b39" stroke-width="2"')+c(99,23,9,skin)+p('M95 18l7 -6 5 4 -3 8',skin)+'</g>';
 body+=p('M-13 -23V-5Q0 8 13 -5V-23Z',skin);
 if(style==='robot'){
 body+=p('M-39 -87Q0 -105 39 -87L44 -36Q30 -15 0 -15T-44 -36Z','#819ca4','stroke="#d4eeee" stroke-width="3"')+p('M-32 -66Q0 -74 32 -66V-40Q0 -32 -32 -40Z','#183a4a')+c(-15,-53,7,'#a8ffe5')+c(15,-53,7,'#a8ffe5')+p('M-13 -29h26','none','stroke="#d4eeee" stroke-width="3"')+p('M0 -92V-105','none','stroke="#d4eeee" stroke-width="4"')+c(0,-108,6,'#a8ffe5');
 }else{
 body+=p('M-40 -58Q-45 -101 0 -103Q45 -102 41 -52L33 -24 -34 -22Z',hair);
 body+=c(-35,-53,8,skin)+c(35,-53,8,skin)+p('M-34 -73Q-18 -86 0 -80Q23 -90 34 -70V-44Q29 -17 0 -15Q-29 -17 -34 -44Z',skin,'stroke="#3d3130" stroke-width="1.2"')+p('M-35 -70Q-38 -98 -5 -98Q34 -103 37 -69Q19 -74 13 -86Q-4 -69 -35 -70Z',hair);
 body+=p('M-27 -62q8 -5 16 0M11 -62q8 -5 16 0','none','stroke="'+hair+'" stroke-width="3" stroke-linecap="round"')+'<g class="guideEyesV123">'+c(-18,-52,5,'#fff5de')+c(18,-52,5,'#fff5de')+c(-16,-52,2.6,'#26363a')+c(20,-52,2.6,'#26363a')+'</g>'+p('M0 -51l-4 12 7 1','none','stroke="#835b46" stroke-width="1.5"')+p(win?'M-12 -30Q0 -14 12 -30Z':'M-9 -29Q0 -24 9 -29','none','stroke="#633f3a" stroke-width="2.5" stroke-linecap="round"');
 if(style==='chef')body+=p('M-35 -83Q-51 -103 -30 -112Q-27 -132 -6 -123Q9 -137 23 -120Q50 -125 43 -100L34 -82Z','#f3e7d2','stroke="#ad967f" stroke-width="2"');
 if(style==='diver'||style==='space')body+='<ellipse cx="0" cy="-60" rx="49" ry="55" fill="#a5e8ff" fill-opacity=".09" stroke="#bce6ed" stroke-width="5"/>'+p('M-34 -96Q-46 -76 -44 -56','none','stroke="#fff" stroke-opacity=".7" stroke-width="3"');
 if(style==='detective'||style==='host')body+=p('M-58 -82Q0 -70 58 -82L32 -91 25 -116Q0 -124 -25 -116L-32 -91Z',hair,'stroke="#d4b28b" stroke-width="2"');
 if(style==='builder'||style==='planner')body+=p('M-47 -81H47L34 -91Q34 -119 0 -120Q-34 -119 -34 -91Z','#e1b45b','stroke="#805c37" stroke-width="2"')+p('M0 -119V-91','none','stroke="#ffe3a2" stroke-width="5"');
 if(style==='artist')body+=p('M-39 -90Q-35 -123 13 -112Q41 -109 36 -82L-3 -86Z',coat,'stroke="#d7c6de" stroke-width="2"');
 }
 body+='</g>';
 return '<g data-guide="'+id+'" class="guideV123 '+pose+'" pointer-events="none" transform="translate(103 338)">'+body+label(0,164,g.name,17)+'</g>';
}
