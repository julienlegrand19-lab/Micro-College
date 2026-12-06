# V72 — inventaire des vidéos existantes

Chaîne indiquée : Les objectifs du Professeur Legrand.
Adresse historique conservée : https://www.youtube.com/@julienlegrand8847/videos

État du 6 décembre 2026 : page inaccessible par l'outil de consultation ; recherche publique et historique des échanges sans URL individuelle exploitable. L'existence et le contenu des vidéos individuelles ne sont donc pas confirmés. Zéro association vérifiée ne signifie pas zéro vidéo publiée.

## Procédure de rapprochement
1. Obtenir la liste de liens et titres depuis la page Vidéos ou l'espace YouTube Studio du professeur. Une liste copiée en texte suffit.
2. Examiner chaque vidéo et ses objectifs ; ne pas se contenter du titre ni attribuer des notions par similarité automatique.
3. Vérifier l'appartenance à la chaîne, l'accessibilité aux élèves et la pertinence pédagogique.
4. Ajouter dans remediation/videos.mjs une entrée avec id YouTube exact, titre réel, tableau d'identifiants de notions, checkedAt, source youtube-watch et approved true. Le contrôle de format ne remplace pas la vérification humaine.
5. Exécuter node tests/remediation.mjs. Les liens externes apparaissent uniquement pour les associations approuvées, sans chargement automatique de YouTube.

Ne pas produire de vidéos avant validation d'Astréon. L'inventaire de production reste provisoire tant que la liste existante n'a pas été récupérée. Les 117 notions restent accessibles sous forme de révision guidée, sans note ni transmission.

## Point de reprise déclaré par le professeur — 6 décembre 2026

Le document `progression6èmeavecAutomatismes.pdf` (édition du 27 juin 2025) situe le dernier objectif déclaré réalisé dans « Les fractions 2 », objectif 10 (p. 4). Le prochain chapitre dans l'ordre du PDF est « Les solides et volume » (p. 5, chapitre replié). Les chapitres précédents sont à inventorier, non à reproduire automatiquement. Les automatismes et objectifs individuels antérieurs restent à vérifier. Les liens ne sont pas connus. Le fichier `docs/suivi-capsules-6e.json` conserve le point de reprise et les 21 chapitres dans l'ordre du document. Ne pas déduire une liste de vidéos de ce PDF seul.
