import assert from 'node:assert/strict';import {topics,topicMap,channel,diagnosticOrder,correct,gameTopic} from '../remediation/catalogue.mjs';import {validateGraph,gameNotions,capsuleBrief} from '../remediation/referentiel.mjs';
assert.equal(channel,'https://www.youtube.com/@julienlegrand8847');const graph=validateGraph();assert.equal(graph.notions,117);
for(const t of topics){assert.equal(t.scenes.length,3);assert.equal(t.diagnostic.length,2);assert.equal(t.check.length,2);assert.equal(t.videoId,null);assert.equal(t.videoStatus,'a_preparer');assert.ok(t.repere);const order=diagnosticOrder(t.id);assert.equal(order.at(-1),t.id);for(const id of order)for(const p of topicMap[id].prereqs)assert.ok(order.indexOf(p)<order.indexOf(id));for(const [q,a] of [...t.diagnostic,...t.check]){assert.ok(q);assert.ok(correct(String(a),a));assert.ok(!correct('',a));assert.ok(!correct('incorrect',a));}const brief=capsuleBrief(t.id);assert.equal(brief.plan.length,3);assert.equal(brief.sourceVideo,null);assert.equal(brief.verification.length,2);}
assert.ok(correct('1,55',1.55));assert.ok(correct('−7',-7));assert.ok(correct('bc','BC'));assert.ok(!correct('1.55x',1.55));assert.ok(!correct('3/0','3/4'));for(const id of Object.values(gameTopic))assert.ok(topicMap[id]);
assert.ok(diagnosticOrder('pythagore').includes('hypotenuse'));assert.ok(diagnosticOrder('thales').includes('produit-en-croix'));assert.ok(diagnosticOrder('volumes').includes('aire-triangle'));assert.ok(diagnosticOrder('scratch-boucles').includes('scratch-sequence'));assert.equal(Object.keys(gameNotions).length,9);
assert.ok(gameNotions.pyramides.includes('pyramide-patron'));assert.ok(gameNotions.thales.includes('thales-papillon'));console.log('V64_REFERENTIEL_OK : '+graph.notions+' notions, '+graph.edges+' relations, '+graph.games+' univers, '+(graph.notions*4)+' questions de formation.');

const {makeDiagnostic}=await import('../remediation/diagnostic.mjs');let traversals=0;
for(const t of topics){
 const fast=makeDiagnostic(t.id);assert.deepEqual(fast.next(),{id:t.id,type:'diagnostic'});assert.equal(fast.submit(true),'verified');assert.equal(fast.next(),null);assert.deepEqual(fast.progress().verified,[t.id]);
 const deep=makeDiagnostic(t.id),seen=new Set();let item,count=0;
 while((item=deep.next())){assert.ok(++count<=2*topics.length);const key=item.id+':'+item.type;assert.ok(!seen.has(key),key);seen.add(key);if(item.type==='diagnostic')assert.equal(deep.submit(false),'branch');else{for(const p of topicMap[item.id].prereqs)assert.ok(deep.progress().verified.includes(p),item.id+' '+p);assert.equal(deep.submit(false),'retry');assert.equal(deep.submit(true),'verified');}}
 assert.equal(deep.progress().verified.length,diagnosticOrder(t.id).length);assert.equal(deep.progress().revised.length,deep.progress().verified.length);traversals+=count;
 const direct=makeDiagnostic(t.id,false);assert.equal(direct.next().type,'lesson');assert.equal(direct.submit(true),'verified');assert.equal(direct.next(),null);
}
const p=makeDiagnostic('pythagore');assert.equal(p.next().id,'pythagore');p.submit(false);assert.equal(p.next().id,'hypotenuse');p.submit(true);assert.equal(p.next().id,'carres');p.submit(true);assert.deepEqual(p.next(),{id:'pythagore',type:'lesson'});p.submit(true);assert.equal(p.next(),null);
console.log('V69_DIAGNOSTIC_OK : '+topics.length+' objectifs, '+traversals+' transitions en échec maximal, parcours courts et retours aux prérequis');

