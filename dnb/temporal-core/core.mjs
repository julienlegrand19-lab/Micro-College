/* Astréon Core v0.1.0: renderer-independent 2D rig math. Native pixels, y down. */
const finite = n => typeof n === 'number' && Number.isFinite(n);
const point = p => { if (!Array.isArray(p) || p.length !== 2 || !p.every(finite)) throw new TypeError('invalid point'); return p; };
const sub = (a,b) => [a[0]-b[0],a[1]-b[1]];
const length = v => Math.hypot(...v);
const wrap = a => ((a+180)%360+360)%360-180;
const angle = v => Math.atan2(v[1],v[0])*180/Math.PI;
const clamp = (x,l,h) => Math.min(h,Math.max(l,x));

/** Port of V15.3 solve_leg: preserves segment lengths, reports unreachable targets. */
export function solveLeg(pivots,target,pitch=0){
  if (!Array.isArray(pivots)||pivots.length!==3||!finite(pitch)) throw new TypeError('invalid calibration');
  const [hip,k0,a0]=pivots.map(point); point(target);
  const u=sub(k0,hip),v=sub(a0,k0),rest=sub(a0,hip),l1=length(u),l2=length(v);
  if(Math.min(l1,l2)<1e-6) throw new RangeError('degenerate leg');
  const d=sub(target,hip),n=length(d),r=length(rest);
  const dir=n>1e-9?d.map(x=>x/n):r>1e-9?rest.map(x=>x/r):[1,0];
  const eps=Math.min(1e-4,Math.min(l1,l2)*.1),reach=clamp(n,Math.abs(l1-l2)+eps,l1+l2-eps);
  const ankle=hip.map((x,i)=>x+dir[i]*reach),along=(l1*l1-l2*l2+reach*reach)/(2*reach);
  const off=Math.sqrt(Math.max(0,l1*l1-along*along));
  const side=u[0]*(-rest[1])+u[1]*rest[0]>=0?1:-1;
  const normal=[-dir[1],dir[0]],knee=hip.map((x,i)=>x+along*dir[i]+side*off*normal[i]);
  const h=wrap(angle(sub(knee,hip))-angle(u)),s=wrap(angle(sub(ankle,knee))-angle(v));
  return {hip:[...hip],knee,ankle,angles:[h,wrap(s-h),wrap(pitch-s)],error:length(sub(ankle,target))};
}

/** Equivalent to V15 target_gaze; signed bounded screen-space control. */
export function targetGaze(eye,target,neutral=0,maxAngle=35){
  point(eye);point(target);if(!finite(neutral)||!finite(maxAngle)||maxAngle<=0||maxAngle>180)throw new RangeError('invalid gaze');
  const d=sub(target,eye);return length(d)<1e-8?0:clamp(wrap(angle(d)-neutral)/maxAngle,-1,1);
}

/** V15.9 gait, world position in native units, time in cycles. */
export function footTarget(cycles,offset=0,stride=78,duty=.62,lift=13){
  if(![cycles,offset,stride,duty,lift].every(finite)||stride<=0||duty<.5||duty>=1||lift<0)throw new RangeError('invalid gait');
  const q=cycles+offset,c=Math.floor(q),p=q-c,start=(c-offset)*stride+stride*duty/2;
  if(p<duty)return {x:start,lift:0,planted:true};
  const u=(p-duty)/(1-duty);return {x:start+stride*u*u*(3-2*u),lift:lift*Math.sin(Math.PI*u)**2,planted:false};
}

/** V15.4 candidate policy: never select an unapproved pose by default. */
export function selectPose(catalog,actor,yaw,{preview=false}={}){
  if(!finite(yaw))throw new TypeError('invalid yaw');
  const entries=catalog.poses.filter(p=>p.actor===actor&&(p.status==='approved'&&p.calibrated===true||preview&&p.status==='candidate'));
  if(!entries.length)throw new RangeError('no eligible pose');
  const angles=entries.map(p=>p.yaw_deg);if(yaw<Math.min(...angles)||yaw>Math.max(...angles))throw new RangeError('orientation absent');
  return [...entries].sort((a,b)=>Math.abs(a.yaw_deg-yaw)-Math.abs(b.yaw_deg-yaw)||a.yaw_deg-b.yaw_deg)[0];
}

export function placement(pose,height,foot){
  point(foot);const [w,h]=point(pose.size),[x,y]=point(pose.anchor_px);
  if(!finite(height)||height<=0||w<=0||h<=0||x<0||x>=w||y<0||y>=h)throw new RangeError('invalid geometry');
  const scale=height/h;return {x:foot[0]-x*scale,y:foot[1]-y*scale,width:w*scale,height,scale};
}
