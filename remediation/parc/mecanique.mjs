// Exact mathematics in grid coordinates. Decorative art is independent.
export const bridges=[
 {title:'Le pont de la vallée',a:6,b:8,c:10,missing:'c',story:'La crue a emporté le renfort diagonal. Ajuste une poutre pour relier B et C.',hint:'ABC est rectangle en A. BC² = AB² + AC².'},
 {title:'L’échafaudage du moulin',a:9,b:12,c:15,missing:'b',story:'Le renfort diagonal est déjà fixé. Il manque la traverse horizontale AC.',hint:'ABC est rectangle en A. AC² = BC² − AB².'},
 {title:'Le grand viaduc',a:8,b:15,c:17,missing:'c',story:'Le renfort doit soutenir la grande traversée.',hint:'ABC est rectangle en A. BC² = AB² + AC².'},
 {title:'La tour du guetteur',a:12,b:5,c:13,missing:'a',story:'Le câble BC et la base AC sont en place. Ajuste le montant vertical AB.',hint:'ABC est rectangle en A. AB² = BC² − AC².'},
 {title:'La passerelle des cèdres',a:7,b:24,c:25,missing:'b',story:'Le renfort BC est fixé au sommet. Coupe la traverse AC à la bonne longueur.',hint:'ABC est rectangle en A. AC² = BC² − AB².'},
 {title:'La dernière arche',a:20,b:21,c:29,missing:'c',story:'Construis le dernier triangle du grand pont.',hint:'ABC est rectangle en A. BC² = AB² + AC².'}
];
export const bisectors=[
 {title:'Le sceau du cartographe',a:[3,5],b:[9,5],p:[4,2],q:[8,9],story:'Trace la médiatrice du segment [AB] pour placer le sceau à égale distance des deux tours.'},
 {title:'Les deux jardins',a:[3,3],b:[9,9],p:[3,2],q:[9,8],story:'Les deux jardins doivent être séparés par une ligne à égale distance de leurs centres.'},
 {title:'La rosace oblique',a:[3,8],b:[9,4],p:[3,1],q:[9,11],story:'Construis la médiatrice oblique pour terminer le motif de la rosace.'}
];
export function bridgeCheck(m,length){
 if(!Number.isInteger(length)||length<1||length>32)return {ok:false,delta:null};
 const known=m.missing==='c'?m.a*m.a+m.b*m.b:m.c*m.c-(m.missing==='a'?m.b*m.b:m.a*m.a);
 return {ok:length*length===known,delta:length*length-known};
}
export function lineCheck(m,p,q){
 const valid=x=>Array.isArray(x)&&x.length===2&&x.every(v=>Number.isInteger(v)&&v>=0&&v<=12);
 if(!valid(p)||!valid(q))return {ok:false,distinct:false,perpendicular:false,midpoint:false};
 const dx=q[0]-p[0],dy=q[1]-p[1],abx=m.b[0]-m.a[0],aby=m.b[1]-m.a[1];
 const distinct=dx!==0||dy!==0,perpendicular=distinct&&dx*abx+dy*aby===0;
 // doubled midpoint avoids rounding; cross product zero iff the midpoint lies on the line
 const midpoint=distinct&&dx*(m.a[1]+m.b[1]-2*p[1])-dy*(m.a[0]+m.b[0]-2*p[0])===0;
 return {ok:distinct&&perpendicular&&midpoint,distinct,perpendicular,midpoint};
}
// The compass opening is chosen in quarter units. Intersections are analytical, never rounded for checking.
export function compassIntersections(m,r){
 if(!Number.isFinite(r)||r<=0||r>12)return null;
 const dx=m.b[0]-m.a[0],dy=m.b[1]-m.a[1],d=Math.hypot(dx,dy),mx=(m.a[0]+m.b[0])/2,my=(m.a[1]+m.b[1])/2;
 if(!d||r<=d/2)return null;const t=Math.sqrt(r*r-d*d/4)/d;
 const p=[mx-dy*t,my+dx*t],q=[mx+dy*t,my-dx*t];
 return [...p,...q].every(v=>v>=0&&v<=12)?[p,q]:null;
}
export function compassMissions(){return bisectors.map((m,i)=>({...m,title:['Le compas du maître','La frontière des jardins','La rosace au compas'][i],story:'Règle l’ouverture du compas. Trace deux cercles de même rayon centrés en A et B, puis marque leurs deux intersections pour construire la médiatrice.',compass:true}));}
export function clampPoint(p){return p.map(n=>Math.max(0,Math.min(12,Math.round(n))));}
export const parks=[
 {id:'bat',title:'Les Bâtisseurs de l’impossible',subtitle:'Chantier de ponts · trois côtés à retrouver',notions:['pythagore','carres','hypotenuse'],ready:true},
 {id:'leo',title:'L’Atelier de Léonard',subtitle:'Construction de médiatrices · compas interactif',notions:['paralleles','triangles','symetrie-axiale'],ready:true},
 {"id":"cuisine","title":"La Cuisine des fractions","subtitle":"Composer des parts égales","notions":["fractions","fraction-equivalente","fraction-add","proportions"],"ready":true,"extended":true},
 {"id":"robots","title":"L’Usine à robots","subtitle":"Programmer des instructions","notions":["scratch-sequence","scratch-boucles","priorites","expression"],"ready":true,"extended":true},
 {"id":"abyssia","title":"Abyssia — Les profondeurs perdues","subtitle":"Piloter avec les nombres relatifs","notions":["relatifs","relatifs-add","relatifs-comparer","droite-graduee"],"ready":true,"extended":true},
 {"id":"enquetes","title":"Le Bureau des énigmes","subtitle":"Assembler une preuve géométrique","notions":["pythagore-reciproque","pythagore-contraposee","carres"],"ready":true,"extended":true},
 {"id":"andromede","title":"Mission Andromède","subtitle":"Régler la notation scientifique","notions":["puissances","notation-scientifique","puissances-negatives"],"ready":true,"extended":true},
 {"id":"city","title":"Maths City","subtitle":"Aménager les terrains sur une grille","notions":["aire-rectangle","perimetre","aires"],"ready":true,"extended":true},
 {"id":"hasards","title":"La Fête des hasards","subtitle":"Composer une roue et expérimenter","notions":["probabilites","evenement-contraire","statistiques-effectif","diagrammes"],"ready":true,"extended":true},
 {"id":"miroirs","title":"Le Palais des miroirs","subtitle":"Transformer les sommets d’une figure","notions":["symetrie-axiale","symetrie-centrale","translations","rotations","reperage-plan"],"ready":true,"extended":true},
 {"id":"solides","title":"Architectura — La cité des solides","subtitle":"Construire un volume par couches","notions":["volume-prisme","conversion-volume","volumes","pyramide-vocabulaire"],"ready":true,"extended":true}
];
export function parkHref(w){return '/remediation/parc/'+(w.extended?'atelier.html':'jeu.html')+'?jeu='+w.id;}
export function parkFor(notion){return parks.filter(p=>p.ready&&p.notions.includes(notion));}