// V70: independent reviewed keys, not obtained from the exercise object.
const reviewed={"addition":[15,8,15,8],"multiplication":[24,56,48,36],"division":[6,6,6,7],"decimaux":[7,1.55,3.65,8],"fractions":[5,12,12,20],"angle-droit":[90,1,180,"oui"],"aires":[24,20,49,18],"carres":[64,9,144,13],"relatifs":[-3,18,-11,-28],"priorites":[17,3,-7,24],"proportions":[28,25,24,28],"pythagore":[169,13,289,17],"thales":[5,7,6,7],"volumes":[60,36,120,72],"litteral":[14,6,17,7],"trigo":[0.6,0.8,"5/13",0.75],"entiers":[600,470,80,906],"complements":[2,27,4,52],"calcul-pose":[85,45,434,118],"produit-pose":[72,372,230,312],"division-euclidienne":[5,3,6,5],"decimal-position":[7,9,5,38],"decimal-comparer":[2.7,5.12,0.8,3.09],"decimal-produit":[7.2,0.2,6.4,0.14],"fraction-equivalente":[8,"3/4",6,"3/4"],"fraction-add":["5/7","1/4","4/9","1/2"],"fraction-mult":["1/2","6/35","1/6","1/4"],"fraction-div":["2/3","7/10","5/6","5/6"],"droite-graduee":[2,-2,0.6,-5],"relatifs-add":[-5,5,-13,-7],"relatifs-mult":[28,-5,-48,8],"puissances":[27,100000,32,125],"conversion-longueur":[320,0.75,4600,2.8],"perimetre":[22,28,19,26],"aire-rectangle":[36,64,60,36],"aire-triangle":[35,30,36,33],"conversion-aire":[20000,300,5000,6],"triangles":[3,60,180,55],"paralleles":[90,0,4,"oui"],"produit-en-croix":[6,8,10,12],"pourcentages":[20,15,18,55],"hypotenuse":["BC","DF","RS","MP"],"pythagore-reciproque":[169,"oui",289,"réciproque"],"pythagore-contraposee":[81,"non",113,"contraposée"],"thales-correspondance":["AB","BC","AC","MN"],"thales-papillon":[5,5,5,8],"thales-reciproque":[18,"oui",60,"réciproque"],"thales-contraposee":[36,"non",54,"contraposée"],"pyramide-vocabulaire":[4,5,3,6],"pyramide-patron":[4,4,6,7],"volume-prisme":[60,120,42,108],"conversion-volume":[3000,2500,0.75,4200],"pyramide-hauteur":[9,6,9,12],"expression":[17,-17,-7,10],"distributivite":[5,-12,-2,15],"equation":[7,4,6,5],"double-distributivite":[6,-15,5,24],"identites":[6,-25,-8,49],"trigo-cotes":["AC","AB","DE","DF"],"scratch-sequence":[8,16,9,16],"scratch-boucles":[24,9,24,3]};
// Preserve independently reviewed V70 keys and add separately transcribed V71 keys.
Object.assign(reviewed,{"comptage":[20,13,29,26],"dizaines":[47,5,73,6],"double-moitie":[16,7,18,9],"monnaie":[300,3,240,12],"temps":[120,30,75,30],"formes":[3,4,4,5],"quadrilateres":["oui",4,"non",4],"masse":[4000,2080,5000,3250],"contenance":[300,2000,420,1250],"arrondis":[8,60,4.3,800],"decimal-division":[2.1,1.5,4.2,0.6],"fraction-decimale":[0.07,235,0.084,64],"fraction-comparer":["5/7","2/5","3/4","7/9"],"divisibilite":["oui","non","oui","non"],"premiers":["oui","non","oui","non"],"facteurs-premiers":[4,2,2,3],"pgcd":[6,"3/4",7,"5/7"],"puissances-negatives":[0.001,"1/9",0.0001,"1/16"],"notation-scientifique":[4,3.6,-5,5.1],"relatifs-comparer":[-3,-2,-4.2,-7],"angles":["oui","oui",180,"non"],"angles-triangle":[70,65,72,63],"inegalite-triangulaire":["non","oui","non","oui"],"cercle":[8,9,13,12.5],"disque":[10,25,14,9],"symetrie-axiale":[6,"oui",14,8],"symetrie-centrale":[10,180,16,"oui"],"reperage-plan":[-3,-2,4,0],"parallelogramme":[36,6,42,9],"cylindre":[45,32,48,50],"cone":[18,48,16,25],"sphere-boule":[36,36,144,288],"translations":[6,-2,-5,7],"rotations":[7,"oui","oui",4],"homothetie":[21,6,10,5],"agrandissement-aires-volumes":[9,27,0.25,8],"vitesse":[60,240,60,1.5],"echelles":[8,30,4,120],"pourcentages-evolution":[100,102,140,99],"statistiques-effectif":[20,"1/4",20,"2/5"],"moyenne":[12,12,10,10],"mediane":[5,8,6,16],"diagrammes":[90,15,120,18],"probabilites":["1/6","1/2","3/8","1/3"],"evenement-contraire":[0.7,"3/4",0.35,"3/5"],"probabilites-arbre":["1/4","1/36","1/12","1/2"],"reduire":[4,5,7,-4],"factoriser":[2,7,3,-6],"produit-nul":[4,-5,3,-8],"fonctions":[13,4,-10,3],"fonction-lineaire":[28,5,-12,2.5],"fonction-affine":[5,3,-4,2],"trigo-longueurs":[8,8,9,6],"trigo-angles":[60,30,45,45],"scratch-variables":[14,11,4,12],"tableur":[19,24,5,"=A2+B2"]});
assert.equal(Object.keys(reviewed).length,topics.length);
for(const t of topics)assert.deepEqual([...t.diagnostic,...t.check].map(x=>x[1]),reviewed[t.id],t.id);
assert.ok(correct('−7',-7));assert.ok(correct('1\u202f000',1000));assert.ok(correct('1,25',1.25));assert.ok(!correct('1 2',12));assert.ok(!correct('2e3',2000));assert.ok(!correct('2/6','1/3'));assert.ok(correct(' 3 / 4 ','3/4'));assert.ok(correct('reciproque','réciproque'));assert.ok(!correct('non','oui'));
console.log('V70_REVIEW_OK : '+topics.length*4+' corrigés relus, consignes autonomes, conclusions, notation française');

