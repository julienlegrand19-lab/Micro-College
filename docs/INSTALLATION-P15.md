# Candidat P15 — installation contrôlée

Le site officiel n'est pas modifié. La production est déclarée migrée 004–012 par Julien : ne rejouer aucun SQL. Conserver les bindings et secrets existants, sans les exporter dans le paquet. Sauvegarder D1 et conserver le déploiement précédent avant toute publication autorisée.

Déployer uniquement le ZIP site, dont la racine contient `_worker.js`, `_routes.json`, `college.html` et `index.html`. Les tests et migrations historiques ne font pas partie du ZIP site. Vérifier le SHA-256 et l'intégrité de l'archive avant usage.

Après autorisation et sur environnement de recette isolé : vérifier santé API, connexion professeur, compte élève 3e et 4e, accès libre sans compte, sauvegarde/rejeu, livret 22 items, capsules approuvées et remédiation. Les tests simulés ne prouvent pas la disponibilité de D1 réelle. En cas d'incident, restaurer le déploiement précédent sans modifier les données.

Les 43 capsules sont des candidats et non des contenus approuvés. Trois items requièrent une observation humaine. L'audit graphique et pédagogique exhaustif reste à réaliser.
