import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {readFile} from 'node:fs/promises';
const source=await readFile('_worker.js','utf8');
const {default:worker,itemById,fourthTicket:fixtureTicket,FOURTH_BANK:fixtureBank,brevetQuestion,brevetSkillById,arcadeSkillById,arcadeSkillQuestion,arcadeSkillCorrect,deltaRuneQuestion,deltaRuneKey,deltaSkillQuestion,deltaSkillById}=await import('data:text/javascript;base64,'+Buffer.from(source+'\nexport {itemById,fourthTicket,FOURTH_BANK,brevetQuestion,brevetSkillById,arcadeSkillById,arcadeSkillQuestion,arcadeSkillCorrect,deltaRuneQuestion,deltaRuneKey,deltaSkillQuestion,deltaSkillById};').toString('base64'));
const db=new DatabaseSync(':memory:');
db.exec(`PRAGMA foreign_keys=ON;
 CREATE TABLE classes(id INTEGER PRIMARY KEY,nom TEXT,annee_scolaire TEXT);
 CREATE TABLE eleves(id INTEGER PRIMARY KEY,classe_id INTEGER REFERENCES classes(id),identifiant TEXT,actif INTEGER);
 CREATE TABLE competences(id INTEGER PRIMARY KEY,code TEXT UNIQUE,nom TEXT);
 CREATE TABLE comptes(id INTEGER PRIMARY KEY,eleve_id INTEGER,mot_de_passe_hash TEXT,changement_obligatoire INTEGER);
 CREATE TABLE sessions(token_hash TEXT PRIMARY KEY,compte_id INTEGER,expiration TEXT);
 CREATE TABLE jeux(id INTEGER PRIMARY KEY,code TEXT UNIQUE,titre TEXT,niveau TEXT,version TEXT);
 CREATE TABLE missions(id INTEGER PRIMARY KEY,jeu_id INTEGER,code TEXT,titre TEXT,chapitre TEXT,points_max INTEGER,UNIQUE(jeu_id,code));
 CREATE TABLE progression(eleve_id INTEGER,mission_id INTEGER,statut TEXT,pourcentage INTEGER,sauvegarde_json TEXT,date_modification TEXT,UNIQUE(eleve_id,mission_id));
 CREATE TABLE auth_limits(cle TEXT PRIMARY KEY,compteur INTEGER,expiration INTEGER);
 CREATE TABLE admin_sessions(token_hash TEXT PRIMARY KEY,expiration INTEGER);
 INSERT INTO classes VALUES(1,'4 Sand','2026-2027'),(2,'3 Lyra','2026-2027');
 INSERT INTO eleves VALUES(1,1,'E01',1),(2,1,'E02',1),(3,2,'E03',1);
 INSERT INTO comptes VALUES(1,1,'test',0),(2,2,'test',0),(3,3,'test',0);
 INSERT INTO competences VALUES(1,'CH','Chercher'),(2,'MO','Modéliser'),(3,'RE','Représenter'),(4,'RA','Raisonner'),(5,'CA','Calculer'),(6,'CO','Communiquer');`);
const migration=await readFile('migrations/004-competences-rpm.sql','utf8');db.exec(migration);db.exec(migration);
const hash=async s=>Buffer.from(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s))).toString('hex');
const tokens=['a'.repeat(64),'b'.repeat(64),'c'.repeat(64)],admin='d'.repeat(64);
for(let i=0;i<3;i++)db.prepare('INSERT INTO sessions VALUES(?,?,?)').run(await hash(tokens[i]),i+1,'2999-01-01T00:00:00.000Z');
db.prepare('INSERT INTO admin_sessions VALUES(?,?)').run(await hash(admin),9999999999);
const wrap=(sql,args=[])=>({bind(...v){return wrap(sql,v)},async first(){return db.prepare(sql).get(...args)||null},async all(){return {results:db.prepare(sql).all(...args)}},async run(){return {meta:{changes:Number(db.prepare(sql).run(...args).changes)}}},sql,args});
const env={DB:{prepare:sql=>wrap(sql),async batch(stmts){db.exec('BEGIN');try{let out=stmts.map(s=>({meta:{changes:Number(db.prepare(s.sql).run(...s.args).changes)}}));db.exec('COMMIT');return out}catch(e){db.exec('ROLLBACK');throw e}}},COLLEGE_ADMIN_PASSWORD:'test-admin-password-123456789',COLLEGE_PEPPER:'test-pepper-123456789012345678901234567890'};
async function api(path,token=tokens[0],body,teacher=false){if(path==='competences/reponse'&&body&&!Object.hasOwn(body,'ticket')&&!body.id.startsWith('v66')){const q=fixtureBank[body.jeu]?.find(q=>q.id===body.id);if(q)body={...body,ticket:await fixtureTicket(env,{eleve_id:tokens.indexOf(token)+1,token_hash:await hash(token)},body.jeu,q)};}const res=await worker.fetch(new Request('https://test.local/api/college/'+path,{method:body===undefined?'GET':'POST',headers:{Cookie:(teacher?'college_admin=':'college_eleve=')+token,Origin:'https://test.local','Content-Type':'application/json'},...(body===undefined?{}:{body:JSON.stringify(body)})}),env);return {status:res.status,...await res.json()};}
let v=await api('competences');assert.equal(v.status,200);assert.equal(v.jeux.length,5);assert.ok(v.competences.every(c=>c.niveau===0));assert.equal(v.parcours.phase,'decouverte');assert.equal(v.parcours.observed,0);assert.equal(v.parcours.action.type,'validation');assert.equal((await api('competences',tokens[2])).status,403);
let q=await api('competences/defi?jeu=signes');assert.equal(q.status,200);assert.ok(!Object.hasOwn(q.question,'answer'));assert.equal(q.question.id,'sig-ca1');assert.ok(q.question.ticket);assert.equal(q.question.confirmation,false);
assert.equal((await api('competences/reponse',tokens[0],{jeu:'signes',id:'sig-ca1',answer:'54',ticket:null})).status,403);
assert.equal((await api('competences/reponse',tokens[1],{jeu:'signes',id:'sig-ca1',answer:'54',ticket:q.question.ticket})).status,403);
for(const [id,answer] of [['sig-ca1','54'],['sig-ca2','-9'],['sig-ca3','-30'],['sig-ca4','-12']]){
 v=await api('competences/reponse',tokens[0],{jeu:'signes',id,answer,eleve_id:2,niveau:4,...(id==='sig-ca1'?{ticket:q.question.ticket}:{})});assert.equal(v.status,200);assert.equal(v.correct,true);
}
assert.equal(v.competences.find(c=>c.code==='CA').niveau,2);
assert.equal((await api('competences/reponse',tokens[0],{jeu:'signes',id:'sig-ca1',answer:'54'})).status,409);
v=await api('competences/reponse',tokens[0],{jeu:'pythagore',id:'pyt-ca1',answer:'17'});assert.equal(v.status,200);assert.equal(v.competences.find(c=>c.code==='CA').niveau,3);
assert.ok(v.jeux.find(g=>g.id==='signes').priority>0);
// Two distinct confirmation exercises following five qualifying observations.
v=await api('competences/reponse',tokens[0],{jeu:'pythagore',id:'pyt-ca2',answer:'12'});assert.equal(v.competences.find(c=>c.code==='CA').niveau,3);
v=await api('competences/reponse',tokens[0],{jeu:'pyramides',id:'pyr-ca2',answer:'9'});assert.equal(v.competences.find(c=>c.code==='CA').niveau,4);
assert.ok(!v.jeux.find(g=>g.id==='signes').remaining.includes('CA'));
for(const [id,answer] of [['pyt-ra1','BC² = AB² + AC²'],['pyt-ra2','La contraposée'],['pyt-ra3','La réciproque']]){v=await api('competences/reponse',tokens[0],{jeu:'pythagore',id,answer});assert.equal(v.correct,true);}
assert.equal(v.competences.find(c=>c.code==='RA').niveau,2);
assert.ok(v.competences.filter(c=>['CH','RE','CO'].includes(c.code)).every(c=>c.niveau===0));
db.prepare('UPDATE validations SET niveau=4 WHERE eleve_id=1 AND competence_id=5').run();
v=await api('competences/reponse',tokens[0],{jeu:'pyramides',id:'pyr-ca1',answer:'0'});assert.equal(v.competences.find(c=>c.code==='CA').niveau,4);
const other=await api('competences',tokens[1]);assert.ok(other.competences.every(c=>c.niveau===0));assert.ok(other.competences.every(c=>c.recentes===0&&c.confirmations===0));
const mid=db.prepare("SELECT m.id FROM missions m JOIN jeux j ON j.id=m.jeu_id WHERE j.code='rpm-pyramides'").get().id;
db.prepare('INSERT INTO progression(eleve_id,mission_id,statut,pourcentage,sauvegarde_json) VALUES(?,?,?,?,?)').run(2,mid,'en_cours',25,JSON.stringify({done:['atelier'],first:{atelier:true}}));
v=await api('competences',tokens[1]);assert.equal(v.competences.find(c=>c.code==='CA').observees,1);
v=await api('competences',tokens[1]);assert.equal(v.competences.find(c=>c.code==='CA').observees,1);
// A student with early errors must be able to recover on recent evidence.
for(const [game,id,answer] of [
 ['signes','sig-ca1','0'],['signes','sig-ca2','0'],
 ['signes','sig-ca3','-30'],['signes','sig-ca4','-12'],
 ['pythagore','pyt-ca1','17'],['thales','tha-ca1','5']
]){const u=await api('competences/reponse',tokens[1],{jeu:game,id,answer});assert.equal(u.status,200);}
v=await api('competences',tokens[1]);assert.equal(v.competences.find(c=>c.code==='CA').niveau,3);
v=await api('competences/reponse',tokens[1],{jeu:'pythagore',id:'pyt-ca2',answer:'12'});assert.equal(v.competences.find(c=>c.code==='CA').niveau,3);
v=await api('competences/reponse',tokens[1],{jeu:'thales',id:'tha-ca2',answer:'10'});assert.equal(v.competences.find(c=>c.code==='CA').niveau,4);

