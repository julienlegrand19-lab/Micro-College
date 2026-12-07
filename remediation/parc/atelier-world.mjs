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
// The remaining attractions get a visible, state-derived consequence. All layers are noninteractive.
export function servingArt(m,s,done){
 if(!done)return '';
 let out='';
 if(m.mode==='recipe'){
  // Three filled bowls: the actual gram quantities, not arbitrary food rewards.
  for(let i=0;i<3;i++){const x=306+i*174;out+=g(p('M'+(x-28)+' 407q4 24 28 24t28 -24Z','#bb895c','stroke="#705039" stroke-width="2"')+c(x,406,19,['#e7d5b3','#faf0d3','#e4bc70'][i])+p('M'+(x-21)+' 407q21 8 42 0','none','stroke="#fff2d6" stroke-width="2"'),'data-served-ingredient="'+i+'"');}
 }else{
  // Preserve the exact sectors of the original cake; service is shown at the edge, never replacing the fraction.
  const selected=s.chosen.filter(Boolean).length;
  out+=g(c(703,259,34,'#d7c3a0','stroke="#987957" stroke-width="3"')+c(703,259,25,'#efe0c4')+t(703,255,selected+'/'+m.n,14)+p('M691 271l8 6 16 -14','none','stroke="#32765a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"'),'data-served-parts="'+selected+'"');
 }
 return g(out,'data-world-effect="parts" pointer-events="none"');
}
export function archiveArt(m,s,done){
 if(!done)return '';
 const right=s.conclusion==='reciproque';
 // Do not change the triangle or imply that a non-right triangle has been made right.
 return g(g(c(714,242,22,'#ac654c','stroke="#f3cb93" stroke-width="2"')+c(714,242,16,'none','stroke="#e9b783" stroke-width="1"')+p('M704 242l6 6 13 -15','none','stroke="#ffe9bd" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"'),'class="worldSealLive"')+t(480,418,right?'DOSSIER CLASSÉ : RECTANGLE':'DOSSIER CLASSÉ : NON RECTANGLE',15),'data-world-effect="proof" data-archive-conclusion="'+s.conclusion+'" pointer-events="none"');
}
export function relayArt(s,done){
 if(!done)return '';
 let out='';
 for(const [x,y] of [[315,112],[645,112],[480,330]]){out+=g(c(x,y,13,'#26434d','stroke="#9ce7cb" stroke-width="2"')+c(x,y,5,'#b5f5cf')+c(x,y,20,'none','stroke="#82d8c6" stroke-width="1.5" class="relayPulseLive"'),'data-relay-node="true"');}
 out+=p('M315 112L480 155 645 112M480 310V330','none','stroke="#a6e8d0" stroke-width="2" stroke-dasharray="6 4" class="relayLinkLive"');
 return g(out,'data-world-effect="power" pointer-events="none"');
}
export function fairHistory(m,s,done){
 const trials=s.trials??[];
 if(!trials.length)return '';
 // Each lamp represents one actual draw, not a resampled or invented result.
 let out='';
 for(const [i,win] of trials.entries()){
  const x=224+(i%4)*15+(i>=32?430:0),y=111+Math.floor((i%32)/4)*35;
  out+=g(c(x,y,6,win?'#e7c779':'#466175','stroke="#cbd2be" stroke-width=".8"')+(win?p('M'+(x-3)+' '+y+'l2 3 4 -5','none','stroke="#314738" stroke-width="1.5"'):'') ,'data-fair-draw="'+i+'" data-favorable="'+String(win)+'"');
 }
 return g(out,'data-world-effect="chance" data-fair-complete="'+String(done)+'" pointer-events="none"');
}
export function glassArt(m,s,done){
 if(!done)return '';
 const pts=s.points.map(([x,y])=>[304+x*34,429-y*34]),cx=pts.reduce((a,p)=>a+p[0],0)/3,cy=pts.reduce((a,p)=>a+p[1],0)/3;
 let out='';
 for(let i=0;i<3;i++){const a=pts[i],b=pts[(i+1)%3];out+=p('M'+a.join(' ')+'L'+b.join(' ')+'L'+cx+' '+cy+'Z',['#c188b3','#80b9ca','#ebcd85'][i],'fill-opacity=".63" stroke="#f0ddba" stroke-width="1.4"');}
 return g(out,'data-world-effect="mirror" pointer-events="none"');
}
export function constructionArt(m,s,done){
 if(!done)return '';
 const w=s.w??m.w,d=s.d??m.d,h=s.layers;
 // A separate miniature plan, outside the 3D model, retains actual dimensions.
 return g(r(202,104,91,92,'#d8cba7','rx="6" stroke="#75664f" stroke-width="2"')+t(247,119,'PLAN VALIDÉ',10)+p('M224 136h46v29h-46Z','none','stroke="#32566a" stroke-width="2"')+t(247,151,w+' × '+d,12)+t(247,180,'h = '+h,12),'data-world-effect="solid" data-plan-volume="'+w*d*h+'" pointer-events="none"');
}
export function worldOutcome(w,m,s){
 if(w.kind==='city')return {title:'Le quartier prend vie',message:'Les '+s.w*s.h+' parcelles du plan sont aménagées. Le contour de '+2*(s.w+s.h)+' unités est conservé.'};
 if(w.kind==='program')return {title:'La production démarre',message:'Le programme produit la valeur '+s.trace.at(-1)+'. Les pièces circulent sur le convoyeur.'};
 if(w.kind==='depth')return {title:'Données transmises',message:m.mode==='route'?'Les '+m.route.length+' balises sont relevées dans l’ordre et les mesures sont transmises.':'Le sous-marin a rejoint la balise à '+m.target+' m et transmet sa position.'};
 if(w.kind==='parts')return {title:'Commande servie',message:m.mode==='recipe'?'Les quantités proportionnelles sont prêtes pour les '+m.guests+' convives.':s.chosen.filter(Boolean).length+' parts sur '+m.n+' sont servies conformément à la commande.'};
 if(w.kind==='proof')return {title:'Le dossier est archivé',message:s.conclusion==='reciproque'?'Les deux expressions ont la même valeur : le triangle est rectangle.':'Les deux expressions ont des valeurs différentes : le triangle n’est pas rectangle.'};
 if(w.kind==='power')return {title:'Le relais communique',message:'Le récepteur est synchronisé : le réseau de communication est rétabli.'};
 if(w.kind==='chance')return {title:'Le registre de la fête est complet',message:s.trials.filter(Boolean).length+' tirages favorables sur '+s.trials.length+' réalisés. La réussite ne dépend pas du résultat aléatoire.'};
 if(w.kind==='mirror')return {title:'Le vitrail est restauré',message:'Les trois sommets de l’image sont placés conformément à la transformation. Le verre prend les couleurs du motif.'};
 if(w.kind==='solid')return {title:'Le plan est approuvé',message:'La construction contient '+s.w*s.d*s.layers+' cubes unités. Le plan respecte le volume demandé.'};
 return null;
}
