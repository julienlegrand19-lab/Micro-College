// RC6 — consequences of validated fixed missions, scoped to the current visit.
// No score, collectible, avatar reward or additional validation path.
const outcomes={
 parts:['Commande prête','Portions préparées et table servie.'],
 program:['Machine active','Le convoyeur est remis en service.'],
 depth:['Balise repérée','Le poste de recherche a reçu les données.'],
 proof:['Dossier établi','La preuve est archivée.'],
 power:['Relais actif','Le signal a été rétabli.'],
 city:['Projet validé','Le terrain est aménagé conformément au plan.'],
 chance:['Expérience terminée','Le registre des tirages est complété.'],
 mirror:['Motif restauré','Le vitrail retrouve son motif.'],
 solid:['Plan réalisé','La construction est achevée.']
};
const p=(d,f,a='')=>'<path d="'+d+'" fill="'+f+'" '+a+'/>';
const c=(x,y,r,f,a='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" '+a+'/>';
const r=(x,y,w,h,f,a='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'" '+a+'/>';
export function restorationText(w){return outcomes[w.kind]??['Mission réussie','Le lieu est restauré.'];}
export function restorationState(sites,progress){return sites.map(s=>({mission:s.mission,x:s.x,restored:progress.has(s.mission)}));}
export function restorationArt(w,sites,progress){
 const [title]=restorationText(w),[dark,mid,light,trim]=w.palette;
 return restorationState(sites,progress).map(s=>{
 let art='';
 if(s.restored){switch(w.kind){
 case 'parts':for(let i=0;i<3;i++){art+=c(-48+i*48,-136,15,'#f3d9a1','stroke="#795d46" stroke-width="2"')+c(-48+i*48,-136,10,'#bb784f');}break;
 case 'program':for(let i=0;i<4;i++){art+=r(-65+i*38,-68,24,17,'#b4d8ac','rx="3"')+c(-53+i*38,-100,4,'#a4f0ba');}break;
 case 'depth':art+=p('M0 -148L-65 -210H65Z','#8ce3df','opacity=".23"')+c(0,-148,13,'#b7ffe4')+c(0,-148,5,'#fff6d8');break;
 case 'proof':art+=r(-31,-112,62,81,'#d9c39c','rx="4" stroke="#67544a" stroke-width="2"')+p('M-19 -91H19M-19 -79H19M-19 -67H8','none','stroke="#816e58" stroke-width="2"')+c(16,-49,9,'#a65c4d');break;
 case 'power':art+=c(0,-80,46,'none','stroke="#b8f4bb" stroke-width="4"')+p('M-44 -80H44M0 -124V-36','none','stroke="#84c9a6" stroke-width="2"');break;
 case 'city':art+=p('M-85 0V-26H-57V0M57 0V-26H85V0','#b9ac8a')+c(-78,-28,16,'#659b73')+c(78,-28,16,'#659b73')+r(-13,-43,26,40,'#e1c28d','rx="2"');break;
 case 'chance':for(let i=0;i<5;i++)art+=c(-60+i*30,-105,5,i%2?'#f4c985':'#f6dfb1');art+=p('M-80 -109Q0 -79 80 -109','none','stroke="#f3d9a1" stroke-width="2"');break;
 case 'mirror':for(let i=0;i<6;i++)art+=p('M0 -82L'+(45*Math.cos(i*Math.PI/3))+' '+(-82+45*Math.sin(i*Math.PI/3))+'L'+(45*Math.cos((i+1)*Math.PI/3))+' '+(-82+45*Math.sin((i+1)*Math.PI/3))+'Z',['#e8c782','#89d1ce','#b5a0d4'][i%3],'stroke="#e1cfa7" stroke-width="1.5"');break;
 case 'solid':art+=p('M-72 -103H40V-10H-72Z','#bca17c','stroke="#564f49" stroke-width="2"')+p('M-72 -103L-16 -138 40 -103Z','#d4b68b','stroke="#564f49" stroke-width="2"')+p('M-72 -70H40M-72 -40H40M-34 -103V-10M4 -103V-10','none','stroke="#776854" stroke-width="2"');break;
 }}
 return '<g data-restoration="'+s.mission+'" data-restored="'+s.restored+'" transform="translate('+s.x+' 438)" pointer-events="none">'+art+r(-70,-243,140,26,s.restored?'#315f4d':'#344550','rx="6" stroke="'+(s.restored?'#a6d7b1':'#9aa9ab')+'"')+'<text x="0" y="-226" text-anchor="middle" fill="#f3e5cd" font-size="12" font-family="system-ui,sans-serif">'+(s.restored?title:'À résoudre')+'</text></g>';
 }).join('');
}
