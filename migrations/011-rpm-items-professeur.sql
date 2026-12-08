-- Journal append-only des observations du professeur. NULL = retrait de la décision.
CREATE TABLE IF NOT EXISTS rpm_item_teacher (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 eleve_id INTEGER NOT NULL REFERENCES eleves(id),
 item_code TEXT NOT NULL CHECK(item_code IN ('CH1','CH2','CH3','CH4','MO1','MO2','MO3','MO4','RE1','RE2','RE3','RE4','RA1','RA2','RA3','RA4','CA1','CA2','CA3','CO1','CO2','CO3')),
 niveau INTEGER CHECK(niveau BETWEEN 0 AND 4),
 justification TEXT NOT NULL CHECK(length(justification) BETWEEN 1 AND 500),
 date_creation TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS rpm_item_teacher_latest ON rpm_item_teacher(eleve_id,item_code,id DESC);
