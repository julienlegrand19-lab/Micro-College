/* Crotone V0.6 — small deterministic scenes, no dependency on renderer. */
export const leon={id:'leon',name:'Léon',x:570,y:305,actor:'eleve_vert',color:'#708c58'};
export const conversations=[
{actors:['Nikos','Léon'],lines:['Tu as vu la lumière au-dessus du temple ?','Oui. Pythagore nous attend, il faut prévenir le voyageur.']},
{actors:['Daphné','Léon'],lines:['Il faut vérifier les mesures, pas seulement regarder la forme.','Les pierres de Vesper sont trompeuses.']},
{actors:['Nikos','Daphné'],lines:['Le voyageur a retrouvé le chemin du temple.','Espérons qu’il rapportera la rune.']}
];
export function conversation(t,done=[]){if(!Number.isFinite(t)||t<0)return null;let phase=Math.floor(t/18000),age=t%18000;if(age>=7800)return null;let entry=conversations[phase%(done.length===3?3:2)],index=age<3900?0:1;return {speaker:entry.actors[index],listener:entry.actors[1-index],line:entry.lines[index],age:age%3900}}
export function crowd(t,reduced=false){let n=[];for(let i=0;i<6;i++){let age=((Math.max(0,t)+i*3700)%22000)/1000,walking=!reduced&&age<14,phase=walking?age/14:1;let u=phase<.5?phase*2:(1-phase)*2;let x=280+i*76+(i%2?1:-1)*36*u,y=430+(i%2)*18+(walking?Math.sin(phase*Math.PI)*9:0);n.push({x,y,actor:i%2?'Artisan':'Marchand',color:['#a66e55','#678780','#b6a36c'][i%3],phase:i,moving:walking,face:phase<.5?(i%2?1:-1):(i%2?-1:1)})}return n}
export function journal(s,r){return [
{title:'La corde de Nikos',done:s.done.includes('nikos'),text:'Aider le boulanger à réparer son auvent.'},
{title:'Le cadre de Daphné',done:s.done.includes('daphne'),text:'Vérifier les mesures du tailleur de pierre.'},
{title:'La clef de Pythagore',done:s.done.includes('pyth'),text:'Démasquer la fausse équerre de Vesper.'},
{title:'Le donjon du temple',done:s.room===3,text:s.room+'/3 sceaux franchis.'},
{title:'La rune du triangle',done:s.treasure,text:'Récupérer le fragment du Chronolithe.'},
{title:'La bourse de Mélissa',done:r.returned,text:'Quête facultative : retrouver la bourse.'},
{title:'Le secret de l’artisan',done:r.crafted,text:'Quête facultative : obtenir l’armure de bronze.'}
]}
