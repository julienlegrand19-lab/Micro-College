// Narrative staging uses the imported Astréon timing, gaze and rig.
// The transcript remains authoritative; optional local voice is handled separately.
import {pulse,behavior} from './astreon-core/behavior_v161.mjs';
import {targetGaze} from './astreon-core/core.mjs';
import {guidePose,applyGuidePose} from './guide-rig.mjs';
const scripts=Object.freeze({
 cuisine:['Tao','Le banquet approche et les clients attendent. Comment partager sans se tromper ?','Nous allons respecter les portions et les quantités.'],
 robots:['Ada','La chaîne est arrêtée. Un calcul incorrect pourrait produire la mauvaise pièce.','Programmons les instructions dans le bon ordre et vérifions le résultat.'],
 abyssia:['Sami','Les balises attendent au fond. Il faut retrouver la bonne profondeur.','Les nombres relatifs nous permettront de guider le sous-marin.'],
 enquetes:['Léo','Le musée a reçu un dossier douteux. Peut-on se fier au dessin ?','Non : les longueurs et une preuve permettent de trancher.'],
 andromede:['Vega','Le relais ne reconnaît plus les signaux. Les nombres sont immenses ou minuscules.','La notation scientifique permet de les écrire et de régler le récepteur.'],
 city:['Éva','Les habitants veulent un nouveau quartier, mais la surface et la clôture sont imposées.','Cherchons les dimensions qui respectent les deux contraintes.'],
 hasards:['Milo','Les visiteurs confondent les chances théoriques et les résultats des tirages.','Construisons une expérience pour distinguer probabilité et fréquence.'],
 miroirs:['Alba','Le vitrail est incomplet. Les pièces ne sont pas au bon endroit.','Appliquons la transformation à chacun des sommets.'],
 solides:['Noé','Les cubes sont prêts, mais il manque les dimensions de la construction.','Utilisons le volume et les dimensions du plan.']
});
export function scriptFor(id,mission){if(!Object.hasOwn(scripts,id))return [];const [name,problem,reply]=scripts[id];return [{speaker:'guest',name,text:problem},{speaker:'guide',text:reply},{speaker:'guide',text:mission.story}];}
export function encounterScript(id,mission,site){const lines=scriptFor(id,mission);if(lines.length&&site&&typeof site.name==='string')lines[0]={...lines[0],text:'Lieu : '+site.name+'. '+lines[0].text};return lines;}
export function dialoguePose(speaker,time){
 const t=Math.max(0,Math.min(2.4,Number.isFinite(time)?time:0));
 const actor=speaker==='guest'?'eleve_vert':'Artisan',b=behavior(actor,t+2);
 const speaking=guidePose('hint',t),listening=guidePose('idle',0);
 // The speaker faces the partner. The listener stays quiet and nods late.
 const mouth=pulse(t,0,.24,.55)*.8+pulse(t,.6,.87,1.15)*.6+pulse(t,1.2,1.48,1.9)*.8+pulse(t,1.95,2.1,2.35)*.5;
 const gazeRight=targetGaze([0,0],[150,-10],0,35),gazeLeft=targetGaze([0,0],[-150,-10],180,35);
 const active={...speaking,nod:b.nod*4,mouth, gaze:0},quiet={...listening,nod:pulse(t,.9,1.6,2.3)*3,mouth:0,gaze:0};
 return {guide:{...(speaker==='guide'?active:quiet),gaze:1.2+Math.abs(gazeRight)*.3},guest:{...(speaker==='guest'?active:quiet),gaze:-1.2-Math.abs(gazeLeft)*.3}};
}
export function applyDialoguePose(root,pose){
 for(const role of ['guide','guest']){const actor=root?.querySelector('[data-dialogue-actor="'+role+'"]');if(!actor)continue;applyGuidePose(actor,pose[role]);for(const mouth of actor.querySelectorAll('[data-dialogue-mouth]')){mouth.setAttribute('ry',String(.7+pose[role].mouth*3));mouth.setAttribute('rx','6');}}
}
export function makeDialogue({draw,request,cancel,now,reduced}){
 let h=null,generation=0;function stop(){generation++;if(h!==null)cancel(h);h=null;}
 function play(speaker){stop();const token=generation,start=now();draw(dialoguePose(speaker,0));if(reduced())return;const frame=()=>{h=null;if(token!==generation)return;if(reduced()){draw(dialoguePose(speaker,2.4));return;}const t=(now()-start)/1000;draw(dialoguePose(speaker,t));if(t<2.4)h=request(frame);};h=request(frame);}
 return {play,stop};
}