// V71: all nine indicative school levels, all domains and complete prerequisite traversal.
for(const level of ['CP','CE1','CE2','CM1','CM2','6e','5e','4e','3e'])assert.ok(topics.some(t=>t.repere===level),level);
for(const id of ['premiers','facteurs-premiers','notation-scientifique','mediane','probabilites-arbre','fonction-affine','cone','sphere-boule','trigo-angles','tableur'])assert.ok(topicMap[id]);
assert.ok(diagnosticOrder('pgcd').includes('divisibilite'));assert.ok(diagnosticOrder('fonction-affine').includes('expression'));assert.ok(diagnosticOrder('probabilites-arbre').includes('fraction-mult'));
assert.ok(gameNotions.dnb.includes('fonction-affine'));assert.ok(gameNotions.fractions.includes('fraction-comparer'));
console.log('V71_CATALOGUE_OK : '+topics.length+' notions, '+graph.edges+' relations, '+topics.length*4+' questions, 9 niveaux et 6 domaines');

// V72 — test links and coverage with synthetic fixtures only (never published).
const {youtubeId,validateVideos,videosFor,videoCoverage,verifiedVideos,channelInventory}=await import('../remediation/videos.mjs');
const fictitious='TESTvideo01';
assert.equal(youtubeId(fictitious),fictitious);
for(const url of ['https://youtu.be/'+fictitious,'https://www.youtube.com/watch?v='+fictitious,'https://m.youtube.com/shorts/'+fictitious])assert.equal(youtubeId(url),fictitious);
for(const url of ['javascript:alert(1)','https://youtube.com.example.org/watch?v='+fictitious,'https://www.youtube.com@evil.example/watch?v='+fictitious,'http://youtu.be/'+fictitious,'https://www.youtube.com/watch?v=short','https://www.youtube.com/watch?v='+fictitious+'&v='+fictitious])assert.equal(youtubeId(url),null);
const sample={id:fictitious,title:'TEST UNIQUEMENT',notions:['fractions','fraction-add'],checkedAt:'2026-12-06',source:'youtube-watch',approved:true};
assert.equal(videosFor('fractions',[sample]).length,1);assert.equal(videosFor('thales',[sample]).length,0);
assert.equal(videoCoverage([sample]).covered,2);
for(const entry of [{...sample,approved:false},{...sample,notions:['inconnue']},{...sample,checkedAt:'2026-02-31'},{...sample,notions:['fractions','fractions']},{...sample,source:'inventee'}])assert.throws(()=>validateVideos([entry]));
assert.throws(()=>validateVideos([sample,sample]));
assert.equal(verifiedVideos.length,0);assert.equal(channelInventory.complete,false);assert.equal(videoCoverage().unlinked,117);
for(const t of topics){assert.deepEqual(videosFor(t.id),[]);assert.equal(capsuleBrief(t.id).sourceVideo,null);}
console.log('V72_VIDEO_REGISTRY_OK : validation des liens et associations, couverture des '+topics.length+' notions, aucun identifiant non vérifié publié');

