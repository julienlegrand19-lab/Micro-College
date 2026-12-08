# Installation du candidat V150 R15 — P10
Ce paquet est un candidat, pas un déploiement. Le ZIP site contient uniquement les fichiers du site et le Worker. Les SQL restent séparés.

## Avant installation
- Faire un export de sauvegarde D1, relever l'identifiant de la base et conserver le dernier déploiement Cloudflare Pages.
- Vérifier les tables, les index et les contraintes de 004 à 009 sur une copie de la base. Ne pas rejouer 007–009 aveuglément : certaines reconstruisent les tables.
- Appliquer dans l'ordre les migrations manquantes 010 (preuves par item), 011 (journal des décisions professeur), 012 (associations vidéo) sur la copie. Elles créent de nouvelles tables et index, sans réécriture des anciennes tables.
- Comparer les effectifs et les données de comptes, élèves, notes, progression, validations et preuves avant/après ; vérifier les clés étrangères.
- Tester un compte élève de 3e et de 4e et un compte professeur sur la copie. Conserver les liaisons D1 et secrets existants, sans les inclure dans les archives.

## Publication
Déployer uniquement le contenu du ZIP site. Ne pas publier migrations, tests, journaux ou fichiers de sauvegarde. Vérifier les accès libre et connecté, le livret détaillé et la console professeur. En cas d'incident, revenir au précédent déploiement ; ne supprimer aucune table sans sauvegarde et examen.

## Limites du candidat
- Le ZIP S06 historique n'a pas pu être récupéré ; ce candidat reprend le socle GitHub R15, la branche S07–S10 puis les étapes pédagogiques P01–P10, et non une fusion certifiée S06.
- Les 22 items ont une remédiation écrite ; 19 sont associés à des défis autocorrigés et trois nécessitent une observation humaine.
- 11 items disposent de recommandations de missions spécifiques. Le catalogue des vidéos réelles reste vide tant que le professeur n'a pas approuvé ses liens.
- Les associations de compétences et les exercices restent à relire pédagogiquement. Les contrôles automatisés ne constituent pas une validation complète en classe.
- Aucune migration ni publication de production n'est effectuée par ce paquet.
