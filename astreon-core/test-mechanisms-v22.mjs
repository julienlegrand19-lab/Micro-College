import assert from 'node:assert/strict';
import {mechanisms,geometry,comparisonOK,apparatusAt} from './crotone-mechanisms-v22.mjs';
let n=0;
for(let k=50;k<=140;k++){const v=k/10,g=geometry('boulanger',v);assert.ok(Math.abs(Math.hypot(g.b[0]-g.a[0],g.b[1]-g.a[1])-14*v)<1e-8);assert.ok(g.b[0]>=0&&g.b[0]<=320&&g.b[1]>=0&&g.b[1]<=180);assert.equal(g.fits,v===10);n++;}
for(let k=10;k<=90;k++){const v=k/10,g=geometry('cour',v);assert.ok(Math.abs(Math.hypot(g.foot[0]-g.top[0],g.foot[1]-g.top[1])-140)<1e-8);assert.ok(g.top[1]>=0&&g.top[1]<=180);assert.equal(g.fits,v===6);n++;}
for(let v=0;v<=196;v++){const g=geometry('corde',v);assert.equal(g.filled,Math.min(v,169));assert.equal(g.overflow,v>169);assert.equal(g.fits,v===169);n++;}
for(const m of mechanisms){assert.equal(apparatusAt(m.x+m.offset,290,m.x)?.id,m.id);assert.equal(apparatusAt(m.x+m.offset,290,m.x-76),null);for(const v of ['','NaN','-1','1e3','2000'])assert.equal(geometry(m.id,v),null);}
assert.ok(geometry('cour','6,0').fits);assert.ok(comparisonOK('corde','equal'));assert.ok(!comparisonOK('corde','less'));
console.log({configurations:n});