// Exercise every structured family via actual authenticated Worker requests.
// The expected answers below are independent fixtures, not fetched from the question endpoint.
const fixtures=[{"jeu":"pythagore","id":"v632-ra-1","skill":"RA","answer":["A","BC²=AB²+AC²","225","15"]},{"jeu":"pythagore","id":"v632-ra-2","skill":"RA","answer":["289","289","réciproque","D"]},{"jeu":"thales","id":"v632-ra-3","skill":"RA","answer":["1/3","1/3","réciproque","oui"]},{"jeu":"thales","id":"v632-ra-4","skill":"RA","answer":["60","70","contraposée","non"]},{"jeu":"pythagore","id":"v632-ra-5","skill":"RA","answer":["Pythagore","36","6"]},{"jeu":"thales","id":"v632-ra-6","skill":"RA","answer":["10","3/5","AM/AB=AN/AC","9"]},{"jeu":"pythagore","id":"v632-ra-7","skill":"RA","answer":["LM","729","676","contraposée","non"]},{"jeu":"thales","id":"v632-ra-8","skill":"RA","answer":["2/3","2/3","réciproque","oui"]},{"jeu":"alchimiste","id":"v632-mo-1","skill":"MO","answer":["-6+3×4-7","-1"]},{"jeu":"alchimiste","id":"v632-mo-2","skill":"MO","answer":["3(x-4)+2","-16"]},{"jeu":"pyramides","id":"v632-mo-3","skill":"MO","answer":["8×5×9/3","120"]},{"jeu":"thales","id":"v632-mo-4","skill":"MO","answer":["200","1400","14"]},{"jeu":"alchimiste","id":"v632-mo-5","skill":"MO","answer":["3x+5=26","7"]},{"jeu":"pyramides","id":"v632-mo-6","skill":"MO","answer":["12h","84"]},{"jeu":"pyramides","id":"v632-mo-7","skill":"MO","answer":["12h=180","15"]},{"jeu":"alchimiste","id":"v632-mo-8","skill":"MO","answer":["40-3t+8=21","9"]},{"jeu":"pyramides","id":"v632-ch-1","skill":"CH","answer":["54","8"]},{"jeu":"alchimiste","id":"v632-ch-2","skill":"CH","answer":["18","12","-7"]},{"jeu":"thales","id":"v632-ch-3","skill":"CH","answer":["12","AC","15"]},{"jeu":"pythagore","id":"v632-ch-4","skill":"CH","answer":["AC","13","60"]},{"jeu":"signes","id":"v632-ch-5","skill":"CH","answer":["-12","13"]},{"jeu":"pyramides","id":"v632-ch-6","skill":"CH","answer":["A","72"]},{"jeu":"thales","id":"v632-ch-7","skill":"CH","answer":["15","21","1/3","1/3"]},{"jeu":"pyramides","id":"v632-ch-8","skill":"CH","answer":["40","12","4"]},{"jeu":"alchimiste","id":"v632-re-1","skill":"RE","answer":["-2","-2"]},{"jeu":"signes","id":"v632-re-2","skill":"RE","answer":["15","-20","-6","8"]},{"jeu":"pyramides","id":"v632-re-3","skill":"RE","answer":["1","4","5"]},{"jeu":"pythagore","id":"v632-re-4","skill":"RE","answer":["6","8","10"]},{"jeu":"thales","id":"v632-re-5","skill":"RE","answer":["20","36","4"]},{"jeu":"pyramides","id":"v632-re-6","skill":"RE","answer":["6","12","8","9"]},{"jeu":"pythagore","id":"v632-re-7","skill":"RE","answer":["5","12","17","13"]},{"jeu":"thales","id":"v632-re-8","skill":"RE","answer":["15","9","36"]},{"jeu":"pythagore","id":"v632-co-1","skill":"CO","answer":["10","cm","BC"]},{"jeu":"pyramides","id":"v632-co-2","skill":"CO","answer":["48","m³","volume"]},{"jeu":"alchimiste","id":"v632-co-3","skill":"CO","answer":["7","négatif","€"]},{"jeu":"thales","id":"v632-co-4","skill":"CO","answer":["réciproque de Thalès","parallèles"]},{"jeu":"signes","id":"v632-co-5","skill":"CO","answer":["impair","-"]},{"jeu":"pyramides","id":"v632-co-6","skill":"CO","answer":["2500","L","volume"]},{"jeu":"thales","id":"v632-co-7","skill":"CO","answer":["15","14","≠","contraposée de Thalès","non parallèles"]},{"jeu":"pythagore","id":"v632-co-8","skill":"CO","answer":["ST²=RS²+RT²","1681","cm²","réciproque de Pythagore","R"]}];
const unique=new Set(fixtures.map(q=>q.id));assert.equal(unique.size,40);
const preview=await api('competences/defi?jeu=thales',tokens[1]);
assert.equal(preview.status,200);assert.ok(preview.question);assert.ok(!JSON.stringify(preview.question).includes('"answer"'));
for(const skill of ['RA','MO','CH','RE','CO']){
 const rows=fixtures.filter(q=>q.skill===skill);assert.equal(rows.length,8);
 // Reset only the fictitious student's evidence for an independent progression test.
 db.prepare('DELETE FROM rpm_competence_evidence WHERE eleve_id=2 AND competence_id=(SELECT id FROM competences WHERE code=?)').run(skill);
 db.prepare('DELETE FROM validations WHERE eleve_id=2 AND competence_id=(SELECT id FROM competences WHERE code=?)').run(skill);
 const first=rows[0];assert.equal((await api('competences/reponse',tokens[1],{...first,answer:first.answer.slice(1)})).status,400);
 let x=await api('competences/reponse',tokens[1],{...first,answer:first.answer.map((a,i)=>i===0?'incorrect':a)});
 assert.equal(x.status,200);assert.equal(x.correct,false);assert.equal(x.details.filter(Boolean).length,first.answer.length-1);
 assert.equal((await api('competences/reponse',tokens[1],first)).status,409);
 for(let i=1;i<rows.length;i++){
  x=await api('competences/reponse',tokens[1],rows[i]);assert.equal(x.status,200,rows[i].id);assert.equal(x.correct,true,rows[i].id);assert.ok(x.details.every(Boolean));
  if(i===5||i===6)assert.equal(x.competences.find(c=>c.code===skill).niveau,3,skill);
 }
 assert.equal(x.competences.find(c=>c.code===skill).niveau,4,skill);
}
console.log('V632_STRUCTURED_OK : 40 exercices, 5 familles, chaque famille peut atteindre 4/4 après erreur initiale.');

for(const q of [{"jeu":"pyramides","id":"v6342-pyr-ra1","answer":["60","120","2"]},{"jeu":"pyramides","id":"v6342-pyr-ra2","answer":["36","108","324","3"]},{"jeu":"pyramides","id":"v6342-pyr-ra3","answer":["432","3","144"]},{"jeu":"pyramides","id":"v6342-pyr-ra4","answer":["16","64","4"]}]){const v=await api('competences/reponse',tokens[0],q);assert.equal(v.status,200);assert.equal(v.correct,true);assert.equal(v.skill,'RA');assert.ok(v.jeux.find(g=>g.id==='pyramides').skills.includes('RA'));}
// V65 : every bank item is mapped, and no answer key leaks through the public object.
const audit=await import('data:text/javascript;base64,'+Buffer.from(source+'\nexport {FOURTH_BANK,FOURTH_NOTIONS,fourthPublic,fourthReview,FOURTH_GAMES,fourthGenerated,fourthGeneratedById,fourthCandidates,fourthIsConfirmation,fourthTicket,fourthTicketValid,fourthRecent,fourthFieldCorrect,fourthRankGames,fourthPick,fourthPlan,fourthNotionObservations,fourthNumeric};').toString('base64'));
const {topicMap}=await import('../remediation/catalogue.mjs');let mapped=0,steps=0;
for(const bank of Object.values(audit.FOURTH_BANK))for(const item of bank){mapped++;assert.ok(topicMap[item.notion]);const pub=audit.fourthPublic(item);assert.ok(!JSON.stringify(pub).includes('"answer"'));assert.equal(pub.notion,item.notion);if(item.fields){for(const [i,f] of item.fields.entries()){steps++;assert.ok(topicMap[f.notion]);const detail=item.fields.map((_,j)=>i!==j);assert.deepEqual(audit.fourthReview(item,detail,false),[f.notion]);}}else assert.deepEqual(audit.fourthReview(item,null,false),[item.notion]);assert.deepEqual(audit.fourthReview(item,null,true),[]);}
assert.equal(mapped,71);assert.equal(mapped,Object.keys(audit.FOURTH_NOTIONS).length);
// Fresh observation on fictional pupil: wrong square with otherwise correct proof.
db.prepare("DELETE FROM rpm_competence_evidence WHERE eleve_id=2 AND question_code='v632-ra-1'").run();
const v65=await api('competences/reponse',tokens[1],{jeu:'pythagore',id:'v632-ra-1',answer:['A','BC^2=AB^2+AC^2','224','15']});
assert.equal(v65.status,200);assert.deepEqual(v65.details,[true,true,false,true]);assert.deepEqual(v65.remediation,['carres']);assert.ok(v65.notions.some(n=>n.id==='pythagore'&&n.observations>0));assert.ok(v65.notions.every(n=>n.reussies<=n.observations));
console.log('V65_NOTIONS_OK : '+mapped+' défis, '+steps+' étapes, liens ciblés et notation ^2 acceptée');

let variants=0;const variantIds=new Set();
for(const [game,g] of Object.entries(audit.FOURTH_GAMES))for(const skill of g.skills){
 const prompts=new Set();
 for(let n=0;n<64;n++){
  const q=audit.fourthGenerated(game,skill,n),k=n+3,j=2+n%5,odd=n%2===1;
  assert.ok(q);assert.ok(!variantIds.has(q.id));variantIds.add(q.id);assert.ok(!prompts.has(q.text),q.id);prompts.add(q.text);
  assert.deepEqual(audit.fourthGeneratedById(game,q.id),q);assert.equal(audit.fourthIsConfirmation(q),n>=32);
  assert.ok(topicMap[q.notion]);for(const f of q.fields)assert.ok(topicMap[f.notion]);assert.ok(!JSON.stringify(audit.fourthPublic(q)).includes('"answer"'));
  const nums=q.fields.filter(f=>typeof f.answer==='number').map(f=>f.answer);
  const rel=game==='alchimiste'||game==='signes';
  const expected=skill==='CA'?(rel?(odd?[k*j,k*j-k-1]:[-k,-2*k-2]):game==='pyramides'?[odd?k:k*j]:game==='pythagore'?(odd?[144*k*k,12*k]:[25*k*k,5*k]):[2*j]):
   skill==='RA'?(game==='pyramides'?(odd?[k*k*j,4*k*k*j,4]:[k*j,3*k*j,3]):game==='pythagore'?[(5*k+(odd?0:1))**2,25*k*k]:[k*(6*k+(odd?0:1)),6*k*k]):
   skill==='MO'?(game==='thales'?[k,k*(j+2)]:game==='pyramides'?[j]:[k]):
   skill==='CH'?(game==='pyramides'?[6*k,j,2*k*j]:game==='pythagore'?[3*k,4*k]:game==='thales'?[3*k,3*j]:[k+12,k+4,-9,2*k+7]):
   skill==='RE'?(game==='pyramides'?[1,4,k*k]:game==='pythagore'?[3*k,4*k,5*k]:game==='thales'?[k*j,(k+1)*j,j]:[k*j,-(k+1)*j,-k*(j+1),(k+1)*(j+1)]):
   game==='pyramides'?[1000*k]:game==='pythagore'?[5*k]:game==='thales'?[k*(6*k+(odd?0:1)),6*k*k]:[k];
  assert.deepEqual(nums,expected,q.id);if(game==='thales'&&skill==='CH'){const lengths=[3*k,9*j,Math.max(3*k,9*j)];assert.ok(lengths.every((x,i)=>x<lengths[(i+1)%3]+lengths[(i+2)%3]));}variants++;
 }
}
assert.equal(variants,variantIds.size);
assert.equal(audit.fourthGeneratedById('pyramides','v66c-pyramides-CA-1'),null);
assert.equal(audit.fourthGeneratedById('signes','v66n-pyramides-CA-0'),null);
assert.equal(audit.fourthGenerated('signes','RA',0),null);
// Simulate exhausted curated bank for a fictitious pupil, including failed confirmations.
// Keep only this skill's evidence; deliberately start level 3, then demand two fresh confirmations.
const sid=2,game='pyramides',skill='RA',cid=4;
db.prepare('DELETE FROM rpm_competence_evidence WHERE eleve_id=?').run(sid);
db.prepare('DELETE FROM validations WHERE eleve_id=?').run(sid);
for(const [code,c] of Object.entries(audit.FOURTH_GAMES))for(const q of audit.FOURTH_BANK[code]){
 const skillId=db.prepare('SELECT id FROM competences WHERE code=?').get(q.skill).id;
 db.prepare('INSERT OR IGNORE INTO rpm_competence_evidence(eleve_id,jeu,question_code,competence_id,correcte,nature) VALUES(?,?,?,?,?,?)').run(sid,code,q.id,skillId,1,q.nature);
}
for(let n=0;n<5;n++)db.prepare('INSERT INTO rpm_competence_evidence(eleve_id,jeu,question_code,competence_id,correcte,nature) VALUES(?,?,?,?,1,?)').run(sid,game,'v66n-pyramides-RA-'+n,cid,'constructed');
db.prepare('UPDATE rpm_competence_evidence SET correcte=0 WHERE eleve_id=? AND question_code IN (\'v6342-pyr-ra3\',\'v6342-pyr-ra4\')').run(sid);
for(let id=1;id<=6;id++)db.prepare('INSERT INTO validations(eleve_id,competence_id,niveau,nombre_exercices) VALUES(?,?,?,?)').run(sid,id,id===cid?3:4,10);
let gen=(await api('competences/defi?jeu=pyramides',tokens[1])).question;assert.equal(gen.id,'v66c-pyramides-RA-32');assert.ok(gen.ticket);assert.ok(gen.confirmation);
let key=audit.fourthGeneratedById(game,gen.id),answers=key.fields.map(f=>String(Array.isArray(f.answer)?f.answer[0]:f.answer));
assert.equal((await api('competences/reponse',tokens[1],{jeu:game,id:gen.id,answer:answers})).status,403);
assert.equal((await api('competences/reponse',tokens[0],{jeu:game,id:gen.id,answer:answers,ticket:gen.ticket})).status,403);
assert.equal((await api('competences/reponse',tokens[1],{jeu:game,id:gen.id,answer:answers,ticket:gen.ticket.slice(0,-1)+(gen.ticket.endsWith('0')?'1':'0')})).status,403);
let res=await api('competences/reponse',tokens[1],{jeu:game,id:gen.id,answer:answers,ticket:gen.ticket});assert.equal(res.status,200);assert.equal(res.correct,true);assert.equal(res.competences.find(c=>c.code==='RA').niveau,3);
assert.equal((await api('competences/reponse',tokens[1],{jeu:game,id:gen.id,answer:answers,ticket:gen.ticket})).status,409);
gen=(await api('competences/defi?jeu=pyramides',tokens[1])).question;assert.equal(gen.id,'v66c-pyramides-RA-33');key=audit.fourthGeneratedById(game,gen.id);answers=key.fields.map(f=>String(Array.isArray(f.answer)?f.answer[0]:f.answer));
res=await api('competences/reponse',tokens[1],{jeu:game,id:gen.id,answer:answers,ticket:gen.ticket});assert.equal(res.status,200);assert.equal(res.correct,true);assert.equal(res.competences.find(c=>c.code==='RA').niveau,4);assert.ok(res.notions.some(n=>n.id==='volumes'));assert.equal((await api('competences/defi?jeu=pyramides',tokens[1])).question,null);
console.log('V66_VARIANTS_OK : '+variants+' variantes, calculs indépendants, tickets, anti-rejeu et niveau 4 après épuisement');


