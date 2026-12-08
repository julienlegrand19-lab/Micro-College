// Narrative staging uses the imported Astréon timing, gaze and rig.
// The transcript remains authoritative; optional local voice is handled separately.
import {pulse,behavior} from './astreon-core/behavior_v161.mjs';
import {targetGaze} from './astreon-core/core.mjs';
import {guidePose,applyGuidePose} from './guide-rig.mjs';
import {speechCues,mouthAt} from '../../dnb/temporal-core/face-director.mjs';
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
// S07: text-driven performance. The written line stays authoritative;
// actual audio synchronization is still handled separately by local voice.
const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);};
export function dialogueTrack(text){const track=speechCues(text);return {...track,seconds:Math.max(.4,track.duration/1000+.32)};}
function blinkAt(t,role){
 const intervals=role==='guide'?[3.1,4.7,3.8,5.2]:[2.4,4.1,5.3,3.5];
 const cycle=intervals.reduce((a,b)=>a+b,0);let phase=((t%cycle)+cycle)%cycle;
 for(const interval of intervals){if(phase<interval){const d=interval-phase;return d<.16?(d>.10?smooth((.16-d)/.06):smooth(d/.10)):0;}phase-=interval;}
 return 0;
}
export function textDialoguePose(speaker,time,track,{reduced=false}={}){
 const t=Math.max(0,Math.min(track.seconds,Number.isFinite(time)?time:0));
 const resting=reduced||t>=track.seconds;
 const base=dialoguePose(speaker,2.4);
 const mouth=resting?{open:0,width:.8}:mouthAt(track,t*1000);
 // Ease out near the end. Offset alternate gesture phrases to avoid metronomic motion.
 const blocks=Math.max(1,Math.round(track.seconds/2.4)),phrase=t/track.seconds*blocks;
 const block=Math.floor(phrase),phase=(phrase-block)*2.4;
 const strength=resting?0:smooth(t/.20)*smooth((track.seconds-t)/.32);
 const gestural=guidePose('hint',phase);
 const activePose=strength>0?gestural:guidePose('idle',0);
 for(const role of ['guide','guest']){
  const talking=role===speaker,sign=role==='guide'?1:-1;
  const nod=resting?0:talking?strength*(block%2===0?1:-.65)*pulse(phase,.12,.65,1.55)*3:strength*pulse(phase,.9,1.55,2.3)*2;
  base[role]={...(talking?activePose:guidePose('idle',0)),nod,
   gaze:sign*(1.35+(resting?0:.15*Math.sin(t*1.7+(role==='guide'?0:2)))),
   mouth:talking?mouth.open:0,mouthWidth:talking?mouth.width:.8,
   blink:resting?0:blinkAt(t,role)};
 }
 return base;
}
export function applyDialoguePose(root,pose){
 for(const role of ['guide','guest']){const actor=root?.querySelector('[data-dialogue-actor="'+role+'"]');if(!actor)continue;applyGuidePose(actor,pose[role]);for(const eyes of actor.querySelectorAll('.guideEyesV123')){const scale=1-.92*(pose[role].blink??0);eyes.setAttribute('transform','translate(0 -52) scale(1 '+scale.toFixed(3)+') translate(0 52)');}for(const mouth of actor.querySelectorAll('[data-dialogue-mouth]')){mouth.setAttribute('ry',String(.7+pose[role].mouth*3));mouth.setAttribute('rx',String(6*(pose[role].mouthWidth??1)));}}
}
export function makeDialogue({draw,request,cancel,now,reduced}){
 let h=null,generation=0;function stop(){generation++;if(h!==null)cancel(h);h=null;}
 function play(speaker,text){stop();const token=generation,start=now(),track=typeof text==='string'?dialogueTrack(text):null,duration=track?.seconds??2.4;const pose=(t,calm=false)=>track?textDialoguePose(speaker,t,track,{reduced:calm}):dialoguePose(speaker,calm?2.4:t);draw(pose(0,reduced()));if(reduced())return;const frame=()=>{h=null;if(token!==generation)return;if(reduced()){draw(pose(duration,true));return;}const t=Math.max(0,(now()-start)/1000);draw(pose(t));if(t<duration)h=request(frame);};h=request(frame);}
 return {play,stop};
}
