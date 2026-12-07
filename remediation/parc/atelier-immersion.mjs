// Optional illustrated establishing shots and local scenery interactions.
export const scenes=Object.freeze({
 cuisine:['Le banquet se prépare','Les cuisines s’éveillent. Mina vérifie les recettes avant l’arrivée des invités.','Allumer le four','La chaleur du four éclaire les ustensiles.'],
 robots:['Réveil de l’usine','Nox inspecte les machines. La production attend un programme fiable.','Activer les voyants','Les voyants du pupitre s’allument.'],
 abyssia:['Sous la surface','Naïa prépare le sonar. Une expédition commence au milieu des coraux.','Allumer le projecteur','Un faisceau révèle les profondeurs.'],
 enquetes:['Les archives secrètes','Iris ouvre les archives du musée. Une preuve sera plus utile qu’une intuition.','Éclairer les archives','Une lampe éclaire les dossiers.'],
 andromede:['À travers les étoiles','Orion observe les relais depuis sa station. La flotte attend un signal précis.','Activer la balise lumineuse','La balise diffuse un signal décoratif.'],
 city:['Une ville à construire','Lina découvre les espaces à aménager. Chaque parcelle a ses contraintes.','Allumer la fontaine','La place s’illumine autour de la fontaine.'],
 hasards:['La fête commence','Élio prépare les stands. Les visiteurs vont découvrir les lois du hasard.','Allumer les guirlandes','Les guirlandes éclairent le carrousel.'],
 miroirs:['La galerie oubliée','Sélène examine les vitraux. Il faut retrouver la géométrie des motifs.','Éclairer les vitraux','Les vitraux diffusent une lumière colorée.'],
 solides:['Les portes de la cité','Dario supervise le chantier. Les blocs attendent leur plan de construction.','Allumer la lanterne','La lanterne éclaire le chantier.']
});
export function sceneFor(id){return Object.hasOwn(scenes,id)?scenes[id]:null;}
export function readLaunch(params){
 const raw=params.get('mission'),level=params.get('niveau'),variant=params.get('defi');
 if(raw!==null&&/^[1-5]$/.test(raw))return {mission:Number(raw)-1,level:1,variant:false};
 if(variant==='1'&&/^[1-3]$/.test(level??''))return {mission:0,level:Number(level),variant:true};
 return {mission:0,level:1,variant:false};
}
export function activityLink(w,mode,value){
 if(!w?.extended||!Object.hasOwn(scenes,w.id))return null;
 const n=Number(value);if(!Number.isInteger(n))return null;
 if(mode==='fixed'&&n>=1&&n<=5)return './atelier.html?jeu='+w.id+'&mission='+n;
 if(mode==='variant'&&n>=1&&n<=3)return './atelier.html?jeu='+w.id+'&defi=1&niveau='+n;
 return null;
}
export function lightArt(w){
 if(!sceneFor(w.id))return '';
 const col=w.palette[2],id=w.id+'-ambient-v141';
 return '<g pointer-events="none" data-ambient="'+w.id+'"><defs><radialGradient id="'+id+'"><stop stop-color="'+col+'" stop-opacity=".85"/><stop offset="1" stop-color="'+col+'" stop-opacity="0"/></radialGradient></defs><ellipse cx="861" cy="224" rx="88" ry="155" fill="url(#'+id+')" class="ambientPulseV141"/><path d="M804 350Q861 318 918 350L941 455H782Z" fill="'+col+'" opacity=".13"/><circle cx="861" cy="224" r="10" fill="'+col+'" opacity=".9"/></g>';
}
export const districts=Object.freeze([
 {name:'La vallée des géomètres',ids:['bat','leo','miroirs','solides']},
 {name:'Le quartier des inventions',ids:['robots','enquetes','andromede']},
 {name:'La cité des expériences',ids:['cuisine','city','hasards','abyssia']}
]);
