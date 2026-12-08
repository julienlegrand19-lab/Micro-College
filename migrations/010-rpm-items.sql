-- Isolated item evidence. Existing family observations and validations are untouched.
CREATE TABLE IF NOT EXISTS rpm_item_evidence (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 eleve_id INTEGER NOT NULL REFERENCES eleves(id),
 item_code TEXT NOT NULL CHECK(item_code IN ('CH1','CH3','CH4','MO1','MO2','MO3','MO4','RE1','RE2','RE3','RE4','RA1','RA3','RA4','CA1','CA2','CA3','CO1','CO3')),
 question_code TEXT NOT NULL,
 correcte INTEGER NOT NULL CHECK(correcte IN (0,1)),
 date_creation TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 UNIQUE(eleve_id,question_code)
);
CREATE INDEX IF NOT EXISTS rpm_item_evidence_student ON rpm_item_evidence(eleve_id,item_code,id);