const allLevels=Object.fromEntries(['CA','CH','MO','RE','RA','CO'].map(s=>[s,0]));
for(const game of Object.keys(audit.FOURTH_GAMES))for(const level of [0,1,2,3,4]){
 const state=Object.fromEntries(Object.keys(allLevels).map(s=>[s,level]));
 const choices=audit.fourthCandidates(game,state,new Set());
 assert.ok(choices.every(q=>audit.fourthIsConfirmation(q)===(level===3)));
 if(level===4)assert.equal(choices.length,0);else assert.ok(choices.length);
}
assert.ok(audit.fourthFieldCorrect({answer:'réciproque de Thalès'},'La reciproque de Thales'));
assert.ok(!audit.fourthFieldCorrect({answer:'1/3'},'2/6')); // explicit irreducible fraction
// New fictional sequence: already acquired 3, then five errors, then two confirmations.
// Neither historical mastery nor a failed confirmation can be erased or counted twice.
db.prepare('DELETE FROM rpm_competence_evidence WHERE eleve_id=2 AND competence_id=4').run();
db.prepare('UPDATE validations SET niveau=3 WHERE eleve_id=2 AND competence_id=4').run();
for(let n=0;n<10;n++)db.prepare('INSERT INTO rpm_competence_evidence(eleve_id,jeu,question_code,competence_id,correcte,nature) VALUES(?,?,?,?,?,?)').run(2,'pyramides','v66n-pyramides-RA-'+n,4,n<5?1:0,'constructed');
// Consume the fixed confirmations as unsuccessful, guaranteeing generated ones next.
for(const id of ['v6342-pyr-ra3','v6342-pyr-ra4'])db.prepare('INSERT INTO rpm_competence_evidence(eleve_id,jeu,question_code,competence_id,correcte,nature) VALUES(?,?,?,?,0,?)').run(2,'pyramides',id,4,'constructed');
let v67=await api('competences',tokens[1]);let level67=v67.competences.find(c=>c.code==='RA');assert.equal(level67.niveau,3);assert.equal(level67.recentes_reussies,0);assert.equal(level67.consolider,true);assert.equal(level67.confirmations,0);
for(let attempt=0;attempt<2;attempt++){
 const q=(await api('competences/defi?jeu=pyramides',tokens[1])).question;assert.equal(q.skill,'RA');assert.equal(q.confirmation,true);
 const key=audit.fourthGeneratedById('pyramides',q.id);const answers=key.fields.map(f=>String(Array.isArray(f.answer)?f.answer[0]:f.answer));
 const result=await api('competences/reponse',tokens[1],{jeu:'pyramides',id:q.id,answer:answers,ticket:q.ticket});assert.equal(result.status,200);assert.equal(result.correct,true);const s=result.competences.find(c=>c.code==='RA');assert.equal(s.niveau,attempt===0?3:4);assert.equal(s.confirmations,attempt+1);
}
assert.equal((await api('competences/defi?jeu=pyramides',tokens[1])).question,null);
const expired=await audit.fourthTicket(env,{eleve_id:2,token_hash:await hash(tokens[1])},'pyramides',audit.FOURTH_BANK.pyramides[0],Math.floor(Date.now()/1000)-10);
assert.equal((await api('competences/reponse',tokens[1],{jeu:'pyramides',id:audit.FOURTH_BANK.pyramides[0].id,answer:'120',ticket:expired})).status,403);
console.log('V67_MASTERY_OK : paliers stricts, tous défis signés, indicateurs récents, récupération après 7 erreurs, ticket expiré');


const sk=['CH','MO','RE','RA','CA','CO'];
const makeLevels=(levels)=>sk.map((code,i)=>({code,niveau:levels[i],observees:levels[i]===0?0:5,recentes:levels[i]===0?0:5,recentes_reussies:levels[i]===0?0:4,consolider:false}));
const makeGames=(cs)=>Object.entries(audit.FOURTH_GAMES).map(([id,g])=>({id,title:g.title,completed:false,availableSkills:[...new Set(audit.fourthCandidates(id,Object.fromEntries(cs.map(c=>[c.code,c.niveau])),new Set()).map(q=>q.skill))]}));
let checked=0;
// Exhaustive coverage states: 0/1/3/4 across all six skills.
for(let mask=0;mask<4096;mask++){
 const cs=makeLevels(sk.map((_,i)=>[0,1,3,4][(mask>>(i*2))&3])),gs=audit.fourthRankGames(makeGames(cs),cs);
 const plan=audit.fourthPlan(cs,gs,[]),unseen=cs.filter(c=>c.niveau===0);
 assert.equal(plan.observed,6-unseen.length);
 if(unseen.length){assert.equal(plan.phase,'decouverte');assert.equal(plan.action.type,'validation');assert.ok(unseen.some(c=>c.code===plan.action.skill));assert.ok(gs.filter(g=>g.priority>0).every(g=>g.prioritaires.every(k=>unseen.some(c=>c.code===k))));}
 else if(cs.every(c=>c.niveau===4)){assert.equal(plan.phase,'entretien');assert.equal(plan.action.type,'entretien');assert.ok(gs.every(g=>g.priority===0));}
 else {assert.equal(plan.phase,'consolidation');assert.equal(plan.action.type,'validation');assert.ok(cs.find(c=>c.code===plan.action.skill).niveau<4);}
 for(const g of gs){const q=audit.fourthPick(g.id,cs,new Set());if(g.availableSkills.some(k=>unseen.some(c=>c.code===k)))assert.ok(unseen.some(c=>c.code===q.skill));}
 checked++;
}
const cs=makeLevels([1,2,3,4,4,1]),gs=audit.fourthRankGames(makeGames(cs),cs);
const failures=[{jeu:'pythagore',question_code:'v632-ra-1',code:'RA',correcte:0},{jeu:'pyramides',question_code:'pyr-ca1',code:'CA',correcte:1}];
assert.equal(audit.fourthPlan(cs,gs,failures).action.notion,'pythagore');
assert.equal(audit.fourthPlan(cs,gs,[{...failures[0],correcte:1},...failures]).action.type,'validation');
const g1={id:'a',title:'A',availableSkills:['CH'],completed:false},g2={id:'b',title:'B',availableSkills:['CH','CH','CH'],completed:false};
assert.equal(audit.fourthRankGames([g1,g2],cs)[0].priority,audit.fourthRankGames([g1,g2],cs)[1].priority);
const maintenance=makeLevels([4,4,4,4,4,4]);assert.equal(audit.fourthPlan(maintenance,audit.fourthRankGames(makeGames(maintenance),maintenance),[]).action.type,'entretien');
// The real API should offer a still-unseen skill before repeating CA.
const real68=await api('competences',tokens[0]);assert.equal(real68.parcours.phase,'decouverte');assert.equal(real68.parcours.action.type,'validation');assert.ok(real68.competences.some(c=>c.code===real68.parcours.action.skill&&c.niveau===0));const recommended=await api('competences/defi?jeu='+real68.parcours.action.game,tokens[0]);assert.equal(recommended.status,200);assert.ok(real68.competences.some(c=>c.code===recommended.question.skill&&c.niveau===0));
console.log('V68_PRIORITY_OK : '+checked+' profils de niveaux, priorité aux compétences non observées, remédiation ciblée et entretien');


