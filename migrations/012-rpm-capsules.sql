-- P07 — association explicite et approuvée par le professeur, sans donnée élève.
CREATE TABLE IF NOT EXISTS rpm_item_video (
 item_code TEXT NOT NULL CHECK(item_code IN ('CH1','CH2','CH3','CH4','MO1','MO2','MO3','MO4','RE1','RE2','RE3','RE4','RA1','RA2','RA3','RA4','CA1','CA2','CA3','CO1','CO2','CO3')),
 video_id TEXT NOT NULL CHECK(length(video_id)=11),
 title TEXT NOT NULL CHECK(length(title) BETWEEN 1 AND 200),
 active INTEGER NOT NULL DEFAULT 1 CHECK(active IN (0,1)),
 checked_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 PRIMARY KEY(item_code,video_id)
);
