import {rng,accepts,newRun,score,competencies,restore as restoreSoleane} from './rules.mjs';
export {newRun,score,competencies};
export const stations=Object.freeze([
{id:'mirror',name:'Jardin des symétries',keeper:'Mira',x:205,y:395,intro:'Les mosaïques de la cité ont perdu leurs motifs. Reconstruis les figures par symétrie centrale.'},
{id:'triangle',name:'Cour des architectes',keeper:'Éloi',x:470,y:365,intro:'Les arches doivent respecter les longueurs et les angles. Vérifie les plans avant de bâtir.'},
{id:'quad',name:'Palais des preuves',keeper:'Alma',x:758,y:348,intro:'Les portes du palais ne s’ouvrent qu’avec des justifications exactes. Rétablis les propriétés des figures.'}
]);
const int=(r,a,b)=>a+Math.floor(r()*(b-a+1));
export const reflect=(p,o)=>[2*o[0]-p[0],2*o[1]-p[1]];
export const possible=(a,b,c)=>Math.min(a,b,c)>0&&a+b>c&&a+c>b&&b+c>a;
export function triangleVertex(a,b,c){if(!possible(a,b,c))return null;const x=(a*a+c*c-b*b)/(2*a);return [x,Math.sqrt(Math.max(0,c*c-x*x))];}
const num=(prompt,answer,hint,why,skills,extra={})=>({type:'number',prompt,answer,hint,why,skills,...extra});
function choice(r,prompt,correct,wrong,hint,why,skills,extra={}){
 const options=[correct,...wrong].map((text,i)=>({id:String(i),text}));for(let i=options.length-1;i>0;i--){const j=int(r,0,i);[options[i],options[j]]=[options[j],options[i]];}
 return {type:'choice',prompt,options,answer:'0',hint,why,skills,...extra};
}
function proof(r,prompt,steps,why,extra={}){
 return {type:'proof',prompt,steps:steps.map(([label,correct,...wrong])=>{const options=[correct,...wrong].map((text,i)=>({id:String(i),text}));for(let i=options.length-1;i>0;i--){const j=int(r,0,i);[options[i],options[j]]=[options[j],options[i]];}return {label,options};}),answer:steps.map(()=>0).join(';'),hint:'Pars des données, identifie la propriété applicable, puis conclus.',why,skills:['RA','CO'],...extra};
}
export function question(station,i,seed){
 if(!stations[station]||!Number.isInteger(i)||i<0||i>4)throw Error('Étape inconnue');
 let mixed=(seed^Math.imul(i+1,0x9e3779b9)^Math.imul(station+61,0x85ebca6b))>>>0;mixed=Math.imul(mixed^(mixed>>>16),0x7feb352d);mixed=Math.imul(mixed^(mixed>>>15),0x846ca68b);
 const r=rng((mixed^(mixed>>>16))>>>0),a=int(r,3,7),b=int(r,2,6),x=int(r,-3,3),y=int(r,-3,3),o=[int(r,-1,1),int(r,-1,1)],p=x===o[0]&&y===o[1]?[x+1,y]:[x,y],t=reflect(p,o);
 if(station===0){
 if(i===0||i===2)return {type:'point',prompt:'Construis A′, symétrique de A par rapport au centre O.',answer:t.join(';'),hint:'O est le milieu du segment [AA′].',why:'A, O et A′ sont alignés et O est le milieu de [AA′].',skills:['RE','RA'],symmetry:{p,o}};
 if(i===1)return choice(r,'Par symétrie centrale, quelle est l’image d’un segment de longueur '+a+' cm ?','Un segment de longueur '+a+' cm',['Un segment de longueur '+(a+1)+' cm','Un point','Un cercle'],'La symétrie centrale conserve les longueurs.','Les longueurs sont conservées.',['RA']);
 if(i===3)return num('L’image d’un angle de '+(a*10)+'° par symétrie centrale mesure combien de degrés ?',a*10,'La symétrie centrale conserve les mesures des angles.','La mesure est '+a*10+'°.',['CA','RA']);
 return proof(r,'A′ est le symétrique de A par rapport à O. Justifie que O est le milieu de [AA′].',[['Je sais que…','A′ est le symétrique de A par rapport à O.','A′ est sur un cercle.','A′ est le milieu de [AO].'],['Or…','Le centre de symétrie est le milieu du segment joignant un point à son image.','Les segments ont tous la même longueur.','Tout triangle est rectangle.'],['Donc…','O est le milieu de [AA′].','A est le milieu de [OA′].','O est distinct du milieu de [AA′].']],'Par définition de la symétrie centrale, O est le milieu de [AA′].');
 }
 if(station===1){
 if(i===0||i===1){const c=i===0?a+b-1:a+b+int(r,0,2);const ok=possible(a,b,c);return choice(r,'Peut-on construire un triangle de côtés '+a+' cm, '+b+' cm et '+c+' cm ?',ok?'Oui, un triangle non aplati.':'Non, aucun triangle non aplati.',[ok?'Non, aucun triangle non aplati.':'Oui, un triangle non aplati.'],'Compare la plus grande longueur à la somme des deux autres.',c+(ok?' < ':' ≥ ')+(a+b)+' ; '+(ok?'le triangle est constructible.':'le triangle non aplati est impossible.'),['RE','RA'],{triangle:{a,b,c}});}
 if(i===2){const u=int(r,25,80),v=int(r,25,80);return num('Dans le triangle ABC, les angles ABC et BAC mesurent '+u+'° et '+v+'°. Calcule la mesure de l’angle ACB en degrés.',180-u-v,'La somme des angles d’un triangle vaut 180°.','180 − '+u+' − '+v+' = '+(180-u-v)+'°.',['CA','RA'],{angles:{u,v}});}
 if(i===3)return choice(r,'Dans un triangle ABC, quelle droite est la médiatrice de [BC] ?','La droite perpendiculaire à [BC] passant par son milieu.',['La droite (BC).','La droite passant par A et B.','Toute droite passant par le milieu de [BC].'],'Une médiatrice doit respecter deux conditions.','Perpendicularité et passage par le milieu.',['RE','RA']);
 return num('Un triangle a une base de '+(2*a)+' cm et une hauteur correspondante de '+b+' cm. Calcule son aire en cm².',a*b,'Aire = base × hauteur ÷ 2.',2*a+' × '+b+' ÷ 2 = '+a*b+' cm².',['MO','CA']);
 }
 if(i===0)return proof(r,'Les diagonales [AC] et [BD] du quadrilatère ABCD se coupent en leur milieu O. Démontre que ABCD est un parallélogramme.',[['Je sais que…','Les diagonales [AC] et [BD] se coupent en leur milieu.','Les diagonales ont la même longueur.','Les diagonales sont perpendiculaires.'],['Or…','Si les diagonales d’un quadrilatère se coupent en leur milieu, alors c’est un parallélogramme.','Si deux diagonales sont égales, alors le quadrilatère est un parallélogramme.','Si un quadrilatère a quatre côtés, alors c’est un parallélogramme.'],['Donc…','ABCD est un parallélogramme.','ABCD est nécessairement un carré.','ABCD est un triangle.']],'Les diagonales se coupent en leur milieu : ABCD est un parallélogramme.',{quad:{a,b}});
 if(i===1)return proof(r,'Les droites (d) et (d′) sont coupées par une sécante. Deux angles alternes-internes ont la même mesure. Démontre que les droites sont parallèles.',[['Je sais que…','Deux angles alternes-internes ont la même mesure.','Les angles sont supplémentaires.','Les droites sont perpendiculaires.'],['Or…','Si deux angles alternes-internes formés par une sécante ont la même mesure, alors les deux droites sont parallèles.','Si deux angles sont égaux, toutes les droites sont parallèles.','Deux droites sécantes sont parallèles.'],['Donc…','(d) et (d′) sont parallèles.','(d) et (d′) sont perpendiculaires.','Les deux angles sont droits.']],'La réciproque de la propriété des angles alternes-internes permet de conclure.');
 if(i===2)return choice(r,'Un parallélogramme possède quatre angles droits. Quelle est sa nature certaine ?','Un rectangle',['Un losange nécessairement','Un carré nécessairement','Un triangle'],'Un rectangle est un parallélogramme ayant un angle droit.','C’est un rectangle, pas nécessairement un carré.',['RA']);
 if(i===3)return num('Un parallélogramme a une base de '+a+' cm et une hauteur correspondante de '+b+' cm. Calcule son aire en cm².',a*b,'Aire = base × hauteur correspondante.',a+' × '+b+' = '+a*b+' cm².',['MO','CA'],{quad:{a,b}});
 return choice(r,'La médiane issue de A dans le triangle ABC partage le triangle en deux triangles. Que peut-on affirmer ?','Ils ont la même aire.',['Ils ont nécessairement le même périmètre.','Ils sont nécessairement rectangles.','Ils ont toujours des aires différentes.'],'Les deux bases sont égales et la hauteur est commune.','Les triangles ont des bases égales et une même hauteur, donc la même aire.',['RA','RE'],{median:true});
}
export function check(q,value){if(q.type==='point')return String(value).trim().replace(/−/g,'-').replace(/\s/g,'')===q.answer;if(q.type==='proof')return value===q.answer;return accepts(q,value);}
export function current(s){return s.done?null:question(s.station,s.index,s.seed);}
export function answer(s,value){if(s.done)return {state:s,ok:false};const q=current(s),ok=check(q,value),next={...s,first:[...s.first]};if(!s.attempted)next.first.push({station:s.station,index:s.index,correct:ok,skills:q.skills});next.attempted=true;if(ok){next.index++;next.attempted=false;if(next.index===5){next.index=0;next.station++;next.done=next.station===3;}}return {state:next,ok,why:q.why};}
export function restore(raw){const s=restoreSoleane(raw);return s?{...s,first:s.first.map((x,i)=>({...x,skills:question(Math.floor(i/5),i%5,s.seed).skills}))}:null;}