const migration69=await readFile('migrations/005-rpm-etapes.sql','utf8');
assert.equal((await api('competences',tokens[0])).suiviEtapes,false);
const oldCount=db.prepare('SELECT COUNT(*) AS n FROM rpm_competence_evidence').get().n;
db.exec(migration69);db.exec(migration69);
assert.equal(db.prepare('SELECT COUNT(*) AS n FROM rpm_competence_evidence').get().n,oldCount);
assert.equal((await api('competences',tokens[0])).suiviEtapes,true);
// A fully authenticated, newly delivered structured task in a controlled fictional profile.
db.prepare('DELETE FROM rpm_competence_evidence WHERE eleve_id=2').run();
db.prepare('DELETE FROM validations WHERE eleve_id=2').run();
for(let cid=1;cid<=6;cid++)db.prepare('INSERT INTO validations(eleve_id,competence_id,niveau,nombre_exercices) VALUES(?,?,?,?)').run(2,cid,cid===4?1:4,1);
const req69=await api('competences/defi?jeu=pythagore',tokens[1]);assert.equal(req69.status,200);
// Consume early recognition questions so the real endpoint delivers the structured proof.
for(let i=0;i<3;i++){const q=(await api('competences/defi?jeu=pythagore',tokens[1])).question;assert.ok(q.choices);const result=await api('competences/reponse',tokens[1],{jeu:'pythagore',id:q.id,answer:'incorrect',ticket:q.ticket});assert.equal(result.status,200);}
const proof=(await api('competences/defi?jeu=pythagore',tokens[1])).question;assert.equal(proof.id,'v632-ra-1');
const submission={jeu:'pythagore',id:proof.id,answer:['A','BC²=AB²+AC²','224','15'],ticket:proof.ticket};
const outcome=await api('competences/reponse',tokens[1],submission);assert.equal(outcome.status,200);assert.deepEqual(outcome.details,[true,true,false,true]);assert.ok(outcome.notions.find(n=>n.id==='carres'&&n.etapes===1));assert.equal(outcome.parcours.action.notion,'carres');assert.equal(outcome.parcours.action.precision,'etape');
const saved=db.prepare('SELECT details_json FROM rpm_competence_steps WHERE eleve_id=2 AND question_code=?').get(proof.id).details_json;assert.deepEqual(JSON.parse(saved),[true,true,false,true]);assert.ok(!saved.includes('224'));
const replay=await api('competences/reponse',tokens[1],{...submission,answer:['A','BC²=AB²+AC²','225','15']});assert.equal(replay.status,409);assert.equal(db.prepare('SELECT details_json FROM rpm_competence_steps WHERE eleve_id=2 AND question_code=?').get(proof.id).details_json,saved);
assert.ok(!(await api('competences',tokens[0])).notions.some(n=>n.etapes>0));
assert.equal((await api('competences',tokens[2])).status,403);
// Legacy rows and invalid sidecars never invent individual field outcomes.
const old={jeu:'pythagore',question_code:'v632-ra-1',code:'RA',correcte:0};
assert.deepEqual(audit.fourthNotionObservations(old).map(o=>[o.notion,o.precision]),[['pythagore','exercice']]);
assert.deepEqual(audit.fourthNotionObservations({...old,details_json:'[true]'}).map(o=>o.precision),['exercice']);
assert.deepEqual(audit.fourthNotionObservations({...old,details_json:'[true,true,false,true]'}).map(o=>[o.notion,o.correcte]),[['angle-droit',1],['pythagore',1],['carres',0]]);
console.log('V69_STEPS_OK : migration additive et idempotente, détail serveur, rejeu, isolation, anciennes observations préservées');


assert.equal(audit.fourthNumeric('−7'),-7);assert.equal(audit.fourthNumeric('60\u202f000'),60000);assert.equal(audit.fourthNumeric('1,5'),1.5);
for(const value of ['1 2','2e3','1/2','2+2','Infinity','NaN',''])assert.ok(Number.isNaN(audit.fourthNumeric(value)),value);
const fresh=2;
db.prepare('DELETE FROM rpm_competence_evidence WHERE eleve_id=?').run(fresh);
db.prepare('DELETE FROM validations WHERE eleve_id=?').run(fresh);
db.prepare('DELETE FROM progression WHERE eleve_id=?').run(fresh);
db.prepare('DELETE FROM auth_limits WHERE cle=?').run('competences:'+fresh);
const otherBefore=JSON.stringify((await api('competences',tokens[0])).competences);
let journey=await api('competences',tokens[1]),turns=0,firstSix=new Set(),issued=new Set(),previous={};
assert.equal(journey.parcours.observed,0);
while(journey.competences.some(c=>c.niveau<4)){
 assert.ok(++turns<=70,'journey stalled');
 assert.equal(journey.parcours.action.type,'validation');
 const game=journey.parcours.action.game,quest=(await api('competences/defi?jeu='+game,tokens[1])).question;
 assert.ok(quest?.ticket);assert.equal(quest.skill,journey.parcours.action.skill);
 assert.ok(!issued.has(quest.id));issued.add(quest.id);
 const state=journey.competences.find(c=>c.code===quest.skill);assert.equal(quest.confirmation,state.niveau===3);
 if(turns<=6){assert.equal(state.niveau,0);firstSix.add(quest.skill);}
 const solution=audit.FOURTH_BANK[game].find(q=>q.id===quest.id)||audit.fourthGeneratedById(game,quest.id);
 // Answer through normal GET-issued token and server POST, with real grader and D1-style SQLite transaction.
 const fr=a=>String(Array.isArray(a)?a[0]:a).replace(/^-/, '−');
 const answer=solution.fields?solution.fields.map(f=>fr(f.answer)):solution.choices?solution.answer:fr(solution.answer);
 journey=await api('competences/reponse',tokens[1],{jeu:game,id:quest.id,answer,ticket:quest.ticket});
 assert.equal(journey.status,200,quest.id);assert.equal(journey.correct,true,quest.id);
 for(const c of journey.competences){assert.ok(c.niveau>=(previous[c.code]??0));previous[c.code]=c.niveau;}
 if(turns===6){assert.equal(firstSix.size,6);assert.equal(journey.parcours.observed,6);}
}
assert.ok(journey.competences.every(c=>c.niveau===4));assert.equal(journey.parcours.phase,'entretien');
assert.equal((await api('competences',tokens[1])).parcours.phase,'entretien');
assert.equal(JSON.stringify((await api('competences',tokens[0])).competences),otherBefore);
for(const game of Object.keys(audit.FOURTH_GAMES))assert.equal((await api('competences/defi?jeu='+game,tokens[1])).question,null);
assert.equal(db.prepare('SELECT COUNT(*) AS n FROM rpm_competence_evidence WHERE eleve_id=?').get(fresh).n,turns);
console.log('V70_END_TO_END_OK : '+turns+' vrais échanges GET/POST, six premières observations distinctes, six niveaux 4, conservation après relecture, isolation');


const migration79=await readFile('migrations/006-rpm-parcours.sql','utf8');
assert.equal((await api('remediation',tokens[0])).enabled,false);db.exec(migration79);db.exec(migration79);
const p79=await api('remediation',tokens[0]),other79=await api('remediation',tokens[1]),third79=await api('remediation',tokens[2]);
assert.equal(p79.enabled,true);assert.equal(third79.enabled,true);assert.notEqual(p79.scope,other79.scope);assert.deepEqual(p79.paths,[]);
const {topics:topics79}=await import('../remediation/catalogue.mjs');const allow=JSON.parse(/const REMEDIATION_IDS=new Set\((\[[^\n]+\])\);/.exec(source)[1]);assert.deepEqual(allow,topics79.map(t=>t.id));
const state79={version:1,guided:true,events:[false,true],stage:'start'},payload79={scope:p79.scope,notion:'pythagore',revision:0,state:state79};
const before79=JSON.stringify(db.prepare('SELECT * FROM validations ORDER BY id').all()),evidence79=db.prepare('SELECT COUNT(*) AS n FROM rpm_competence_evidence').get().n;
assert.equal((await api('remediation/save',tokens[1],payload79)).status,403);
assert.equal((await api('remediation/save',tokens[0],{...payload79,notion:'inconnue'})).status,400);
assert.equal((await api('remediation/save',tokens[0],{...payload79,state:{...state79,answer:'texte'}})).status,400);
assert.equal((await api('remediation/save',tokens[0],{...payload79,state:{...state79,events:Array(235).fill(true)}})).status,400);
assert.equal((await api('remediation/save',tokens[0],payload79)).revision,1);
assert.deepEqual((await api('remediation',tokens[0])).paths[0].state,state79);assert.deepEqual((await api('remediation',tokens[1])).paths,[]);
assert.equal((await api('remediation/save',tokens[0],payload79)).status,409);
assert.equal((await api('remediation/save',tokens[0],{...payload79,revision:1,eleve_id:2})).revision,2);
assert.equal(db.prepare('SELECT COUNT(*) AS n FROM rpm_remediation_paths WHERE eleve_id=2').get().n,0);
assert.equal((await api('remediation/save',tokens[2],{...payload79,scope:third79.scope})).revision,1);
assert.equal((await api('remediation',admin,undefined,true)).status,401);
assert.equal(JSON.stringify(db.prepare('SELECT * FROM validations ORDER BY id').all()),before79);assert.equal(db.prepare('SELECT COUNT(*) AS n FROM rpm_competence_evidence').get().n,evidence79);
console.log('V79_API_OK : migration additive, troisième et quatrième, isolation, refus des conflits et absence d’impact sur les compétences');

