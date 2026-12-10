// Original vector cast; decorative, independent of the mathematical state.
import {faceProfile,faceArt,robotFace} from './guide-faces.mjs';
import {guidePose,armPath} from './guide-rig.mjs';
import {walkArt,walkPose} from './guide-walk.mjs';
import {characterDesign,faceShape,hairArt,portraitDetails,costumeDetails} from './guide-design.mjs';
import {anatomyFor,torsoArt,staticLegs,restingArm,headVolume} from './guide-anatomy.mjs';
const roster=[["cuisine","Mina","Cheffe pâtissière","La fête du château approche. Chaque commande doit être prête pour le banquet.","Les invités vont pouvoir partager le dessert.","#a74e42","#f3dfb9","#754332","chef"],["robots","Nox","Technicien robotique","La chaîne est arrêtée. Aide-moi à calibrer les robots avant la reprise.","La chaîne est prête pour la prochaine opération.","#54788e","#b8dbda","#2e4657","robot"],["abyssia","Naïa","Océanographe","Nous cherchons les balises d'une expédition disparue dans les profondeurs.","Nous avons récupéré les données de cette plongée.","#277e83","#e6bd91","#294d59","diver"],["enquetes","Iris","Enquêtrice","Le musée a besoin de preuves : les apparences ne suffisent jamais.","La preuve est établie. Le dossier peut être archivé.","#795874","#d7a47f","#493344","detective"],["andromede","Orion","Navigateur spatial","Les relais sont désynchronisés. Rétablissons les communications de la flotte.","Signal confirmé. Le relais est opérationnel.","#566da1","#d7ad8a","#34456b","space"],["city","Lina","Urbaniste","Les habitants attendent de nouveaux espaces. Chaque terrain doit respecter le plan.","Le terrain répond au cahier des charges.","#427963","#a96f51","#293e39","planner"],["hasards","Élio","Forain","Les visiteurs veulent comprendre les chances de gagner, pas seulement jouer.","Tu as établi la probabilité sans dépendre de la chance.","#98638f","#e6b18c","#503656","host"],["miroirs","Sélène","Artisane verrière","Les vitraux ont perdu leurs motifs. Retrouve leurs images géométriques.","Le motif transformé est prêt à être restauré.","#6577ad","#e0b298","#4c3b64","artist"],["solides","Dario","Architecte","La cité s'agrandit. Construisons des volumes conformes aux plans.","Les dimensions respectent le plan de construction.","#ad7950","#bf8b66","#4e3d39","builder"]];
export const guides=Object.freeze(Object.fromEntries(roster.map(([id,name,role,intro,success,coat,skin,hair,style])=>[id,Object.freeze({name,role,intro,success,coat,skin,hair,style})])));
const escape=v=>String(v).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const p=(d,fill,attr='')=>'<path d="'+d+'" fill="'+fill+'" '+attr+'/>';
const c=(x,y,r,fill,attr='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" '+attr+'/>';
const label=(x,y,value,size)=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" text-anchor="middle" fill="#fff1d2" font-family="system-ui,sans-serif">'+escape(value)+'</text>';
export function guideArt(id,phase='idle',portrait=false,walking=false,guest=false){
 const g=Object.hasOwn(guides,id)?guides[id]:null;if(!g)return '';
 const design=characterDesign(id,guest),anatomy=anatomyFor(id,guest),{coat,skin,hair,style}=guest?design:g,win=phase==='success',hint=phase==='hint',pose=win?'success':hint?'hint':'idle';
 let body='<ellipse cx="0" cy="139" rx="66" ry="12" fill="#081521" opacity=".5"/>';
 body+='<g class="guideBodyV123">'+(walking?walkArt(anatomy):staticLegs(anatomy));
 body+='<g data-dialogue-posture="true">'+torsoArt(anatomy,coat,skin)+costumeDetails(style,coat)+restingArm(anatomy,coat,skin);
 const rig=guidePose(pose),arm=armPath(rig);
 body+='<g class="guideArmV123 '+pose+' astreonArm" data-astreon-rig="true">'+p(arm,'none','data-astreon-arm="outline" stroke="#172b39" stroke-width="'+(anatomy.sleeve+3)+'" stroke-linecap="round" stroke-linejoin="round"')+p(arm,'none','data-astreon-arm="sleeve" stroke="'+coat+'" stroke-width="'+anatomy.sleeve+'" stroke-linecap="round" stroke-linejoin="round"')+p(arm,'none','data-astreon-arm="light" stroke="#fff1d2" stroke-opacity=".15" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"')+'<g data-astreon-hand="true" transform="translate('+rig.arm.ankle.join(' ')+')">'+p('M-7 -3q4 -9 11 -7l6 7 -2 9 -9 7 -7 -8Z',skin,'stroke="#735044" stroke-width="1.1"')+p('M-3 -5l5 8m-1 -11l5 8','none','stroke="#735044" stroke-opacity=".6" stroke-width="1.1"')+'</g></g>';
 body+=p('M-13 -23V-5Q0 8 13 -5V-23Z',skin,'stroke="#593d36" stroke-opacity=".4" stroke-width="1"');
 body+='<g data-astreon-head="true"><g data-anatomy-head="true" transform="translate(0 -18) scale('+anatomy.headX+' '+anatomy.headY+') translate(0 18)">';
 if(style==='robot'){
 body+=p('M-39 -87Q0 -105 39 -87L44 -36Q30 -15 0 -15T-44 -36Z','#819ca4','stroke="#d4eeee" stroke-width="3"')+robotFace()+(guest||portrait||walking?'':p('M-13 -29h26','none','stroke="#d4eeee" stroke-width="3"'))+p('M0 -92V-105','none','stroke="#d4eeee" stroke-width="4"')+c(0,-108,6,'#a8ffe5');
 }else{
 body+=p('M-40 -58Q-45 -101 0 -103Q45 -102 41 -52L33 -24 -34 -22Z',hair);
 body+=c(-35,-53,8,skin)+c(35,-53,8,skin)+p('M-39 -55q5 -3 5 4M39 -55q-5 -3 -5 4','none','stroke="#805b49" stroke-opacity=".65" stroke-width="1.5"')+p(faceShape(design.face),skin,'stroke="#3d3130" stroke-width="1.2"')+headVolume(anatomy,skin)+hairArt(design.haircut,hair)+portraitDetails(design,skin,hair);
 body+=faceArt(faceProfile(id,guest),hair,pose,guest||portrait||walking);
 if(style==='chef')body+=p('M-35 -83Q-51 -103 -30 -112Q-27 -132 -6 -123Q9 -137 23 -120Q50 -125 43 -100L34 -82Z','#f3e7d2','stroke="#ad967f" stroke-width="2"');
 if(style==='diver'||style==='space')body+='<ellipse cx="0" cy="-60" rx="49" ry="55" fill="#a5e8ff" fill-opacity=".09" stroke="#bce6ed" stroke-width="5"/>'+p('M-34 -96Q-46 -76 -44 -56','none','stroke="#fff" stroke-opacity=".7" stroke-width="3"');
 if(style==='detective'||style==='host')body+=p('M-58 -82Q0 -70 58 -82L32 -91 25 -116Q0 -124 -25 -116L-32 -91Z',hair,'stroke="#d4b28b" stroke-width="2"');
 if(style==='builder'||style==='planner')body+=p('M-47 -81H47L34 -91Q34 -119 0 -120Q-34 -119 -34 -91Z','#e1b45b','stroke="#805c37" stroke-width="2"')+p('M0 -119V-91','none','stroke="#ffe3a2" stroke-width="5"');
 if(style==='artist')body+=p('M-39 -90Q-35 -123 13 -112Q41 -109 36 -82L-3 -86Z',coat,'stroke="#d7c6de" stroke-width="2"');
 }
 if(style==='robot'&&(guest||portrait||walking))body+='<ellipse data-dialogue-mouth="true" cx="0" cy="-29" rx="6" ry=".7" fill="'+(style==='robot'?'#d4eeee':'#633f3a')+'"/>';
 body+='</g></g></g></g>';
 const start=walkPose();return '<g data-guide="'+id+'" data-design="'+id+(guest?'-guest':'-lead')+'" data-anatomy="'+anatomy.headX+'-'+anatomy.headY+'-'+anatomy.shoulder+'-'+anatomy.waist+'" class="guideV123 '+pose+(walking?' astreonWalking':'')+'" '+(walking?'data-astreon-walk="true" data-walk-progress="0.000" ':'')+'pointer-events="none" transform="'+(walking?'translate('+start.x+' '+start.y+') scale('+start.scale+')':portrait?'translate(0 0)':'translate(88 342) scale(.86)')+'">'+body+(portrait||walking?'':label(0,164,g.name,17))+'</g>';
}
