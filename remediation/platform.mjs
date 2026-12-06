import * as L from '../arcades/logikron-platform.mjs';
import {topicMap} from './catalogue.mjs';
import {platformQuestions,crystalAnswer} from './platform-bank.mjs';
const $=id=>document.getElementById(id),raw=new URLSearchParams(location.search).get('notion'),id=Object.hasOwn(topicMap,raw)?raw:'multiplication',topic=topicMap[id],qs=platformQuestions(id);
const stage=topic.domain==='Géométrie'?1:topic.domain==='Calcul'?2:0;
const state={stage,passed:[]},runner=L.createRunner(stage,0),input={left:false,right:false,jump:false},ctx=$('course').getContext('2d'),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
let last=null,opened=false;
$('notion').textContent=topic.title;
const lesson='/remediation/?notion='+encodeURIComponent(id);
$('returnLesson').href=lesson;$('finish').href=lesson;$('lessonLink').href=lesson;
$('lessonLink').target='_blank';$('lessonLink').rel='noopener';
function clear(){for(const k of Object.keys(input))input[k]=false;}
function status(text){$('status').textContent=text;}
function open(){
 if(opened||state.passed.length>=5||!L.nearCrystal(runner,state))return;
 clear();opened=true;$('challenge').hidden=false;$('help').hidden=true;$('feedback').textContent='';$('answerForm').hidden=false;
 $('challengeTitle').textContent='Cristal '+(state.passed.length+1)+' / 5';$('prompt').textContent=qs[state.passed.length].text;$('answer').value='';$('answer').focus();
}
function close(){opened=false;$('challenge').hidden=true;clear();$('course').focus();}
function finish(){clear();opened=false;$('challenge').hidden=true;$('victory').hidden=false;status('Cinq cristaux récupérés.');}
$('answerForm').onsubmit=e=>{e.preventDefault();if(!opened)return;
 if(crystalAnswer(state,id,$('answer').value)){
  $('progress').value=state.passed.length;close();status('Cristal récupéré : '+state.passed.length+' / 5');if(state.passed.length===5)finish();
 }else{$('feedback').textContent='Essaie encore. Regarde les étapes ci-dessous.';$('help').hidden=false;$('steps').replaceChildren();for(const line of topic.scenes){const p=document.createElement('p');p.textContent=line;$('steps').append(p);}}
};
$('close').onclick=close;$('interact').onclick=()=>{if(L.nearCrystal(runner,state))open();else status('Rejoins le cristal lumineux ou utilise « Avancer sans saut ».');};
$('assist').onclick=()=>{if(opened||state.passed.length>=5)return;const p=L.layout(stage)[state.passed.length+1];runner.x=p.crystal.x;runner.y=p.y;runner.ground=p.index;runner.vx=runner.vy=0;open();};
$('restart').onclick=()=>{state.passed.length=0;Object.assign(runner,L.createRunner(stage,0));$('progress').value=0;$('victory').hidden=true;status('Nouveau parcours.');};
const keys={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'jump',' ':'jump'};
window.addEventListener('keydown',e=>{if(opened||e.target.matches('input,button,a')||e.ctrlKey||e.altKey||e.metaKey)return;const k=keys[e.key];if(k){e.preventDefault();input[k]=true;}});
window.addEventListener('keyup',e=>{if(keys[e.key])input[keys[e.key]]=false;});
for(const button of document.querySelectorAll('[data-key]')){
 const k=button.dataset.key;button.addEventListener('pointerdown',e=>{if(opened)return;e.preventDefault();button.setPointerCapture(e.pointerId);input[k]=true;});
 for(const type of ['pointerup','pointercancel','lostpointercapture'])button.addEventListener(type,()=>{input[k]=false;});
}
window.addEventListener('blur',clear);document.addEventListener('visibilitychange',()=>{clear();last=null;});
function hero(c,t){
 const x=runner.x-L.camera(runner),y=runner.y,step=!reduced&&runner.vx&&runner.ground!==null?Math.sin(t/85)*4:0;
 c.save();c.translate(x,y);c.scale(runner.face,1);
 c.fillStyle='#182a42';c.fillRect(-10,-19,8,19+step);c.fillRect(2,-19,8,19-step);
 c.fillStyle='#79c3b4';c.beginPath();c.roundRect(-13,-44,26,29,6);c.fill();
 c.fillStyle='#e3b58a';c.beginPath();c.arc(0,-53,12,0,Math.PI*2);c.fill();
 c.fillStyle='#374d6e';c.beginPath();c.arc(0,-57,13,Math.PI,2*Math.PI);c.fill();c.fillRect(-14,-57,29,4);
 c.fillStyle='#25394a';c.fillRect(4,-54,3,3);c.fillStyle='#e9cd85';c.fillRect(-13,-20,26,4);c.restore();
}
function frame(t){let dt=last===null?0:Math.min(.035,(t-last)/1000);last=t;
 if(!opened&&state.passed.length<5){const action=L.tick(runner,input,dt,state.passed.length);if(action==='fall')status('Retour au dernier cristal, sans pénalité.');if(L.nearCrystal(runner,state))open();}
 L.drawCourse(ctx,runner,state,t,reduced);hero(ctx,t);requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
