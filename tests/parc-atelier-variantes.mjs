import assert from 'node:assert/strict';
import {attractions} from '../remediation/parc/attractions.mjs';
import {initial,action,check,expectedPoints} from '../remediation/parc/atelier-moteur.mjs';
import {variant,createVariantSession} from '../remediation/parc/atelier-variantes.mjs';
import {activityArt} from '../remediation/parc/atelier-art.mjs';
let cases=0,steps=0;
for(const w of attractions)for(let level=1;level<=3;level++)for(let k=0;k<24;k++){
 const m=variant(w,level,k);assert.deepEqual(m,variant(w,level,k));let s=initial(w,m);assert.equal(check(w,m,s).ok,false,w.id+' '+k);const go=a=>{s=action(w,m,s,a,()=>.5);steps++;};
 switch(w.kind){
 case 'parts':if(m.mode==='recipe'){for(const [i,[,v]] of m.ingredients.entries())go({type:'weigh',i,value:v*m.guests/m.base});break;}if(m.mode==='sum'){const first=m.n*m.addends[0][0]/m.addends[0][1],second=m.n*m.addends[1][0]/m.addends[1][1];assert.ok(Number.isInteger(first)&&Number.isInteger(second));go({type:'reserve'});assert.equal(s.reserved,null);for(let i=0;i<first;i++)go({type:'toggle',i});go({type:'reserve'});assert.ok(s.reserved);const snapshot=s;go({type:'toggle',i:0});assert.equal(s,snapshot);assert.equal(check(w,m,s).ok,false);for(let i=first;i<first+second;i++)go({type:'toggle',i});break;}
 case 'chance':for(let i=0;i<m.n*m.num/m.den;i++)go({type:'toggle',i});if(w.kind==='chance')for(let i=0;i<m.drawCount;i++)go({type:'draw'});break;
 case 'program':{let solved=false;for(const order of [[0,1],[1,0]]){for(let repeat=1;repeat<=(m.mode==='loop'?6:1);repeat++){s=initial(w,m);for(const i of order)go({type:'append',i});if(m.mode==='loop')go({type:'repeat',value:repeat});go({type:'run'});if(check(w,m,s).ok){solved=true;break;}}if(solved)break;}assert.ok(solved);break;}
 case 'depth':for(const t of m.route??[m.target]){let guard=0;while(s.position!==t&&guard++<26)go({type:'move',delta:Math.sign(t-s.position)});assert.equal(s.position,t);if(m.route)go({type:'collect'});}break;
 case 'proof':assert.ok(m.a+m.b>m.c);go({type:'longest',value:'BC'});go({type:'expression',value:'AB² + AC² / BC²'});go({type:'field',key:'left',value:String(m.a*m.a+m.b*m.b)});go({type:'field',key:'right',value:String(m.c*m.c)});go({type:'conclusion',value:m.a*m.a+m.b*m.b===m.c*m.c?'reciproque':'contraposee'});break;
 case 'power':{const e=Math.floor(Math.log10(m.target));go({type:'setCoefficient',value:Math.round(m.target/10**e*10)});go({type:'setExponent',value:e});break;}
 case 'city':{let found=false;for(let a=1;a<=8&&!found;a++)for(let b=1;b<=8;b++)if(a*b===m.area&&2*(a+b)===m.perimeter){go({type:'plot',w:a,h:b});found=true;break;}assert.ok(found);break;}
 case 'mirror':for(const [i,[x,y]] of expectedPoints(m).entries()){assert.ok(x>=0&&x<=10&&y>=0&&y<=10);go({type:'select',i});go({type:'point',x,y});}break;
 case 'solid':if(m.mode==='design'){for(let i=1;i<m.w;i++)go({type:'baseSize',key:'w',delta:1});for(let i=1;i<m.d;i++)go({type:'baseSize',key:'d',delta:1});}for(let i=1;i<m.volume/(m.w*m.d);i++)go({type:'layer',delta:1});break;
 }
 assert.ok(check(w,m,s).ok,w.id+' '+level+' '+k);const art=activityArt(w,m,s,true);assert.ok(!/NaN|Infinity|<script/.test(art));if(!['city','program','depth'].includes(w.kind))assert.ok(art.includes('data-world-effect="'+w.kind+'"'),w.id+' consequence');if(w.kind==='chance'){assert.equal((art.match(/data-fair-draw=/g)||[]).length,s.trials.length);assert.equal((art.match(/data-favorable="true"/g)||[]).length,s.trials.filter(Boolean).length);}if(w.kind==='solid')assert.ok(art.includes('data-plan-volume="'+m.volume+'"'));cases++;
}
const session=createVariantSession();for(const w of attractions){assert.notDeepEqual(session.next(w,1),session.next(w,1));assert.equal(session.next(w,2).level,2);assert.equal(w.missions.length,5);}
console.log('PARC_ATELIER_VARIANTES_OK : '+cases+' configurations, '+steps+' actions, neuf familles et trois niveaux');