const teacher=await api('admin/competences?classe=1',admin,undefined,true);assert.equal(teacher.status,200);assert.equal(teacher.eleves.length,12);assert.equal((await api('admin/competences?classe=1',tokens[0])).status,401);
console.log('COMPETENCES_4E_SQLITE_OK : migration idempotente, réponses serveur, isolation, non-double-comptage, niveaux, priorités et tableau professeur');

 // Delta: authenticated isolated save, cross-account rejection, stale revisions and history.
 const delta=await api('delta/state',tokens[0]);assert.equal(delta.status,200);assert.equal(delta.revision,0);assert.equal(delta.progress,null);assert.equal((await api('delta/state',tokens[2])).status,403);
 const progress={lastWorld:2,records:{0:{0:{stars:3}}},runs:{},questionHistory:{0:['abc:def','ghi:jkl']},spells:['fire'],armors:['basic'],avatar:{character:'mage'},niveau:4};
 const savedDelta=await api('delta/save',tokens[0],{scope:delta.scope,revision:0,progress});assert.equal(savedDelta.status,200);assert.equal(savedDelta.revision,1);
 const resumed=await api('delta/state',tokens[0]);assert.deepEqual(resumed.progress.questionHistory,progress.questionHistory);assert.deepEqual(resumed.progress.records,progress.records);assert.equal(resumed.progress.avatar,undefined);assert.equal(resumed.progress.niveau,undefined);assert.deepEqual(resumed.avatar,delta.avatar);
 assert.equal((await api('delta/save',tokens[0],{scope:delta.scope,revision:0,progress})).status,409);assert.equal((await api('delta/save',tokens[1],{scope:delta.scope,revision:0,progress})).status,403);assert.equal((await api('delta/state',tokens[1])).progress,null);assert.equal((await api('delta/save',tokens[0],{scope:delta.scope,revision:1,progress:{...progress,lastWorld:12}})).status,400);
 console.log('DELTA_COLLEGE_OK : compte, avatar, historique, isolation, conflits, aucune validation issue de la sauvegarde');

 // R07: real Worker requests on SQLite; adaptation remains purely formative.
 const baseline7=JSON.stringify(db.prepare('SELECT * FROM validations ORDER BY id').all()),count7=db.prepare('SELECT COUNT(*) AS n FROM rpm_competence_evidence').get().n;
 const gameRow=(student,code)=>db.prepare("SELECT p.sauvegarde_json FROM progression p JOIN missions m ON m.id=p.mission_id JOIN jeux j ON j.id=m.jeu_id WHERE p.eleve_id=? AND j.code=?").get(student,code);
 for(const [game,mission] of [['pyramides','atelier'],['alchimiste','forge']]){
  const base=game+'/training/',payload={mission};
  assert.equal((await api(base+'state?mission='+mission,tokens[0])).level,2);
  assert.equal((await api(base+'start',tokens[2],payload)).status,403);
  assert.equal((await api(base+'start',tokens[0],{mission:'unknown'})).status,400);
  let q=await api(base+'start',tokens[0],payload);
  assert.equal(q.status,200);assert.equal(q.level,2);assert.ok(q.question.id);assert.ok(!Object.hasOwn(q.question,'answer')&&!Object.hasOwn(q.question,'explain'));
  const current=()=>JSON.parse(gameRow(1,'rpm-'+game).sauvegarde_json).training[mission].current;
  assert.equal((await api(base+'answer',tokens[1],{mission,id:q.question.id,answer:String(current().answer)})).status,409);
  assert.equal((await api(base+'answer',tokens[0],{mission,id:q.question.id,answer:'abc'})).status,409);
  assert.equal((await api(base+'answer',tokens[0],{mission,id:q.question.id,answer:String(current().answer+1),good:true,level:3})).good,false);
  assert.equal((await api(base+'answer',tokens[0],{mission,id:q.question.id,answer:String(current().answer)})).first,false);
  q=await api(base+'start',tokens[0],payload);
  assert.equal((await api(base+'answer',tokens[0],{mission,id:q.question.id,answer:String(current().answer+1)})).level,1);
  assert.equal((await api(base+'state?mission='+mission,tokens[0])).level,1);
  assert.equal((await api(base+'state?mission='+mission,tokens[1])).level,2);
  q=await api(base+'start',tokens[0],payload);assert.equal(q.question.trainingLevel,1);
  assert.equal((await api(base+'help',tokens[0],{mission,id:q.question.id})).question.assisted,true);
  assert.equal((await api(base+'answer',tokens[0],{mission,id:q.question.id,answer:String(current().answer)})).level,1);
  for(let i=0;i<2;i++){q=await api(base+'start',tokens[0],payload);const ans=await api(base+'answer',tokens[0],{mission,id:q.question.id,answer:String(current().answer)});assert.equal(ans.good,true);assert.equal(ans.level,i===0?1:2);}
 }
 assert.equal(JSON.stringify(db.prepare('SELECT * FROM validations ORDER BY id').all()),baseline7);
 assert.equal(db.prepare('SELECT COUNT(*) AS n FROM rpm_competence_evidence').get().n,count7);
 // Replay: one first response per distinct numerical exercise, no upgrade to level 4 by mere repetition.
 const m7=db.prepare("SELECT m.id FROM missions m JOIN jeux j ON j.id=m.jeu_id WHERE j.code='rpm-pyramides'").get().id;
 const initial7=JSON.parse(gameRow(1,'rpm-pyramides').sauvegarde_json);
 const complete7={...initial7,done:['atelier','rive','scribe','sanctuaire'],first:{atelier:true,rive:true,scribe:true,sanctuaire:true}};
 db.prepare("UPDATE progression SET sauvegarde_json=?,pourcentage=100,statut='terminee' WHERE eleve_id=1 AND mission_id=?").run(JSON.stringify(complete7),m7);
 const replay7=await api('pyramides/replay/start',tokens[0],{});assert.equal(replay7.status,200);
 const generated7=JSON.parse(gameRow(1,'rpm-pyramides').sauvegarde_json).replay.generated.atelier[0];
 const input7={attempt:replay7.replay.id,key:generated7.key,answer:String(generated7.answer+1)};
 assert.equal((await api('pyramides/replay/answer',tokens[1],input7)).status,409);
 assert.equal((await api('pyramides/replay/answer',tokens[0],input7)).good,false);
 const observed7=()=>db.prepare("SELECT ev.correcte,ev.nature,c.code FROM rpm_competence_evidence ev JOIN competences c ON c.id=ev.competence_id WHERE ev.eleve_id=1 AND ev.question_code LIKE 'r07:%'").all().map(x=>({...x}));
 assert.deepEqual(observed7(),[{correcte:0,nature:'constructed',code:'CA'}]);
 assert.equal((await api('pyramides/replay/answer',tokens[0],{...input7,answer:String(generated7.answer)})).good,true);
 assert.deepEqual(observed7(),[{correcte:0,nature:'constructed',code:'CA'}]);
 const after7=JSON.parse(gameRow(1,'rpm-pyramides').sauvegarde_json);assert.deepEqual(after7.done,complete7.done);assert.deepEqual(after7.first,complete7.first);
 console.log('R07_SQLITE_OK : entraînement authentifié, première réponse atomique, compte isolé, corrections sans incidence et ancien bilan conservé');

 const bilans7=await api('replay/bilans',tokens[0]);assert.equal(bilans7.status,200);assert.equal(bilans7.games[0].original.score,20);assert.equal(bilans7.games[0].attempts.length,1);assert.equal(bilans7.games[0].attempts[0].answered,1);assert.equal(bilans7.games[0].attempts[0].score,null);
 assert.equal((await api('replay/bilans',tokens[1])).games[0].attempts.length,0);assert.equal((await api('replay/bilans',tokens[2])).status,403);
 assert.ok(!JSON.stringify(bilans7).includes('"generated"')&&!JSON.stringify(bilans7).includes('"answer"'));
 const actual7=JSON.parse(gameRow(1,'rpm-pyramides').sauvegarde_json).replay.generated;
 for(const qs of Object.values(actual7))for(const q of qs){if(q.key===generated7.key)continue;assert.equal((await api('pyramides/replay/answer',tokens[0],{attempt:replay7.replay.id,key:q.key,answer:String(q.answer)})).good,true);}
 let final7=await api('replay/bilans',tokens[0]);assert.equal(final7.games[0].attempts[0].score,19);assert.equal(final7.games[0].attempts[0].complete,true);
 assert.equal((await api('pyramides/replay/start',tokens[0],{})).status,200);
 final7=await api('replay/bilans',tokens[0]);assert.equal(final7.games[0].attempts[0].score,19);assert.equal(final7.games[0].attempts[1].score,null);
 assert.ok((await api('competences',tokens[0])).notions.some(n=>n.id==='aires'));
 console.log('R07_BILANS_OK : première aventure, nouvelle note sur 20, archive, compte isolé et remédiation ciblée');

 // R09: reports read from the authenticated account, never from supplied IDs.
 const baseline9=JSON.stringify(db.prepare('SELECT * FROM validations ORDER BY id').all()),evidence9=db.prepare('SELECT COUNT(*) AS n FROM rpm_competence_evidence').get().n;
 const delta9=await api('formative/bilans',tokens[0]);assert.equal(delta9.status,200);assert.equal(delta9.games[0].game,'delta');assert.equal(delta9.games[0].verified,false);assert.equal(delta9.games[0].worlds.length,1);assert.equal(delta9.games[0].worlds[0].stars,3);assert.equal(delta9.games[0].completedWorlds,1);
 assert.equal((await api('formative/bilans',tokens[1])).games[0].worlds.length,0);
 assert.equal((await api('formative/bilans',admin,undefined,true)).status,401);
 const first9={format:'mixed-v53',stage:6,defeated:true,first:{pyth:[true,true,true],thales:[true,true,true],trig:[true,true,true,true],distrib:[true,true,false],fraction:[true,true],identity:[true,true,true]}};
 const pack9={ 'astreon-time-v01':{v:'true',t:1},'astreon-vesper-v30':{v:JSON.stringify(first9),t:1},'astreon-campaign-replay-r04':{v:JSON.stringify({seed:321,active:true,history:[{seed:123,points:17},{seed:124,points:99}],state:{'astreon-vesper-v30':JSON.stringify({...first9,stage:1,defeated:false,first:{pyth:[true,false,true]}})}}),t:1},'astreon-vesper-replay-r04':{v:JSON.stringify({history:[{seed:42,points:18}],active:first9}),t:1}};
 let dnb9=await api('formative/bilans',tokens[2]);assert.equal(dnb9.status,200);assert.equal(dnb9.games[0].original,null);
 const mid9=db.prepare("SELECT m.id FROM missions m JOIN jeux j ON j.id=m.jeu_id WHERE j.code='astreon-rpm'").get().id;
 db.prepare("INSERT INTO progression(eleve_id,mission_id,statut,sauvegarde_json) VALUES(3,?,'en_cours',?) ON CONFLICT(eleve_id,mission_id) DO UPDATE SET sauvegarde_json=excluded.sauvegarde_json").run(mid9,JSON.stringify(pack9));
 dnb9=await api('formative/bilans',tokens[2]);const report9=dnb9.games[0];assert.equal(report9.verified,false);assert.equal(report9.fragments,1);assert.equal(report9.original.score,19);assert.equal(report9.attempts.length,2);assert.equal(report9.attempts[0].score,17);assert.equal(report9.attempts[1].score,null);assert.equal(report9.finals[0].score,18);assert.equal(report9.finals[1].score,19);assert.ok(!JSON.stringify(report9).includes('"first"'));
 assert.equal((await api('formative/bilans?eleve_id=3',tokens[1])).games[0].game,'delta');
 assert.equal(JSON.stringify(db.prepare('SELECT * FROM validations ORDER BY id').all()),baseline9);assert.equal(db.prepare('SELECT COUNT(*) AS n FROM rpm_competence_evidence').get().n,evidence9);
 console.log('R09_FORMATIVE_OK : historiques DNB et Delta, isolation, scores cohérents, aucune validation issue du client');

 // R11 migration must preserve evidence order and step details, including old failures.
 assert.equal((await api('brevet/state',tokens[2])).status,503);
 const before11Evidence=JSON.stringify(db.prepare('SELECT rowid,* FROM rpm_competence_evidence ORDER BY rowid').all());
 const before11Steps=JSON.stringify(db.prepare('SELECT * FROM rpm_competence_steps ORDER BY eleve_id,jeu,question_code').all());
 db.exec('BEGIN');db.exec(await readFile('migrations/007-rpm-brevet.sql','utf8'));db.exec('COMMIT');
 assert.equal(JSON.stringify(db.prepare('SELECT rowid,* FROM rpm_competence_evidence ORDER BY rowid').all()),before11Evidence);
 assert.equal(JSON.stringify(db.prepare('SELECT * FROM rpm_competence_steps ORDER BY eleve_id,jeu,question_code').all()),before11Steps);
 assert.deepEqual(db.prepare('PRAGMA foreign_key_check').all(),[]);
 // R10: a server-scored assessment on a dedicated mission, independent of the RPG.
 db.exec("CREATE TABLE notes(id INTEGER PRIMARY KEY,eleve_id INTEGER,mission_id INTEGER,mode TEXT,statut TEXT DEFAULT 'en_cours',note REAL); CREATE TABLE reponses(id INTEGER PRIMARY KEY,note_id INTEGER,question_code TEXT,competence_id INTEGER,reponse_eleve TEXT,correcte INTEGER,points_obtenus REAL,points_max REAL,UNIQUE(note_id,question_code));");
 assert.equal((await api('brevet/state',tokens[0])).status,403);
 assert.equal((await api('brevet/state',admin,undefined,true)).status,401);
 assert.equal((await api('dnb/state',tokens[2])).status,410);
 assert.equal((await api('brevet/state',tokens[2])).partie,null);
 let exam=await api('brevet/start',tokens[2],{});assert.equal(exam.status,200);const originalId=exam.partie,originalText=exam.question.text;
 assert.equal((await api('brevet/start',tokens[2],{})).partie,originalId);
 assert.deepEqual((await api('brevet/state',tokens[2])).question,exam.question);
 assert.ok(!JSON.stringify(exam.question).includes('"answer"'));
 const baseline10=db.prepare("SELECT COUNT(*) AS n FROM rpm_competence_evidence WHERE eleve_id=3").get().n;
 for(let i=0;i<10;i++){
  const q=brevetQuestion(originalId,i),code=exam.question.code;
  assert.equal(exam.question.text,q.text);assert.equal(exam.fait,i);
  const input={partie:originalId,code,reponses:q.fields.map(f=>f.answer)};
  assert.equal((await api('brevet/answer',tokens[0],input)).status,403);
  const result=await api('brevet/answer',tokens[2],input);assert.equal(result.status,200);assert.equal(result.bilan.points,2);
  assert.equal((await api('brevet/answer',tokens[2],input)).status,409);
  exam=result.etat;
 }
 assert.equal(exam.terminee,true);assert.equal(exam.note,20);
 assert.equal(db.prepare("SELECT COUNT(*) AS n FROM rpm_competence_evidence WHERE eleve_id=3").get().n-baseline10,3);
 assert.ok((await api('livret',tokens[2])).competences.every(c=>c.niveau<4));
 let next10=await api('brevet/start',tokens[2],{});assert.notEqual(next10.partie,originalId);
 assert.equal((await api('brevet/history',tokens[2])).attempts.length,2);
 assert.equal((await api('brevet/history',tokens[2])).attempts.find(a=>a.id===originalId).score,20);
 assert.equal((await api('brevet/history',tokens[1])).status,403);
 let changed10=0;
 for(let i=0;i<10;i++)changed10+=Number(brevetQuestion(originalId,i).text!==brevetQuestion(next10.partie,i).text);
 assert.ok(changed10>=7);
 // Independent algebra and geometry checks over 1000 attempt ids.
 for(let id=1;id<=1000;id++)for(let i=0;i<10;i++){
  const q=brevetQuestion(id,i);assert.deepEqual(q,brevetQuestion(id,i));
  for(const f of q.fields){assert.equal(typeof f.answer,'string');if(f.choices)assert.ok(f.choices.includes(f.answer));}
  const v=[...q.text.matchAll(/\d+/g)].map(m=>Number(m[0]));
  if(i===0){const [a,b,c,d]=v,[n,e]=q.fields[0].answer.split('/').map(Number);assert.equal(n*b*d,e*(a*d-b*c));}
  if(i===1){const [a,b]=v;assert.equal(Number(q.fields[2].answer),a*a+b*b);assert.equal(Number(q.fields[3].answer)**2,a*a+b*b);}
  if(i===2||i===9){const [a,b,c]=v;assert.equal(Number(q.fields[0].answer),c*c);assert.equal(Number(q.fields[1].answer),a*a+b*b);assert.equal(c*c===a*a+b*b,i===2);}
  if(i===3){const [a,b,c]=v;assert.equal(Number(q.fields[2].answer)*b,a*c);}
  if(i===4){const [a,b,c,d]=v;assert.notEqual(a*d,b*c);}
  if(i===5){const [a,b]=v;assert.equal(Number(q.fields[2].answer),a/b);}
  if(i===6){assert.equal(Number(q.fields[2].answer),-v[0]*v[0]);}
  if(i===7){const [a,b,k]=v;assert.deepEqual(q.fields.map(f=>Number(f.answer)),[a,a*k-b,-b*k]);}
  if(i===8){const [a,n,b]=v;assert.equal(Number(q.fields[0].answer),a+n*b);}
 }
 console.log('R10_BREVET_OK : 10000 exercices déterministes, note sur 20, historique, première réponse atomique et preuves Calculer vérifiées');

 // R11: actual authenticated skill challenges and 100% consecutive confirmations.
 assert.equal((await api('brevet/skills',tokens[0])).status,403);
 assert.equal((await api('brevet/skills/challenge?skill=CO',tokens[2])).status,400);
 const correct11=q=>brevetSkillById(q.id).fields.map(f=>String(Array.isArray(f.answer)?f.answer[0]:f.answer));
 for(const skill of ['CA','RA','MO']){
  let view=await api('brevet/skills',tokens[2]),level=view.competences.find(c=>c.code===skill).niveau;
  let previousIds=new Set(),n=0;
  while(level<3&&n++<10){
   const q=(await api('brevet/skills/challenge?skill='+skill,tokens[2])).question;assert.ok(q&&!q.confirmation);assert.ok(!previousIds.has(q.id));previousIds.add(q.id);assert.ok(!JSON.stringify(q).includes('"answer"'));
   const body={skill,id:q.id,ticket:q.ticket,answer:correct11(q)};
   assert.equal((await api('brevet/skills/answer',tokens[2],{...body,ticket:'invalid'})).status,403);
   const v=await api('brevet/skills/answer',tokens[2],body);assert.equal(v.status,200);assert.equal(v.correct,true);level=v.competences.find(c=>c.code===skill).niveau;
   assert.equal((await api('brevet/skills/answer',tokens[2],body)).status,409);
  }
  assert.equal(level,3);
  const challenge=async()=>{const q=(await api('brevet/skills/challenge?skill='+skill,tokens[2])).question;assert.ok(q.confirmation&&!previousIds.has(q.id));previousIds.add(q.id);return {skill,id:q.id,ticket:q.ticket,answer:correct11(q)};};
  let body=await challenge(),v=await api('brevet/skills/answer',tokens[2],body);assert.equal(v.competences.find(c=>c.code===skill).niveau,3);assert.equal(v.competences.find(c=>c.code===skill).confirmations,1);
  body=await challenge();v=await api('brevet/skills/answer',tokens[2],{...body,answer:body.answer.map((a,i)=>i===0?'incorrect':a)});assert.equal(v.correct,false);assert.equal(v.competences.find(c=>c.code===skill).niveau,3);assert.equal(v.competences.find(c=>c.code===skill).confirmations,0);
  body=await challenge();v=await api('brevet/skills/answer',tokens[2],body);assert.equal(v.competences.find(c=>c.code===skill).niveau,3);
  body=await challenge();v=await api('brevet/skills/answer',tokens[2],body);assert.equal(v.competences.find(c=>c.code===skill).niveau,4);
  assert.equal((await api('brevet/skills/challenge?skill='+skill,tokens[2])).question,null);
 }
 assert.equal((await api('livret',tokens[2])).competences.filter(c=>c.niveau===4).length,3);
 console.log('R11_SKILLS_OK : migration sans perte, 3 compétences, réponses signées, deux confirmations consécutives à 100 %, échec interrompt la série');

