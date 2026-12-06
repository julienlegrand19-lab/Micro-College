-- V69 : additive, idempotente. Appliquer avant le futur déploiement.
-- Aucun texte de réponse, seulement le résultat de chaque étape.
CREATE TABLE IF NOT EXISTS rpm_competence_steps (
 eleve_id INTEGER NOT NULL,
 jeu TEXT NOT NULL,
 question_code TEXT NOT NULL,
 details_json TEXT NOT NULL CHECK(json_valid(details_json) AND json_type(details_json)='array'),
 PRIMARY KEY(eleve_id,jeu,question_code),
 FOREIGN KEY(eleve_id,jeu,question_code)
 REFERENCES rpm_competence_evidence(eleve_id,jeu,question_code) ON DELETE CASCADE
);
