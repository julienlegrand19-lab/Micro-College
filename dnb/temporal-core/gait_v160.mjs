/* Astréon Core: V16.0 candidate heel/toe roll, renderer-independent. */
import {footTarget} from './core.mjs';

export function footGeometry(cycles,offset,profile,{hipX,groundY,footWidth,footHeight}){
  const {stride,stance_fraction:duty,swing_height:lift,heel_roll_deg:heel,toe_roll_deg:toe,roll_fraction:roll}=profile;
  if(![hipX,groundY,footWidth,footHeight,heel,toe,roll].every(Number.isFinite)||footWidth<=0||footHeight<=0||roll<=0||2*roll>=duty)throw new RangeError('invalid calibration');
  const f=footTarget(cycles,offset,stride,duty,lift);
  const q=((cycles+offset)%1+1)%1;
  const pitch=q<duty?(q<roll?heel*(1-q/roll)**2:q>duty-roll?toe*((q-(duty-roll))/roll)**2:0):toe*Math.cos(Math.PI*(q-duty)/(1-duty));
  const contact=[footWidth*(pitch>=0?.08:.92),footHeight-1];
  const anchor=[footWidth*.20,footHeight*.18];
  const origin=[hipX+f.x-cycles*stride-footWidth*.2,groundY-f.lift];
  const pivot=[origin[0]+contact[0],origin[1]];
  const ap=[origin[0]+anchor[0],origin[1]+anchor[1]-contact[1]];
  const a=pitch*Math.PI/180,dx=ap[0]-pivot[0],dy=ap[1]-pivot[1];
  return {ankle:[pivot[0]+dx*Math.cos(a)+dy*Math.sin(a),pivot[1]-dx*Math.sin(a)+dy*Math.cos(a)],pitch,anchor,foot:f,pivot};
}