// R12 — actual server-owned expedition attempts, with strictly separated formative results.
const games12=['signes','pythagore','thales','decimaux','fractions','scratch'];
const before12=JSON.stringify(db.prepare('SELECT * FROM validations ORDER BY id').all()),evidence12=db.prepare('SELECT COUNT(*) AS n FROM rpm_competence_evidence').get().n;
function route12(q){const queue=[[q.start,[]]],seen=new Set([q.start.join(',')]);for(let i=0;i<queue.length;i++){const [[x,y],path]=queue[i];if(x===q.goal[0]&&y===q.goal[1])return path;for(const [cmd,dx,dy] of [['R',1,0],['L',-1,0],['D',0,1],['U',0,-1]]){const a=x+dx,b=y+dy,k=a+','+b;if(a<0||a>4||b<0||b>4||seen.has(k)||q.walls.some(p=>p[0]===a&&p[1]===b))continue;seen.add(k);queue.push([[a,b],[...path,cmd]]);}}throw Error('No route');}
for(const jeu of games12){
 let v=await api('expeditions/state?jeu='+jeu,tokens[0]);assert.equal(v.status,200);assert.equal(v.state,null);
 const payload=extra=>({jeu,scope:v.scope,revision:v.revision,attempt:v.attempt,...extra});
 assert.equal((await api('expeditions/start',tokens[1],payload({}))).status,403);
 v=await api('expeditions/start',tokens[0],payload({}));assert.equal(v.status,200);assert.equal(v.state.generated.flat().length,15);
 const original=JSON.stringify(v.state.generated),attempt=v.attempt;
 assert.deepEqual((await api('expeditions/state?jeu='+jeu,tokens[0])).state,v.state);
 assert.equal((await api('expeditions/state?jeu='+jeu,tokens[1])).state,null);
 assert.equal((await api('expeditions/answer',tokens[0],payload({stage:0,index:4,answer:0}))).status,409);
 for(let stage=0;stage<3;stage++)for(let index=0;index<5;index++){
  const q=v.state.generated[stage][index],correct=q.type==='robot'?route12(q):q.answer;
  if(stage===0&&index===0){
   const wrong=q.type==='robot'?['L']:typeof q.answer==='number'?q.answer+1:q.answer+'!';
   const invalid=payload({stage,index,answer:wrong,good:true,state:{earned:true}});
   const r=await api('expeditions/answer',tokens[0],invalid);assert.equal(r.status,200);assert.equal(r.good,false);assert.equal(r.state.first['0:0'],false);
   assert.equal((await api('expeditions/answer',tokens[0],invalid)).status,409);v=r;
  }
  const b=payload({stage,index,answer:correct});const r=await api('expeditions/answer',tokens[0],b);assert.equal(r.status,200);assert.equal(r.good,true);assert.equal((await api('expeditions/answer',tokens[0],b)).status,409);v=r;
 }
 assert.equal(v.state.done.length,3);assert.equal(v.state.earned,true);
 let report=(await api('formative/bilans',tokens[0])).games.find(g=>g.game===jeu);assert.equal(report.attempts[0].score,18.67);assert.equal(report.verified,false);
 v=await api('expeditions/restart',tokens[0],payload({}));assert.equal(v.status,200);assert.notEqual(v.attempt,attempt);assert.notEqual(JSON.stringify(v.state.generated),original);assert.equal(v.state.earned,true);assert.equal(v.state.history[0].first['0:0'],false);assert.deepEqual(v.state.passed,[]);
 report=(await api('formative/bilans',tokens[0])).games.find(g=>g.game===jeu);assert.equal(report.attempts.length,2);assert.equal(report.attempts[0].score,18.67);assert.equal(report.attempts[1].score,null);
 assert.equal((await api('expeditions/answer',tokens[0],payload({attempt,stage:0,index:0,answer:1}))).status,409);
}
assert.equal(JSON.stringify(db.prepare('SELECT * FROM validations ORDER BY id').all()),before12);
assert.equal(db.prepare('SELECT COUNT(*) AS n FROM rpm_competence_evidence').get().n,evidence12);
console.log('R12_EXPEDITIONS_OK : 90 réponses réelles, six comptes de progression isolés, reprise, archivage, rejeu, révisions et aucune preuve formative');

