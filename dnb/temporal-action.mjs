/* Astréon RPM V0.3 — navigation and tactical duel, renderer independent. */
import {passable} from './crotone-rules.mjs';
const STEP=10;
export function clearSegment(a,b,zone,stage){let n=Math.max(1,Math.ceil(Math.hypot(b.x-a.x,b.y-a.y)/4));for(let i=1;i<=n;i++){let f=i/n;if(!passable(a.x+(b.x-a.x)*f,a.y+(b.y-a.y)*f,zone,stage))return false}return true}
export function route(start,goal,zone,stage,radius=0){
 if(![start.x,start.y,goal.x,goal.y].every(Number.isFinite)||!passable(start.x,start.y,zone,stage))return [];
 const hit=p=>Math.hypot(p.x-goal.x,p.y-goal.y)<=radius;
 if(radius&&hit(start))return [];
 if(!radius&&passable(goal.x,goal.y,zone,stage)&&clearSegment(start,goal,zone,stage))return [goal];
 const key=p=>p.x+','+p.y, nodes=[start],parents=[-1],seen=new Set([key(start)]);let found=-1;
 for(let i=0;i<nodes.length;i++){let p=nodes[i];if(radius?hit(p):Math.hypot(p.x-goal.x,p.y-goal.y)<=STEP*1.5&&clearSegment(p,goal,zone,stage)){found=i;break}
 for(let [dx,dy] of [[STEP,0],[-STEP,0],[0,STEP],[0,-STEP]]){let q={x:p.x+dx,y:p.y+dy},k=key(q);if(!seen.has(k)&&clearSegment(p,q,zone,stage)){seen.add(k);nodes.push(q);parents.push(i)}}}
 if(found<0)return [];
 let raw=[];for(let i=found;i>0;i=parents[i])raw.push(nodes[i]);raw.reverse();if(!radius)raw.push(goal);
 let result=[],prev=start;for(let i=0;i<raw.length;){let j=raw.length-1;while(j>i&&!clearSegment(prev,raw[j],zone,stage))j--;result.push(raw[j]);prev=raw[j];i=j+1}return result;
}
export function newDuel(){return {hp:3,armor:2,phase:0,openedUntil:0,shieldUntil:0,shieldReady:0,hitPhase:-1,flashUntil:0}}
export function threat(t){let phase=Math.floor(t/3200),age=t%3200;return {phase,age,x:phase%2?590:370,warning:age<1200,impact:age>=1200&&age<1650}}
export function shield(d,t){if(t<d.shieldReady)return false;d.shieldUntil=t+1500;d.shieldReady=t+2300;return true}
export function resolve(d,t,p){let h=threat(t);if(!h.impact||d.hitPhase===h.phase)return '';d.hitPhase=h.phase;if(p.y>=215||Math.abs(p.x-h.x)>=78)return 'dodge';if(t<=d.shieldUntil){d.openedUntil=t+2600;return 'block'}d.hp--;d.flashUntil=t+450;if(d.hp<=0){d.hp=3;d.armor=2;d.openedUntil=0;return 'retry'}return 'hit'}
export function strike(d,t,p,assist=false){if(d.armor<=0)return 'ready';if(Math.hypot(p.x-480,p.y-125)>105)return 'far';if(!assist&&t>d.openedUntil)return 'closed';d.armor--;d.openedUntil=0;d.flashUntil=t+300;return d.armor===0?'ready':'strike'}