// V78 — whole-catalogue formative verification, no grade or persistence.
const {transferBank,makeVerification}=await import('../remediation/transfert.mjs');let extra=0;
assert.deepEqual(new Set(Object.keys(transferBank)),new Set(topics.map(t=>t.id)));
for(const t of topics){
 const rows=transferBank[t.id];assert.equal(rows.length,2);
 assert.equal(new Set([...t.diagnostic,...t.check,...rows].map(q=>q[0])).size,6);
 for(const [q,a] of rows){assert.ok(q);assert.ok(correct(String(a),a));assert.ok(!correct('incorrect',a));extra++;}
 const v=makeVerification(t.id);assert.equal(v.stage(),'check');assert.deepEqual(v.questions(),t.check.map(q=>q[0]));assert.equal(v.passed(),false);
 const first=v.submit([String(t.check[0][1]),'incorrect']);assert.deepEqual(first.details,[true,false]);assert.equal(first.status,'retry');assert.equal(v.stage(),'check');
 assert.equal(v.submit(t.check.map(q=>String(q[1]))).status,'transfer');assert.equal(v.passed(),false);assert.deepEqual(v.questions(),rows.map(q=>q[0]));
 assert.equal(v.submit(['incorrect','incorrect']).status,'retry');assert.equal(v.stage(),'transfer');assert.equal(v.passed(),false);
 assert.equal(v.submit(rows.map(q=>String(q[1]))).status,'verified');assert.equal(v.passed(),true);assert.equal(v.attempts(),4);assert.deepEqual(v.questions(),[]);assert.throws(()=>v.submit(['1','2']));
}
assert.equal(extra,234);
const v78=makeVerification('pythagore');assert.equal(v78.submit(['289','17']).status,'transfer');assert.deepEqual(v78.submit(['15','23']).details,[true,false]);assert.equal(v78.submit(['15','24']).status,'verified');
const f78=makeVerification('fraction-div');assert.equal(f78.submit(['5/6','5/6']).status,'transfer');assert.equal(f78.submit(['6/7','5/12']).status,'verified');
console.log('V78_TRANSFER_OK : '+extra+' nouveaux exercices, '+topics.length+' parcours avec erreurs et reprise, deux séries requises');

// V79: reconstruct every path from accepted transitions; no raw answers.
const {makePath,makePathStore}=await import('../remediation/parcours.mjs');let checkpoints79=0;
for(const t of topics){
 let route=makePath(t.id),guard=0;
 while(route.current()){
  assert.ok(++guard<=234);
  const task=route.current();
  if(task.type==='diagnostic')route.submitDiagnostic(false);
  else{
   assert.throws(()=>route.finishLesson());
   const v=route.verification();assert.equal(v.stage(),'check');assert.equal(v.submit(topicMap[task.id].check.map(q=>String(q[1]))).status,'transfer');route.firstPassed();
   const saved=JSON.parse(JSON.stringify(route.checkpoint()));route=makePath(t.id,true,saved);checkpoints79++;assert.deepEqual(route.current(),task);assert.equal(route.verification().stage(),'transfer');
   const resume=route.verification();assert.equal(resume.submit(transferBank[task.id].map(q=>String(q[1]))).status,'verified');route.finishLesson();
  }
  const state=route.checkpoint(),expected=route.current();route=makePath(t.id,true,state);checkpoints79++;assert.deepEqual(route.current(),expected);assert.deepEqual(route.checkpoint(),state);
 }
 assert.equal(route.progress().verified.length,diagnosticOrder(t.id).length);
}
assert.throws(()=>makePath('pythagore',true,{version:1,guided:true,events:[],stage:'transfer'}));
assert.throws(()=>makePath('pythagore',true,{version:1,guided:false,events:[false],stage:'start'}));
let serverScope='test-session-a',rev=0,serverPaths=[],conflict=false;
const fakeFetch=async(url,opt)=>{if(opt.method==='GET')return {ok:true,json:async()=>({enabled:true,scope:serverScope,paths:serverPaths})};const b=JSON.parse(opt.body);assert.equal(b.scope,serverScope);if(conflict||b.revision!==rev)return {ok:false,status:409};rev++;serverPaths=[{notion:b.notion,state:b.state,revision:rev}];return {ok:true,json:async()=>({enabled:true,revision:rev})};};
const store79=makePathStore(fakeFetch),state79=makePath('pythagore').checkpoint();assert.equal(await store79.save('pythagore',state79),false);assert.equal(await store79.connect(),true);await Promise.all([store79.save('pythagore',state79),store79.save('pythagore',state79)]);assert.equal(rev,2);assert.equal(store79.list()[0].revision,2);conflict=true;await assert.rejects(store79.save('pythagore',state79));assert.equal(store79.active(),false);assert.deepEqual(store79.list(),[]);
conflict=false;assert.equal(await store79.connect(),true);store79.clear();assert.deepEqual(store79.list(),[]);
console.log('V79_PATH_RESUME_OK : '+checkpoints79+' reprises contrôlées, deux séries préservées, conflits et effacement en mémoire');