const scope12=(await api('expeditions/state?jeu=scratch',tokens[0])).scope;
assert.equal((await api('expeditions/defi?jeu=scratch&scope='+scope12,tokens[0])).status,503);
const oldEv12=JSON.stringify(db.prepare('SELECT rowid,* FROM rpm_competence_evidence ORDER BY rowid').all()),oldSteps12=JSON.stringify(db.prepare('SELECT * FROM rpm_competence_steps ORDER BY eleve_id,jeu,question_code').all());
db.exec('BEGIN');db.exec(await readFile('migrations/008-rpm-expeditions.sql','utf8'));db.exec('COMMIT');
assert.equal(JSON.stringify(db.prepare('SELECT rowid,* FROM rpm_competence_evidence ORDER BY rowid').all()),oldEv12);
assert.equal(JSON.stringify(db.prepare('SELECT * FROM rpm_competence_steps ORDER BY eleve_id,jeu,question_code').all()),oldSteps12);
assert.deepEqual(db.prepare('PRAGMA foreign_key_check').all(),[]);
db.prepare('INSERT INTO eleves VALUES(4,1,?,1)').run('E04');
db.prepare('INSERT INTO comptes VALUES(4,4,?,0)').run('test');
const newToken12='e'.repeat(64);db.prepare('INSERT INTO sessions VALUES(?,4,?)').run(await hash(newToken12),'2999-01-01T00:00:00.000Z');
function correct12(q){return q.fields.map(f=>f.route?'H'+'D'.repeat(q.grid.goal[0]-q.grid.start[0])+'B':String(Array.isArray(f.answer)?f.answer[0]:f.answer));}
let count12=0;
for(const jeu of games12){
 const prompts=new Set();
 for(let n=0;n<128;n++){
  const q=arcadeSkillQuestion(jeu,n),answers=correct12(q);assert.ok(!prompts.has(q.text));prompts.add(q.text);assert.deepEqual(arcadeSkillById(q.id),q);assert.equal(q.confirmation,n>=64);
  assert.ok(q.fields.every((f,i)=>arcadeSkillCorrect(q,f,answers[i])));
  const v=[...q.text.matchAll(/-?\d+/g)].map(m=>Number(m[0]));
  if(jeu==='signes')assert.equal(q.fields[1].answer,v[0]*v[1]-v[2]);
  if(jeu==='pythagore')assert.equal(q.fields[0].answer,v[2]**2);
  if(jeu==='thales')assert.equal(q.fields[0].answer,v[0]*v[3]);
  if(jeu==='decimaux')assert.equal(q.fields[4].answer,1000*v[0]+v[1]);
  if(jeu==='fractions'){const [a,b,c,d]=v;assert.equal(q.fields[2].answer*b*d,q.fields[3].answer*(a*d+b*c));}
  if(jeu==='scratch'){assert.equal(q.fields[0].answer,q.grid.goal[0]-q.grid.start[0]+2);assert.equal(arcadeSkillCorrect(q,q.fields[1],'D'.repeat(q.grid.goal[0]-q.grid.start[0])),false);}
  count12++;
 }
 const scope=(await api('expeditions/state?jeu='+jeu,newToken12)).scope,query='expeditions/defi?jeu='+jeu+'&scope='+scope;
 assert.equal((await api(query,tokens[0])).status,403);
 const q=(await api(query,newToken12)).question;assert.ok(q);assert.ok(!JSON.stringify(q).includes('"answer"'));
 const body={jeu,scope,id:q.id,ticket:q.ticket,answer:correct12(arcadeSkillById(q.id))};
 assert.equal((await api('expeditions/reponse',newToken12,{...body,ticket:'bad'})).status,403);
 const reply=await api('expeditions/reponse',newToken12,body);assert.equal(reply.status,200);assert.equal(reply.correct,true);
 assert.equal((await api('expeditions/reponse',newToken12,body)).status,409);
}
const scopeScratch=(await api('expeditions/state?jeu=scratch',newToken12)).scope;
const nextScratch=async()=>{const q=(await api('expeditions/defi?jeu=scratch&scope='+scopeScratch,newToken12)).question;return {jeu:'scratch',scope:scopeScratch,id:q.id,ticket:q.ticket,answer:correct12(arcadeSkillById(q.id))};};
for(let i=0;i<4;i++){const result=await api('expeditions/reponse',newToken12,await nextScratch());assert.equal(result.correct,true);if(i===3)assert.equal(result.competences.find(c=>c.code==='CH').niveau,3);}
let v12=await api('expeditions/reponse',newToken12,await nextScratch());assert.equal(v12.competences.find(c=>c.code==='CH').niveau,3);assert.equal(v12.competences.find(c=>c.code==='CH').confirmations,1);
let wrong12=await nextScratch();wrong12.answer[1]='DD';v12=await api('expeditions/reponse',newToken12,wrong12);assert.equal(v12.correct,false);assert.equal(v12.competences.find(c=>c.code==='CH').confirmations,0);
v12=await api('expeditions/reponse',newToken12,await nextScratch());assert.equal(v12.competences.find(c=>c.code==='CH').niveau,3);
v12=await api('expeditions/reponse',newToken12,await nextScratch());assert.equal(v12.competences.find(c=>c.code==='CH').niveau,4);
assert.equal(count12,768);console.log('R12_SKILLS_OK : 768 défis, six jeux, migration sans perte, tickets et niveau 4 après deux confirmations consécutives');

// R13: signed adventure runes and separate structured competence challenges.
const oldDelta13=await api('delta/state',tokens[0]),scope13=oldDelta13.scope;
const ev13=db.prepare('SELECT COUNT(*) AS n FROM rpm_competence_evidence').get().n;
let runeCount13=0;
for(let world=0;world<6;world++)for(let level=0;level<3;level++)for(let gate=0;gate<4;gate++)for(let index=0;index<(world===5?4:2);index++)for(let n=0;n<40;n++){
 const op=['+','−','×','÷'][(n+gate+index)%4],seed=n+8193*index+97*gate,q=deltaRuneQuestion(world,level,gate,index,op,seed);
 const expr=q.label.replaceAll('−','-').replaceAll('×','*').replaceAll('÷','/');
 assert.ok(/^[\d ()+*/-]+$/.test(expr));assert.ok(Function('return ('+expr+')')()===q.v);
 assert.ok(q.choices.includes(q.v));assert.equal(new Set(q.choices).size,q.choices.length);assert.equal(deltaRuneKey(q),deltaRuneKey(deltaRuneQuestion(world,level,gate,index,op,seed)));runeCount13++;
}
assert.equal(runeCount13,6720);
for(let world=0;world<6;world++){
 const params={scope:scope13,world,level:2,gate:3,index:1,operation:'×',history:[]};
 const issue=await api('delta/rune',tokens[0],params);assert.equal(issue.status,200);const q=issue.question;
 const body={scope:scope13,...q.r13,answer:q.v};
 assert.equal((await api('delta/rune-answer',tokens[0],{...body,seed:(body.seed+1)>>>0})).status,403);
 assert.equal((await api('delta/rune-answer',tokens[0],{...body,world:(world+1)%6})).status,403);
 const other=await api('delta/state',tokens[1]);assert.equal((await api('delta/rune-answer',tokens[1],{...body,scope:other.scope})).status,403);
 const wrong=await api('delta/rune-answer',tokens[0],{...body,answer:q.choices.find(x=>x!==q.v),good:true});assert.equal(wrong.good,false);assert.equal(wrong.formative,true);
 const good=await api('delta/rune-answer',tokens[0],body);assert.equal(good.good,true);assert.equal(good.expected,q.v);
}
assert.equal((await api('delta/rune',tokens[2],{scope:scope13,world:0,level:0,gate:0,index:0})).status,403);
assert.deepEqual((await api('delta/state',tokens[0])).progress,oldDelta13.progress);
assert.equal(db.prepare('SELECT COUNT(*) AS n FROM rpm_competence_evidence').get().n,ev13);
assert.equal((await api('delta/defi?world=0&scope='+scope13,tokens[0])).status,503);
const oldEv13=JSON.stringify(db.prepare('SELECT rowid,* FROM rpm_competence_evidence ORDER BY rowid').all()),oldSteps13=JSON.stringify(db.prepare('SELECT * FROM rpm_competence_steps ORDER BY eleve_id,jeu,question_code').all());
db.exec('BEGIN');db.exec(await readFile('migrations/009-rpm-delta.sql','utf8'));db.exec('COMMIT');
assert.equal(JSON.stringify(db.prepare('SELECT rowid,* FROM rpm_competence_evidence ORDER BY rowid').all()),oldEv13);
assert.equal(JSON.stringify(db.prepare('SELECT * FROM rpm_competence_steps ORDER BY eleve_id,jeu,question_code').all()),oldSteps13);
assert.deepEqual(db.prepare('PRAGMA foreign_key_check').all(),[]);
db.prepare('INSERT INTO eleves VALUES(5,1,?,1)').run('E05');
db.prepare('INSERT INTO comptes VALUES(5,5,?,0)').run('test');
const token13='f'.repeat(64);db.prepare('INSERT INTO sessions VALUES(?,5,?)').run(await hash(token13),'2999-01-01T00:00:00.000Z');
const freshScope13=(await api('delta/state',token13)).scope;
const correct13=q=>deltaSkillById(q.id).fields.map(f=>String(Array.isArray(f.answer)?f.answer[0]:f.answer));
const get13=async world=>{const r=await api('delta/defi?world='+world+'&scope='+freshScope13,token13);assert.equal(r.status,200);assert.ok(r.question&&!JSON.stringify(r.question).includes('"answer"'));return {world,scope:freshScope13,id:r.question.id,ticket:r.question.ticket,answer:correct13(r.question)};};
let skillCount13=0;
for(let world=0;world<6;world++){
 const seen=new Set();
 for(let n=0;n<128;n++){const q=deltaSkillQuestion(world,n);assert.ok(!seen.has(q.text));seen.add(q.text);assert.deepEqual(deltaSkillById(q.id),q);assert.equal(q.confirmation,n>=64);assert.ok(q.fields.every(f=>f.answer!==undefined));skillCount13++;}
}
assert.equal(skillCount13,768);
assert.equal((await api('delta/defi?world=0&scope='+freshScope13,tokens[0])).status,403);
let res13;
for(let i=0;i<5;i++){const body=await get13(i);assert.equal((await api('delta/defi-answer',token13,{...body,ticket:'bad'})).status,403);res13=await api('delta/defi-answer',token13,body);assert.equal(res13.status,200);assert.equal(res13.correct,true);assert.equal((await api('delta/defi-answer',token13,body)).status,409);}
assert.equal(res13.competences.find(c=>c.code==='CA').niveau,3);
res13=await api('delta/defi-answer',token13,await get13(5));assert.equal(res13.competences.find(c=>c.code==='CA').confirmations,1);
const wrong13=await get13(5);wrong13.answer[0]='incorrect';res13=await api('delta/defi-answer',token13,wrong13);assert.equal(res13.correct,false);assert.equal(res13.competences.find(c=>c.code==='CA').confirmations,0);
res13=await api('delta/defi-answer',token13,await get13(4));assert.equal(res13.competences.find(c=>c.code==='CA').niveau,3);
res13=await api('delta/defi-answer',token13,await get13(3));assert.equal(res13.competences.find(c=>c.code==='CA').niveau,4);
assert.equal(db.prepare("SELECT COUNT(*) AS n FROM rpm_competence_steps WHERE eleve_id=5 AND jeu='delta-competences'").get().n,9);
assert.deepEqual((await api('delta/state',tokens[0])).progress,oldDelta13.progress);
console.log('R13_DELTA_OK : 6720 runes, 768 défis, signatures, sauvegardes préservées, détails et deux confirmations');

// R14 — read-only teacher history, exact class scope and formative / assessment distinction.
const snap14=JSON.stringify(db.prepare('SELECT * FROM validations ORDER BY id').all()),evidence14=db.prepare('SELECT COUNT(*) AS n FROM rpm_competence_evidence').get().n;
assert.equal((await api('admin/historique?classe=1',tokens[0])).status,401);
assert.equal((await api('admin/historique?classe=0',admin,undefined,true)).status,400);
assert.equal((await api('admin/historique?classe=999',admin,undefined,true)).status,404);
const class14=await api('admin/historique?classe=1',admin,undefined,true);
assert.equal(class14.status,200);assert.equal(class14.classe,'4 Sand');assert.deepEqual(class14.eleves.map(e=>e.identifiant),['E01','E02','E04','E05']);
const pupil14=class14.eleves.find(e=>e.identifiant==='E01');
assert.equal(pupil14.competences.length,6);assert.ok(pupil14.jeux.some(g=>g.game==='pyramides'&&g.attempts.some(a=>a.score===19)));
for(const id of ['signes','pythagore','thales','decimaux','fractions','scratch'])assert.ok(pupil14.jeux.some(g=>g.game===id&&g.attempts.some(a=>a.score===18.67)&&g.source==='serveur-formatif'));
assert.ok(pupil14.jeux.some(g=>g.game==='delta'&&g.source==='jeu-formatif'));
const d14=class14.eleves.find(e=>e.identifiant==='E05');assert.equal(d14.competences.find(c=>c.code==='CA').niveau,4);assert.ok(d14.notions.some(n=>n.id==='priorites'||n.id==='relatifs-add'));
const third14=await api('admin/historique?classe=2',admin,undefined,true);
assert.deepEqual(third14.eleves.map(e=>e.identifiant),['E03']);assert.ok(third14.eleves[0].notes.some(n=>n.jeu==='brevet-verifie'&&n.score===20&&n.source==='evaluation-serveur'));assert.ok(third14.eleves[0].jeux.some(g=>g.game==='dnb'&&g.original.score===19&&g.source==='jeu-formatif'));
for(const data of [class14,third14])for(const key of ['mot_de_passe_hash','token_hash','sauvegarde_json','details_json','generated','reponse_eleve','ticket'])assert.ok(!JSON.stringify(data).includes('"'+key+'"'));
assert.equal(JSON.stringify(db.prepare('SELECT * FROM validations ORDER BY id').all()),snap14);assert.equal(db.prepare('SELECT COUNT(*) AS n FROM rpm_competence_evidence').get().n,evidence14);
console.log('R14_TEACHER_OK : deux classes, historique des notes, six expéditions, remédiations, isolation et aucune modification');


