/* V2.1 tactical layer over original Pythagoras questions. No clock or score changes. */
import {newDuel,duelChallenge,strike,guardianX} from './crotone-duel.mjs';
export const stances=Object.freeze([
 {id:'recul',label:'Reculer',x:1510,shield:false},
 {id:'garde',label:'Se protéger',x:1560,shield:true},
 {id:'approche',label:'Avancer',x:1600,shield:false}
]);
const threats=Object.freeze([
 {id:'balayage',name:'Balayage de pierre',tell:'Le gardien lève ses bras : le balayage atteint la garde et la zone proche, mais pas la zone éloignée.',safe:'recul',hazard:['garde','approche']},
 {id:'eclats',name:'Pluie d’éclats',tell:'Le gardien projette des éclats sur les trois zones. Seul un bouclier arrête ces projectiles.',safe:'garde',hazard:['recul','garde','approche']},
 {id:'anneau',name:'Onde circulaire',tell:'Le gardien frappe le sol. L’onde atteint les deux zones extérieures ; le cercle intérieur reste intact.',safe:'approche',hazard:['recul','garde']}
]);
export function newTactical(){return {...newDuel(),stage:'defense',stance:'garde',defenses:0,defended:0,lastDefense:null};}
export function tacticalThreat(s){return !s||s.won||s.failed?null:threats[s.round]||null;}
export function tacticalDefense(s,id){
 const threat=tacticalThreat(s),stance=stances.find(p=>p.id===id);
 if(!threat||s.stage!=='defense'||!stance)return {type:'closed'};
 s.stance=id;s.defenses++;const safe=id===threat.safe;s.lastDefense=safe?'safe':'hit';
 if(safe)s.defended++;else{s.energy=Math.max(0,s.energy-1);s.failed=s.energy===0;}
 s.stage=s.failed?'finished':'attack';
 return {type:s.failed?'lost':safe?'safe':'damage',message:safe?'Attaque évitée. Le sceau du gardien est exposé : utilise la propriété adaptée.':s.failed?'Énergie épuisée. Tu peux reprendre sans perdre tes objets.':'Tu perds une énergie. Le sceau est exposé, à toi de jouer.'};
}
export function tacticalStrike(s,power,value){
 if(!s||s.stage!=='attack')return {type:'closed'};
 const result=strike(s,power,value);
 if(result.type==='hit'||result.type==='wrong')s.stage='defense';
 else if(result.type==='victory'||result.type==='lost')s.stage='finished';
 return result;
}
export function tacticalX(s,fallback){return stances.find(p=>p.id===s?.stance)?.x??fallback;}
export function paintArena(c,s,floor=320){
 const threat=tacticalThreat(s);if(!s)return;
 c.save();
 for(const p of stances){const active=p.id===s.stance,warning=s.stage==='defense'&&threat?.hazard.includes(p.id);
 c.beginPath();c.ellipse(p.x,floor+5,23,7,0,0,Math.PI*2);c.fillStyle=warning?'#a555405d':active?'#e7cb7f80':'#90bcb52e';c.fill();c.strokeStyle=active?'#f8deb0':warning?'#de9d79':'#9dbeb4';c.lineWidth=active?2:1;c.stroke();
 c.fillStyle='#ffedcd';c.font='9px system-ui';c.textAlign='center';c.fillText(p.label,p.x,floor+21);
 }
 c.restore();
}
export function paintDefense(c,s,x,floor,t,reduced=false){
 if(!s||s.stage==='defense'||!s.lastDefense)return;
 const u=Math.max(0,Math.min(1,t)),a=reduced?0.65:Math.sin(Math.PI*u);
 if(a<=0)return;c.save();c.globalAlpha=a;c.lineWidth=2;
 const threat=tacticalThreat(s);
 if(!reduced&&threat){c.save();c.strokeStyle='#e7ae7d';c.globalAlpha=a*.65;
 if(threat.id==='balayage'){c.beginPath();c.moveTo(guardianX-35,floor-80);c.quadraticCurveTo(guardianX-95,floor-110,guardianX-125,floor-22);c.stroke();}
 else if(threat.id==='eclats'){for(let i=0;i<7;i++){const end=1500+i*21,px=guardianX+(end-guardianX)*u,py=floor-110+u*(74+i%3*12);c.beginPath();c.moveTo(px,py);c.lineTo(px-5,py+6);c.lineTo(px+5,py+6);c.closePath();c.stroke();}}
 else{c.beginPath();c.ellipse(guardianX,floor+4,65+u*115,8+u*7,0,Math.PI*2);c.stroke();}c.restore();}
 c.strokeStyle=s.lastDefense==='safe'?'#9ae4cc':'#e9a485';
 c.beginPath();c.ellipse(x,floor-68,27+(!reduced?8*u:0),48,0,0,Math.PI*2);c.stroke();
 if(s.stance==='garde'){c.beginPath();c.moveTo(x+10,floor-108);c.lineTo(x+34,floor-95);c.lineTo(x+30,floor-53);c.lineTo(x+10,floor-37);c.stroke();}
 c.restore();
}
