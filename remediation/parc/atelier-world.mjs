// World consequences are projections of the canonical mathematical state, never validators.
const p=(d,f,a='')=>'<path d="'+d+'" fill="'+f+'" '+a+'/>';
const c=(x,y,r,f,a='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" '+a+'/>';
const r=(x,y,w,h,f,a='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'" '+a+'/>';
const g=(s,a='')=>'<g '+a+'>'+s+'</g>';
const t=(x,y,s,size=12)=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" text-anchor="middle" fill="#f3e8cc" font-family="system-ui,sans-serif" font-weight="700">'+s+'</text>';
export function cityTiles(s,done){
 let out='';
 for(let i=0;i<s.w;i++)for(let j=0;j<s.h;j++){
  const x=304+39*i,y=91+39*j,edge=i===0||j===0||i===s.w-1||j===s.h-1;
  let tile='';
  if(!done){tile=r(x+4,y+4,30,30,'none','stroke="#d6e5ab" stroke-opacity=".45" stroke-dasharray="3 3" rx="3"')+c(x+19,y+19,3,'#e1e9b9');}
  else if(edge){tile=r(x+3,y+3,33,33,'#c7ae79','rx="3"')+p('M'+(x+6)+' '+(y+12)+'l8 -6 21 5 -8 6Z','#f0d7a2')+p('M'+(x+6)+' '+(y+12)+'l21 5v13l-21 -5Z','#b78060')+p('M'+(x+27)+' '+(y+17)+'l8 -6v13l-8 6Z','#795a50')+r(x+10,y+19,5,5,'#fce5a0')+r(x+18,y+21,5,5,'#fce5a0');}
  else {tile=r(x+3,y+3,33,33,'#67966b','rx="3"')+p('M'+(x+5)+' '+(y+19)+'h28','none','stroke="#d9cb9a" stroke-width="4"')+c(x+11,y+10,6,'#315a44')+c(x+27,y+28,6,'#315a44')+c(x+10,y+8,4,'#9cc085')+c(x+26,y+26,4,'#9cc085');}
  out+=g(tile,'data-city-cell="'+i+','+j+'"');
 }
 return g(out,'data-city-build="'+(done?'complete':'plan')+'" pointer-events="none"');
}
export function factoryLine(m,s,done){
 if(!s.trace?.length)return '';
 const last=s.trace.at(-1),correct=done&&last===m.target;
 let out='';
 for(let i=0;i<5;i++){const x=265+i*88;out+=g(r(x,233,38,24,correct?'#d8bd76':'#738f9e','rx="3" stroke="#293d4d" stroke-width="2"')+p('M'+(x+3)+' 240h32m-32 10h32','none','stroke="#f3e3b2" stroke-opacity=".65"') ,'class="'+(correct?'factoryCrateLive':'factoryCrateStill')+'"');}
 out+=g(r(652,315,60,67,'#263f47','rx="7" stroke="#91aaa7" stroke-width="2"')+c(682,335,8,correct?'#9ff4b3':'#e6b278')+t(682,360,last,13)+t(682,376,correct?'ACTIF':'TEST',10),'data-factory-output="'+last+'"');
 return g(out,'data-factory-state="'+(correct?'running':'trial')+'" pointer-events="none"');
}
export function diveSignal(m,s,done){
 const sy=79+(-s.position)*15,vis=m.mode==='route'?(s.visited??0):done?1:0;
 const reached=m.mode==='route'?m.route.slice(0,vis):done?[m.target]:[];
 let out=p('M580 '+(sy-8)+'L705 '+Math.max(58,sy-32)+'V'+Math.min(473,sy+32)+'L580 '+(sy+8)+'Z','#b5e4d7','opacity=".16"');
 for(const [i,depth] of reached.entries()){
  const y=79+(-depth)*15;out+=g(c(713,y,15,'none','stroke="#a9eec1" stroke-width="2" class="divePingLive"')+c(713,y,5,'#d7f6d5')+p('M707 '+y+'l4 4 7 -8','none','stroke="#254f41" stroke-width="2"'),'data-dive-record="'+(i+1)+'"');
 }
 return g(out,'data-dive-records="'+vis+'" pointer-events="none"');
}
export function worldOutcome(w,m,s){
 if(w.kind==='city')return {title:'Le quartier prend vie',message:'Les '+s.w*s.h+' parcelles du plan sont aménagées. Le contour de '+2*(s.w+s.h)+' unités est conservé.'};
 if(w.kind==='program')return {title:'La production démarre',message:'Le programme produit la valeur '+s.trace.at(-1)+'. Les pièces circulent sur le convoyeur.'};
 if(w.kind==='depth')return {title:'Données transmises',message:m.mode==='route'?'Les '+m.route.length+' balises sont relevées dans l’ordre et les mesures sont transmises.':'Le sous-marin a rejoint la balise à '+m.target+' m et transmet sa position.'};
 return null;
}