// Read-only detailed ledger: the 22 codes do not inherit family mastery.
const d15=await api('livret/detaille',token13);
assert.equal(d15.status,200);assert.equal(d15.indicatif,true);
assert.equal(d15.sous_competences.length,22);
assert.equal(new Set(d15.sous_competences.map(s=>s.code)).size,22);
const ca15=d15.sous_competences.find(s=>s.code==='CA1');
assert.equal(ca15.niveau,4);assert.equal(ca15.observations,9);assert.equal(ca15.reussies,8);
assert.equal(d15.sous_competences.find(s=>s.code==='CA3').niveau,0);
assert.equal(d15.sous_competences.find(s=>s.code==='RA3').observations,0);
const studentView=rows=>rows.map(({version_observation,justification,...s})=>s);
assert.deepEqual(d15.sous_competences,studentView(d14.livret_detaille.sous_competences));
const scratch15=await api('livret/detaille',newToken12);
assert.equal(scratch15.sous_competences.find(s=>s.code==='CH4').niveau,4);
assert.equal(scratch15.sous_competences.find(s=>s.code==='CH3').niveau,0);
assert.equal(scratch15.sous_competences.find(s=>s.code==='CA1').observations,2);
assert.equal((await api('livret/detaille','0'.repeat(64))).status,401);
assert.equal((await api('admin/historique?classe=1',token13)).status,401);
for(const data of [d15,scratch15])for(const key of ['mot_de_passe_hash','token_hash','details_json','question_code','answer','ticket'])assert.ok(!JSON.stringify(data).includes('"'+key+'"'));
assert.equal(JSON.stringify(db.prepare('SELECT * FROM validations ORDER BY id').all()),snap14);
assert.equal(db.prepare('SELECT COUNT(*) AS n FROM rpm_competence_evidence').get().n,evidence14);
console.log('LIVRET_DETAILLE_API_OK : 22 items, deux élèves indépendants, vues professeur/élève identiques, aucun niveau hérité, aucune écriture');


assert.equal((await api('livret/defi?item=CA2',token13)).status,503);
const manual16=await api('livret/defi?item=RA2',token13);
assert.equal(manual16.status,200);assert.equal(manual16.manual.criteria.length,3);
const migration16=await readFile('migrations/010-rpm-items.sql','utf8');db.exec(migration16);db.exec(migration16);
assert.deepEqual(db.prepare('PRAGMA foreign_key_check').all(),[]);
const ask16=async()=>{const r=await api('livret/defi?item=CA2',token13);assert.equal(r.status,200);assert.ok(r.question);assert.ok(!JSON.stringify(r.question).includes('"answer"'));const q=itemById(r.question.id);return {item:q.code,id:q.id,ticket:r.question.ticket,answer:q.fields.map(f=>String(Array.isArray(f.answer)?f.answer[0]:f.answer))};};
assert.equal((await api('livret/defi?item=ZZ9',token13)).status,400);
assert.equal((await api('livret/defi?item=CA2','0'.repeat(64))).status,401);
let body16=await ask16();
assert.equal((await api('livret/reponse',token13,{...body16,ticket:'bad'})).status,403);
assert.equal((await api('livret/reponse',tokens[0],body16)).status,403);
assert.equal((await api('livret/reponse',token13,{...body16,item:'CA1'})).status,400);
let seen16=new Set(),out16;
for(let i=0;i<7;i++){
 const b=i===0?body16:await ask16();assert.ok(!seen16.has(b.id));seen16.add(b.id);
 assert.equal(itemById(b.id).confirmation,i>=5);
 out16=await api('livret/reponse',token13,b);assert.equal(out16.status,200);assert.equal(out16.correct,true);
 if(i===4)assert.equal(out16.livret.sous_competences.find(s=>s.code==='CA2').niveau,3);
 if(i<6)assert.equal((await api('livret/reponse',token13,b)).status,409);
}
assert.equal(out16.livret.sous_competences.find(s=>s.code==='CA2').niveau,4);
assert.equal(out16.livret.sous_competences.find(s=>s.code==='CA1').observations,9);
assert.equal((await api('livret/defi?item=CA2',token13)).mastered,true);
assert.equal((await api('livret/detaille',tokens[0])).sous_competences.find(s=>s.code==='CA2').observations,0);
const teach16=await api('admin/historique?classe=1',admin,undefined,true);
assert.deepEqual(studentView(teach16.eleves.find(e=>e.identifiant==='E05').livret_detaille.sous_competences),out16.livret.sous_competences);
assert.equal(JSON.stringify(db.prepare('SELECT * FROM validations ORDER BY id').all()),snap14);
assert.equal(db.prepare('SELECT COUNT(*) AS n FROM rpm_competence_evidence').get().n,evidence14);
assert.equal(db.prepare('SELECT COUNT(*) AS n FROM rpm_item_evidence').get().n,7);
console.log('DEFIS_ITEMS_API_OK : sept défis, deux confirmations, tickets, isolation, migration idempotente et vues concordantes');


const decision={classe:1,identifiant:'E05',item:'RA2',niveau:3,version:0,justification:'Recherche collective observée en classe.'};
assert.equal((await api('admin/items/validation',admin,decision,true)).status,503);
const migration17=await readFile('migrations/011-rpm-items-professeur.sql','utf8');db.exec(migration17);db.exec(migration17);
assert.equal((await api('admin/items/validation',token13,decision)).status,401);
assert.equal((await api('admin/items/validation',admin,{...decision,classe:2},true)).status,404);
assert.equal((await api('admin/items/validation',admin,{...decision,item:'ZZ9'},true)).status,400);
assert.equal((await api('admin/items/validation',admin,{...decision,niveau:5},true)).status,400);
assert.equal((await api('admin/items/validation',admin,{...decision,justification:' '},true)).status,400);
assert.equal((await api('admin/items/validation',admin,decision,true)).status,200);
assert.equal((await api('admin/items/validation',admin,decision,true)).status,409);
const item17=async(token,code)=>(await api('livret/detaille',token)).sous_competences.find(s=>s.code===code);
let manual17=await item17(token13,'RA2');
assert.equal(manual17.niveau_automatique,0);assert.equal(manual17.niveau_professeur,3);assert.equal(manual17.niveau_affiche,3);assert.equal(manual17.source_niveau,'professeur');assert.ok(!Object.hasOwn(manual17,'justification'));assert.ok(!Object.hasOwn(manual17,'version_observation'));
assert.equal((await item17(tokens[0],'RA2')).niveau_professeur,null);
const journal17=()=>api('admin/items/validation?classe=1&identifiant=E05&item=RA2',admin,undefined,true);
const first17=(await journal17()).events[0];assert.equal(first17.justification,decision.justification);
assert.equal((await api('admin/items/validation',admin,{...decision,niveau:4,version:first17.id,justification:'Nouvelle investigation réussie.'},true)).status,200);
assert.equal((await item17(token13,'RA2')).niveau_affiche,4);
const second17=(await journal17()).events[0];
assert.equal((await api('admin/items/validation',admin,{...decision,niveau:null,version:second17.id,justification:'Réévaluation à prévoir.'},true)).status,200);
assert.equal((await item17(token13,'RA2')).niveau_affiche,0);
assert.deepEqual((await journal17()).events.map(e=>e.niveau),[null,4,3]);
const caDecision={...decision,item:'CA2',niveau:2,justification:'Contrôle écrit à consolider.'};
assert.equal((await api('admin/items/validation',admin,caDecision,true)).status,200);
const ca17=await item17(token13,'CA2');
assert.equal(ca17.niveau_automatique,4);assert.equal(ca17.niveau_professeur,2);assert.equal(ca17.niveau_affiche,2);assert.equal(ca17.observations,7);
const teach17=await api('admin/historique?classe=1',admin,undefined,true);
const student17=await api('livret/detaille',token13);
assert.deepEqual(studentView(teach17.eleves.find(e=>e.identifiant==='E05').livret_detaille.sous_competences),student17.sous_competences);
assert.equal(db.prepare('SELECT COUNT(*) AS n FROM rpm_item_teacher').get().n,4);
assert.equal(db.prepare('SELECT COUNT(*) AS n FROM rpm_item_evidence').get().n,7);
assert.equal(JSON.stringify(db.prepare('SELECT * FROM validations ORDER BY id').all()),snap14);
assert.equal(db.prepare('SELECT COUNT(*) AS n FROM rpm_competence_evidence').get().n,evidence14);
assert.deepEqual(db.prepare('PRAGMA foreign_key_check').all(),[]);
console.log('P05_PROFESSEUR_OK : attribution, correction, retrait, journal, niveau automatique conservé, isolation et conflit de version');


// P07 — synthetic video IDs are fixtures, not a verified public inventory.
const capsule18={action:'approve',item:'CA2',url:'https://youtu.be/TEST0000001',title:'Capsule fictive de test',confirmed:true};
assert.equal((await api('admin/capsules',admin,undefined,true)).available,false);
assert.equal((await api('livret/capsules?item=CA2',token13)).available,false);
assert.equal((await api('admin/capsules',admin,capsule18,true)).status,503);
const migration18=await readFile('migrations/012-rpm-capsules.sql','utf8');db.exec(migration18);db.exec(migration18);
assert.equal((await api('admin/capsules',admin,undefined,true)).items.length,22);
assert.equal((await api('admin/capsules',token13,capsule18)).status,401);
assert.equal((await api('livret/capsules?item=CA2','0'.repeat(64))).status,401);
assert.equal((await api('livret/capsules?item=ZZ9',token13)).status,400);
for(const url of ['https://youtube.com.evil.example/watch?v=TEST0000001','http://youtu.be/TEST0000001','https://user@youtu.be/TEST0000001','https://youtube.com/watch?v=TEST0000001&v=TEST0000002','javascript:alert(1)']){
 assert.equal((await api('admin/capsules',admin,{...capsule18,url},true)).status,400);
}
assert.equal((await api('admin/capsules',admin,{...capsule18,confirmed:false},true)).status,400);
assert.equal((await api('admin/capsules',admin,capsule18,true)).status,200);
assert.equal((await api('admin/capsules',admin,{...capsule18,item:'RA3'},true)).status,200);
const videos18=await api('livret/capsules?item=CA2',token13);
assert.equal(videos18.videos.length,1);assert.equal(videos18.videos[0].url,'https://www.youtube.com/watch?v=TEST0000001');
assert.deepEqual((await api('livret/capsules?item=CA1',token13)).videos,[]);
assert.deepEqual((await api('livret/capsules?item=CA2',tokens[0])).videos,videos18.videos);
assert.equal((await api('admin/capsules',admin,{...capsule18,action:'remove'},true)).status,200);
assert.deepEqual((await api('livret/capsules?item=CA2',token13)).videos,[]);
assert.equal((await api('livret/capsules?item=RA3',token13)).videos.length,1);
assert.equal((await api('admin/capsules',admin,capsule18,true)).status,200);
assert.equal((await api('livret/capsules?item=CA2',token13)).videos.length,1);
assert.equal(db.prepare('SELECT COUNT(*) AS n FROM rpm_item_video').get().n,2);
assert.equal(db.prepare('SELECT COUNT(*) AS n FROM rpm_item_teacher').get().n,4);
assert.equal(db.prepare('SELECT COUNT(*) AS n FROM rpm_item_evidence').get().n,7);
assert.equal(JSON.stringify(db.prepare('SELECT * FROM validations ORDER BY id').all()),snap14);
console.log('P07_CAPSULES_OK : 22 items, approbation, retrait, réactivation, liens sûrs, filtrage et aucun impact sur les compétences');
