/* RPM V0.38 — single-owner prop transfer, scene-local animation. */
const finitePoint=p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite);
export const TRANSFER_MS=440;
export function ownerFromSave(s){return s?.found===true?s.returned===true?'melissa':'hero':'ground'}
export function handWorld(p,pose,side=-1){let arm=pose?.arms?.find(a=>a.side===side);if(![p?.x,p?.y,pose?.face,pose?.width,pose?.bob].every(Number.isFinite)||!finitePoint(arm?.wrist))return null;return [p.x+pose.face*pose.width*arm.wrist[0],p.y+pose.bob+arm.wrist[1]]}
export class PropTransfer{
 constructor(owner='ground'){this.owner=owner;this.active=null}
 start(to,t,from,zone='market'){if(this.active||!['ground','hero','melissa'].includes(to)||to===this.owner||!Number.isFinite(t)||!finitePoint(from)||!['ground:hero','hero:ground','hero:melissa'].includes(this.owner+':'+to))return false;this.active={fromOwner:this.owner,to,t,from:[...from],zone};return true}
 sample(t,end,zone='market',reduced=false){let a=this.active;if(!a||!finitePoint(end)||!Number.isFinite(t)||zone!==a.zone)return null;let u=reduced?1:Math.max(0,Math.min(1,(t-a.t)/TRANSFER_MS)),v=u*u*(3-2*u);return {point:[a.from[0]+(end[0]-a.from[0])*v,a.from[1]+(end[1]-a.from[1])*v-12*4*u*(1-u)],done:u===1,from:a.fromOwner,to:a.to}}
 finish(t,end,zone='market',reduced=false){let frame=this.sample(t,end,zone,reduced);if(!frame?.done)return false;this.owner=this.active.to;this.active=null;return true}
 cancel(){this.active=null}
}
