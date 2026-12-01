import assert from 'node:assert/strict';
import {contacts,audioPlan} from './rpm-audio.mjs';
import {scenes,sceneAt,lessonGeometry} from './crotone-scenes.mjs';
let audioChecks=0,sceneChecks=0;
for(let i=0;i<1000;i++){const a=i/19,b=a+.49;const ev=contacts(a,b);assert.ok(ev.length<=1&&ev.every(e=>e.phase>a&&e.phase<=b));audioChecks++;}
let count=0;for(let i=0;i<100;i++)count+=contacts(i/10,(i+1)/10).length;assert.equal(count,20);
for(const category of ['pas.pierre','jeu.validation','jeu.erreur','jeu.objet','jeu.menu'])for(let i=0;i<4;i++){const a=audioPlan(category,i),b=audioPlan(category,i,true);assert.ok(Math.abs(b.gain/a.gain-10**(-8/20))<1e-10);audioChecks++;}
for(const [id,lines] of Object.entries(scenes)){const end=lines.reduce((n,l)=>n+l.duration,0);for(let t=0;t<end+1;t+=1/60){const q=sceneAt(id,t);assert.equal(q.actor,lines[q.index].actor);assert.ok(q.elapsed>=0&&q.elapsed<=q.duration+1e-8);assert.equal(q.done,t>=end);sceneChecks++;}}
const {A,B,C,lengths}=lessonGeometry();assert.deepEqual([Math.hypot(B[0]-A[0],B[1]-A[1]),Math.hypot(C[0]-A[0],C[1]-A[1]),Math.hypot(C[0]-B[0],C[1]-B[1])],lengths);
console.log({audioChecks,sceneChecks});
