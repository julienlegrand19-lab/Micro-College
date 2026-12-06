-- Vérifier PRAGMA table_info(validations) et competences avant application D1.
CREATE TABLE IF NOT EXISTS validations (
 id INTEGER PRIMARY KEY AUTOINCREMENT, eleve_id INTEGER NOT NULL REFERENCES eleves(id),
 competence_id INTEGER NOT NULL REFERENCES competences(id),
 niveau INTEGER NOT NULL DEFAULT 0 CHECK(niveau BETWEEN 0 AND 4),
 nombre_exercices INTEGER DEFAULT 0,date_modification TEXT DEFAULT CURRENT_TIMESTAMP,
 UNIQUE(eleve_id,competence_id)
);
CREATE TABLE IF NOT EXISTS rpm_competence_evidence (
 eleve_id INTEGER NOT NULL REFERENCES eleves(id),
 jeu TEXT NOT NULL CHECK(jeu IN ('pyramides','alchimiste','signes','pythagore','thales')),
 question_code TEXT NOT NULL,competence_id INTEGER NOT NULL REFERENCES competences(id),
 correcte INTEGER NOT NULL CHECK(correcte IN (0,1)),nature TEXT NOT NULL CHECK(nature IN ('constructed','recognition')),
 date_creation TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,PRIMARY KEY(eleve_id,jeu,question_code)
);
CREATE INDEX IF NOT EXISTS rpm_competence_evidence_skill ON rpm_competence_evidence(eleve_id,competence_id);
