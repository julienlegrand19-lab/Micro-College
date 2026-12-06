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
assert.equal(v.jeux.find(g=>g.id==='signes').priority,0);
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
const teacher=await api('admin/competences?classe=1',admin,undefined,true);assert.equal(teacher.status,200);assert.equal(teacher.eleves.length,12);assert.equal((await api('admin/competences?classe=1',tokens[0])).status,401);
console.log('COMPETENCES_4E_SQLITE_OK : migration idempotente, réponses serveur, isolation, non-double-comptage, niveaux, priorités et tableau professeur');
