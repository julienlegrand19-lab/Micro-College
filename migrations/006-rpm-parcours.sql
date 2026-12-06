-- V79: progression formative privée, distincte des validations.
CREATE TABLE IF NOT EXISTS rpm_remediation_paths (
 eleve_id INTEGER NOT NULL REFERENCES eleves(id) ON DELETE CASCADE,
 notion TEXT NOT NULL,
 etat_json TEXT NOT NULL CHECK(json_valid(etat_json) AND json_type(etat_json)='object'),
 revision INTEGER NOT NULL DEFAULT 1 CHECK(revision>=1),
 date_modification TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 PRIMARY KEY(eleve_id,notion)
);
