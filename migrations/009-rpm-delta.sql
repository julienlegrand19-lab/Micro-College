-- R13: élargir la liste des jeux de preuve sans perdre les lignes ni leur ordre.
-- À appliquer après 008, via une migration D1 transactionnelle.
CREATE TABLE rpm_evidence_r13_new (
 eleve_id INTEGER NOT NULL REFERENCES eleves(id),
 jeu TEXT NOT NULL CHECK(jeu IN ('pyramides','alchimiste','signes','pythagore','thales','brevet-verifie','brevet-competences','expeditions-competences','delta-competences')),
 question_code TEXT NOT NULL,competence_id INTEGER NOT NULL REFERENCES competences(id),
 correcte INTEGER NOT NULL CHECK(correcte IN (0,1)),nature TEXT NOT NULL CHECK(nature IN ('constructed','recognition')),
 date_creation TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(eleve_id,jeu,question_code)
);
INSERT INTO rpm_evidence_r13_new(rowid,eleve_id,jeu,question_code,competence_id,correcte,nature,date_creation)
 SELECT rowid,eleve_id,jeu,question_code,competence_id,correcte,nature,date_creation FROM rpm_competence_evidence;
CREATE TABLE rpm_steps_r13_backup AS SELECT * FROM rpm_competence_steps;
DROP TABLE rpm_competence_steps;
DROP TABLE rpm_competence_evidence;
ALTER TABLE rpm_evidence_r13_new RENAME TO rpm_competence_evidence;
CREATE INDEX rpm_competence_evidence_skill ON rpm_competence_evidence(eleve_id,competence_id);
CREATE TABLE rpm_competence_steps (
 eleve_id INTEGER NOT NULL,jeu TEXT NOT NULL,question_code TEXT NOT NULL,
 details_json TEXT NOT NULL CHECK(json_valid(details_json) AND json_type(details_json)='array'),
 PRIMARY KEY(eleve_id,jeu,question_code),
 FOREIGN KEY(eleve_id,jeu,question_code) REFERENCES rpm_competence_evidence(eleve_id,jeu,question_code) ON DELETE CASCADE
);
INSERT INTO rpm_competence_steps SELECT eleve_id,jeu,question_code,details_json FROM rpm_steps_r13_backup;
DROP TABLE rpm_steps_r13_backup;
