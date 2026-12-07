import {replayWorld} from './temporal-replay-worlds.mjs';
/* Crotone V0.2 — game rules, independent of DOM and renderer. */
import {interiorPassable} from './temporal-explore.mjs';
const originalquests=[
{id:'nikos',name:'Nikos',item:'Corde',x:200,y:315,actor:'eleve_rouge',color:'#a74f39',intro:'Le boulanger veut une corde pour tendre son auvent. Le triangle ABC est rectangle en A, avec AB = 6 et AC = 8 unités. La corde relie B à C.',question:'Ajuste la longueur de la corde.',type:'length',min:5,max:16,answer:10,a:6,b:8,help:'6² + 8² = 100. Quelle longueur a pour carré 100 ?'},
{id:'daphne',name:'Daphné',item:'Équerre',x:685,y:305,actor:'daphne',color:'#598e85',intro:'Le tailleur de pierre a préparé un cadre triangulaire ABC de côtés AB = 5, AC = 12 et BC = 13. Il veut vérifier son angle droit.',question:'Quelle propriété permet de prouver que le cadre est rectangle au sommet opposé au côté 13 ?',type:'proof',answer:'reciprocal',a:5,b:12,h:13,help:'5² + 12² = 13². On déduit un angle droit à partir des longueurs.'},
{id:'pyth',name:'Pythagore',item:'Clef du temple',x:480,y:135,actor:'Ancien',color:'#d5b688',intro:'Vesper a remplacé une équerre par un cadre triangulaire ABC : AB = 6, AC = 8 et BC = 11 unités.',question:'Quelle propriété permet de démontrer que ce triangle ne possède aucun angle droit ?',type:'proof',answer:'contra',a:6,b:8,h:11,help:'6² + 8² = 100, mais 11² = 121. L’égalité n’est pas vérifiée.'}
];
export const quests=replayWorld('crotone',originalquests);
const originalrooms=[
{id:'bridge',name:'Le pont des profondeurs',x:480,y:390,intro:'Il manque la traverse BC. Le support ABC est rectangle en A, avec AB = 9 et AC = 12 unités.',question:'Règle la longueur de la traverse.',type:'length',min:6,max:20,a:9,b:12,answer:15,help:'9² + 12² = 225. Prends la racine carrée.'},
{id:'gate',name:'Le sceau de pierre',x:480,y:265,intro:'Le sceau ne s’ouvre que si tu choisis la pierre qui forme un triangle rectangle.',question:'Quelle propriété prouve que le triangle de côtés 8, 15 et 17 est rectangle ?',type:'proof',a:8,b:15,h:17,answer:'reciprocal',help:'8² + 15² = 289 = 17².'},
{id:'boss',name:'L’Ombre de Vesper',x:480,y:125,intro:'L’Ombre se protège derrière un triangle de côtés 7, 24 et 26.',question:'Quelle propriété permet de briser son faux sceau d’angle droit ?',type:'proof',a:7,b:24,h:26,answer:'contra',help:'7² + 24² = 625, différent de 26² = 676.'}
];
export const rooms=replayWorld('crotone',originalrooms);
export const obstacles=[{x:70,y:175,w:150,h:67},{x:280,y:175,w:132,h:67},{x:565,y:175,w:132,h:67},{x:746,y:175,w:140,h:67},{x:70,y:370,w:145,h:65},{x:745,y:370,w:145,h:65},{x:425,y:55,w:110,h:40}];
export function clean(raw){let done=quests.filter(q=>Array.isArray(raw?.done)&&raw.done.includes(q.id)).map(q=>q.id);let room=done.length===3&&Number.isInteger(raw?.room)?Math.max(0,Math.min(3,raw.room)):0;return{done,room,treasure:room===3&&raw?.treasure===true,started:raw?.started===true}}
export function answer(q,value){return q.type==='length'?typeof value==='number'&&Number.isFinite(value)&&value===q.answer:value===q.answer}
export function complete(s,q,value){if(!answer(q,value))return false;if(quests.includes(q)){if(q.id==='pyth'&&!quests.slice(0,2).every(p=>s.done.includes(p.id)))return false;if(!s.done.includes(q.id))s.done.push(q.id);return true}if(s.done.length!==3||rooms[s.room]!==q)return false;s.room++;return true}
export function collect(s){if(s.done.length!==3||s.room!==3)return false;s.treasure=true;return true}
export function passable(x,y,zone,stage=0){if(['house','forge','secret'].includes(zone))return interiorPassable(x,y,zone);if(x<35||x>925||y<85||y>510)return false;if(zone==='market')return !obstacles.some(r=>x>r.x-13&&x<r.x+r.w+13&&y>r.y-9&&y<r.y+r.h+18);if(zone==='dungeon'){if(x<265||x>695)return false;if(stage===0&&y<370)return false;if(stage===1&&y<245)return false;return true}return false}
export function near(list,x,y,r=62){return list.map(q=>({q,d:Math.hypot(q.x-x,q.y-y)})).filter(a=>a.d<=r).sort((a,b)=>a.d-b.d)[0]?.q??null}
