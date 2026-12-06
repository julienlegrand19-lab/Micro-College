import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {readFile} from 'node:fs/promises';
const source=await readFile('_worker.js','utf8');
const {default:worker}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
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
async function api(path,token=tokens[0],body,teacher=false){const res=await worker.fetch(new Request('https://test.local/api/college/'+path,{method:body===undefined?'GET':'POST',headers:{Cookie:(teacher?'college_admin=':'college_eleve=')+token,Origin:'https://test.local','Content-Type':'application/json'},...(body===undefined?{}:{body:JSON.stringify(body)})}),env);return {status:res.status,...await res.json()};}
let v=await api('competences');assert.equal(v.status,200);assert.equal(v.jeux.length,5);assert.ok(v.competences.every(c=>c.niveau===0));assert.equal((await api('competences',tokens[2])).status,403);
let q=await api('competences/defi?jeu=signes');assert.equal(q.status,200);assert.ok(!Object.hasOwn(q.question,'answer'));
for(const [id,answer] of [['sig-ca1','54'],['sig-ca2','-9'],['sig-ca3','-30'],['sig-ca4','-12']]){
 v=await api('competences/reponse',tokens[0],{jeu:'signes',id,answer,eleve_id:2,niveau:4});assert.equal(v.status,200);assert.equal(v.correct,true);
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
const other=await api('competences',tokens[1]);assert.ok(other.competences.every(c=>c.niveau===0));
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
const audit=await import('data:text/javascript;base64,'+Buffer.from(source+'\nexport {FOURTH_BANK,FOURTH_NOTIONS,fourthPublic,fourthReview};').toString('base64'));
const {topicMap}=await import('../remediation/catalogue.mjs');let mapped=0,steps=0;
for(const bank of Object.values(audit.FOURTH_BANK))for(const item of bank){mapped++;assert.ok(topicMap[item.notion]);const pub=audit.fourthPublic(item);assert.ok(!JSON.stringify(pub).includes('"answer"'));assert.equal(pub.notion,item.notion);if(item.fields){for(const [i,f] of item.fields.entries()){steps++;assert.ok(topicMap[f.notion]);const detail=item.fields.map((_,j)=>i!==j);assert.deepEqual(audit.fourthReview(item,detail,false),[f.notion]);}}else assert.deepEqual(audit.fourthReview(item,null,false),[item.notion]);assert.deepEqual(audit.fourthReview(item,null,true),[]);}
assert.equal(mapped,71);assert.equal(mapped,Object.keys(audit.FOURTH_NOTIONS).length);
// Fresh observation on fictional pupil: wrong square with otherwise correct proof.
db.prepare("DELETE FROM rpm_competence_evidence WHERE eleve_id=2 AND question_code='v632-ra-1'").run();
const v65=await api('competences/reponse',tokens[1],{jeu:'pythagore',id:'v632-ra-1',answer:['A','BC^2=AB^2+AC^2','224','15']});
assert.equal(v65.status,200);assert.deepEqual(v65.details,[true,true,false,true]);assert.deepEqual(v65.remediation,['carres']);assert.ok(v65.notions.some(n=>n.id==='pythagore'&&n.observations>0));assert.ok(v65.notions.every(n=>n.reussies<=n.observations));
console.log('V65_NOTIONS_OK : '+mapped+' défis, '+steps+' étapes, liens ciblés et notation ^2 acceptée');
const teacher=await api('admin/competences?classe=1',admin,undefined,true);assert.equal(teacher.status,200);assert.equal(teacher.eleves.length,12);assert.equal((await api('admin/competences?classe=1',tokens[0])).status,401);
console.log('COMPETENCES_4E_SQLITE_OK : migration idempotente, réponses serveur, isolation, non-double-comptage, niveaux, priorités et tableau professeur');
